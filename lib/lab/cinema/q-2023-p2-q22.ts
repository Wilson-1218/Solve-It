import type { LabPrototype } from "../types.ts";

export const Q_2023_P2_Q22: LabPrototype = {
  id: "dse-2023-p2-q22",
  questionId: "dse-2023-p2-q22",
  wave: 8,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2023 P2 Q22 · 圓形求角 · 等弦與外延割線",
    en: "2023 P2 Q22 · Circle Angles · Equal Chords & Secants",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中所示為", en: "The figure shows the " },
    },
    {
      text: {
        "zh-HK": "圓內接四邊形 $RSTU$",
        en: "cyclic quadrilateral $RSTU$",
      },
      givenId: "g-cyclic",
    },
    {
      text: { "zh-HK": "，其中 ", en: ", where " },
    },
    {
      text: { "zh-HK": "$ST = TU$", en: "$ST = TU$" },
      givenId: "g-equal",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$RS$ 的延線與 $UT$ 的延線相交於點 $V$",
        en: "$RS$ produced and $UT$ produced meet at the point $V$",
      },
      givenId: "g-v",
    },
    {
      text: { "zh-HK": "，而", en: " while " },
    },
    {
      text: {
        "zh-HK": "$RU$ 的延線與 $ST$ 的延線相交於點 $W$",
        en: "$RU$ produced and $ST$ produced meet at the point $W$",
      },
      givenId: "g-w",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle RWS = 32^{\\circ}$",
        en: "$\\angle RWS = 32^{\\circ}$",
      },
      givenId: "g-rws",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle RVU = 48^{\\circ}$",
        en: "$\\angle RVU = 48^{\\circ}$",
      },
      givenId: "g-rvu",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle RSU =$", en: "$\\angle RSU =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-cyclic": {
      id: "g-cyclic",
      caption: {
        "zh-HK": "圓內接四邊形 RSTU",
        en: "Cyclic quadrilateral RSTU",
      },
      polygons: [{ points: ["R", "S", "T", "U"], tone: "primary" }],
      segments: [
        { a: "R", b: "S", tone: "primary" },
        { a: "S", b: "T", tone: "primary" },
        { a: "T", b: "U", tone: "primary" },
        { a: "U", b: "R", tone: "primary" },
      ],
      points: [
        { id: "R", tone: "primary" },
        { id: "S", tone: "primary" },
        { id: "T", tone: "primary" },
        { id: "U", tone: "primary" },
      ],
    },
    "g-equal": {
      id: "g-equal",
      caption: {
        "zh-HK": "題幹已知等弦 ST = TU",
        en: "Given equal chords ST = TU",
      },
      segments: [
        { a: "S", b: "T", tone: "primary", tickCount: 1 },
        { a: "T", b: "U", tone: "primary", tickCount: 1 },
      ],
    },
    "g-v": {
      id: "g-v",
      caption: {
        "zh-HK": "RS 延線與 UT 延線交於點 V",
        en: "RS produced meets UT produced at V",
      },
      segments: [
        { a: "R", b: "V", tone: "primary" },
        { a: "U", b: "V", tone: "primary" },
      ],
      points: [{ id: "V", tone: "primary" }],
    },
    "g-w": {
      id: "g-w",
      caption: {
        "zh-HK": "RU 延線與 ST 延線交於點 W",
        en: "RU produced meets ST produced at W",
      },
      segments: [
        { a: "R", b: "W", tone: "primary" },
        { a: "S", b: "W", tone: "primary" },
      ],
      points: [{ id: "W", tone: "primary" }],
    },
    "g-rws": {
      id: "g-rws",
      caption: {
        "zh-HK": "題幹已知 ∠RWS = 32°",
        en: "Given ∠RWS = 32°",
      },
      segments: [
        { a: "W", b: "R", tone: "primary" },
        { a: "W", b: "S", tone: "primary" },
      ],
      angles: [
        {
          vertex: "W",
          arm1: "R",
          arm2: "S",
          tone: "primary",
          radius: 62,
          label: "32°",
        },
      ],
    },
    "g-rvu": {
      id: "g-rvu",
      caption: {
        "zh-HK": "題幹已知 ∠RVU = 48°",
        en: "Given ∠RVU = 48°",
      },
      segments: [
        { a: "V", b: "R", tone: "primary" },
        { a: "V", b: "U", tone: "primary" },
      ],
      angles: [
        {
          vertex: "V",
          arm1: "R",
          arm2: "U",
          tone: "primary",
          radius: 46,
          label: "48°",
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-rsu",
    caption: { "zh-HK": "所求目標角 ∠RSU", en: "Target angle ∠RSU" },
    segments: [
      { a: "R", b: "S", tone: "target" },
      { a: "S", b: "U", tone: "target" },
    ],
    angles: [
      {
        vertex: "S",
        arm1: "R",
        arm2: "U",
        tone: "target",
        radius: 34,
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
          "$R, S, V$ 共線，目標角 $\\angle RSU$ 是 $\\triangle SUV$ 的外角，拆成先找 $\\angle TUS$ 配已知 $48^{\\circ}$。",
        en: "Since $R, S, V$ is collinear, target $\\angle RSU$ is an exterior angle of $\\triangle SUV$ — find $\\angle TUS$ to pair with $48^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle RSU = \\angle TUS + 48^{\\circ} \\Longleftarrow \\text{先找 } \\angle TUS$",
        en: "$\\angle RSU = \\angle TUS + 48^{\\circ} \\Longleftarrow \\text{find } \\angle TUS$",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "目標角 ∠RSU 為 △SUV 外角",
          en: "Target ∠RSU as exterior angle of △SUV",
        },
        polygons: [{ points: ["S", "U", "V"], tone: "secondary" }],
        segments: [
          { a: "R", b: "V", tone: "target" },
          { a: "S", b: "U", tone: "target" },
          { a: "U", b: "V", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "S",
            arm1: "R",
            arm2: "U",
            tone: "target",
            radius: 34,
            label: "∠RSU",
            labelOffset: [-4, -2],
          },
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "secondary",
            radius: 44,
            label: "∠TUS",
          },
          {
            vertex: "V",
            arm1: "R",
            arm2: "U",
            tone: "primary",
            radius: 46,
            label: "48°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "S",
              arm1: "R",
              arm2: "U",
              radius: 34,
              offset: [-4, -2],
            },
            to: {
              kind: "angle",
              vertex: "U",
              arm1: "T",
              arm2: "S",
              radius: 44,
            },
            tone: "target",
            dashed: true,
            curve: -44,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "W",
            arm1: "R",
            arm2: "S",
            tone: "primary",
            radius: 62,
            label: "32°",
          },
          {
            vertex: "V",
            arm1: "R",
            arm2: "U",
            tone: "primary",
            radius: 46,
            label: "48°",
          },
        ],
        segments: [
          { a: "S", b: "T", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "T", b: "U", tone: "primary", strokeHidden: true, tickCount: 1 },
        ],
      },
    },
    {
      id: "s2-equal-arcs",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "由等弦 $ST = TU$ 得等弧 $\\widehat{ST} = \\widehat{TU}$，所對圓周角相等，設 $\\angle TUS = \\angle TSU = x$。",
        en: "Equal chords $ST = TU$ give equal arcs $\\widehat{ST} = \\widehat{TU}$, so their inscribed angles match: let $\\angle TUS = \\angle TSU = x$.",
      },
      formula: {
        "zh-HK": "設 $\\angle TUS = \\angle TSU = x \\implies \\angle RSU = x + 48^{\\circ}$",
        en: "Let $\\angle TUS = \\angle TSU = x \\implies \\angle RSU = x + 48^{\\circ}$",
      },
      highlight: {
        id: "h-s2-equal-arcs",
        caption: {
          "zh-HK": "等弦對等弧 ST = TU，設對角為 x",
          en: "Equal chords ST = TU give equal arcs; set angles to x",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "S",
            to: "T",
            tone: "secondary",
            label: { "zh-HK": "弧 ST", en: "Arc ST" },
            labelOffset: [16, 4],
          },
          {
            centerId: "O",
            from: "T",
            to: "U",
            tone: "secondary",
            label: { "zh-HK": "弧 TU", en: "Arc TU" },
            labelOffset: [4, -18],
          },
        ],
        segments: [
          { a: "S", b: "T", tone: "secondary", tickCount: 1 },
          { a: "T", b: "U", tone: "secondary", tickCount: 1 },
          { a: "S", b: "U", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "secondary",
            radius: 44,
            label: "x",
          },
          {
            vertex: "S",
            arm1: "T",
            arm2: "U",
            tone: "secondary",
            radius: 44,
            label: "x",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等弦對等弧",
          en: "equal chords, equal arcs",
        },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2023-q22-plan",
        prompt: {
          "zh-HK": "動動腦：設 $\\angle TUS = \\angle TSU = x$ 後，怎樣把 $x$、$32^{\\circ}$ 與 $48^{\\circ}$ 湊成方程？",
          en: "Think: after setting $\\angle TUS = \\angle TSU = x$, how do we combine $x$, $32^{\\circ}$, and $48^{\\circ}$ into an equation?",
        },
        options: [
          {
            id: "opt-add-direct",
            label: {
              "zh-HK": "把 $48^{\\circ}$ 與 $32^{\\circ}$ 直接相加",
              en: "Add $48^{\\circ}$ and $32^{\\circ}$ directly",
            },
            correct: false,
            hint: {
              "zh-HK": "$48^{\\circ}$ 與 $32^{\\circ}$ 分屬不同外延三角形，試試把 $\\triangle RSU$ 三隻內角全用 $x$ 表示！",
              en: "$48^{\\circ}$ and $32^{\\circ}$ belong to different triangles; try expressing all three angles of $\\triangle RSU$ in $x$!",
            },
          },
          {
            id: "opt-tri-rsu",
            label: {
              "zh-HK": "把 $\\triangle RSU$ 三隻內角全用 $x$ 表示",
              en: "Express all three angles of $\\triangle RSU$ in $x$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！外角可得 $\\angle RSU$ 與 $\\angle SUR$，再用圓內接四邊形得 $\\angle SRU$，即可在 $\\triangle RSU$ 列方程！",
              en: "Spot on! Exterior angles give $\\angle RSU$ and $\\angle SUR$, while the cyclic quad gives $\\angle SRU$ to close $\\triangle RSU$!",
            },
          },
          {
            id: "opt-eq-sru",
            label: {
              "zh-HK": "由 $ST = TU$ 直接令 $\\angle SRU = x$",
              en: "Set $\\angle SRU = x$ directly from $ST = TU$",
            },
            correct: false,
            hint: {
              "zh-HK": "$\\angle SRU$ 對著的是兩段等弧合起來的整條弧 $SU$，並不等於單段弧對著的 $x$ 喔！",
              en: "$\\angle SRU$ subtends both equal arcs combined, so it is not equal to $x$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-ext-suw",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "再看 $32^{\\circ}$：$R, U, W$ 共線，$\\angle SUR$ 是 $\\triangle SUW$ 的外角，可直接寫成 $x + 32^{\\circ}$！",
        en: "Now use $32^{\\circ}$: since $R, U, W$ is collinear, exterior angle $\\angle SUR$ of $\\triangle SUW$ equals $x + 32^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle SUR = x + 32^{\\circ} \\quad (\\text{同時 } \\angle RSU = x + 48^{\\circ})$",
        en: "$\\angle SUR = x + 32^{\\circ} \\quad (\\text{while } \\angle RSU = x + 48^{\\circ})$",
      },
      highlight: {
        id: "h-s3-ext-suw",
        caption: {
          "zh-HK": "△SUW 外角寫出 ∠SUR = x + 32°",
          en: "Exterior angle of △SUW gives ∠SUR = x + 32°",
        },
        polygons: [{ points: ["S", "U", "W"], tone: "secondary" }],
        segments: [
          { a: "R", b: "W", tone: "secondary" },
          { a: "S", b: "W", tone: "secondary" },
          { a: "S", b: "U", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "U",
            arm1: "S",
            arm2: "R",
            tone: "secondary",
            radius: 34,
            label: "x+32°",
            labelOffset: [-10, 6],
          },
          {
            vertex: "S",
            arm1: "T",
            arm2: "U",
            tone: "secondary",
            radius: 44,
            label: "x",
          },
          {
            vertex: "W",
            arm1: "R",
            arm2: "S",
            tone: "primary",
            radius: 62,
            label: "32°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "U",
              arm1: "S",
              arm2: "R",
              radius: 34,
              offset: [-10, 6],
            },
            to: {
              kind: "angle",
              vertex: "S",
              arm1: "T",
              arm2: "U",
              radius: 44,
            },
            tone: "secondary",
            dashed: true,
            curve: 36,
          },
          {
            from: {
              kind: "angle",
              vertex: "U",
              arm1: "S",
              arm2: "R",
              radius: 34,
              offset: [-10, 6],
            },
            to: {
              kind: "angle",
              vertex: "W",
              arm1: "R",
              arm2: "S",
              radius: 62,
            },
            tone: "secondary",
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
    },
    {
      id: "s4-cyclic-sru",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "$\\triangle RSU$ 只差 $\\angle SRU$！圓內接四邊形 $RSTU$ 對角互補，先在 $\\triangle STU$ 寫出 $180^{\\circ} - 2x$，對角即得 $2x$。",
        en: "Only $\\angle SRU$ remains in $\\triangle RSU$! Opposite angles in cyclic quad $RSTU$ pair $180^{\\circ} - 2x$ at $T$ with $2x$ at $R$.",
      },
      formula: {
        "zh-HK": "$\\angle SRU = 180^{\\circ} - (180^{\\circ} - 2x) = 2x$",
        en: "$\\angle SRU = 180^{\\circ} - (180^{\\circ} - 2x) = 2x$",
      },
      highlight: {
        id: "h-s4-cyclic-sru",
        caption: {
          "zh-HK": "圓內接四邊形對角得 ∠SRU = 2x",
          en: "Opposite angles of cyclic quad RSTU give ∠SRU = 2x",
        },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "secondary" }],
        segments: [
          { a: "R", b: "S", tone: "secondary" },
          { a: "S", b: "T", tone: "secondary", tickCount: 1 },
          { a: "T", b: "U", tone: "secondary", tickCount: 1 },
          { a: "U", b: "R", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "R",
            arm1: "S",
            arm2: "U",
            tone: "secondary",
            radius: 36,
            label: "2x",
          },
          {
            vertex: "T",
            arm1: "S",
            arm2: "U",
            tone: "secondary",
            radius: 22,
            label: "180°−2x",
            labelOffset: [8, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "R",
              arm1: "S",
              arm2: "U",
              radius: 36,
            },
            to: {
              kind: "angle",
              vertex: "T",
              arm1: "S",
              arm2: "U",
              radius: 22,
              offset: [8, 0],
            },
            tone: "secondary",
            dashed: true,
            curve: -42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "secondary",
      },
    },
    {
      id: "s5-plan-eq",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "路線全通！$\\triangle RSU$ 三隻內角分別為 $x + 48^{\\circ}$、$x + 32^{\\circ}$ 與 $2x$，進入下半場逐步順推解 $x$！",
        en: "Route closed! All three angles of $\\triangle RSU$ are $x + 48^{\\circ}$, $x + 32^{\\circ}$, and $2x$ — let's solve forward for $x$!",
      },
      formula: {
        "zh-HK":
          "$\\triangle RSU:\\; (x + 48^{\\circ}) + (x + 32^{\\circ}) + 2x = 180^{\\circ} \\implies \\text{進下半場順推}$",
        en: "$\\triangle RSU:\\; (x + 48^{\\circ}) + (x + 32^{\\circ}) + 2x = 180^{\\circ} \\implies \\text{solve forward}$",
      },
      highlight: {
        id: "h-s5-plan-eq",
        caption: {
          "zh-HK": "在 △RSU 湊齊三隻角列方程",
          en: "All three angles of △RSU ready for an equation",
        },
        polygons: [{ points: ["R", "S", "U"], tone: "secondary" }],
        segments: [
          { a: "R", b: "S", tone: "target" },
          { a: "S", b: "U", tone: "target" },
          { a: "U", b: "R", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "S",
            arm1: "R",
            arm2: "U",
            tone: "target",
            radius: 34,
            label: "x+48°",
            labelOffset: [-6, -2],
          },
          {
            vertex: "U",
            arm1: "S",
            arm2: "R",
            tone: "secondary",
            radius: 34,
            label: "x+32°",
            labelOffset: [-10, 6],
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "U",
            tone: "secondary",
            radius: 36,
            label: "2x",
          },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "路線全通：△RSU 列方程",
          en: "Route closed: eq. in △RSU",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-base-x",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 1 步：由 $ST = TU$ 知兩段等弧 $\\widehat{ST} = \\widehat{TU}$，所對圓周角相等，設 $\\angle TUS = \\angle TSU = x$。",
        en: "Step 1: Since $ST = TU$, equal arcs $\\widehat{ST} = \\widehat{TU}$ subtend equal angles; let $\\angle TUS = \\angle TSU = x$.",
      },
      formula: {
        "zh-HK": "$ST = TU \\Longrightarrow \\angle TUS = \\angle TSU = x$",
        en: "$ST = TU \\Longrightarrow \\angle TUS = \\angle TSU = x$",
      },
      highlight: {
        id: "h-f1-base-x",
        caption: {
          "zh-HK": "等弦對等圓周角設 ∠TUS = ∠TSU = x",
          en: "Equal chords subtend equal angles: ∠TUS = ∠TSU = x",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "S",
            to: "T",
            tone: "secondary",
            label: { "zh-HK": "弧 ST", en: "Arc ST" },
            labelOffset: [16, 4],
          },
          {
            centerId: "O",
            from: "T",
            to: "U",
            tone: "secondary",
            label: { "zh-HK": "弧 TU", en: "Arc TU" },
            labelOffset: [4, -18],
          },
        ],
        segments: [
          { a: "S", b: "T", tone: "derived", tickCount: 1 },
          { a: "T", b: "U", tone: "derived", tickCount: 1 },
          { a: "S", b: "U", tone: "derived" },
        ],
        angles: [
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "derived",
            radius: 44,
            label: "x",
          },
          {
            vertex: "S",
            arm1: "T",
            arm2: "U",
            tone: "derived",
            radius: 44,
            label: "x",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等弦對等圓周角",
          en: "equal chords, equal ∠s",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "derived",
            radius: 44,
            label: "x",
          },
          {
            vertex: "S",
            arm1: "T",
            arm2: "U",
            tone: "derived",
            radius: 44,
            label: "x",
          },
        ],
      },
    },
    {
      id: "f2-stu",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在 $\\triangle STU$ 內用三角形內角和，以 $x$ 寫出頂角 $\\angle STU$。",
        en: "Step 2: Apply the angle sum of $\\triangle STU$ to express $\\angle STU$ in terms of $x$.",
      },
      formula: {
        "zh-HK": "$\\angle STU = 180^{\\circ} - x - x = 180^{\\circ} - 2x$",
        en: "$\\angle STU = 180^{\\circ} - x - x = 180^{\\circ} - 2x$",
      },
      highlight: {
        id: "h-f2-stu",
        caption: {
          "zh-HK": "△STU 內角和得 ∠STU = 180° − 2x",
          en: "Angle sum of △STU gives ∠STU = 180° − 2x",
        },
        polygons: [{ points: ["S", "T", "U"], tone: "derived" }],
        segments: [
          { a: "S", b: "T", tone: "derived", tickCount: 1 },
          { a: "T", b: "U", tone: "derived", tickCount: 1 },
          { a: "S", b: "U", tone: "derived" },
        ],
        angles: [
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "secondary",
            radius: 44,
            label: "x",
          },
          {
            vertex: "S",
            arm1: "T",
            arm2: "U",
            tone: "secondary",
            radius: 44,
            label: "x",
          },
          {
            vertex: "T",
            arm1: "S",
            arm2: "U",
            tone: "derived",
            radius: 22,
            label: "180°−2x",
            labelOffset: [8, 0],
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
            vertex: "T",
            arm1: "S",
            arm2: "U",
            tone: "derived",
            radius: 22,
            label: "180°−2x",
            labelOffset: [8, 0],
          },
        ],
      },
    },
    {
      id: "f3-sru",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 3 步：在圓內接四邊形 $RSTU$ 中，由對角互補把 $180^{\\circ} - 2x$ 轉成 $\\angle SRU = 2x$。",
        en: "Step 3: Opposite angles of cyclic quad $RSTU$ are supplementary, transferring $180^{\\circ} - 2x$ to $\\angle SRU = 2x$.",
      },
      formula: {
        "zh-HK": "$\\angle SRU = 180^{\\circ} - (180^{\\circ} - 2x) = 2x$",
        en: "$\\angle SRU = 180^{\\circ} - (180^{\\circ} - 2x) = 2x$",
      },
      highlight: {
        id: "h-f3-sru",
        caption: {
          "zh-HK": "圓內接四邊形對角得 ∠SRU = 2x",
          en: "Opposite angles of cyclic quad RSTU give ∠SRU = 2x",
        },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "secondary" }],
        segments: [
          { a: "R", b: "S", tone: "derived" },
          { a: "S", b: "T", tone: "derived" },
          { a: "T", b: "U", tone: "derived" },
          { a: "U", b: "R", tone: "derived" },
        ],
        angles: [
          {
            vertex: "T",
            arm1: "S",
            arm2: "U",
            tone: "secondary",
            radius: 22,
            label: "180°−2x",
            labelOffset: [8, 0],
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "U",
            tone: "derived",
            radius: 36,
            label: "2x",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "T",
              arm1: "S",
              arm2: "U",
              radius: 22,
              offset: [8, 0],
            },
            to: {
              kind: "angle",
              vertex: "R",
              arm1: "S",
              arm2: "U",
              radius: 36,
            },
            tone: "derived",
            curve: 42,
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
          {
            vertex: "R",
            arm1: "S",
            arm2: "U",
            tone: "derived",
            radius: 36,
            label: "2x",
          },
        ],
      },
    },
    {
      id: "f4-rsu-expr",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 4 步：$R, S, V$ 共線，由 $\\triangle SUV$ 的外角把 $x$ 與 $48^{\\circ}$ 合併寫出 $\\angle RSU$。",
        en: "Step 4: Since $R, S, V$ is collinear, the exterior angle of $\\triangle SUV$ combines $x$ and $48^{\\circ}$ into $\\angle RSU$.",
      },
      formula: {
        "zh-HK": "$\\angle RSU = \\angle TUS + \\angle RVU = x + 48^{\\circ}$",
        en: "$\\angle RSU = \\angle TUS + \\angle RVU = x + 48^{\\circ}$",
      },
      highlight: {
        id: "h-f4-rsu-expr",
        caption: {
          "zh-HK": "△SUV 外角得 ∠RSU = x + 48°",
          en: "Exterior angle of △SUV gives ∠RSU = x + 48°",
        },
        polygons: [{ points: ["S", "U", "V"], tone: "derived" }],
        segments: [
          { a: "R", b: "V", tone: "derived" },
          { a: "S", b: "U", tone: "derived" },
          { a: "U", b: "V", tone: "derived" },
        ],
        angles: [
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "secondary",
            radius: 44,
            label: "x",
          },
          {
            vertex: "V",
            arm1: "R",
            arm2: "U",
            tone: "primary",
            radius: 46,
            label: "48°",
          },
          {
            vertex: "S",
            arm1: "R",
            arm2: "U",
            tone: "derived",
            radius: 34,
            label: "x+48°",
            labelOffset: [-6, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "U",
              arm1: "T",
              arm2: "S",
              radius: 44,
            },
            to: {
              kind: "angle",
              vertex: "S",
              arm1: "R",
              arm2: "U",
              radius: 34,
              offset: [-6, -2],
            },
            tone: "derived",
            curve: 44,
          },
          {
            from: {
              kind: "angle",
              vertex: "V",
              arm1: "R",
              arm2: "U",
              radius: 46,
            },
            to: {
              kind: "angle",
              vertex: "S",
              arm1: "R",
              arm2: "U",
              radius: 34,
              offset: [-6, -2],
            },
            tone: "derived",
            curve: 16,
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
      suppressPersistent: [
        { kind: "angle", vertex: "T", arm1: "S", arm2: "U" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "S",
            arm1: "R",
            arm2: "U",
            tone: "derived",
            radius: 34,
            label: "x+48°",
            labelOffset: [-6, -2],
          },
        ],
      },
    },
    {
      id: "f5-sur-expr",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 5 步：$R, U, W$ 共線，再由 $\\triangle SUW$ 的外角把 $x$ 與 $32^{\\circ}$ 合併寫出 $\\angle SUR$。",
        en: "Step 5: Since $R, U, W$ is collinear, the exterior angle of $\\triangle SUW$ combines $x$ and $32^{\\circ}$ into $\\angle SUR$.",
      },
      formula: {
        "zh-HK": "$\\angle SUR = \\angle TSU + \\angle RWS = x + 32^{\\circ}$",
        en: "$\\angle SUR = \\angle TSU + \\angle RWS = x + 32^{\\circ}$",
      },
      highlight: {
        id: "h-f5-sur-expr",
        caption: {
          "zh-HK": "△SUW 外角得 ∠SUR = x + 32°",
          en: "Exterior angle of △SUW gives ∠SUR = x + 32°",
        },
        polygons: [{ points: ["S", "U", "W"], tone: "derived" }],
        segments: [
          { a: "R", b: "W", tone: "derived" },
          { a: "S", b: "W", tone: "derived" },
          { a: "S", b: "U", tone: "derived" },
        ],
        angles: [
          {
            vertex: "S",
            arm1: "T",
            arm2: "U",
            tone: "secondary",
            radius: 44,
            label: "x",
          },
          {
            vertex: "W",
            arm1: "R",
            arm2: "S",
            tone: "primary",
            radius: 62,
            label: "32°",
          },
          {
            vertex: "U",
            arm1: "S",
            arm2: "R",
            tone: "derived",
            radius: 34,
            label: "x+32°",
            labelOffset: [-10, 6],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "S",
              arm1: "T",
              arm2: "U",
              radius: 44,
            },
            to: {
              kind: "angle",
              vertex: "U",
              arm1: "S",
              arm2: "R",
              radius: 34,
              offset: [-10, 6],
            },
            tone: "derived",
            curve: -38,
          },
          {
            from: {
              kind: "angle",
              vertex: "W",
              arm1: "R",
              arm2: "S",
              radius: 62,
            },
            to: {
              kind: "angle",
              vertex: "U",
              arm1: "S",
              arm2: "R",
              radius: 34,
              offset: [-10, 6],
            },
            tone: "derived",
            curve: -34,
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
      suppressPersistent: [
        { kind: "angle", vertex: "T", arm1: "S", arm2: "U" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "U",
            arm1: "S",
            arm2: "R",
            tone: "derived",
            radius: 34,
            label: "x+32°",
            labelOffset: [-10, 6],
          },
        ],
      },
    },
    {
      id: "f6-solve-x",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 6 步：在 $\\triangle RSU$ 內用三角形內角和列方程，一次解出 $x = 25^{\\circ}$！",
        en: "Step 6: Apply the angle sum of $\\triangle RSU$ to set up the equation and solve $x = 25^{\\circ}$!",
      },
      formula: {
        "zh-HK":
          "$(x + 48^{\\circ}) + (x + 32^{\\circ}) + 2x = 180^{\\circ} \\Longrightarrow 4x = 100^{\\circ} \\Longrightarrow x = 25^{\\circ}$",
        en: "$(x + 48^{\\circ}) + (x + 32^{\\circ}) + 2x = 180^{\\circ} \\Longrightarrow 4x = 100^{\\circ} \\Longrightarrow x = 25^{\\circ}$",
      },
      highlight: {
        id: "h-f6-solve-x",
        caption: {
          "zh-HK": "△RSU 內角和解出 x = 25°",
          en: "Angle sum of △RSU solves x = 25°",
        },
        polygons: [{ points: ["R", "S", "U"], tone: "derived" }],
        segments: [
          { a: "R", b: "S", tone: "derived" },
          { a: "S", b: "U", tone: "derived" },
          { a: "U", b: "R", tone: "derived" },
        ],
        angles: [
          {
            vertex: "S",
            arm1: "R",
            arm2: "U",
            tone: "secondary",
            radius: 34,
            label: "x+48°",
            labelOffset: [-6, -2],
          },
          {
            vertex: "U",
            arm1: "S",
            arm2: "R",
            tone: "secondary",
            radius: 34,
            label: "x+32°",
            labelOffset: [-10, 6],
          },
          {
            vertex: "R",
            arm1: "S",
            arm2: "U",
            tone: "secondary",
            radius: 36,
            label: "2x",
          },
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "derived",
            radius: 44,
            label: "25°",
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
      suppressPersistent: [
        { kind: "angle", vertex: "T", arm1: "S", arm2: "U" },
        { kind: "angle", vertex: "S", arm1: "T", arm2: "U" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "derived",
            radius: 44,
            label: "25°",
          },
        ],
      },
    },
    {
      id: "f7-final",
      phase: "solve",
      subtitle: {
        "zh-HK":
          "第 7 步：把 $x = 25^{\\circ}$ 代回 $\\angle RSU = x + 48^{\\circ}$，立即得出目標角 $73^{\\circ}$！（選 B）",
        en: "Step 7: Substitute $x = 25^{\\circ}$ back into $\\angle RSU = x + 48^{\\circ}$ to get target $73^{\\circ}$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle RSU = x + 48^{\\circ} = 25^{\\circ} + 48^{\\circ} = 73^{\\circ}$",
        en: "$\\angle RSU = x + 48^{\\circ} = 25^{\\circ} + 48^{\\circ} = 73^{\\circ}$",
      },
      highlight: {
        id: "h-f7-final",
        caption: {
          "zh-HK": "得出所求目標角 ∠RSU = 73°",
          en: "Final answer ∠RSU = 73°",
        },
        polygons: [{ points: ["S", "U", "V"], tone: "secondary", dashed: true }],
        segments: [
          { a: "R", b: "S", tone: "target" },
          { a: "S", b: "U", tone: "target" },
          { a: "S", b: "V", tone: "derived" },
          { a: "U", b: "V", tone: "derived" },
        ],
        angles: [
          {
            vertex: "U",
            arm1: "T",
            arm2: "S",
            tone: "derived",
            radius: 44,
            label: "25°",
          },
          {
            vertex: "V",
            arm1: "R",
            arm2: "U",
            tone: "primary",
            radius: 46,
            label: "48°",
          },
          {
            vertex: "S",
            arm1: "R",
            arm2: "U",
            tone: "target",
            radius: 34,
            label: "73°",
            labelOffset: [-4, -2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "U",
              arm1: "T",
              arm2: "S",
              radius: 44,
            },
            to: {
              kind: "angle",
              vertex: "S",
              arm1: "R",
              arm2: "U",
              radius: 34,
              offset: [-4, -2],
            },
            tone: "derived",
            curve: 44,
          },
          {
            from: {
              kind: "angle",
              vertex: "V",
              arm1: "R",
              arm2: "U",
              radius: 46,
            },
            to: {
              kind: "angle",
              vertex: "S",
              arm1: "R",
              arm2: "U",
              radius: 34,
              offset: [-4, -2],
            },
            tone: "derived",
            curve: 24,
          },
        ],
      },
      callout: {
        custom: {
          "zh-HK": "代回求目標角",
          en: "Substitute for target",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "T", arm1: "S", arm2: "U" },
        { kind: "angle", vertex: "S", arm1: "T", arm2: "U" },
        { kind: "angle", vertex: "U", arm1: "S", arm2: "R" },
        { kind: "angle", vertex: "R", arm1: "S", arm2: "U" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "S",
            arm1: "R",
            arm2: "U",
            tone: "target",
            radius: 34,
            label: "73°",
            labelOffset: [-4, -2],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "等弦等弧", en: "Equal Chords" },
      text: {
        "zh-HK":
          "由 $ST = TU$ 得等弧 $\\widehat{ST} = \\widehat{TU}$，設對出的圓周角 $\\angle TUS = \\angle TSU = x$",
        en: "From $ST = TU$, equal arcs $\\widehat{ST} = \\widehat{TU}$ give equal inscribed angles $\\angle TUS = \\angle TSU = x$",
      },
    },
    {
      badge: { zh: "設元方程", en: "Algebra Plan" },
      text: {
        "zh-HK":
          "用外角寫出 $\\angle RSU = x + 48^{\\circ}$、$\\angle SUR = x + 32^{\\circ}$，並由圓內接四邊形得 $\\angle SRU = 2x$，在 $\\triangle RSU$ 列方程解 $x$",
        en: "Use exterior angles for $\\angle RSU = x + 48^{\\circ}$ and $\\angle SUR = x + 32^{\\circ}$, plus cyclic quad for $\\angle SRU = 2x$, to solve $x$ in $\\triangle RSU$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK":
      "圓內接四邊形見「等弦＋雙外延交角」：由 $ST = TU$ 設圓周角為 $x$，用兩個三角形外角與圓內接四邊形對角把 $\\triangle RSU$ 三角全寫成 $x$，一條內角和方程即解出目標角！",
    en: "When a cyclic quadrilateral combines equal chords with two external intersections, setting $\\angle TUS = \\angle TSU = x$ lets exterior angles and opposite cyclic angles express all three angles of $\\triangle RSU$ in $x$ for one clean equation.",
  },
};
