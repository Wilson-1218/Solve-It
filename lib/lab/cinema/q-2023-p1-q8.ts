import type { LabPrototype } from "../types.ts";

export const Q_2023_P1_Q8: LabPrototype = {
  id: "dse-2023-p1-q8",
  questionId: "dse-2023-p1-q8",
  wave: 15,
  topicIds: ["jr-19", "jr-22", "jr-25"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一相似與直角 · 倒推拆解",
    en: "Paper 1 Similarity · Plan Backwards",
  },
  title: {
    "zh-HK": "2023 P1 Q8 · 平行線蝴蝶結 · 相似與直角判斷",
    en: "2023 P1 Q8 · Parallel Bow-Tie · Similarity & Right-Angle Test",
  },
  topicTag: {
    "zh-HK": "jr-19 / jr-22 / jr-25 平行線、相似三角形與畢氏定理",
    en: "jr-19 / jr-22 / jr-25 Parallel Lines, Similar Triangles & Pythagoras' Theorem",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖 2 中，", en: "In Figure 2, " },
    },
    {
      text: {
        "zh-HK": "$AB$ 與 $CD$ 相交於點 $E$",
        en: "$AB$ and $CD$ intersect at the point $E$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: { "zh-HK": "$AC \\parallel DB$", en: "$AC \\parallel DB$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "證明 $\\triangle ACE \\sim \\triangle BDE$",
        en: "Prove that $\\triangle ACE \\sim \\triangle BDE$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 設 ", en: ". (b) Suppose that " },
    },
    {
      text: { "zh-HK": "$AB = 20\\,\\mathrm{cm}$", en: "$AB = 20\\,\\mathrm{cm}$" },
      givenId: "g-ab",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$AC = 10\\,\\mathrm{cm}$", en: "$AC = 10\\,\\mathrm{cm}$" },
      givenId: "g-ac",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$BD = 15\\,\\mathrm{cm}$", en: "$BD = 15\\,\\mathrm{cm}$" },
      givenId: "g-bd",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$CE = 7\\,\\mathrm{cm}$", en: "$CE = 7\\,\\mathrm{cm}$" },
      givenId: "g-ce",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$\\triangle BDE$ 是否為直角三角形？",
        en: "Is $\\triangle BDE$ a right-angled triangle?",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "試解釋你的答案。", en: " Explain your answer." },
    },
  ],
  givenHighlights: {
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "已知直線 AB 與 CD 相交於點 E",
        en: "Given lines AB and CD intersect at E",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "C", b: "D", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行線 AC // DB",
        en: "Given parallel lines AC // DB",
      },
      segments: [
        { a: "A", b: "C", tone: "primary", parallelCount: 1 },
        { a: "B", b: "D", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-ab": {
      id: "g-ab",
      caption: {
        "zh-HK": "(b) 已知 AB = 20 cm",
        en: "(b) Given AB = 20 cm",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", label: "20 cm", labelOffset: [74, -4] },
      ],
    },
    "g-ac": {
      id: "g-ac",
      caption: {
        "zh-HK": "(b) 已知 AC = 10 cm",
        en: "(b) Given AC = 10 cm",
      },
      segments: [
        { a: "A", b: "C", tone: "primary", label: "10 cm", labelOffset: [0, -24] },
      ],
    },
    "g-bd": {
      id: "g-bd",
      caption: {
        "zh-HK": "(b) 已知 BD = 15 cm",
        en: "(b) Given BD = 15 cm",
      },
      segments: [
        { a: "B", b: "D", tone: "primary", label: "15 cm", labelOffset: [16, 26] },
      ],
    },
    "g-ce": {
      id: "g-ce",
      caption: {
        "zh-HK": "(b) 已知 CE = 7 cm",
        en: "(b) Given CE = 7 cm",
      },
      segments: [
        { a: "C", b: "E", tone: "primary", label: "7 cm", labelOffset: [36, 4] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bde",
    caption: {
      "zh-HK": "(a) 證明 △ACE ~ △BDE；(b) 判斷 △BDE 是否直角三角形",
      en: "(a) Prove △ACE ~ △BDE; (b) Judge whether △BDE is right-angled",
    },
    polygons: [{ points: ["B", "D", "E"], tone: "target" }],
  },
  targetLabel: {
    "zh-HK": "(a) $\\triangle ACE \\sim \\triangle BDE$｜(b) 直角 $\\triangle$？",
    en: "(a) $\\triangle ACE \\sim \\triangle BDE$ | (b) Right $\\triangle$?",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed numbers!) ──
    {
      id: "s1-spot-bowtie",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：相交線 $AB$、$CD$ 夾出「蝴蝶結」形的 $\\triangle ACE$ 與 $\\triangle BDE$，配已知 $AC \\parallel DB$，正適合找等角證相似！",
        en: "Start with (a): intersecting lines $AB$ and $CD$ form bow-tie triangles $\\triangle ACE$ and $\\triangle BDE$ with $AC \\parallel DB$ — look for equal angles!",
      },
      formula: {
        "zh-HK": "$AC \\parallel DB \\quad (\\triangle ACE,\\; \\triangle BDE)$",
        en: "$AC \\parallel DB \\quad (\\triangle ACE,\\; \\triangle BDE)$",
      },
      highlight: {
        id: "h-s1-spot-bowtie",
        caption: {
          "zh-HK": "鎖定平行線 AC // DB 與蝴蝶結三角形 △ACE、△BDE",
          en: "Spot parallel lines AC // DB and bow-tie △ACE, △BDE",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", parallelCount: 1 },
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
          { a: "A", b: "B", tone: "secondary" },
          { a: "C", b: "D", tone: "secondary" },
        ],
        points: [{ id: "E", tone: "primary" }],
      },
      callout: {
        custom: { "zh-HK": "鎖定蝴蝶結三角形", en: "Spot bow-tie △s" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "C", tone: "primary", strokeHidden: true, parallelCount: 1 },
          { a: "B", b: "D", tone: "primary", strokeHidden: true, parallelCount: 1 },
        ],
      },
    },
    {
      id: "s2-checkpoint-alt-angles",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "要證兩三角形相似，先看 $AC \\parallel DB$ 與截線 $AB$ 夾出的 $\\angle CAE$ 與 $\\angle DBE$！",
        en: "Compare $\\angle CAE$ and $\\angle DBE$ across parallel $AC // DB$.",
      },
      highlight: {
        id: "h-s2-checkpoint-alt-angles",
        caption: {
          "zh-HK": "觀察平行線 AC // DB 與截線 AB 夾出的 ∠CAE 與 ∠DBE",
          en: "Inspect ∠CAE and ∠DBE formed by AC // DB and transversal AB",
        },
        segments: [
          { a: "A", b: "C", tone: "primary", parallelCount: 1 },
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
          { a: "A", b: "B", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "target", radius: 56, label: "?" },
          { vertex: "B", arm1: "D", arm2: "E", tone: "target", radius: 56, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "觀察平行線等角", en: "Check parallel ∠s" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2023-p1-q8-alt-angles",
        prompt: {
          "zh-HK": "動動腦：憑哪條平行線性質得兩角相等？",
          en: "Why is $\\angle CAE = \\angle DBE$?",
        },
        options: [
          {
            id: "opt-corr",
            label: {
              "zh-HK": "平行線同位角相等",
              en: "Corresponding angles",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角在截線 $AB$ 兩側，並非同在平行線同側。",
              en: "They lie on opposite sides of $AB$, not the same side.",
            },
          },
          {
            id: "opt-int",
            label: {
              "zh-HK": "平行線同旁內角互補",
              en: "Interior angles sum to 180°",
            },
            correct: false,
            hint: {
              "zh-HK": "同旁內角在截線同側且相加為 $180^{\\circ}$，與圖中位置不符。",
              en: "Interior angles lie on the same side of $AB$.",
            },
          },
          {
            id: "opt-alt",
            label: {
              "zh-HK": "平行線內錯角相等",
              en: "Alternate angles",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！$AC \\parallel DB$ 與截線 $AB$ 呈 Z 字，得兩角相等。",
              en: "Correct! $AC // DB$ with $AB$ gives equal angles.",
            },
          },
        ],
      },
    },
    {
      id: "s3-plan-part-b",
      phase: "setup",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "再預覽 (b)：證完相似後，用已知 $AC = 10\\,\\mathrm{cm}$ 與 $BD = 15\\,\\mathrm{cm}$ 的比例求 $BE$ 及 $DE$，湊齊 $\\triangle BDE$ 三邊即可檢驗是否直角！",
        en: "Preview (b): once similarity is proved, use the ratio of $AC = 10\\,\\mathrm{cm}$ to $BD = 15\\,\\mathrm{cm}$ to find $BE$ and $DE$, then test if $\\triangle BDE$ is right-angled!",
      },
      formula: {
        "zh-HK": "$DE^2 + BE^2 \\overset{?}{=} BD^2 \\implies \\triangle BDE\\;\\text{直角？}$",
        en: "$DE^2 + BE^2 \\overset{?}{=} BD^2 \\implies \\triangle BDE\\;\\text{right-angled?}$",
      },
      highlight: {
        id: "h-s3-plan-part-b",
        caption: {
          "zh-HK": "利用已知 AC = 10、BD = 15、CE = 7 與 AB = 20 求 BE、DE 再驗直角",
          en: "Use given AC = 10, BD = 15, CE = 7 and AB = 20 to find BE, DE and test 90°",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", parallelCount: 1, label: "10 cm", labelOffset: [0, -24] },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, label: "15 cm", labelOffset: [16, 26] },
          { a: "C", b: "E", tone: "primary", label: "7 cm", labelOffset: [36, 4] },
          { a: "A", b: "E", tone: "secondary" },
          { a: "B", b: "E", tone: "target", label: "?", labelOffset: [18, -28] },
          { a: "D", b: "E", tone: "target", label: "?", labelOffset: [-48, -6] },
        ],
      },
      callout: {
        custom: { "zh-HK": "湊齊三邊驗直角", en: "Find 3 sides, test 90°" },
        tone: "target",
      },
    },

    // ── Part 2: Forward Proofs & Calculations (1 step = 1 theorem) ───────────
    {
      id: "f1-alt-angles",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：由已知 $AC \\parallel DB$，分別沿截線 $AB$ 與 $CD$ 取內錯角，得 $\\angle CAE = \\angle DBE$ 及 $\\angle ACE = \\angle BDE$！",
        en: "Step 1 ((a)): Since $AC \\parallel DB$, alternate angles along transversals $AB$ and $CD$ give $\\angle CAE = \\angle DBE$ and $\\angle ACE = \\angle BDE$!",
      },
      formula: {
        "zh-HK": "$\\angle CAE = \\angle DBE \\quad \\text{及} \\quad \\angle ACE = \\angle BDE$",
        en: "$\\angle CAE = \\angle DBE \\quad \\text{and} \\quad \\angle ACE = \\angle BDE$",
      },
      highlight: {
        id: "h-f1-alt-angles",
        caption: {
          "zh-HK": "由 AC // DB 得兩組內錯角：∠CAE = ∠DBE 與 ∠ACE = ∠BDE",
          en: "AC // DB gives two alternate-angle pairs: ∠CAE = ∠DBE and ∠ACE = ∠BDE",
        },
        segments: [
          { a: "A", b: "C", tone: "primary", parallelCount: 1 },
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
          { a: "A", b: "B", tone: "derived" },
          { a: "C", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "derived", radius: 56 },
          { vertex: "B", arm1: "D", arm2: "E", tone: "derived", radius: 56 },
          { vertex: "C", arm1: "A", arm2: "E", tone: "secondary", radius: 36, doubleArc: true },
          { vertex: "D", arm1: "B", arm2: "E", tone: "secondary", radius: 36, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線內錯角",
          en: "alt. ∠s, // lines",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-vert-opp",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：直線 $AB$ 與 $CD$ 相交於點 $E$，由對頂角相等得第三組對應角 $\\angle AEC = \\angle BED$！",
        en: "Step 2 ((a)): Straight lines $AB$ and $CD$ intersect at $E$, giving the third pair of equal angles $\\angle AEC = \\angle BED$!",
      },
      formula: {
        "zh-HK": "$\\angle AEC = \\angle BED$",
        en: "$\\angle AEC = \\angle BED$",
      },
      highlight: {
        id: "h-f2-vert-opp",
        caption: {
          "zh-HK": "相交直線 AB 與 CD 構成對頂角 ∠AEC = ∠BED",
          en: "Intersecting lines AB and CD form vertically opposite ∠AEC = ∠BED",
        },
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
        ],
        points: [{ id: "E", tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "A", arm2: "C", tone: "derived", radius: 22 },
          { vertex: "E", arm1: "B", arm2: "D", tone: "derived", radius: 22 },
        ],
      },
      callout: {
        theorem: {
          zh: "對頂角",
          en: "vert. opp. ∠s",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-similar-aaa",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（(a)）：三組對應角全數相等，故 $\\triangle ACE \\sim \\triangle BDE$（頂點順序 $A \\leftrightarrow B$、$C \\leftrightarrow D$、$E \\leftrightarrow E$），(a) 證畢！",
        en: "Step 3 ((a)): All three corresponding angle pairs match, proving $\\triangle ACE \\sim \\triangle BDE$ ($A \\leftrightarrow B$, $C \\leftrightarrow D$, $E \\leftrightarrow E$)! Part (a) done!",
      },
      formula: {
        "zh-HK":
          "$\\angle CAE = \\angle DBE,\\; \\angle ACE = \\angle BDE$\n$\\angle AEC = \\angle BED$\n$\\implies \\triangle ACE \\sim \\triangle BDE\\;(\\text{AAA})$",
        en: "$\\angle CAE = \\angle DBE,\\; \\angle ACE = \\angle BDE$\n$\\angle AEC = \\angle BED$\n$\\implies \\triangle ACE \\sim \\triangle BDE\\;(\\text{AAA})$",
      },
      highlight: {
        id: "h-f3-similar-aaa",
        caption: {
          "zh-HK": "三組對應角相等，證得 △ACE ~ △BDE (AAA)",
          en: "Three pairs of equal angles establish △ACE ~ △BDE (AAA)",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "derived", label: "△ACE", labelOffset: [-10, -2] },
          { points: ["B", "D", "E"], tone: "secondary", label: "△BDE", labelOffset: [10, 6] },
        ],
        segments: [
          { a: "A", b: "C", tone: "derived", parallelCount: 1 },
          { a: "C", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
          { a: "B", b: "D", tone: "secondary", parallelCount: 1 },
          { a: "D", b: "E", tone: "secondary" },
          { a: "B", b: "E", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "derived", radius: 56 },
          { vertex: "B", arm1: "D", arm2: "E", tone: "derived", radius: 56 },
          { vertex: "C", arm1: "A", arm2: "E", tone: "secondary", radius: 36, doubleArc: true },
          { vertex: "D", arm1: "B", arm2: "E", tone: "secondary", radius: 36, doubleArc: true },
          { vertex: "E", arm1: "A", arm2: "C", tone: "primary", radius: 22 },
          { vertex: "E", arm1: "B", arm2: "D", tone: "primary", radius: 22 },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形 (AAA)",
          en: "AAA",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-find-be",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 4 步（(b)）：由相似對應邊得 $AE : BE = AC : BD = 10 : 15 = 2 : 3$，把 $AB = 20\\,\\mathrm{cm}$ 按 $2 : 3$ 分配，即得 $BE = 12\\,\\mathrm{cm}$（$AE = 8\\,\\mathrm{cm}$）！",
        en: "Step 4 ((b)): By corresponding sides, $AE : BE = AC : BD = 10 : 15 = 2 : 3$; splitting $AB = 20\\,\\mathrm{cm}$ in $2 : 3$ yields $BE = 12\\,\\mathrm{cm}$ ($AE = 8\\,\\mathrm{cm}$)!",
      },
      formula: {
        "zh-HK":
          "$\\dfrac{AE}{BE} = \\dfrac{AC}{BD} = \\dfrac{10}{15} = \\dfrac{2}{3}$\n$\\implies BE = 20 \\times \\dfrac{3}{2+3} = 12\\,\\mathrm{cm}$",
        en: "$\\dfrac{AE}{BE} = \\dfrac{AC}{BD} = \\dfrac{10}{15} = \\dfrac{2}{3}$\n$\\implies BE = 20 \\times \\dfrac{3}{2+3} = 12\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f4-find-be",
        caption: {
          "zh-HK": "按 AE : BE = AC : BD = 2 : 3 分割 AB = 20 cm，得 BE = 12 cm",
          en: "Split AB = 20 cm in ratio AE : BE = AC : BD = 2 : 3 to get BE = 12 cm",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", parallelCount: 1, label: "10 cm", labelOffset: [0, -24] },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, label: "15 cm", labelOffset: [16, 26] },
          { a: "C", b: "E", tone: "secondary" },
          { a: "D", b: "E", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary", label: "8 cm", labelOffset: [-18, 28] },
          { a: "B", b: "E", tone: "derived", label: "12 cm", labelOffset: [18, -28] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "E" },
            to: { kind: "segment", a: "B", b: "E" },
            tone: "derived",
            curve: 115,
            label: "2 : 3",
            labelOffset: [16, 12],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "C", tone: "primary", strokeHidden: true, label: "10 cm", labelOffset: [0, -24] },
          { a: "B", b: "D", tone: "primary", strokeHidden: true, label: "15 cm", labelOffset: [16, 26] },
          { a: "B", b: "E", tone: "derived", strokeHidden: true, label: "12 cm", labelOffset: [18, -28] },
        ],
      },
    },
    {
      id: "f5-find-de",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：再由對應邊倍率 $\\dfrac{DE}{CE} = \\dfrac{BD}{AC} = \\dfrac{15}{10} = \\dfrac{3}{2}$，把已知 $CE = 7\\,\\mathrm{cm}$ 乘以 $\\dfrac{3}{2}$，算得 $DE = 10.5\\,\\mathrm{cm}$！",
        en: "Step 5 ((b)): Using corresponding side scale $\\dfrac{DE}{CE} = \\dfrac{BD}{AC} = \\dfrac{15}{10} = \\dfrac{3}{2}$, scaling $CE = 7\\,\\mathrm{cm}$ by $\\dfrac{3}{2}$ gives $DE = 10.5\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK":
          "$\\dfrac{DE}{CE} = \\dfrac{BD}{AC} = \\dfrac{15}{10} = \\dfrac{3}{2}$\n$\\implies DE = 7 \\times \\dfrac{3}{2} = 10.5\\,\\mathrm{cm}$",
        en: "$\\dfrac{DE}{CE} = \\dfrac{BD}{AC} = \\dfrac{15}{10} = \\dfrac{3}{2}$\n$\\implies DE = 7 \\times \\dfrac{3}{2} = 10.5\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f5-find-de",
        caption: {
          "zh-HK": "對應邊縮放倍率 × 3/2：CE(7 cm) → DE(10.5 cm)",
          en: "Corresponding side scale × 3/2: CE(7 cm) → DE(10.5 cm)",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", parallelCount: 1, label: "10 cm", labelOffset: [0, -24] },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, label: "15 cm", labelOffset: [16, 26] },
          { a: "A", b: "E", tone: "secondary" },
          { a: "B", b: "E", tone: "secondary" },
          { a: "C", b: "E", tone: "primary", label: "7 cm", labelOffset: [36, 4] },
          { a: "D", b: "E", tone: "derived", label: "10.5 cm", labelOffset: [-48, -6] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "C", b: "E" },
            to: { kind: "segment", a: "D", b: "E" },
            tone: "derived",
            curve: -135,
            label: "× 3/2",
            labelOffset: [16, 24],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "7 cm", labelOffset: [36, 4] },
          { a: "D", b: "E", tone: "derived", strokeHidden: true, label: "10.5 cm", labelOffset: [-48, -6] },
        ],
      },
    },
    {
      id: "f6-pyth-check",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 6 步（(b)）：$\\triangle BDE$ 三邊為 $10.5$、$12$ 與最長邊 $15\\,\\mathrm{cm}$。算得 $DE^2 + BE^2 = 10.5^2 + 12^2 = 254.25$，而最長邊 $BD^2 = 15^2 = 225$！",
        en: "Step 6 ((b)): The sides of $\\triangle BDE$ are $10.5$, $12$, and longest side $15\\,\\mathrm{cm}$. Compute $DE^2 + BE^2 = 10.5^2 + 12^2 = 254.25$, while $BD^2 = 15^2 = 225$!",
      },
      formula: {
        "zh-HK": "$DE^2 + BE^2 = 10.5^2 + 12^2 = 254.25$\n$BD^2 = 15^2 = 225$",
        en: "$DE^2 + BE^2 = 10.5^2 + 12^2 = 254.25$\n$BD^2 = 15^2 = 225$",
      },
      highlight: {
        id: "h-f6-pyth-check",
        caption: {
          "zh-HK": "在 △BDE 中檢驗兩短邊平方和 10.5² + 12² = 254.25 與 15² = 225",
          en: "Test sum of squares in △BDE: 10.5² + 12² = 254.25 vs 15² = 225",
        },
        polygons: [{ points: ["B", "D", "E"], tone: "derived" }],
        segments: [
          { a: "D", b: "E", tone: "derived", label: "10.5 cm", labelOffset: [-48, -6] },
          { a: "B", b: "E", tone: "derived", label: "12 cm", labelOffset: [18, -28] },
          { a: "B", b: "D", tone: "primary", label: "15 cm", labelOffset: [16, 26] },
        ],
      },
      callout: {
        custom: { "zh-HK": "檢驗兩短邊平方和", en: "Test sum of squares" },
        tone: "derived",
      },
    },
    {
      id: "f7-verdict",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 7 步（(b)）：平方和 $254.25 \\neq 225$，不符畢氏定理，故 $\\triangle BDE$ 非直角三角形（否）！",
        en: "Step 7 ((b)): Since $254.25 \\neq 225$, $\\triangle BDE$ is not right-angled (No)!",
      },
      formula: {
        "zh-HK": "$DE^2 + BE^2 = 254.25 \\neq 225 = BD^2$\n$\\implies \\triangle BDE\\;\\text{不是直角三角形}$",
        en: "$DE^2 + BE^2 = 254.25 \\neq 225 = BD^2$\n$\\implies \\triangle BDE\\;\\text{is not right-angled}$",
      },
      highlight: {
        id: "h-f7-verdict",
        caption: {
          "zh-HK": "平方和不等於最長邊平方，故 △BDE 不是直角三角形（否）",
          en: "Sum of squares ≠ square of longest side, so △BDE is not right-angled (No)",
        },
        polygons: [{ points: ["B", "D", "E"], tone: "target" }],
        segments: [
          { a: "D", b: "E", tone: "target", label: "10.5 cm", labelOffset: [-48, -6] },
          { a: "B", b: "E", tone: "target", label: "12 cm", labelOffset: [18, -28] },
          { a: "B", b: "D", tone: "target", label: "15 cm", labelOffset: [16, 26] },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "B",
            arm2: "D",
            tone: "target",
            radius: 24,
            label: "≠ 90°",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 蝴蝶結相似", en: "(a) Bow-tie Similarity" },
      text: {
        "zh-HK": "已知 $AC \\parallel DB$ 與相交線 $AB$、$CD$，用平行線內錯角及對頂角配齊三對等角，即證 $\\triangle ACE \\sim \\triangle BDE$（AAA）",
        en: "Given $AC \\parallel DB$ and intersecting lines $AB$, $CD$, alternate angles and vertically opposite angles yield three equal angle pairs, proving $\\triangle ACE \\sim \\triangle BDE$ (AAA)",
      },
    },
    {
      badge: { zh: "(b) 邊比與直角檢驗", en: "(b) Side Ratios & Right-Angle Test" },
      text: {
        "zh-HK": "由對應邊比 $AC : BD = 10 : 15 = 2 : 3$ 算出 $BE = 12\\,\\mathrm{cm}$ 與 $DE = 10.5\\,\\mathrm{cm}$，再比較 $DE^2 + BE^2$ 與最長邊 $BD^2$ 判斷是否直角三角形",
        en: "Use $AC : BD = 10 : 15 = 2 : 3$ to find $BE = 12\\,\\mathrm{cm}$ and $DE = 10.5\\,\\mathrm{cm}$, then compare $DE^2 + BE^2$ against longest side $BD^2$ to test for a right angle",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle ACE \\sim \\triangle BDE\\;(\\mathrm{AAA})$",
        en: "$\\triangle ACE \\sim \\triangle BDE\\;(\\mathrm{AAA})$",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "否；$DE^2 + BE^2 = 254.25 \\neq 225 = BD^2$",
        en: "No; $DE^2 + BE^2 = 254.25 \\neq 225 = BD^2$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見到「一組平行線＋兩條相交線」的蝴蝶結圖形，先用平行線內錯角配對頂角秒證 $\\triangle ACE \\sim \\triangle BDE$（AAA）！到 (b) 判斷 $\\triangle BDE$ 是否直角三角形時，按 $AC : BD = 2 : 3$ 分割 $AB = 20\\,\\mathrm{cm}$ 得 $BE = 12\\,\\mathrm{cm}$、縮放 $CE = 7\\,\\mathrm{cm}$ 得 $DE = 10.5\\,\\mathrm{cm}$，驗證 $10.5^2 + 12^2 = 254.25 \\neq 225 = 15^2$ 即表態「否」（亦可直接檢驗相似的 $\\triangle ACE$：$7^2 + 8^2 = 113 \\neq 100 = 10^2$，結論完全一致）！",
    en: "Whenever parallel lines meet two intersecting lines in a bow-tie, alternate angles plus vertically opposite angles prove $\\triangle ACE \\sim \\triangle BDE$ (AAA)! In (b), use $AC : BD = 2 : 3$ to split $AB = 20\\,\\mathrm{cm}$ into $BE = 12\\,\\mathrm{cm}$ and scale $CE = 7\\,\\mathrm{cm}$ to $DE = 10.5\\,\\mathrm{cm}$; since $10.5^2 + 12^2 = 254.25 \\neq 225 = 15^2$, conclude No (checking similar $\\triangle ACE$ via $7^2 + 8^2 = 113 \\neq 100 = 10^2$ gives the exact same result)!",
  },
};
