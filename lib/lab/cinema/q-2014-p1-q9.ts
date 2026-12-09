import type { LabPrototype } from "../types.ts";

export const Q_2014_P1_Q9: LabPrototype = {
  id: "dse-2014-p1-q9",
  questionId: "dse-2014-p1-q9",
  wave: 16,
  topicIds: ["jr-22", "jr-25"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一相似與直角 · 倒推拆解",
    en: "Paper 1 Similarity · Plan Backwards",
  },
  title: {
    "zh-HK": "2014 P1 Q9 · 共角三角形 · 相似與直角判斷",
    en: "2014 P1 Q9 · Nested Triangles · Similarity & Right-Angle Test",
  },
  topicTag: {
    "zh-HK": "jr-22 / jr-25 相似三角形與畢氏定理",
    en: "jr-22 / jr-25 Similar Triangles & Pythagoras' Theorem",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖 1 中，", en: "In Figure 1, " },
    },
    {
      text: {
        "zh-HK": "$D$ 為 $AC$ 上的一點",
        en: "$D$ is a point lying on $AC$",
      },
      givenId: "g-d-on-ac",
    },
    {
      text: { "zh-HK": "，使得 ", en: " such that " },
    },
    {
      text: {
        "zh-HK": "$\\angle BAC = \\angle CBD$",
        en: "$\\angle BAC = \\angle CBD$",
      },
      givenId: "g-eq-angles",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "證明 $\\triangle ABC \\sim \\triangle BDC$",
        en: "Prove that $\\triangle ABC \\sim \\triangle BDC$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 設 ", en: ". (b) Suppose that " },
    },
    {
      text: { "zh-HK": "$AC = 25\\,\\mathrm{cm}$", en: "$AC = 25\\,\\mathrm{cm}$" },
      givenId: "g-ac",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$BC = 20\\,\\mathrm{cm}$", en: "$BC = 20\\,\\mathrm{cm}$" },
      givenId: "g-bc",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$BD = 12\\,\\mathrm{cm}$", en: "$BD = 12\\,\\mathrm{cm}$" },
      givenId: "g-bd",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$\\triangle BCD$ 是否直角三角形？",
        en: "Is $\\triangle BCD$ a right-angled triangle?",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "試解釋你的答案。", en: " Explain your answer." },
    },
  ],
  givenHighlights: {
    "g-d-on-ac": {
      id: "g-d-on-ac",
      caption: {
        "zh-HK": "已知點 D 位於線段 AC 上",
        en: "Given point D lies on segment AC",
      },
      segments: [{ a: "A", b: "C", tone: "primary" }],
      points: [{ id: "D", tone: "primary" }],
    },
    "g-eq-angles": {
      id: "g-eq-angles",
      caption: {
        "zh-HK": "已知 ∠BAC = ∠CBD",
        en: "Given ∠BAC = ∠CBD",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "A", b: "C", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 38 },
        { vertex: "B", arm1: "C", arm2: "D", tone: "primary", radius: 34 },
      ],
    },
    "g-ac": {
      id: "g-ac",
      caption: {
        "zh-HK": "(b) 已知 AC = 25 cm",
        en: "(b) Given AC = 25 cm",
      },
      segments: [
        { a: "A", b: "C", tone: "primary", label: "AC = 25 cm", labelOffset: [16, 24] },
      ],
    },
    "g-bc": {
      id: "g-bc",
      caption: {
        "zh-HK": "(b) 已知 BC = 20 cm",
        en: "(b) Given BC = 20 cm",
      },
      segments: [
        { a: "B", b: "C", tone: "primary", label: "20 cm", labelOffset: [26, -24] },
      ],
    },
    "g-bd": {
      id: "g-bd",
      caption: {
        "zh-HK": "(b) 已知 BD = 12 cm",
        en: "(b) Given BD = 12 cm",
      },
      segments: [
        { a: "B", b: "D", tone: "primary", label: "12 cm", labelOffset: [-34, 8] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bcd",
    caption: {
      "zh-HK": "(a) 證明 △ABC ~ △BDC；(b) 判斷 △BCD 是否直角三角形",
      en: "(a) Prove △ABC ~ △BDC; (b) Judge whether △BCD is right-angled",
    },
    polygons: [{ points: ["B", "C", "D"], tone: "target" }],
  },
  targetLabel: {
    "zh-HK": "(a) $\\triangle ABC \\sim \\triangle BDC$｜(b) 直角 $\\triangle$？",
    en: "(a) $\\triangle ABC \\sim \\triangle BDC$ | (b) Right $\\triangle$?",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed numbers!) ──
    {
      id: "s1-spot-nested",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：大三角形 $\\triangle ABC$ 套著小三角形 $\\triangle BDC$，已知一組等角 $\\angle BAC = \\angle CBD$，再找多一組等角便可證相似！",
        en: "Start with (a): $\\triangle ABC$ contains $\\triangle BDC$ with given $\\angle BAC = \\angle CBD$ — find one more equal angle pair to prove similarity!",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\angle CBD \\quad (\\triangle ABC,\\; \\triangle BDC)$",
        en: "$\\angle BAC = \\angle CBD \\quad (\\triangle ABC,\\; \\triangle BDC)$",
      },
      highlight: {
        id: "h-s1-spot-nested",
        caption: {
          "zh-HK": "鎖定大小三角形 △ABC 與 △BDC 及已知等角 ∠BAC = ∠CBD",
          en: "Spot nested triangles △ABC and △BDC with given ∠BAC = ∠CBD",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["B", "D", "C"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "D", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "D", b: "C", tone: "target" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 38 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "primary", radius: 34 },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定大小三角形", en: "Spot nested △s" },
        tone: "target",
      },
    },
    {
      id: "s2-checkpoint-common-angle",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "已有已知等角後，細看 $\\triangle ABC$ 與 $\\triangle BDC$ 的三個頂點！",
        en: "Inspect all corners of $\\triangle ABC$ and $\\triangle BDC$.",
      },
      highlight: {
        id: "h-s2-checkpoint-common-angle",
        caption: {
          "zh-HK": "對照 △ABC 與 △BDC 的三個頂點，找出另一組直接相等的角",
          en: "Compare the vertices of △ABC and △BDC to find another equal angle pair",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["B", "D", "C"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "D", tone: "target" },
          { a: "B", b: "C", tone: "target" },
          { a: "D", b: "C", tone: "target" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 38 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "primary", radius: 34 },
        ],
      },
      callout: {
        custom: { "zh-HK": "尋找第二組等角", en: "Find second equal ∠" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2014-p1-q9-common-angle",
        prompt: {
          "zh-HK": "動動腦：兩三角形還有哪組角直接相等？",
          en: "Which other angle pair matches?",
        },
        options: [
          {
            id: "opt-abd-cbd",
            label: {
              "zh-HK": "$\\angle ABD = \\angle CBD$",
              en: "$\\angle ABD = \\angle CBD$",
            },
            correct: false,
            hint: {
              "zh-HK": "題目沒說 $BD$ 平分頂角，留意兩三角形重合的頂點。",
              en: "$BD$ is not a bisector; check the overlapping vertex.",
            },
          },
          {
            id: "opt-acb-bcd",
            label: {
              "zh-HK": "$\\angle ACB = \\angle BCD$",
              en: "$\\angle ACB = \\angle BCD$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！兩三角形在頂點 $C$ 完全重疊，為同一公共角。",
              en: "Correct! Both triangles overlap at corner $C$.",
            },
          },
          {
            id: "opt-adb-bdc",
            label: {
              "zh-HK": "$\\angle ADB = \\angle BDC$",
              en: "$\\angle ADB = \\angle BDC$",
            },
            correct: false,
            hint: {
              "zh-HK": "這兩角只是 $AC$ 上的鄰角，未必相等，再看重疊角。",
              en: "Those lie adjacent on $AC$; find the overlapping angle.",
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
        "zh-HK": "再預覽 (b)：證完相似後，由 $AC = 25$、$BC = 20\\,\\mathrm{cm}$ 按對應邊求 $CD$，湊齊 $\\triangle BCD$ 三邊即可檢驗是否直角！",
        en: "Preview (b): once similarity is proved, use $AC = 25$ and $BC = 20\\,\\mathrm{cm}$ to find $CD$, then test whether $\\triangle BCD$ is right-angled!",
      },
      formula: {
        "zh-HK": "$BD^2 + CD^2 \\overset{?}{=} BC^2 \\implies \\triangle BCD\\;\\text{直角？}$",
        en: "$BD^2 + CD^2 \\overset{?}{=} BC^2 \\implies \\triangle BCD\\;\\text{right-angled?}$",
      },
      highlight: {
        id: "h-s3-plan-part-b",
        caption: {
          "zh-HK": "利用已知 AC = 25、BC = 20、BD = 12 先求 CD 再驗直角",
          en: "Use given AC = 25, BC = 20, BD = 12 to find CD and test 90°",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["B", "D", "C"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "primary", label: "AC = 25 cm", labelOffset: [16, 24] },
          { a: "B", b: "C", tone: "primary", label: "20 cm", labelOffset: [26, -24] },
          { a: "B", b: "D", tone: "primary", label: "12 cm", labelOffset: [-34, 8] },
          { a: "D", b: "C", tone: "target", label: "?", labelOffset: [28, -20] },
        ],
      },
      callout: {
        custom: { "zh-HK": "補齊三邊驗直角", en: "Find CD, test 90°" },
        tone: "target",
      },
    },

    // ── Part 2: Forward Proofs & Calculations (1 step = 1 theorem) ───────────
    {
      id: "f1-common-angle",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：在 $\\triangle ABC$ 與 $\\triangle BDC$ 中，除已知 $\\angle BAC = \\angle CBD$ 外，兩三角形在頂點 $C$ 共用同一個角，故 $\\angle ACB = \\angle BCD$！",
        en: "Step 1 ((a)): In $\\triangle ABC$ and $\\triangle BDC$, besides the given $\\angle BAC = \\angle CBD$, both triangles share vertex $C$, giving $\\angle ACB = \\angle BCD$!",
      },
      formula: {
        "zh-HK": "$\\angle BAC = \\angle CBD\\;(\\text{已知})$\n$\\angle ACB = \\angle BCD\\;(\\text{公共角})$",
        en: "$\\angle BAC = \\angle CBD\\;(\\text{given})$\n$\\angle ACB = \\angle BCD\\;(\\text{common } \\angle)$",
      },
      highlight: {
        id: "h-f1-common-angle",
        caption: {
          "zh-HK": "已知等角 ∠BAC = ∠CBD 配公共角 ∠ACB = ∠BCD",
          en: "Given ∠BAC = ∠CBD together with common angle ∠ACB = ∠BCD",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["B", "D", "C"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 38 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "primary", radius: 34 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 48, doubleArc: true },
        ],
      },
      callout: {
        custom: { "zh-HK": "已知角與公共角", en: "Given ∠ & common ∠" },
        tone: "derived",
      },
    },
    {
      id: "f2-third-angle",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：兩對角已相等，由三角形內角和同為 $180^{\\circ}$，剩下的第三對角必相等：$\\angle ABC = \\angle BDC$！",
        en: "Step 2 ((a)): With two angle pairs equal, the angle sum of a triangle ($180^{\\circ}$) forces the remaining pair to match: $\\angle ABC = \\angle BDC$!",
      },
      formula: {
        "zh-HK": "$\\angle ABC = 180^{\\circ} - \\angle BAC - \\angle ACB$\n$\\implies \\angle ABC = \\angle BDC$",
        en: "$\\angle ABC = 180^{\\circ} - \\angle BAC - \\angle ACB$\n$\\implies \\angle ABC = \\angle BDC$",
      },
      highlight: {
        id: "h-f2-third-angle",
        caption: {
          "zh-HK": "由三角形內角和得第三組等角 ∠ABC = ∠BDC",
          en: "Angle sum of triangle gives the third equal pair ∠ABC = ∠BDC",
        },
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 38 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "primary", radius: 32 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 48 },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 56, doubleArc: true },
          { vertex: "D", arm1: "B", arm2: "C", tone: "derived", radius: 34, doubleArc: true },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-similar-aaa",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（(a)）：三組對應角全數相等，證得 $\\triangle ABC \\sim \\triangle BDC$（頂點對應 $A \\leftrightarrow B$、$B \\leftrightarrow D$、$C \\leftrightarrow C$），(a) 證畢！",
        en: "Step 3 ((a)): All three corresponding angle pairs match, proving $\\triangle ABC \\sim \\triangle BDC$ ($A \\leftrightarrow B$, $B \\leftrightarrow D$, $C \\leftrightarrow C$)! Part (a) done!",
      },
      formula: {
        "zh-HK":
          "$\\angle BAC = \\angle CBD,\\; \\angle ACB = \\angle BCD$\n$\\angle ABC = \\angle BDC$\n$\\implies \\triangle ABC \\sim \\triangle BDC\\;(\\text{AAA})$",
        en: "$\\angle BAC = \\angle CBD,\\; \\angle ACB = \\angle BCD$\n$\\angle ABC = \\angle BDC$\n$\\implies \\triangle ABC \\sim \\triangle BDC\\;(\\text{AAA})$",
      },
      highlight: {
        id: "h-f3-similar-aaa",
        caption: {
          "zh-HK": "三組對應角相等，證得 △ABC ~ △BDC (AAA)",
          en: "Three pairs of equal angles establish △ABC ~ △BDC (AAA)",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary", label: "△ABC", labelOffset: [-156, -68] },
          { points: ["B", "D", "C"], tone: "derived", label: "△BDC", labelOffset: [16, 12] },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 38 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "primary", radius: 32 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 48 },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 56, doubleArc: true },
          { vertex: "D", arm1: "B", arm2: "C", tone: "derived", radius: 34, doubleArc: true },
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
      id: "f4-find-cd",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 4 步（(b)）：由 $\\triangle ABC \\sim \\triangle BDC$ 對應邊成比例，縮放比為 $\\dfrac{BC}{AC} = \\dfrac{20}{25} = \\dfrac{4}{5}$，把 $BC = 20\\,\\mathrm{cm}$ 乘以 $\\dfrac{4}{5}$ 即得 $CD = 16\\,\\mathrm{cm}$！",
        en: "Step 4 ((b)): By corresponding sides of $\\triangle ABC \\sim \\triangle BDC$, the scale ratio is $\\dfrac{BC}{AC} = \\dfrac{20}{25} = \\dfrac{4}{5}$, so scaling $BC = 20\\,\\mathrm{cm}$ gives $CD = 16\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK":
          "$\\dfrac{CD}{BC} = \\dfrac{BC}{AC} = \\dfrac{20}{25} = \\dfrac{4}{5}$\n$\\implies CD = 20 \\times \\dfrac{4}{5} = 16\\,\\mathrm{cm}$",
        en: "$\\dfrac{CD}{BC} = \\dfrac{BC}{AC} = \\dfrac{20}{25} = \\dfrac{4}{5}$\n$\\implies CD = 20 \\times \\dfrac{4}{5} = 16\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f4-find-cd",
        caption: {
          "zh-HK": "對應邊縮放倍率 × 4/5：BC(20 cm) → CD(16 cm)",
          en: "Corresponding side scale × 4/5: BC(20 cm) → CD(16 cm)",
        },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary" },
          { points: ["B", "D", "C"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "B", b: "D", tone: "secondary" },
          { a: "A", b: "C", tone: "primary", label: "AC = 25 cm", labelOffset: [16, 24] },
          { a: "B", b: "C", tone: "primary", label: "20 cm", labelOffset: [26, -24] },
          { a: "D", b: "C", tone: "derived", label: "16 cm", labelOffset: [28, -20] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "B", b: "C" },
            to: { kind: "segment", a: "D", b: "C" },
            tone: "derived",
            curve: 76,
            label: "× 4/5",
            labelOffset: [-14, -4],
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
          { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "20 cm", labelOffset: [26, -24] },
          { a: "B", b: "D", tone: "primary", strokeHidden: true, label: "12 cm", labelOffset: [-34, 8] },
          { a: "D", b: "C", tone: "derived", strokeHidden: true, label: "16 cm", labelOffset: [28, -20] },
        ],
      },
    },
    {
      id: "f5-pyth-check",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：$\\triangle BCD$ 三邊為 $12$、$16$ 與最長邊 $20\\,\\mathrm{cm}$。算得 $BD^2 + CD^2 = 12^2 + 16^2 = 400$，正好等於 $BC^2 = 20^2 = 400$！",
        en: "Step 5 ((b)): The sides of $\\triangle BCD$ are $12$, $16$, and longest side $20\\,\\mathrm{cm}$. Compute $BD^2 + CD^2 = 12^2 + 16^2 = 400$, matching $BC^2 = 20^2 = 400$!",
      },
      formula: {
        "zh-HK": "$BD^2 + CD^2 = 12^2 + 16^2 = 400$\n$BC^2 = 20^2 = 400$",
        en: "$BD^2 + CD^2 = 12^2 + 16^2 = 400$\n$BC^2 = 20^2 = 400$",
      },
      highlight: {
        id: "h-f5-pyth-check",
        caption: {
          "zh-HK": "在 △BCD 中檢驗兩短邊平方和 12² + 16² = 400 與 20² = 400",
          en: "Verify sum of squares in △BCD: 12² + 16² = 400 vs 20² = 400",
        },
        polygons: [{ points: ["B", "C", "D"], tone: "derived" }],
        segments: [
          { a: "B", b: "D", tone: "primary", label: "12 cm", labelOffset: [-34, 8] },
          { a: "D", b: "C", tone: "derived", label: "16 cm", labelOffset: [28, -20] },
          { a: "B", b: "C", tone: "primary", label: "20 cm", labelOffset: [26, -24] },
        ],
      },
      callout: {
        custom: { "zh-HK": "驗證兩短邊平方和", en: "Verify sum of squares" },
        tone: "derived",
      },
    },
    {
      id: "f6-verdict",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 6 步（(b)）：平方和相等得 $\\angle BDC = 90^{\\circ}$，故 $\\triangle BCD$ 是直角三角形（是）！",
        en: "Step 6 ((b)): Equal sums give $\\angle BDC = 90^{\\circ}$, so $\\triangle BCD$ is right-angled (Yes)!",
      },
      formula: {
        "zh-HK": "$BD^2 + CD^2 = 400 = BC^2$\n$\\implies \\triangle BCD\\;\\text{是直角三角形}$",
        en: "$BD^2 + CD^2 = 400 = BC^2$\n$\\implies \\triangle BCD\\;\\text{is right-angled}$",
      },
      highlight: {
        id: "h-f6-verdict",
        caption: {
          "zh-HK": "12-16-20 滿足平方和相等，∠BDC = 90°，故 △BCD 是直角三角形（是）",
          en: "12-16-20 satisfies Pythagoras' converse, so ∠BDC = 90° and △BCD is right-angled (Yes)",
        },
        polygons: [{ points: ["B", "C", "D"], tone: "target" }],
        segments: [
          { a: "B", b: "D", tone: "target", label: "12 cm", labelOffset: [-34, 8] },
          { a: "D", b: "C", tone: "target", label: "16 cm", labelOffset: [28, -20] },
          { a: "B", b: "C", tone: "target", label: "20 cm", labelOffset: [26, -24] },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "C",
            tone: "target",
            rightAngle: true,
            radius: 18,
            label: "90°",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理的逆定理",
          en: "converse of Pyth. theorem",
        },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 共角相似", en: "(a) Common-Angle Similarity" },
      text: {
        "zh-HK": "$\\triangle ABC$ 與 $\\triangle BDC$ 有已知等角 $\\angle BAC = \\angle CBD$ 及公共角 $\\angle ACB = \\angle BCD$，由三角形內角和湊齊三對等角，證得 $\\triangle ABC \\sim \\triangle BDC$（AAA）",
        en: "$\\triangle ABC$ and $\\triangle BDC$ share given $\\angle BAC = \\angle CBD$ and common $\\angle ACB = \\angle BCD$; angle sum of a triangle completes all three pairs, proving $\\triangle ABC \\sim \\triangle BDC$ (AAA)",
      },
    },
    {
      badge: { zh: "(b) 對應邊與直角檢驗", en: "(b) Side Ratio & Right-Angle Test" },
      text: {
        "zh-HK": "由對應邊比例 $\\dfrac{CD}{BC} = \\dfrac{BC}{AC}$ 算出 $CD = 16\\,\\mathrm{cm}$，再比較 $BD^2 + CD^2$ 與最長邊 $BC^2$，由畢氏定理的逆定理判斷是否直角三角形",
        en: "Use corresponding sides $\\dfrac{CD}{BC} = \\dfrac{BC}{AC}$ to find $CD = 16\\,\\mathrm{cm}$, then compare $BD^2 + CD^2$ against longest side $BC^2$ via the converse of Pythagoras' theorem",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle ABC \\sim \\triangle BDC\\;(\\mathrm{AAA})$",
        en: "$\\triangle ABC \\sim \\triangle BDC\\;(\\mathrm{AAA})$",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "是；$BD^2 + CD^2 = 400 = BC^2$",
        en: "Yes; $BD^2 + CD^2 = 400 = BC^2$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見到「大三角形套著小三角形」的共角結構（$\\triangle ABC$ 與 $\\triangle BDC$），先鎖定已知等角 $\\angle BAC = \\angle CBD$ 與公共角 $\\angle C$，再由三角形內角和補齊第三組等角即證相似（AAA）！到 (b) 時留意 $BC$ 在兩三角形分飾不同對應位置，由 $\\dfrac{CD}{BC} = \\dfrac{BC}{AC}$ 速得 $CD = 16\\,\\mathrm{cm}$，最後驗證 $12^2 + 16^2 = 400 = 20^2$ 並引「畢氏定理的逆定理」表態「是」！",
    en: "Whenever a smaller triangle sits inside a larger one sharing a corner ($\\triangle ABC$ and $\\triangle BDC$), pair the given equal angles $\\angle BAC = \\angle CBD$ with common angle $C$, then use angle sum of a triangle to prove similarity (AAA)! In (b), watch how $BC$ plays two corresponding roles: $\\dfrac{CD}{BC} = \\dfrac{BC}{AC}$ yields $CD = 16\\,\\mathrm{cm}$, and $12^2 + 16^2 = 400 = 20^2$ confirms a right-angled triangle (Yes) by the converse of Pythagoras' theorem!",
  },
};
