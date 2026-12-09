import type { LabPrototype } from "../types.ts";

export const Q_2026_P1_Q8: LabPrototype = {
  id: "dse-2026-p1-q8",
  questionId: "dse-2026-p1-q8",
  wave: 16,
  topicIds: ["jr-19"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一相似與全等 · 倒推找路",
    en: "Paper 1 Similarity & Congruence · Plan Backwards",
  },
  title: {
    "zh-HK": "2026 P1 Q8 · 相似求邊與全等證明 · 平行線延線",
    en: "2026 P1 Q8 · Similarity & Congruence · Parallel Extensions",
  },
  topicTag: {
    "zh-HK": "jr-19 相似與全等三角形",
    en: "jr-19 Similar & Congruent Triangles",
  },
  stemSegments: [
    {
      text: {
        "zh-HK": "圖 1 中，$D$ 在 $AB$ 上，$E$、$F$ 分別在 $CB$、$CD$ 的延線上，使 ",
        en: "In Fig. 1, $D$ lies on $AB$, and $E, F$ lie on $CB, CD$ produced with ",
      },
    },
    {
      text: { "zh-HK": "$BD \\parallel EF$", en: "$BD \\parallel EF$" },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$BC = EF$", en: "$BC = EF$" },
      givenId: "g-eq-sides",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". Given " },
    },
    {
      text: { "zh-HK": "$BD = 8\\,\\mathrm{cm}$", en: "$BD = 8\\,\\mathrm{cm}$" },
      givenId: "g-bd",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$BE = 6\\,\\mathrm{cm}$", en: "$BE = 6\\,\\mathrm{cm}$" },
      givenId: "g-be",
    },
    {
      text: {
        "zh-HK": "。(a) 藉考慮相似三角形，",
        en: ". (a) By considering similar triangles, ",
      },
    },
    {
      text: {
        "zh-HK": "求 $BC$ 的長度",
        en: "find the length of $BC$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 設 ", en: ". (b) Suppose " },
    },
    {
      text: { "zh-HK": "$AD = 10\\,\\mathrm{cm}$", en: "$AD = 10\\,\\mathrm{cm}$" },
      givenId: "g-ad",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "證明 $\\triangle ABC \\cong \\triangle CEF$",
        en: "Prove that $\\triangle ABC \\cong \\triangle CEF$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行線 BD // EF",
        en: "Given parallel lines BD // EF",
      },
      segments: [
        { a: "B", b: "D", tone: "primary", parallelCount: 1 },
        { a: "E", b: "F", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-eq-sides": {
      id: "g-eq-sides",
      caption: {
        "zh-HK": "已知等邊 BC = EF",
        en: "Given equal sides BC = EF",
      },
      segments: [
        { a: "B", b: "C", tone: "primary", tickCount: 1 },
        { a: "E", b: "F", tone: "primary", tickCount: 1 },
      ],
    },
    "g-bd": {
      id: "g-bd",
      caption: {
        "zh-HK": "已知 BD = 8 cm",
        en: "Given BD = 8 cm",
      },
      segments: [
        { a: "B", b: "D", tone: "primary", label: "8 cm", labelOffset: [38, -14] },
      ],
    },
    "g-be": {
      id: "g-be",
      caption: {
        "zh-HK": "已知 BE = 6 cm",
        en: "Given BE = 6 cm",
      },
      segments: [
        { a: "B", b: "E", tone: "primary", label: "6 cm", labelOffset: [0, 24] },
      ],
    },
    "g-ad": {
      id: "g-ad",
      caption: {
        "zh-HK": "(b) 已知 AD = 10 cm",
        en: "(b) Given AD = 10 cm",
      },
      segments: [
        { a: "A", b: "D", tone: "primary", label: "10 cm", labelOffset: [42, -16] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bc",
    caption: {
      "zh-HK": "(a) 求 BC 長度；(b) 證明 △ABC ≅ △CEF",
      en: "(a) Find length of BC; (b) Prove △ABC ≅ △CEF",
    },
    segments: [
      { a: "B", b: "C", tone: "target", label: "?", labelOffset: [-36, 24] },
    ],
  },
  targetLabel: {
    "zh-HK": "(a) $BC$ ｜ (b) $\\triangle ABC \\cong \\triangle CEF$",
    en: "(a) $BC$ | (b) $\\triangle ABC \\cong \\triangle CEF$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed values!) ──
    {
      id: "s1-spot-similar",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：$BD \\parallel EF$ 在延線 $CE$、$CF$ 之間切出「A 字形」的 $\\triangle BCD$ 與 $\\triangle ECF$，而 $BC = EF$ 正把未知邊連起兩者！",
        en: "Start with (a): $BD \\parallel EF$ cuts nested triangles $\\triangle BCD$ and $\\triangle ECF$ along $CE$ and $CF$, while $BC = EF$ links the unknown side to both!",
      },
      formula: {
        "zh-HK": "$BD \\parallel EF,\\; BC = EF$\n$(\\triangle BCD,\\; \\triangle ECF)$",
        en: "$BD \\parallel EF,\\; BC = EF$\n$(\\triangle BCD,\\; \\triangle ECF)$",
      },
      highlight: {
        id: "h-s1-spot-similar",
        caption: {
          "zh-HK": "鎖定平行線 BD // EF 構成的 A 字形三角形 △BCD 與 △ECF",
          en: "Spot nested A-shape triangles △BCD and △ECF formed by BD // EF",
        },
        polygons: [
          { points: ["E", "C", "F"], tone: "secondary" },
          { points: ["B", "C", "D"], tone: "target" },
        ],
        segments: [
          { a: "C", b: "F", tone: "secondary" },
          { a: "B", b: "E", tone: "primary", label: "6 cm", labelOffset: [0, 24] },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, label: "8 cm", labelOffset: [38, -14] },
          { a: "E", b: "F", tone: "primary", parallelCount: 1, tickCount: 1 },
          { a: "B", b: "C", tone: "target", tickCount: 1, label: "?", labelOffset: [-36, 24] },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定 A 字形相似對", en: "Spot nested A-shape △s" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "D", tone: "primary", strokeHidden: true, parallelCount: 1 },
          { a: "E", b: "F", tone: "primary", strokeHidden: true, parallelCount: 1 },
        ],
      },
    },
    {
      id: "s2-checkpoint-corr-angles",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "要證兩三角形相似，先看 $BD \\parallel EF$ 與底線 $CE$ 夾出的 $\\angle CBD$ 與 $\\angle CEF$！",
        en: "Compare $\\angle CBD$ and $\\angle CEF$ on $BD // EF$.",
      },
      highlight: {
        id: "h-s2-checkpoint-corr-angles",
        caption: {
          "zh-HK": "觀察平行線 BD // EF 與截線 CE 夾出的 ∠CBD 與 ∠CEF",
          en: "Inspect ∠CBD and ∠CEF formed by BD // EF and transversal CE",
        },
        segments: [
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1 },
          { a: "C", b: "E", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "D", tone: "target", radius: 42, label: "?" },
          { vertex: "E", arm1: "C", arm2: "F", tone: "target", radius: 42, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "觀察平行線等角", en: "Check parallel ∠s" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2026-p1-q8-corr-angles",
        prompt: {
          "zh-HK": "動動腦：憑哪條平行線性質得兩角相等？",
          en: "Why is $\\angle CBD = \\angle CEF$?",
        },
        options: [
          {
            id: "opt-alt",
            label: {
              "zh-HK": "平行線內錯角相等",
              en: "Alternate angles",
            },
            correct: false,
            hint: {
              "zh-HK": "兩角都在底線 $CE$ 上方且同向，並非 Z 字兩側。",
              en: "Both face the same side of $CE$, not a Z-shape.",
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
              "zh-HK": "同旁內角夾在兩平行線之間相加為 $180^{\\circ}$。",
              en: "Interior angles face each other inside the parallels.",
            },
          },
          {
            id: "opt-corr",
            label: {
              "zh-HK": "平行線同位角相等",
              en: "Corresponding angles",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！$BD // EF$ 沿底線 $CE$ 呈 F 字，兩角相等。",
              en: "Correct! $BD // EF$ along $CE$ forms an F-shape.",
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
        "zh-HK": "再預覽 (b)：求出 $BC$ 後即可比較 $AB = AD + BD$ 與 $CE = BC + BE$，再配 $BC = EF$ 及夾角 $\\angle ABC = \\angle CEF$，一舉鎖定全等！",
        en: "Preview (b): once $BC$ is found, compare $AB = AD + BD$ with $CE = BC + BE$, then pair $BC = EF$ and included $\\angle ABC = \\angle CEF$ for congruence!",
      },
      formula: {
        "zh-HK": "$AB \\overset{?}{=} CE,\\; BC = EF$\n$\\angle ABC = \\angle CEF$",
        en: "$AB \\overset{?}{=} CE,\\; BC = EF$\n$\\angle ABC = \\angle CEF$",
      },
      highlight: {
        id: "h-s3-plan-part-b",
        caption: {
          "zh-HK": "預覽 (b) 目標 △ABC 與 △CEF 的兩組對應夾邊及夾角",
          en: "Preview target △ABC and △CEF side pairs and included angles",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "target" },
          { points: ["C", "E", "F"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "C", b: "F", tone: "secondary" },
          { a: "A", b: "D", tone: "primary", label: "10 cm", labelOffset: [42, -16] },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, label: "8 cm", labelOffset: [38, -14] },
          { a: "B", b: "E", tone: "primary", label: "6 cm", labelOffset: [0, 24] },
          { a: "B", b: "C", tone: "target", tickCount: 1, label: "?", labelOffset: [-36, 24] },
          { a: "E", b: "F", tone: "primary", parallelCount: 1, tickCount: 1 },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 42 },
          { vertex: "E", arm1: "C", arm2: "F", tone: "secondary", radius: 42 },
        ],
      },
      callout: {
        custom: { "zh-HK": "預覽夾邊與夾角條件", en: "Preview SAS pairs" },
        tone: "target",
      },
    },

    // ── Part 2: Forward Proofs & Calculations (strictly 1 theorem per frame) ──
    {
      id: "f1-corr-angles",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：由已知 $BD \\parallel EF$，分別沿截線 $CE$ 及 $CF$ 取同位角，得 $\\angle CBD = \\angle CEF$ 及 $\\angle CDB = \\angle CFE$。",
        en: "Step 1 ((a)): Since $BD \\parallel EF$, corresponding angles along transversals $CE$ and $CF$ give $\\angle CBD = \\angle CEF$ and $\\angle CDB = \\angle CFE$.",
      },
      formula: {
        "zh-HK": "$BD \\parallel EF \\implies \\angle CBD = \\angle CEF$\n$\\angle CDB = \\angle CFE$",
        en: "$BD \\parallel EF \\implies \\angle CBD = \\angle CEF$\n$\\angle CDB = \\angle CFE$",
      },
      highlight: {
        id: "h-f1-corr-angles",
        caption: {
          "zh-HK": "由 BD // EF 得兩組同位角：∠CBD = ∠CEF 與 ∠CDB = ∠CFE",
          en: "BD // EF gives two corresponding-angle pairs: ∠CBD = ∠CEF and ∠CDB = ∠CFE",
        },
        segments: [
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1 },
          { a: "C", b: "E", tone: "derived" },
          { a: "C", b: "F", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "D", tone: "derived", radius: 42 },
          { vertex: "E", arm1: "C", arm2: "F", tone: "derived", radius: 42 },
          { vertex: "D", arm1: "C", arm2: "B", tone: "secondary", radius: 34, doubleArc: true },
          { vertex: "F", arm1: "C", arm2: "E", tone: "secondary", radius: 34, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線同位角",
          en: "corr. ∠s, // lines",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-similar-aaa",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：連同公共角 $\\angle BCD = \\angle ECF$，三組對應角全數相等，故 $\\triangle BCD \\sim \\triangle ECF$（AAA）！",
        en: "Step 2 ((a)): Together with common angle $\\angle BCD = \\angle ECF$, all three angle pairs match, proving $\\triangle BCD \\sim \\triangle ECF$ (AAA)!",
      },
      formula: {
        "zh-HK":
          "$\\angle BCD = \\angle ECF,\\; \\angle CBD = \\angle CEF$\n$\\angle CDB = \\angle CFE$\n$\\implies \\triangle BCD \\sim \\triangle ECF\\;(\\text{AAA})$",
        en: "$\\angle BCD = \\angle ECF,\\; \\angle CBD = \\angle CEF$\n$\\angle CDB = \\angle CFE$\n$\\implies \\triangle BCD \\sim \\triangle ECF\\;(\\text{AAA})$",
      },
      highlight: {
        id: "h-f2-similar-aaa",
        caption: {
          "zh-HK": "三組對應角相等，證得 △BCD ~ △ECF (AAA)",
          en: "Three pairs of equal angles establish △BCD ~ △ECF (AAA)",
        },
        polygons: [
          { points: ["E", "C", "F"], tone: "secondary", label: "△ECF", labelOffset: [74, -18] },
          { points: ["B", "C", "D"], tone: "derived", label: "△BCD", labelOffset: [-8, 4] },
        ],
        segments: [
          { a: "C", b: "E", tone: "secondary" },
          { a: "C", b: "F", tone: "secondary" },
          { a: "E", b: "F", tone: "secondary", parallelCount: 1 },
          { a: "B", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "B", b: "D", tone: "derived", parallelCount: 1 },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 54 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "derived", radius: 42 },
          { vertex: "E", arm1: "C", arm2: "F", tone: "derived", radius: 42 },
          { vertex: "D", arm1: "C", arm2: "B", tone: "secondary", radius: 34, doubleArc: true },
          { vertex: "F", arm1: "C", arm2: "E", tone: "secondary", radius: 34, doubleArc: true },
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
      id: "f3-ratio-equation",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（(a)）：設 $BC = x\\,\\mathrm{cm}$，因 $BC = EF$ 得 $EF = x\\,\\mathrm{cm}$，且 $CE = (x + 6)\\,\\mathrm{cm}$；由相似對應邊成比例列出方程！",
        en: "Step 3 ((a)): Let $BC = x\\,\\mathrm{cm}$; since $BC = EF$, $EF = x\\,\\mathrm{cm}$ and $CE = (x + 6)\\,\\mathrm{cm}$. Corresponding sides of similar triangles give the ratio equation!",
      },
      formula: {
        "zh-HK": "$\\dfrac{BC}{CE} = \\dfrac{BD}{EF}$\n$\\implies \\dfrac{x}{x + 6} = \\dfrac{8}{x}$",
        en: "$\\dfrac{BC}{CE} = \\dfrac{BD}{EF}$\n$\\implies \\dfrac{x}{x + 6} = \\dfrac{8}{x}$",
      },
      highlight: {
        id: "h-f3-ratio-equation",
        caption: {
          "zh-HK": "設 BC = EF = x cm，由相似三角形對應邊列式 x / (x + 6) = 8 / x",
          en: "Set BC = EF = x cm; corresponding sides give x / (x + 6) = 8 / x",
        },
        polygons: [
          { points: ["E", "C", "F"], tone: "secondary" },
          { points: ["B", "C", "D"], tone: "derived" },
        ],
        segments: [
          { a: "C", b: "F", tone: "secondary" },
          { a: "C", b: "D", tone: "derived" },
          { a: "B", b: "C", tone: "derived", tickCount: 1, label: "x", labelOffset: [-36, 24] },
          { a: "B", b: "E", tone: "primary", label: "6 cm", labelOffset: [0, 24] },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, label: "8 cm", labelOffset: [38, -14] },
          { a: "E", b: "F", tone: "derived", parallelCount: 1, tickCount: 1, label: "x", labelOffset: [42, -16] },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-solve-bc",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 4 步（(a)）：交叉相乘整理成 $x^2 - 8x - 48 = 0$，因式分解得 $(x - 12)(x + 4) = 0$；捨去負數 $x = -4$，求得 $BC = 12\\,\\mathrm{cm}$，(a) 完成！",
        en: "Step 4 ((a)): Cross-multiplying gives $x^2 - 8x - 48 = 0$, or $(x - 12)(x + 4) = 0$. Rejecting $x = -4$ gives $BC = 12\\,\\mathrm{cm}$ — Part (a) done!",
      },
      formula: {
        "zh-HK": "$x^2 - 8x - 48 = 0$\n$(x - 12)(x + 4) = 0$\n$\\implies BC = 12\\,\\mathrm{cm}\\;(\\text{捨去 } x = -4)$",
        en: "$x^2 - 8x - 48 = 0$\n$(x - 12)(x + 4) = 0$\n$\\implies BC = 12\\,\\mathrm{cm}\\;(x = -4\\;\\text{rejected})$",
      },
      highlight: {
        id: "h-f4-solve-bc",
        caption: {
          "zh-HK": "解二次方程得 BC = EF = 12 cm（捨去負根 -4）",
          en: "Solving the quadratic gives BC = EF = 12 cm (rejecting -4)",
        },
        segments: [
          { a: "B", b: "C", tone: "target", tickCount: 1, label: "12 cm", labelOffset: [-36, 24] },
          { a: "E", b: "F", tone: "derived", parallelCount: 1, tickCount: 1, label: "12 cm", labelOffset: [42, -16] },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, label: "8 cm", labelOffset: [38, -14] },
          { a: "B", b: "E", tone: "primary", label: "6 cm", labelOffset: [0, 24] },
        ],
      },
      callout: {
        custom: { "zh-HK": "解二次方程求 BC", en: "Solve quadratic for BC" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "C", tone: "derived", strokeHidden: true, tickCount: 1, label: "12 cm", labelOffset: [-36, 24] },
          { a: "E", b: "F", tone: "derived", strokeHidden: true, tickCount: 1, label: "12 cm", labelOffset: [42, -16] },
        ],
      },
    },
    {
      id: "f5-compare-ab-ce",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：代入已知 $AD = 10\\,\\mathrm{cm}$，分別算出 $AB = 10 + 8 = 18\\,\\mathrm{cm}$ 及 $CE = 12 + 6 = 18\\,\\mathrm{cm}$，得第一組等邊 $AB = CE$！",
        en: "Step 5 ((b)): With $AD = 10\\,\\mathrm{cm}$, compute $AB = 10 + 8 = 18\\,\\mathrm{cm}$ and $CE = 12 + 6 = 18\\,\\mathrm{cm}$, giving the first equal side pair $AB = CE$!",
      },
      formula: {
        "zh-HK": "$AB = 10 + 8 = 18\\,\\mathrm{cm}$\n$CE = 12 + 6 = 18\\,\\mathrm{cm}$\n$\\implies AB = CE$",
        en: "$AB = 10 + 8 = 18\\,\\mathrm{cm}$\n$CE = 12 + 6 = 18\\,\\mathrm{cm}$\n$\\implies AB = CE$",
      },
      highlight: {
        id: "h-f5-compare-ab-ce",
        caption: {
          "zh-HK": "AB = 10 + 8 = 18 cm 且 CE = 12 + 6 = 18 cm，故 AB = CE",
          en: "AB = 10 + 8 = 18 cm and CE = 12 + 6 = 18 cm, so AB = CE",
        },
        segments: [
          { a: "A", b: "B", tone: "derived", label: "AB = 18 cm", labelOffset: [-75, -8] },
          { a: "C", b: "E", tone: "derived", label: "CE = 18 cm", labelOffset: [-30, -24] },
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "10 cm", labelOffset: [42, -16] },
          { a: "B", b: "D", tone: "primary", strokeHidden: true, label: "8 cm", labelOffset: [38, -14] },
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "6 cm", labelOffset: [0, 24] },
        ],
      },
      callout: {
        custom: { "zh-HK": "比對邊長 AB = CE", en: "Compare AB = CE" },
        tone: "derived",
      },
    },
    {
      id: "f6-included-angle",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 6 步（(b)）：因 $D$ 在 $AB$ 上，$\\angle ABC$ 即 $\\angle CBD$；由 $BD \\parallel EF$ 的平行線同位角，得夾角 $\\angle ABC = \\angle CEF$！",
        en: "Step 6 ((b)): Since $D$ lies on $AB$, $\\angle ABC$ is $\\angle CBD$; corresponding angles on $BD \\parallel EF$ give equal included angles $\\angle ABC = \\angle CEF$!",
      },
      formula: {
        "zh-HK": "$BD \\parallel EF \\implies \\angle ABC = \\angle CEF$",
        en: "$BD \\parallel EF \\implies \\angle ABC = \\angle CEF$",
      },
      highlight: {
        id: "h-f6-included-angle",
        caption: {
          "zh-HK": "由平行線同位角得夾角 ∠ABC = ∠CEF",
          en: "Corresponding angles on BD // EF give included angles ∠ABC = ∠CEF",
        },
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "D", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1 },
          { a: "C", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 44 },
          { vertex: "E", arm1: "C", arm2: "F", tone: "derived", radius: 44 },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "A", arm2: "C", radius: 44 },
            to: { kind: "angle", vertex: "E", arm1: "C", arm2: "F", radius: 44 },
            tone: "derived",
            curve: -52,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "平行線同位角",
          en: "corr. ∠s, // lines",
        },
        tone: "derived",
      },
    },
    {
      id: "f7-congruence-sas",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 7 步（(b)）：由 $AB = CE$、$\\angle ABC = \\angle CEF$ 及 $BC = EF$，以 SAS 證得 $\\triangle ABC \\cong \\triangle CEF$！",
        en: "(b) Step 7: SAS proves $\\triangle ABC \\cong \\triangle CEF$!",
      },
      formula: {
        "zh-HK":
          "$AB = CE,\\; BC = EF$\n$\\angle ABC = \\angle CEF$\n$\\implies \\triangle ABC \\cong \\triangle CEF\\;(\\text{SAS})$",
        en: "$AB = CE,\\; BC = EF$\n$\\angle ABC = \\angle CEF$\n$\\implies \\triangle ABC \\cong \\triangle CEF\\;(\\text{SAS})$",
      },
      highlight: {
        id: "h-f7-congruence-sas",
        caption: {
          "zh-HK": "兩組對應邊及夾角相等，由 SAS 證得 △ABC ≅ △CEF",
          en: "Two pairs of equal sides and included angles prove △ABC ≅ △CEF (SAS)",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "target", label: "△ABC", labelOffset: [-26, -42] },
          { points: ["C", "E", "F"], tone: "secondary", label: "△CEF", labelOffset: [74, -18] },
        ],
        segments: [
          { a: "C", b: "E", tone: "secondary", label: "CE = 18 cm", labelOffset: [-30, -24] },
          { a: "C", b: "F", tone: "secondary" },
          { a: "E", b: "F", tone: "secondary", tickCount: 1, label: "12 cm", labelOffset: [42, -16] },
          { a: "A", b: "B", tone: "target", label: "AB = 18 cm", labelOffset: [10, -72] },
          { a: "B", b: "C", tone: "target", tickCount: 1, label: "12 cm", labelOffset: [-36, 24] },
          { a: "A", b: "C", tone: "target" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 44 },
          { vertex: "E", arm1: "C", arm2: "F", tone: "secondary", radius: 44 },
        ],
      },
      callout: {
        theorem: {
          zh: "全等三角形 (SAS)",
          en: "SAS",
        },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) A 字形相似求邊", en: "(a) Nested Similarity" },
      text: {
        "zh-HK": "由 $BD \\parallel EF$ 得兩組同位角並配合公共角 $\\angle C$，證出 $\\triangle BCD \\sim \\triangle ECF$（AAA）；設 $BC = EF = x\\,\\mathrm{cm}$ 列比例 $\\dfrac{x}{x + 6} = \\dfrac{8}{x}$ 即可解出 $BC$",
        en: "Use $BD \\parallel EF$ for two corresponding-angle pairs plus common $\\angle C$ to prove $\\triangle BCD \\sim \\triangle ECF$ (AAA); set $BC = EF = x\\,\\mathrm{cm}$ to solve $\\dfrac{x}{x + 6} = \\dfrac{8}{x}$",
      },
    },
    {
      badge: { zh: "(b) SAS 證明全等", en: "(b) SAS Congruence" },
      text: {
        "zh-HK": "配合 $AD = 10\\,\\mathrm{cm}$ 算出 $AB = CE = 18\\,\\mathrm{cm}$，連同同位夾角 $\\angle ABC = \\angle CEF$ 及已知 $BC = EF$，以 SAS 證 $\\triangle ABC \\cong \\triangle CEF$",
        en: "With $AD = 10\\,\\mathrm{cm}$, find $AB = CE = 18\\,\\mathrm{cm}$, then pair included $\\angle ABC = \\angle CEF$ and given $BC = EF$ to prove $\\triangle ABC \\cong \\triangle CEF$ (SAS)",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$BC = 12\\,\\mathrm{cm}$",
        en: "$BC = 12\\,\\mathrm{cm}$",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "$\\triangle ABC \\cong \\triangle CEF\\;(\\text{SAS})$",
        en: "$\\triangle ABC \\cong \\triangle CEF\\;(\\text{SAS})$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見到「平行線切過兩條延線」的 A 字形圖，先用平行線同位角加公共角秒證 $\\triangle BCD \\sim \\triangle ECF$（AAA）；遇上 $BC = EF$ 令同一未知數出現兩次，設 $BC = x\\,\\mathrm{cm}$ 列 $\\dfrac{x}{x + 6} = \\dfrac{8}{x}$ 解二次方程即得 $BC = 12\\,\\mathrm{cm}$。到 (b) 順勢把 $BC = 12\\,\\mathrm{cm}$ 帶入算出 $CE = 18\\,\\mathrm{cm}$ 與 $AB = 18\\,\\mathrm{cm}$，配同位夾角 $\\angle ABC = \\angle CEF$ 及 $BC = EF$，SAS 一舉完證！",
    en: "When parallel lines cut across two extended sides in an A-shape, corresponding angles plus the common angle prove $\\triangle BCD \\sim \\triangle ECF$ (AAA). Since $BC = EF$ repeats the unknown, letting $BC = x\\,\\mathrm{cm}$ yields $\\dfrac{x}{x + 6} = \\dfrac{8}{x}$, solving to $BC = 12\\,\\mathrm{cm}$. In (b), carry $BC = 12\\,\\mathrm{cm}$ forward to match $CE = 18\\,\\mathrm{cm}$ with $AB = 18\\,\\mathrm{cm}$, then combine included $\\angle ABC = \\angle CEF$ and $BC = EF$ to prove $\\triangle ABC \\cong \\triangle CEF$ by SAS!",
  },
};
