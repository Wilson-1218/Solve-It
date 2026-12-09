import type { LabPrototype } from "../types.ts";

export const Q_2021_P1_Q8: LabPrototype = {
  id: "dse-2021-p1-q8",
  questionId: "dse-2021-p1-q8",
  wave: 16,
  topicIds: ["jr-22", "jr-25"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一相似與面積 · 倒推拆解",
    en: "Paper 1 Similarity · Plan Backwards",
  },
  title: {
    "zh-HK": "2021 P1 Q8 · 相似三角形 · 直角判斷與面積",
    en: "2021 P1 Q8 · Similar Triangles · Right-Angle Test & Area",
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
        "zh-HK": "$AB$ 的延線與 $CD$ 的延線相交於點 $E$",
        en: "$AB$ produced and $CD$ produced meet at the point $E$",
      },
      givenId: "g-produced",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: {
        "zh-HK": "$\\angle CAE = \\angle BDE$",
        en: "$\\angle CAE = \\angle BDE$",
      },
      givenId: "g-eq-angles",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "證明 $\\triangle ACE \\sim \\triangle DBE$",
        en: "Prove that $\\triangle ACE \\sim \\triangle DBE$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 已知 ", en: ". (b) Given " },
    },
    {
      text: { "zh-HK": "$AC = 25\\,\\mathrm{cm}$", en: "$AC = 25\\,\\mathrm{cm}$" },
      givenId: "g-ac",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$AE = 60\\,\\mathrm{cm}$", en: "$AE = 60\\,\\mathrm{cm}$" },
      givenId: "g-ae",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: { "zh-HK": "$CE = 65\\,\\mathrm{cm}$", en: "$CE = 65\\,\\mathrm{cm}$" },
      givenId: "g-ce",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$BD = 15\\,\\mathrm{cm}$", en: "$BD = 15\\,\\mathrm{cm}$" },
      givenId: "g-bd",
    },
    {
      text: { "zh-HK": "。(i) ", en: ". (i) " },
    },
    {
      text: {
        "zh-HK": "$\\triangle ACE$ 是否為直角三角形？",
        en: "Is $\\triangle ACE$ a right-angled triangle?",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "試解釋。(ii) ", en: " Explain. (ii) " },
    },
    {
      text: {
        "zh-HK": "求 $\\triangle BDE$ 的面積",
        en: "Find the area of $\\triangle BDE$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-produced": {
      id: "g-produced",
      caption: {
        "zh-HK": "AB 的延線與 CD 的延線相交於點 E",
        en: "AB produced and CD produced meet at E",
      },
      segments: [
        { a: "A", b: "E", tone: "primary" },
        { a: "C", b: "E", tone: "primary" },
      ],
      points: [
        { id: "B", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-eq-angles": {
      id: "g-eq-angles",
      caption: {
        "zh-HK": "已知 ∠CAE = ∠BDE",
        en: "Given ∠CAE = ∠BDE",
      },
      segments: [
        { a: "A", b: "C", tone: "primary" },
        { a: "A", b: "E", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
        { a: "D", b: "E", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 34 },
        { vertex: "D", arm1: "B", arm2: "E", tone: "primary", radius: 30 },
      ],
    },
    "g-ac": {
      id: "g-ac",
      caption: {
        "zh-HK": "(b) 已知 AC = 25 cm",
        en: "(b) Given AC = 25 cm",
      },
      segments: [
        { a: "A", b: "C", tone: "primary", label: "25 cm", labelOffset: [-46, -16] },
      ],
    },
    "g-ae": {
      id: "g-ae",
      caption: {
        "zh-HK": "(b) 已知 AE = 60 cm",
        en: "(b) Given AE = 60 cm",
      },
      segments: [
        { a: "A", b: "E", tone: "primary", label: "AE = 60 cm", labelOffset: [16, -72] },
      ],
    },
    "g-ce": {
      id: "g-ce",
      caption: {
        "zh-HK": "(b) 已知 CE = 65 cm",
        en: "(b) Given CE = 65 cm",
      },
      segments: [
        { a: "C", b: "E", tone: "primary", label: "CE = 65 cm", labelOffset: [-148, 26] },
      ],
    },
    "g-bd": {
      id: "g-bd",
      caption: {
        "zh-HK": "(b) 已知 BD = 15 cm",
        en: "(b) Given BD = 15 cm",
      },
      segments: [
        { a: "B", b: "D", tone: "primary", label: "15 cm", labelOffset: [-42, -16] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bde",
    caption: {
      "zh-HK": "(a) 證明 △ACE ~ △DBE；(b) 判斷直角並求 △BDE 面積",
      en: "(a) Prove △ACE ~ △DBE; (b) Test right angle & find Area(△BDE)",
    },
    polygons: [{ points: ["D", "B", "E"], tone: "target" }],
  },
  targetLabel: {
    "zh-HK": "(a) $\\triangle ACE\\sim\\triangle DBE$｜(b) 直角與面積",
    en: "(a) $\\triangle ACE\\sim\\triangle DBE$ | (b) Right & Area",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed numbers!) ──
    {
      id: "s1-spot-nested-tris",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：$AB$、$CD$ 的延線相交於 $E$，令小 $\\triangle DBE$ 疊在大 $\\triangle ACE$ 內；已知 $\\angle CAE = \\angle BDE$，正適合找等角證相似！",
        en: "Start with (a): $AB$ and $CD$ produced meet at $E$, nesting $\\triangle DBE$ inside $\\triangle ACE$; given $\\angle CAE = \\angle BDE$, look for equal angles!",
      },
      formula: {
        "zh-HK": "$\\angle CAE = \\angle BDE \\quad (\\triangle ACE,\\; \\triangle DBE)$",
        en: "$\\angle CAE = \\angle BDE \\quad (\\triangle ACE,\\; \\triangle DBE)$",
      },
      highlight: {
        id: "h-s1-spot-nested-tris",
        caption: {
          "zh-HK": "鎖定重疊的 △ACE 與 △DBE 及已知等角 ∠CAE = ∠BDE",
          en: "Spot nested △ACE and △DBE with given ∠CAE = ∠BDE",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["D", "B", "E"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "target" },
          { a: "B", b: "E", tone: "target" },
          { a: "D", b: "E", tone: "target" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 34 },
          { vertex: "D", arm1: "B", arm2: "E", tone: "primary", radius: 30 },
        ],
        points: [{ id: "E", tone: "primary" }],
      },
      callout: {
        custom: { "zh-HK": "鎖定重疊三角形", en: "Spot nested △s" },
        tone: "target",
      },
    },
    {
      id: "s2-checkpoint-second-angle",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "已知 $\\angle CAE = \\angle BDE$，要證兩三角形相似，還欠哪一對隱藏等角？",
        en: "Given $\\angle CAE = \\angle BDE$, spot a 2nd pair.",
      },
      highlight: {
        id: "h-s2-checkpoint-second-angle",
        caption: {
          "zh-HK": "對照重疊的 △ACE 與 △DBE，找出第二對必然相等的角",
          en: "Compare nested △ACE and △DBE to find a second equal angle pair",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["D", "B", "E"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "target" },
          { a: "B", b: "E", tone: "target" },
          { a: "D", b: "E", tone: "target" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 34 },
          { vertex: "D", arm1: "B", arm2: "E", tone: "primary", radius: 30 },
        ],
      },
      callout: {
        custom: { "zh-HK": "尋找第二對等角", en: "Find 2nd angle pair" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2021-p1-q8-common-angle",
        prompt: {
          "zh-HK": "動動腦：兩三角形還有哪對必然相等的角？",
          en: "Which other angle pair must be equal?",
        },
        options: [
          {
            id: "opt-vert",
            label: {
              "zh-HK": "對頂角 $\\angle AEC = \\angle DEB$",
              en: "Vertically opposite angles at $E$",
            },
            correct: false,
            hint: {
              "zh-HK": "兩三角形疊在 $E$ 的同一側，並非左右相對的對頂角。",
              en: "Both triangles sit on the same side of $E$.",
            },
          },
          {
            id: "opt-common",
            label: {
              "zh-HK": "公共角 $\\angle AEC = \\angle DEB$",
              en: "Common angle $\\angle AEC = \\angle DEB$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！兩三角形共用頂點 $E$，即得第二對等角。",
              en: "Correct! Both triangles share vertex $E$.",
            },
          },
          {
            id: "opt-corr",
            label: {
              "zh-HK": "平行線同位角 $\\angle ACE = \\angle BDE$",
              en: "Parallel-line corresponding angles",
            },
            correct: false,
            hint: {
              "zh-HK": "題目沒有給出平行線，請留意兩三角形共用的頂點。",
              en: "No parallel lines; check shared points.",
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
        "zh-HK": "再預覽 (b)：已知 $\\triangle ACE$ 三邊 $25$、$60$、$65\\,\\mathrm{cm}$，先驗是否直角三角形；若是，便知 $\\angle BDE$ 同為直角，再按相似比求 $DE$ 算面積！",
        en: "Preview (b): test whether $\\triangle ACE$ ($25, 60, 65\\,\\mathrm{cm}$) is right-angled; if so, $\\angle BDE$ is also $90^{\\circ}$, then scale to find $DE$ and area!",
      },
      formula: {
        "zh-HK": "$AC^2 + AE^2 \\overset{?}{=} CE^2$\n$\\implies \\mathrm{Area}(\\triangle BDE) = \\dfrac{1}{2} \\times BD \\times DE$",
        en: "$AC^2 + AE^2 \\overset{?}{=} CE^2$\n$\\implies \\mathrm{Area}(\\triangle BDE) = \\dfrac{1}{2} \\times BD \\times DE$",
      },
      highlight: {
        id: "h-s3-plan-part-b",
        caption: {
          "zh-HK": "利用已知 AC = 25、AE = 60、CE = 65 與 BD = 15 先驗直角再求 DE 與面積",
          en: "Use AC = 25, AE = 60, CE = 65 and BD = 15 to test 90°, find DE and area",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["D", "B", "E"], tone: "target" },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", label: "25 cm", labelOffset: [-46, -16] },
          { a: "A", b: "E", tone: "primary", label: "AE = 60 cm", labelOffset: [16, -72] },
          { a: "C", b: "E", tone: "primary", label: "CE = 65 cm", labelOffset: [-148, 26] },
          { a: "B", b: "D", tone: "primary", label: "15 cm", labelOffset: [-42, -16] },
          { a: "D", b: "E", tone: "target", label: "?", labelOffset: [0, 26] },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "target", radius: 34, label: "?" },
          { vertex: "D", arm1: "B", arm2: "E", tone: "target", radius: 30, label: "?" },
        ],
      },
      callout: {
        custom: { "zh-HK": "先驗直角再求面積", en: "Test 90°, then area" },
        tone: "target",
      },
    },

    // ── Part 2: Forward Proofs & Calculations (1 step = 1 theorem) ───────────
    {
      id: "f1-common-angle",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：在 $\\triangle ACE$ 與 $\\triangle DBE$ 中，除已知 $\\angle CAE = \\angle BDE$ 外，兩三角形共用頂點 $E$，故得公共角 $\\angle AEC = \\angle DEB$！",
        en: "Step 1 ((a)): In $\\triangle ACE$ and $\\triangle DBE$, besides given $\\angle CAE = \\angle BDE$, both triangles share vertex $E$, giving common angle $\\angle AEC = \\angle DEB$!",
      },
      formula: {
        "zh-HK": "$\\angle CAE = \\angle BDE\\;(\\text{已知})$\n$\\angle AEC = \\angle DEB\\;(\\text{公共角})$",
        en: "$\\angle CAE = \\angle BDE\\;(\\text{given})$\n$\\angle AEC = \\angle DEB\\;(\\text{common }\\angle)$",
      },
      highlight: {
        id: "h-f1-common-angle",
        caption: {
          "zh-HK": "△ACE 與 △DBE 共用頂點 E，得公共角 ∠AEC = ∠DEB",
          en: "△ACE and △DBE share vertex E, giving common angle ∠AEC = ∠DEB",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["D", "B", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 34 },
          { vertex: "D", arm1: "B", arm2: "E", tone: "primary", radius: 30 },
          { vertex: "E", arm1: "A", arm2: "C", tone: "derived", radius: 56 },
        ],
        points: [{ id: "E", tone: "derived" }],
      },
      callout: {
        theorem: {
          zh: "公共角",
          en: "common ∠",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-third-angle",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：兩三角形已有兩對角相等，由三角形內角和可知第三組對應角亦相等：$\\angle ACE = \\angle DBE$！",
        en: "Step 2 ((a)): With two pairs of equal angles, the angle sum of triangle forces the third pair to match: $\\angle ACE = \\angle DBE$!",
      },
      formula: {
        "zh-HK": "$\\angle ACE = 180^{\\circ} - \\angle CAE - \\angle AEC$\n$\\implies \\angle ACE = \\angle DBE$",
        en: "$\\angle ACE = 180^{\\circ} - \\angle CAE - \\angle AEC$\n$\\implies \\angle ACE = \\angle DBE$",
      },
      highlight: {
        id: "h-f2-third-angle",
        caption: {
          "zh-HK": "由三角形內角和得第三組等角 ∠ACE = ∠DBE",
          en: "Angle sum of triangle gives the third equal pair ∠ACE = ∠DBE",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["D", "B", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 34 },
          { vertex: "D", arm1: "B", arm2: "E", tone: "primary", radius: 30 },
          { vertex: "E", arm1: "A", arm2: "C", tone: "secondary", radius: 56 },
          { vertex: "C", arm1: "A", arm2: "E", tone: "derived", radius: 36, doubleArc: true },
          { vertex: "B", arm1: "D", arm2: "E", tone: "derived", radius: 34, doubleArc: true },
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
        "zh-HK": "第 3 步（(a)）：三組對應角全數相等，證得 $\\triangle ACE \\sim \\triangle DBE$（頂點對應 $A \\leftrightarrow D$、$C \\leftrightarrow B$、$E \\leftrightarrow E$），(a) 證畢！",
        en: "Step 3 ((a)): All three corresponding angle pairs match, proving $\\triangle ACE \\sim \\triangle DBE$ ($A \\leftrightarrow D$, $C \\leftrightarrow B$, $E \\leftrightarrow E$)! Part (a) done!",
      },
      formula: {
        "zh-HK":
          "$\\angle CAE = \\angle BDE,\\; \\angle AEC = \\angle DEB$\n$\\angle ACE = \\angle DBE$\n$\\implies \\triangle ACE \\sim \\triangle DBE\\;(\\text{AAA})$",
        en: "$\\angle CAE = \\angle BDE,\\; \\angle AEC = \\angle DEB$\n$\\angle ACE = \\angle DBE$\n$\\implies \\triangle ACE \\sim \\triangle DBE\\;(\\text{AAA})$",
      },
      highlight: {
        id: "h-f3-similar-aaa",
        caption: {
          "zh-HK": "三組對應角相等，證得 △ACE ~ △DBE (AAA)",
          en: "Three pairs of equal angles establish △ACE ~ △DBE (AAA)",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary", label: "△ACE", labelOffset: [-26, -6] },
          { points: ["D", "B", "E"], tone: "derived", label: "△DBE", labelOffset: [20, 6] },
        ],
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "E", tone: "primary", radius: 34 },
          { vertex: "D", arm1: "B", arm2: "E", tone: "primary", radius: 30 },
          { vertex: "C", arm1: "A", arm2: "E", tone: "derived", radius: 36, doubleArc: true },
          { vertex: "B", arm1: "D", arm2: "E", tone: "derived", radius: 34, doubleArc: true },
          { vertex: "E", arm1: "A", arm2: "C", tone: "secondary", radius: 56 },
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
      id: "f4-pyth-converse-ace",
      phase: "solve",
      partTag: "(b)(i)",
      subtitle: {
        "zh-HK": "第 4 步（(b)(i)）：在 $\\triangle ACE$ 算兩短邊平方和：$AC^2 + AE^2 = 25^2 + 60^2 = 4225$，恰等於 $CE^2 = 65^2 = 4225$；由畢氏定理的逆定理得 $\\angle CAE = 90^{\\circ}$，故為直角三角形（是）！",
        en: "Step 4 ((b)(i)): In $\\triangle ACE$, $AC^2 + AE^2 = 25^2 + 60^2 = 4225 = 65^2 = CE^2$; by the converse of Pythagoras' theorem, $\\angle CAE = 90^{\\circ}$, so $\\triangle ACE$ is right-angled (Yes)!",
      },
      formula: {
        "zh-HK":
          "$AC^2 + AE^2 = 25^2 + 60^2 = 4225$\n$CE^2 = 65^2 = 4225$\n$\\implies \\angle CAE = 90^{\\circ}$",
        en: "$AC^2 + AE^2 = 25^2 + 60^2 = 4225$\n$CE^2 = 65^2 = 4225$\n$\\implies \\angle CAE = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f4-pyth-converse-ace",
        caption: {
          "zh-HK": "△ACE 滿足 25² + 60² = 65²，故 ∠CAE = 90°，為直角三角形",
          en: "△ACE satisfies 25² + 60² = 65², so ∠CAE = 90° and it is right-angled",
        },
        polygons: [{ points: ["A", "C", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "primary", label: "25 cm", labelOffset: [-46, -16] },
          { a: "A", b: "E", tone: "primary", label: "AE = 60 cm", labelOffset: [16, -72] },
          { a: "C", b: "E", tone: "primary", label: "CE = 65 cm", labelOffset: [-148, 26] },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            rightAngle: true,
            radius: 20,
            label: "90°",
          },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理的逆定理",
          en: "converse of Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "C", tone: "primary", strokeHidden: true, label: "25 cm", labelOffset: [-46, -16] },
          { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "AE = 60 cm", labelOffset: [16, -72] },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "derived",
            rightAngle: true,
            radius: 20,
            label: "90°",
          },
        ],
      },
    },
    {
      id: "f5-find-de",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "第 5 步（(b)(ii)）：由 (a) 的 $\\triangle ACE \\sim \\triangle DBE$，對應邊倍率為 $\\dfrac{BD}{AC} = \\dfrac{15}{25} = \\dfrac{3}{5}$，將 $AE = 60\\,\\mathrm{cm}$ 乘以 $\\dfrac{3}{5}$ 得 $DE = 36\\,\\mathrm{cm}$！",
        en: "Step 5 ((b)(ii)): From $\\triangle ACE \\sim \\triangle DBE$, the side scale factor is $\\dfrac{BD}{AC} = \\dfrac{15}{25} = \\dfrac{3}{5}$; scaling $AE = 60\\,\\mathrm{cm}$ by $\\dfrac{3}{5}$ yields $DE = 36\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK":
          "$\\dfrac{DE}{AE} = \\dfrac{BD}{AC} = \\dfrac{15}{25} = \\dfrac{3}{5}$\n$\\implies DE = 60 \\times \\dfrac{3}{5} = 36\\,\\mathrm{cm}$",
        en: "$\\dfrac{DE}{AE} = \\dfrac{BD}{AC} = \\dfrac{15}{25} = \\dfrac{3}{5}$\n$\\implies DE = 60 \\times \\dfrac{3}{5} = 36\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f5-find-de",
        caption: {
          "zh-HK": "對應邊縮放倍率 × 3/5：AC(25) → BD(15)，故 AE(60) → DE(36 cm)",
          en: "Corresponding side scale × 3/5: AC(25) → BD(15), so AE(60) → DE(36 cm)",
        },
        polygons: [
          { points: ["A", "C", "E"], tone: "secondary" },
          { points: ["D", "B", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "C", tone: "primary", label: "25 cm", labelOffset: [-46, -16] },
          { a: "A", b: "E", tone: "primary", label: "AE = 60 cm", labelOffset: [16, -72] },
          { a: "C", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "primary", label: "15 cm", labelOffset: [-42, -16] },
          { a: "B", b: "E", tone: "secondary" },
          { a: "D", b: "E", tone: "derived", label: "36 cm", labelOffset: [0, 26] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "E" },
            to: { kind: "segment", a: "D", b: "E" },
            tone: "derived",
            curve: 28,
            label: "× 3/5",
            labelOffset: [16, -6],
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
          { a: "B", b: "D", tone: "primary", strokeHidden: true, label: "15 cm", labelOffset: [-42, -16] },
          { a: "D", b: "E", tone: "derived", strokeHidden: true, label: "36 cm", labelOffset: [0, 26] },
        ],
      },
    },
    {
      id: "f6-right-angle-bde",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "第 6 步（(b)(ii)）：因題目已知 $\\angle BDE = \\angle CAE$，而 (b)(i) 已證出 $\\angle CAE = 90^{\\circ}$，故 $\\angle BDE = 90^{\\circ}$，$BD$ 與 $DE$ 互相垂直！",
        en: "Step 6 ((b)(ii)): Since $\\angle BDE = \\angle CAE$ is given and $\\angle CAE = 90^{\\circ}$ from (b)(i), we get $\\angle BDE = 90^{\\circ}$, so $BD \\perp DE$!",
      },
      formula: {
        "zh-HK": "$\\angle BDE = \\angle CAE = 90^{\\circ}$",
        en: "$\\angle BDE = \\angle CAE = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f6-right-angle-bde",
        caption: {
          "zh-HK": "由已知 ∠BDE = ∠CAE = 90°，確定 △BDE 在 D 點為直角",
          en: "Given ∠BDE = ∠CAE = 90° confirms △BDE is right-angled at D",
        },
        polygons: [{ points: ["D", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "B", b: "D", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
          { a: "B", b: "E", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "E",
            tone: "secondary",
            rightAngle: true,
            radius: 20,
            label: "90°",
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            rightAngle: true,
            radius: 18,
            label: "90°",
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "E", radius: 20, offset: [8, 12] },
            to: { kind: "angle", vertex: "D", arm1: "B", arm2: "E", radius: 18, offset: [-8, -6] },
            tone: "derived",
            curve: 105,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "已知等角得直角", en: "Given equal ∠s → 90°" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "E",
            tone: "derived",
            rightAngle: true,
            radius: 18,
            label: "90°",
          },
        ],
      },
    },
    {
      id: "f7-area-bde",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "第 7 步（(b)(ii)）：在直角 $\\triangle BDE$ 代入底 $DE = 36\\,\\mathrm{cm}$、高 $BD = 15\\,\\mathrm{cm}$，面積為 $270\\,\\mathrm{cm}^2$！",
        en: "Step 7 ((b)(ii)): In right $\\triangle BDE$, base $DE = 36\\,\\mathrm{cm}$ and height $BD = 15\\,\\mathrm{cm}$ give area $270\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BDE) = \\dfrac{15 \\times 36}{2} = 270\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BDE) = \\dfrac{15 \\times 36}{2} = 270\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f7-area-bde",
        caption: {
          "zh-HK": "直角 △BDE 以 DE = 36 cm 為底、BD = 15 cm 為高，面積 = 270 cm²",
          en: "Right △BDE has base DE = 36 cm and height BD = 15 cm, so Area = 270 cm²",
        },
        polygons: [
          { points: ["D", "B", "E"], tone: "target", label: "270 cm²", labelOffset: [26, 2] },
        ],
        segments: [
          { a: "B", b: "D", tone: "target", label: "15 cm", labelOffset: [-42, -16] },
          { a: "D", b: "E", tone: "target", label: "36 cm", labelOffset: [0, 26] },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "E",
            tone: "target",
            rightAngle: true,
            radius: 18,
            label: "90°",
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "C", arm2: "E" },
      ],
      callout: {
        custom: { "zh-HK": "直角三角形面積", en: "Area of right △" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 共角證相似", en: "(a) Common-∠ Similarity" },
      text: {
        "zh-HK": "已知 $\\angle CAE = \\angle BDE$，配兩三角形共用的公共角 $\\angle AEC = \\angle DEB$ 與內角和得第三組等角，由 AAA 證 $\\triangle ACE \\sim \\triangle DBE$",
        en: "Combine given $\\angle CAE = \\angle BDE$ with common angle $\\angle AEC = \\angle DEB$ and triangle angle sum to prove $\\triangle ACE \\sim \\triangle DBE$ (AAA)",
      },
    },
    {
      badge: { zh: "(b) 直角與面積", en: "(b) Right Angle & Area" },
      text: {
        "zh-HK": "先驗 $25^2 + 60^2 = 65^2$ 確認 $\\angle CAE = 90^{\\circ}$；再由相似比 $15 : 25 = 3 : 5$ 算 $DE = 36\\,\\mathrm{cm}$，配 $\\angle BDE = 90^{\\circ}$ 算 $\\triangle BDE$ 面積",
        en: "Verify $25^2 + 60^2 = 65^2$ to confirm $\\angle CAE = 90^{\\circ}$; scale $AE$ by $15:25 = 3:5$ to get $DE = 36\\,\\mathrm{cm}$, then use $\\angle BDE = 90^{\\circ}$ for the area",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle ACE \\sim \\triangle DBE\\;(\\mathrm{AAA})$",
        en: "$\\triangle ACE \\sim \\triangle DBE\\;(\\mathrm{AAA})$",
      },
    },
    {
      part: "(b)(i)",
      text: {
        "zh-HK": "是；$AC^2 + AE^2 = 4225 = CE^2$",
        en: "Yes; $AC^2 + AE^2 = 4225 = CE^2$",
      },
    },
    {
      part: "(b)(ii)",
      text: {
        "zh-HK": "$270\\,\\mathrm{cm}^2$",
        en: "$270\\,\\mathrm{cm}^2$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見到重疊三角形共用一頂點 $E$ 並已知一組等角，立刻配公共角與內角和秒證 $\\triangle ACE \\sim \\triangle DBE$（AAA）！到 (b) 時認出 $25$、$60$、$65$ 就是 $5\\text{-}12\\text{-}13$ 的 5 倍勾股數，驗證 $25^2 + 60^2 = 4225 = 65^2$ 即得 $\\angle CAE = 90^{\\circ}$；按相似比 $\\frac{3}{5}$ 求得 $DE = 36\\,\\mathrm{cm}$，配 $\\angle BDE = 90^{\\circ}$ 算得面積 $270\\,\\mathrm{cm}^2$（亦可用面積比 $750 \\times (\\frac{3}{5})^2 = 270\\,\\mathrm{cm}^2$ 覆核）！",
    en: "When nested triangles share vertex $E$ with one given equal angle pair, add the common angle and triangle angle sum to prove $\\triangle ACE \\sim \\triangle DBE$ (AAA)! In (b), recognize $25$-$60$-$65$ as $5\\times(5\\text{-}12\\text{-}13)$, show $25^2 + 60^2 = 4225 = 65^2$ for $\\angle CAE = 90^{\\circ}$, scale $AE$ by $\\frac{3}{5}$ to get $DE = 36\\,\\mathrm{cm}$, and compute $\\frac{1}{2}(15)(36) = 270\\,\\mathrm{cm}^2$ (also verifiable via area ratio $750 \\times (\\frac{3}{5})^2 = 270\\,\\mathrm{cm}^2$)!",
  },
};
