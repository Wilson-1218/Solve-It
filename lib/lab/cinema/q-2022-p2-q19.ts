import type { LabPrototype } from "../types.ts";

export const Q_2022_P2_Q19: LabPrototype = {
  id: "dse-2022-p2-q19",
  questionId: "dse-2022-p2-q19",
  wave: 13,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "三角形求角 · 倒推找路",
    en: "Triangle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2022 P2 Q19 · 三角形求角 · 等邊三角形與等長線段",
    en: "2022 P2 Q19 · Triangle Angles · Equilateral Triangle & Equal Segments",
  },
  topicTag: {
    "zh-HK": "jr-19 三角形全等與求角",
    en: "jr-19 Triangle Congruence & Angles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$ABC$ 是一個等邊三角形",
        en: "$ABC$ is an equilateral triangle",
      },
      givenId: "g-equil",
    },
    {
      text: {
        "zh-HK": "。令 $D$ 及 $E$ 分別是位於 $AC$ 及 $BC$ 上的點，使得 ",
        en: ". Let $D$ and $E$ be points lying on $AC$ and $BC$ respectively such that ",
      },
    },
    {
      text: { "zh-HK": "$AD = CE$", en: "$AD = CE$" },
      givenId: "g-ad-ce",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle CBD = 38^{\\circ}$",
        en: "$\\angle CBD = 38^{\\circ}$",
      },
      givenId: "g-cbd",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle AEB =$", en: "$\\angle AEB =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-equil": {
      id: "g-equil",
      caption: {
        "zh-HK": "△ABC 是等邊三角形（三邊相等、三內角相等）",
        en: "△ABC is equilateral (three equal sides and three equal angles)",
      },
      polygons: [{ points: ["A", "B", "C"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 2 },
        { a: "B", b: "C", tone: "primary", tickCount: 2 },
        { a: "C", b: "A", tone: "primary", tickCount: 2 },
      ],
    },
    "g-ad-ce": {
      id: "g-ad-ce",
      caption: {
        "zh-HK": "題幹已知 AD = CE（D 在 AC 上，E 在 BC 上）",
        en: "Given AD = CE (D on AC, E on BC)",
      },
      segments: [
        { a: "A", b: "D", tone: "primary", tickCount: 1 },
        { a: "C", b: "E", tone: "primary", tickCount: 1 },
      ],
      points: [
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-cbd": {
      id: "g-cbd",
      caption: {
        "zh-HK": "題幹已知 ∠CBD = 38°",
        en: "Given ∠CBD = 38°",
      },
      segments: [
        { a: "B", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      angles: [
        {
          vertex: "B",
          arm1: "C",
          arm2: "D",
          tone: "primary",
          radius: 46,
          label: "38°",
          labelOffset: [2, 0],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-aeb",
    caption: { "zh-HK": "所求目標角 ∠AEB", en: "Target angle ∠AEB" },
    segments: [
      { a: "A", b: "E", tone: "target" },
      { a: "B", b: "E", tone: "target" },
    ],
    angles: [
      {
        vertex: "E",
        arm1: "A",
        arm2: "B",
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
      id: "s1-target-ext",
      phase: "setup",
      subtitle: {
        "zh-HK": "點 $E$ 在 $BC$ 上，目標角 $\\angle AEB$ 正是 $\\triangle ACE$ 的外角！已知 $\\angle ACE$ 是等邊三角形內角，改求 $\\angle CAE$ 即可。",
        en: "Since $E$ lies on $BC$, target $\\angle AEB$ is an exterior angle of $\\triangle ACE$. As $\\angle ACE$ is an equilateral interior angle, we just need $\\angle CAE$.",
      },
      formula: {
        "zh-HK": "$\\angle AEB = \\angle CAE + \\angle ACE$",
        en: "$\\angle AEB = \\angle CAE + \\angle ACE$",
      },
      highlight: {
        id: "h-s1-target-ext",
        caption: {
          "zh-HK": "鎖定外角 ∠AEB = ∠CAE + ∠ACE",
          en: "Target exterior angle ∠AEB = ∠CAE + ∠ACE",
        },
        polygons: [{ points: ["A", "C", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "E", tone: "target" },
          { a: "B", b: "E", tone: "target" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 34,
            label: "∠AEB",
            labelOffset: [-6, -2],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            radius: 60,
            label: "∠CAE",
            labelOffset: [8, 12],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 38,
            label: "∠ACE",
            labelOffset: [-6, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "E",
              arm1: "A",
              arm2: "B",
              radius: 34,
              offset: [-8, -16],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "E",
              radius: 60,
              offset: [-14, 22],
            },
            tone: "target",
            dashed: true,
            curve: -34,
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
        segments: [
          { a: "A", b: "D", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "C", b: "E", tone: "primary", strokeHidden: true, tickCount: 1 },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 46,
            label: "38°",
            labelOffset: [2, 0],
          },
        ],
      },
    },
    {
      id: "s2-spot-congruence",
      phase: "setup",
      subtitle: {
        "zh-HK": "要連通 $\\triangle CAE$ 與 $\\angle CBD=38^{\\circ}$，先看 $CA$、夾角 $\\angle ACE$ 及 $CE=AD$。",
        en: "Link $\\triangle CAE$ to $\\angle CBD=38^{\\circ}$ via $CA$, $\\angle ACE$, and $CE=AD$.",
      },
      highlight: {
        id: "h-s2-spot-congruence",
        caption: {
          "zh-HK": "觀察 △CAE 的已知邊角條件",
          en: "Inspect known sides and included angle of △CAE",
        },
        polygons: [{ points: ["C", "A", "E"], tone: "secondary" }],
        segments: [
          { a: "C", b: "A", tone: "primary", tickCount: 2 },
          { a: "C", b: "E", tone: "primary", tickCount: 1 },
          { a: "A", b: "E", tone: "secondary" },
          { a: "A", b: "B", tone: "primary", tickCount: 2 },
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "primary",
            radius: 38,
            label: "∠ACE",
            labelOffset: [-6, 0],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            radius: 60,
            label: "∠CAE",
            labelOffset: [8, 12],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "尋找對應三角形", en: "Match the Triangle" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2022-q19-cong",
        prompt: {
          "zh-HK": "哪個三角形與 $\\triangle CAE$ 全等？",
          en: "Which triangle is congruent to $\\triangle CAE$?",
        },
        options: [
          {
            id: "opt-abe",
            label: { "zh-HK": "$\\triangle ABE$", en: "$\\triangle ABE$" },
            correct: false,
            hint: {
              "zh-HK": "$\\triangle ABE$ 不含邊 $AD$，改找以 $AD$ 為邊的三角形。",
              en: "$\\triangle ABE$ lacks side $AD$; pick one with $AD$.",
            },
          },
          {
            id: "opt-bcd",
            label: { "zh-HK": "$\\triangle BCD$", en: "$\\triangle BCD$" },
            correct: false,
            hint: {
              "zh-HK": "$\\triangle BCD$ 用邊 $CD$ 而非 $AD$，請找含 $AD$ 的三角形。",
              en: "$\\triangle BCD$ uses $CD$, not $AD$; pick one with $AD$.",
            },
          },
          {
            id: "opt-abd",
            label: { "zh-HK": "$\\triangle ABD$", en: "$\\triangle ABD$" },
            correct: true,
            hint: {
              "zh-HK": "答對！$\\triangle ABD$ 與 $\\triangle CAE$ 同含等邊、夾角與 $AD=CE$。",
              en: "Correct! $\\triangle ABD$ shares an equal side, angle, and $AD=CE$.",
            },
          },
        ],
      },
    },
    {
      id: "s3-sas-link",
      phase: "setup",
      subtitle: {
        "zh-HK": "配對 $\\triangle ABD$ 與 $\\triangle CAE$：$AB = CA$、夾角 $\\angle BAD = \\angle ACE$，加上已知 $AD = CE$，由 SAS 兩三角形全等！",
        en: "Pair $\\triangle ABD$ and $\\triangle CAE$: $AB = CA$, included $\\angle BAD = \\angle ACE$, and given $AD = CE$ establish congruence by SAS!",
      },
      formula: {
        "zh-HK": "$AB = CA,\\; \\angle BAD = \\angle ACE,\\; AD = CE \\implies \\triangle ABD \\cong \\triangle CAE\\;(\\text{SAS})$",
        en: "$AB = CA,\\; \\angle BAD = \\angle ACE,\\; AD = CE \\implies \\triangle ABD \\cong \\triangle CAE\\;(\\text{SAS})$",
      },
      highlight: {
        id: "h-s3-sas-link",
        caption: {
          "zh-HK": "由 SAS 確認 △ABD ≅ △CAE",
          en: "Confirm △ABD ≅ △CAE by SAS",
        },
        polygons: [
          { points: ["A", "B", "D"], tone: "primary" },
          { points: ["C", "A", "E"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 2 },
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
          { a: "B", b: "D", tone: "primary" },
          { a: "C", b: "A", tone: "secondary", tickCount: 2 },
          { a: "C", b: "E", tone: "secondary", tickCount: 1 },
          { a: "A", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "primary",
            radius: 34,
            label: "∠BAD",
            labelOffset: [0, 0],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 38,
            label: "∠ACE",
            labelOffset: [-6, 0],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形 (SAS)",
          en: "SAS",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-corr-bridge",
      phase: "setup",
      subtitle: {
        "zh-HK": "由全等三角形對應角，把要找的 $\\angle CAE$ 搬去 $\\angle ABD$；它正好緊貼已知 $38^{\\circ}$ 並與之組成 $\\angle ABC$，路線全通！",
        en: "By corresponding angles of congruent triangles, $\\angle CAE$ links to $\\angle ABD$, sitting right beside given $38^{\\circ}$ inside $\\angle ABC$ — route closed!",
      },
      formula: {
        "zh-HK": "$\\angle CAE \\Longleftarrow \\angle ABD = \\angle ABC - \\angle CBD$",
        en: "$\\angle CAE \\Longleftarrow \\angle ABD = \\angle ABC - \\angle CBD$",
      },
      highlight: {
        id: "h-s4-corr-bridge",
        caption: {
          "zh-HK": "全等對應角將 ∠CAE 連回 ∠ABD",
          en: "Corresponding angles link ∠CAE back to ∠ABD",
        },
        polygons: [
          { points: ["A", "B", "D"], tone: "primary" },
          { points: ["C", "A", "E"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "D", tone: "primary" },
          { a: "A", b: "D", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "A", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            radius: 60,
            doubleArc: true,
            label: "∠CAE",
            labelOffset: [8, 12],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 58,
            doubleArc: true,
            label: "∠ABD",
            labelOffset: [10, -4],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 46,
            label: "38°",
            labelOffset: [2, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "E",
              radius: 60,
              offset: [-18, 12],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "D",
              radius: 58,
              offset: [18, -14],
            },
            tone: "secondary",
            dashed: true,
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形對應角",
          en: "corr. ∠s, ≅ △s",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-equil-60",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：由等邊三角形性質，$\\triangle ABC$ 三條邊相等（$AB = CA$），且三個內角皆為 $60^{\\circ}$。",
        en: "Step 1: By properties of an equilateral triangle, $AB = BC = CA$ and each interior angle of $\\triangle ABC$ is $60^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$AB = BC = CA$\n$\\angle BAD = \\angle ABC = \\angle ACE = 60^{\\circ}$",
        en: "$AB = BC = CA$\n$\\angle BAD = \\angle ABC = \\angle ACE = 60^{\\circ}$",
      },
      highlight: {
        id: "h-f1-equil-60",
        caption: {
          "zh-HK": "等邊 △ABC 三邊相等且各內角為 60°",
          en: "Equilateral △ABC has equal sides and 60° interior angles",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 2 },
          { a: "B", b: "C", tone: "derived", tickCount: 2 },
          { a: "C", b: "A", tone: "derived", tickCount: 2 },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "60°",
            labelOffset: [0, 0],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            radius: 34,
            label: "60°",
            labelOffset: [0, 0],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 38,
            label: "60°",
            labelOffset: [0, 0],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "C", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "等邊三角形性質",
          en: "prop. of equil. △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "derived",
            radius: 34,
            label: "60°",
            labelOffset: [0, 0],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 38,
            label: "60°",
            labelOffset: [0, 0],
          },
        ],
      },
    },
    {
      id: "f2-abd-22",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在頂點 $B$ 處，由 $\\angle ABC = 60^{\\circ}$ 減去已知的 $\\angle CBD = 38^{\\circ}$，得出 $\\angle ABD$。",
        en: "Step 2: At vertex $B$, subtract given $\\angle CBD = 38^{\\circ}$ from $\\angle ABC = 60^{\\circ}$ to obtain $\\angle ABD$.",
      },
      formula: {
        "zh-HK": "$\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$",
        en: "$\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$",
      },
      highlight: {
        id: "h-f2-abd-22",
        caption: {
          "zh-HK": "角度相減得 ∠ABD = 22°",
          en: "Angle subtraction gives ∠ABD = 22°",
        },
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
          { a: "B", b: "C", tone: "primary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            radius: 24,
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "D",
            tone: "primary",
            radius: 46,
            label: "38°",
            labelOffset: [2, 0],
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 58,
            doubleArc: true,
            label: "22°",
            labelOffset: [4, -2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "角度相減", en: "Angle subtraction" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 58,
            doubleArc: true,
            label: "22°",
            labelOffset: [4, -2],
          },
        ],
      },
    },
    {
      id: "f3-sas-cong",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle ABD$ 與 $\\triangle CAE$ 中，$AB = CA$、$\\angle BAD = \\angle ACE = 60^{\\circ}$ 且 $AD = CE$，故兩三角形全等！",
        en: "Step 3: In $\\triangle ABD$ and $\\triangle CAE$, $AB = CA$, $\\angle BAD = \\angle ACE = 60^{\\circ}$, and $AD = CE$, proving congruence!",
      },
      formula: {
        "zh-HK": "$AB = CA,\\quad AD = CE$\n$\\angle BAD = \\angle ACE = 60^{\\circ}$\n$\\implies \\triangle ABD \\cong \\triangle CAE\\;(\\text{SAS})$",
        en: "$AB = CA,\\quad AD = CE$\n$\\angle BAD = \\angle ACE = 60^{\\circ}$\n$\\implies \\triangle ABD \\cong \\triangle CAE\\;(\\text{SAS})$",
      },
      highlight: {
        id: "h-f3-sas-cong",
        caption: {
          "zh-HK": "由 SAS 證明 △ABD ≅ △CAE",
          en: "Prove △ABD ≅ △CAE by SAS",
        },
        polygons: [
          { points: ["A", "B", "D"], tone: "primary" },
          { points: ["C", "A", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 2 },
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
          { a: "B", b: "D", tone: "primary" },
          { a: "C", b: "A", tone: "derived", tickCount: 2 },
          { a: "C", b: "E", tone: "derived", tickCount: 1 },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "B",
            arm2: "D",
            tone: "primary",
            radius: 34,
            label: "60°",
            labelOffset: [0, 0],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            radius: 38,
            label: "60°",
            labelOffset: [0, 0],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形 (SAS)",
          en: "SAS",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-corr-cae",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由 $\\triangle ABD \\cong \\triangle CAE$ 的對應角相等，將 $22^{\\circ}$ 從 $\\angle ABD$ 傳到 $\\angle CAE$！",
        en: "Step 4: By corresponding angles of $\\triangle ABD \\cong \\triangle CAE$, transfer $22^{\\circ}$ from $\\angle ABD$ to $\\angle CAE$!",
      },
      formula: {
        "zh-HK": "$\\triangle ABD \\cong \\triangle CAE$\n$\\implies \\angle CAE = \\angle ABD = 22^{\\circ}$",
        en: "$\\triangle ABD \\cong \\triangle CAE$\n$\\implies \\angle CAE = \\angle ABD = 22^{\\circ}$",
      },
      highlight: {
        id: "h-f4-corr-cae",
        caption: {
          "zh-HK": "全等三角形對應角得 ∠CAE = 22°",
          en: "Corresponding angles give ∠CAE = 22°",
        },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary" },
          { points: ["C", "A", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "D", tone: "secondary" },
          { a: "A", b: "D", tone: "secondary" },
          { a: "C", b: "A", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "secondary",
            radius: 58,
            doubleArc: true,
            label: "22°",
            labelOffset: [4, -2],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 60,
            doubleArc: true,
            label: "22°",
            labelOffset: [0, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "D",
              radius: 58,
              offset: [18, -14],
            },
            to: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "E",
              radius: 60,
              offset: [-18, 12],
            },
            tone: "derived",
            curve: -34,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "全等三角形對應角",
          en: "corr. ∠s, ≅ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            radius: 60,
            doubleArc: true,
            label: "22°",
            labelOffset: [0, 0],
          },
        ],
      },
    },
    {
      id: "f5-final-aeb",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在 $\\triangle ACE$ 內用三角形外角定理，將 $22^{\\circ}$ 與 $60^{\\circ}$ 相加即得目標角 $\\angle AEB$！（選 D）",
        en: "Step 5: By the exterior angle of $\\triangle ACE$, add $22^{\\circ}$ and $60^{\\circ}$ to get target $\\angle AEB$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\angle AEB = \\angle CAE + \\angle ACE = 22^{\\circ} + 60^{\\circ} = 82^{\\circ}$",
        en: "$\\angle AEB = \\angle CAE + \\angle ACE = 22^{\\circ} + 60^{\\circ} = 82^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final-aeb",
        caption: {
          "zh-HK": "得出所求角 ∠AEB = 82°",
          en: "Final answer ∠AEB = 82°",
        },
        polygons: [{ points: ["A", "C", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "C", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "target" },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            radius: 60,
            doubleArc: true,
            label: "22°",
            labelOffset: [0, 0],
          },
          {
            vertex: "C",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            radius: 38,
            label: "60°",
            labelOffset: [0, 0],
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 34,
            label: "82°",
            labelOffset: [-2, 0],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "A",
              arm1: "C",
              arm2: "E",
              radius: 60,
              offset: [-14, 22],
            },
            to: {
              kind: "angle",
              vertex: "E",
              arm1: "A",
              arm2: "B",
              radius: 34,
              offset: [-8, -16],
            },
            tone: "derived",
            curve: 32,
          },
          {
            from: {
              kind: "angle",
              vertex: "C",
              arm1: "A",
              arm2: "E",
              radius: 38,
              offset: [-18, -10],
            },
            to: {
              kind: "angle",
              vertex: "E",
              arm1: "A",
              arm2: "B",
              radius: 34,
              offset: [16, -12],
            },
            tone: "derived",
            curve: 32,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
      ],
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
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "target",
            radius: 34,
            label: "82°",
            labelOffset: [-2, 0],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "外角轉化", en: "Exterior Angle" },
      text: {
        "zh-HK": "鎖定目標 $\\angle AEB$ 為 $\\triangle ACE$ 的外角，等於 $\\angle CAE + \\angle ACE$（只需先求 $\\angle CAE$）",
        en: "Target $\\angle AEB$ is an exterior angle of $\\triangle ACE$, equal to $\\angle CAE + \\angle ACE$ (so we only need $\\angle CAE$)",
      },
    },
    {
      badge: { zh: "SAS 全等", en: "SAS Congruence" },
      text: {
        "zh-HK": "利用等邊 $\\triangle ABC$ 與 $AD = CE$ 證出 $\\triangle ABD \\cong \\triangle CAE\\;(\\text{SAS})$，把 $\\angle CAE$ 連回已知旁的 $\\angle ABD$",
        en: "Use equilateral $\\triangle ABC$ and $AD = CE$ to prove $\\triangle ABD \\cong \\triangle CAE\\;(\\text{SAS})$, linking $\\angle CAE$ to $\\angle ABD$ beside $38^{\\circ}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "等邊三角形配上等長截段（$AD = CE$）是 DSE 經典旋轉全等結構：先以 SAS 證 $\\triangle ABD \\cong \\triangle CAE$，將 $\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$ 搬去 $\\angle CAE$，最後由 $\\triangle ACE$ 外角 $22^{\\circ} + 60^{\\circ} = 82^{\\circ}$ 一步得出答案 D！",
    en: "An equilateral triangle with equal cut segments ($AD = CE$) is a classic HKDSE rotational congruence pattern: prove $\\triangle ABD \\cong \\triangle CAE$ (SAS), transfer $\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$ to $\\angle CAE$, and apply the exterior angle of $\\triangle ACE$ to get $22^{\\circ} + 60^{\\circ} = 82^{\\circ}$ (Ans: D)!",
  },
};
