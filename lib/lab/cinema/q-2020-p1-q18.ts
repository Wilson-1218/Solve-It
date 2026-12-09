import type { LabPrototype } from "../types.ts";

export const Q_2020_P1_Q18: LabPrototype = {
  id: "dse-2020-p1-q18",
  questionId: "dse-2020-p1-q18",
  wave: 11,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "切線與相似 · 分部精解",
    en: "Tangent & Similar △s",
  },
  title: {
    "zh-HK": "2020 P1 Q18 · 圓與切線 · 相似證明與周界",
    en: "2020 P1 Q18 · Circles & Tangents · Similarity & Perimeter",
  },
  topicTag: {
    "zh-HK": "cp-11 圓與切線性質",
    en: "cp-11 Circles & Tangents",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖 2 中，", en: "In Fig. 2, " },
    },
    {
      text: {
        "zh-HK": "$U$、$V$、$W$ 在圓 $C$ 上",
        en: "$U$, $V$, $W$ lie on circle $C$",
      },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "$TU$ 切圓於 $U$",
        en: "$TU$ is tangent at $U$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "$TVW$ 為直線",
        en: "$TVW$ is a straight line",
      },
      givenId: "g-line",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "(a) 證 $\\triangle UTV \\sim \\triangle WTU$。",
        en: "(a) Prove $\\triangle UTV \\sim \\triangle WTU$. ",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "(b) 已知 ", en: "(b) Given " },
    },
    {
      text: {
        "zh-HK": "$VW$ 為直徑",
        en: "$VW$ is a diameter",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "$TU=780\\,\\mathrm{cm}$、$TV=325\\,\\mathrm{cm}$",
        en: "$TU=780\\,\\mathrm{cm}$, $TV=325\\,\\mathrm{cm}$",
      },
      givenId: "g-lengths",
    },
    {
      text: { "zh-HK": "：", en: ": " },
    },
    {
      text: {
        "zh-HK": "(i) 以 $\\pi$ 表 $C$ 的圓周；(ii) 判斷 $\\triangle UVW$ 周界是否超過 $35\\,\\mathrm{m}$。",
        en: "(i) find circumference of $C$ in $\\pi$; (ii) does perimeter of $\\triangle UVW$ exceed $35\\,\\mathrm{m}$?",
      },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "U、V、W 三點在圓 C 上",
        en: "Points U, V, W lie on circle C",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "U", tone: "primary" },
        { id: "V", tone: "primary" },
        { id: "W", tone: "primary" },
      ],
    },
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "TU 是圓 C 在 U 的切線",
        en: "TU is the tangent to circle C at U",
      },
      circles: [{ centerId: "O", tone: "secondary" }],
      segments: [
        {
          a: "T",
          b: "U",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [12, 22],
        },
      ],
      points: [{ id: "U", tone: "primary" }],
    },
    "g-line": {
      id: "g-line",
      caption: {
        "zh-HK": "TVW 是一條直線",
        en: "TVW is a straight line",
      },
      segments: [{ a: "T", b: "W", tone: "primary" }],
      points: [
        { id: "T", tone: "primary" },
        { id: "V", tone: "primary" },
        { id: "W", tone: "primary" },
      ],
    },
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "(b) 已知 VW 是圓 C 的直徑",
        en: "(b) Given VW is a diameter of circle C",
      },
      circles: [{ centerId: "O", tone: "secondary" }],
      segments: [
        {
          a: "V",
          b: "W",
          tone: "primary",
          label: { "zh-HK": "直徑", en: "Diameter" },
          labelOffset: [16, -24],
        },
      ],
      points: [
        { id: "V", tone: "primary" },
        { id: "W", tone: "primary" },
      ],
    },
    "g-lengths": {
      id: "g-lengths",
      caption: {
        "zh-HK": "(b) 已知 TU = 780 cm 及 TV = 325 cm",
        en: "(b) Given TU = 780 cm and TV = 325 cm",
      },
      segments: [
        { a: "T", b: "U", tone: "primary", label: "780 cm", labelOffset: [12, 22] },
        { a: "T", b: "V", tone: "primary", label: "325 cm", labelOffset: [16, -20] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-uvw",
    caption: {
      "zh-HK": "鎖定目標：證明相似並求圓周及 △UVW 周界",
      en: "Target: prove similarity, then find circumference & perimeter of △UVW",
    },
    polygons: [{ points: ["U", "V", "W"], tone: "target" }],
  },
  targetLabel: {
    "zh-HK": "(a) 證相似 ｜ (b) 圓周與周界判斷",
    en: "(a) Prove ~ △s | (b) Circumference & perimeter",
  },
  partLabels: {
    setup: { "zh-HK": "① 讀圖佈局", en: "① Map Strategy" },
    solve: { "zh-HK": "② 分部推演", en: "② Solve Parts (a)–(b)" },
  },
  frames: [
    // ── Part 1: Setup & Strategy (ZERO derived tone, ZERO computed numbers) ──
    {
      id: "s1-map-triangles",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看圖 (a)：切線 $TU$ 與直線 $TVW$ 構成大小重疊的 $\\triangle UTV$ 與 $\\triangle WTU$，兩者共用頂角 $T$。",
        en: "Start with (a): tangent $TU$ and line $TVW$ form overlapping $\\triangle UTV$ and $\\triangle WTU$ sharing vertex $T$.",
      },
      formula: {
        "zh-HK": "部署：先證 $\\triangle UTV \\sim \\triangle WTU$，再借邊比攻克 (b) 圓周與 $\\triangle UVW$ 周界",
        en: "Plan: prove $\\triangle UTV \\sim \\triangle WTU$ first, then use side ratios for (b)",
      },
      highlight: {
        id: "h-s1-map-triangles",
        caption: {
          "zh-HK": "認出重疊的 △UTV 與 △WTU 及已知邊長",
          en: "Spot overlapping △UTV and △WTU with given lengths",
        },
        polygons: [
          { points: ["U", "T", "V"], tone: "primary" },
          { points: ["W", "T", "U"], tone: "secondary", dashed: true, fillHidden: true },
        ],
        segments: [
          { a: "T", b: "U", tone: "primary", label: "780 cm", labelOffset: [12, 22] },
          { a: "T", b: "V", tone: "primary", label: "325 cm", labelOffset: [16, -20] },
          { a: "U", b: "V", tone: "primary" },
          { a: "U", b: "W", tone: "secondary" },
          { a: "V", b: "W", tone: "secondary" },
        ],
        angles: [
          { vertex: "T", arm1: "U", arm2: "V", tone: "primary", radius: 46 },
        ],
      },
      callout: {
        custom: { "zh-HK": "重疊大小三角形", en: "Overlapping triangles" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "T", b: "U", tone: "primary", strokeHidden: true, label: "780 cm", labelOffset: [12, 22] },
          { a: "T", b: "V", tone: "primary", strokeHidden: true, label: "325 cm", labelOffset: [16, -20] },
        ],
      },
    },
    {
      id: "s2-checkpoint-alt-seg",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "兩三角形已有公共角 $\\angle T$，只需再找一對等角：看看切線 $TU$、弦 $UV$ 與 $\\angle TWU$ 的關係！",
        en: "Both triangles share $\\angle T$; we need one more equal pair—check tangent $TU$, chord $UV$ and $\\angle TWU$!",
      },
      highlight: {
        id: "h-s2-checkpoint-alt-seg",
        caption: {
          "zh-HK": "切線 TU 與弦 UV 夾角 ∠TUV，跟 ∠TWU 有什麼關係？",
          en: "How does ∠TUV between tangent TU and chord UV relate to ∠TWU?",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        segments: [
          { a: "T", b: "U", tone: "primary" },
          { a: "U", b: "V", tone: "primary" },
          { a: "W", b: "U", tone: "secondary" },
          { a: "W", b: "V", tone: "secondary" },
        ],
        angles: [
          { vertex: "U", arm1: "T", arm2: "V", tone: "target", radius: 34, label: "?", labelOffset: [2, -2] },
          { vertex: "W", arm1: "T", arm2: "U", tone: "target", radius: 34, label: "?", labelOffset: [4, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定關鍵等角", en: "Find the key equal ∠" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-2020-p1-q18-alt-seg",
        prompt: {
          "zh-HK": "動動腦：切線 $TU$ 與弦 $UV$ 夾出的 $\\angle TUV$，憑哪個圓定理會等於 $\\angle TWU$？",
          en: "Think: which circle theorem equates $\\angle TUV$ between tangent $TU$ and chord $UV$ to $\\angle TWU$?",
        },
        options: [
          {
            id: "opt-same-seg",
            label: { "zh-HK": "同弓形內的圓周角", en: "Angles in the same segment" },
            correct: false,
            hint: {
              "zh-HK": "$TU$ 是圓外切線而非圓內弦，無法直接套用同弓形內的圓周角。",
              en: "$TU$ is a tangent outside the circle, not a chord inside it.",
            },
          },
          {
            id: "opt-opp-cyclic",
            label: { "zh-HK": "圓內接四邊形對角", en: "Opposite angles of cyclic quad." },
            correct: false,
            hint: {
              "zh-HK": "點 $T$ 在圓外，$T, U, V, W$ 並不共圓，再想想切線與弦的夾角定理。",
              en: "$T$ lies outside the circle so $T, U, V, W$ are not concyclic—check tangent-and-chord theorems.",
            },
          },
          {
            id: "opt-alt-seg",
            label: { "zh-HK": "交錯弓形的圓周角", en: "Angle in alternate segment" },
            correct: true,
            hint: {
              "zh-HK": "答對！切線 $TU$ 與弦 $UV$ 的夾角等於弦 $UV$ 所對交錯弓形上的圓周角 $\\angle TWU$。",
              en: "Spot on! The angle between tangent $TU$ and chord $UV$ equals $\\angle TWU$ in the alternate segment.",
            },
          },
        ],
      },
    },

    // ── Part 2: Forward Proofs & Calculations (1 theorem per frame) ──────────
    {
      id: "f1-alt-segment",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "由交錯弓形的圓周角，切線 $TU$ 與弦 $UV$ 的夾角 $\\angle TUV$ 等於弦 $UV$ 所對圓周角 $\\angle TWU$。",
        en: "By angle in the alternate segment, $\\angle TUV$ between tangent $TU$ and chord $UV$ equals $\\angle TWU$.",
      },
      formula: {
        "zh-HK": "$\\angle TUV = \\angle TWU$",
        en: "$\\angle TUV = \\angle TWU$",
      },
      highlight: {
        id: "h-f1-alt-segment",
        caption: {
          "zh-HK": "交錯弓形的圓周角：∠TUV = ∠TWU",
          en: "∠ in alt. segment: ∠TUV = ∠TWU",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        segments: [
          { a: "T", b: "U", tone: "primary" },
          { a: "U", b: "V", tone: "primary" },
          { a: "W", b: "U", tone: "derived" },
          { a: "W", b: "V", tone: "derived" },
        ],
        angles: [
          { vertex: "U", arm1: "T", arm2: "V", tone: "primary", radius: 34, label: "α", labelOffset: [2, -2] },
          { vertex: "W", arm1: "T", arm2: "U", tone: "derived", radius: 34, label: "α", labelOffset: [4, 4] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "U", arm1: "T", arm2: "V", radius: 34 },
            to: { kind: "angle", vertex: "W", arm1: "T", arm2: "U", radius: 34 },
            tone: "derived",
            curve: 44,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "U", arm1: "T", arm2: "V", tone: "primary", radius: 34, label: "α", labelOffset: [2, -2] },
          { vertex: "W", arm1: "T", arm2: "U", tone: "derived", radius: 34, label: "α", labelOffset: [4, 4] },
        ],
      },
    },
    {
      id: "f2-prove-similar",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "配合公共角 $\\angle UTV = \\angle WTU$，兩組對應角相等（第三組亦相等），即證 $\\triangle UTV \\sim \\triangle WTU$！",
        en: "With common angle $\\angle UTV = \\angle WTU$, two pairs of angles match (hence all three), proving $\\triangle UTV \\sim \\triangle WTU$!",
      },
      formula: {
        "zh-HK": "$\\angle TUV = \\angle TWU,\\; \\angle UTV = \\angle WTU \\implies \\triangle UTV \\sim \\triangle WTU\\;(\\mathrm{AAA})$",
        en: "$\\angle TUV = \\angle TWU,\\; \\angle UTV = \\angle WTU \\implies \\triangle UTV \\sim \\triangle WTU\\;(\\mathrm{AAA})$",
      },
      highlight: {
        id: "h-f2-prove-similar",
        caption: {
          "zh-HK": "兩角相等得 △UTV ~ △WTU (AAA)",
          en: "△UTV ~ △WTU by AAA",
        },
        polygons: [
          { points: ["U", "T", "V"], tone: "primary" },
          { points: ["W", "T", "U"], tone: "derived", dashed: true, fillHidden: true },
        ],
        segments: [
          { a: "T", b: "U", tone: "derived" },
          { a: "T", b: "W", tone: "derived" },
          { a: "U", b: "V", tone: "primary" },
          { a: "U", b: "W", tone: "derived" },
        ],
        angles: [
          { vertex: "U", arm1: "T", arm2: "V", tone: "primary", radius: 34, label: "α", labelOffset: [2, -2] },
          { vertex: "W", arm1: "T", arm2: "U", tone: "derived", radius: 34, label: "α", labelOffset: [4, 4] },
          { vertex: "T", arm1: "U", arm2: "V", tone: "derived", radius: 46, doubleArc: true, label: "β", labelOffset: [-4, -1] },
        ],
      },
      callout: {
        theorem: {
          zh: "相似三角形",
          en: "AAA",
        },
        tone: "derived",
      },
    },
    {
      id: "f3-find-tw",
      phase: "solve",
      partTag: "(b)(i)",
      subtitle: {
        "zh-HK": "轉入 (b)(i)：利用 (a) 相似三角形 $\\triangle UTV \\sim \\triangle WTU$ 的對應邊成比例，先求出全段 $TW$。",
        en: "For (b)(i), use corresponding sides of $\\triangle UTV \\sim \\triangle WTU$ from (a) to find the full segment $TW$.",
      },
      formula: {
        "zh-HK": "$\\dfrac{TW}{TU} = \\dfrac{TU}{TV} \\implies TW = \\dfrac{780^{2}}{325} = 1872\\,\\mathrm{cm}$",
        en: "$\\dfrac{TW}{TU} = \\dfrac{TU}{TV} \\implies TW = \\dfrac{780^{2}}{325} = 1872\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f3-find-tw",
        caption: {
          "zh-HK": "對應邊比例求得 TW = 1872 cm",
          en: "Corresponding sides give TW = 1872 cm",
        },
        polygons: [
          { points: ["U", "T", "V"], tone: "primary" },
          { points: ["W", "T", "U"], tone: "derived", dashed: true, fillHidden: true },
        ],
        segments: [
          { a: "T", b: "U", tone: "primary", label: "780 cm", labelOffset: [12, 22] },
          { a: "T", b: "V", tone: "primary", label: "325 cm", labelOffset: [16, -20] },
          { a: "T", b: "W", tone: "derived", label: "TW = 1872 cm", labelOffset: [-26, -54] },
          { a: "U", b: "V", tone: "secondary" },
          { a: "U", b: "W", tone: "secondary" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "T", arm2: "V" },
        { kind: "angle", vertex: "W", arm1: "T", arm2: "U" },
      ],
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-circumference",
      phase: "solve",
      partTag: "(b)(i)",
      subtitle: {
        "zh-HK": "因 $TVW$ 為直線，減去 $TV$ 得直徑 $VW = 1547\\,\\mathrm{cm}$，乘以 $\\pi$ 即完成 (b)(i) 圓周！",
        en: "Since $TVW$ is straight, subtracting $TV$ gives diameter $VW = 1547\\,\\mathrm{cm}$, so circumference $= 1547\\pi\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$VW = 1872 - 325 = 1547\\,\\mathrm{cm} \\implies \\text{圓周} = 1547\\pi\\,\\mathrm{cm}$",
        en: "$VW = 1872 - 325 = 1547\\,\\mathrm{cm} \\implies \\mathrm{Circumference} = 1547\\pi\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f4-circumference",
        caption: {
          "zh-HK": "直徑 VW = 1547 cm，圓周 = 1547π cm",
          en: "Diameter VW = 1547 cm, circumference = 1547π cm",
        },
        circles: [{ centerId: "O", tone: "derived" }],
        segments: [
          { a: "V", b: "W", tone: "derived", label: "1547 cm", labelOffset: [16, -24] },
          { a: "T", b: "V", tone: "primary", label: "325 cm", labelOffset: [16, -20] },
        ],
        points: [
          {
            id: "O",
            tone: "derived",
            dotHidden: true,
            label: { "zh-HK": "圓周 = 1547π cm", en: "C = 1547π cm" },
            labelOffset: [218, -72],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "T", arm2: "V" },
        { kind: "angle", vertex: "W", arm1: "T", arm2: "U" },
      ],
      callout: {
        custom: { "zh-HK": "直徑與圓周公式", en: "Diameter & circumference" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "V", b: "W", tone: "derived", strokeHidden: true, label: "1547 cm", labelOffset: [16, -24] },
        ],
        points: [
          {
            id: "O",
            tone: "derived",
            dotHidden: true,
            label: { "zh-HK": "圓周 = 1547π cm", en: "C = 1547π cm" },
            labelOffset: [218, -72],
          },
        ],
      },
    },
    {
      id: "f5-semicircle-right",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "進入 (b)(ii)：已知 $VW$ 是圓 $C$ 的直徑，由半圓上的圓周角即得 $\\angle VUW = 90^{\\circ}$！",
        en: "Now for (b)(ii): since $VW$ is a diameter of $C$, angle in a semi-circle gives $\\angle VUW = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$VW\\;\\text{為直徑} \\implies \\angle VUW = 90^{\\circ}$",
        en: "$VW\\;\\text{is a diameter} \\implies \\angle VUW = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f5-semicircle-right",
        caption: {
          "zh-HK": "半圓上的圓周角：∠VUW = 90°",
          en: "∠ in semi-circle: ∠VUW = 90°",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        polygons: [{ points: ["U", "V", "W"], tone: "derived" }],
        segments: [
          { a: "V", b: "W", tone: "primary", label: "1547 cm", labelOffset: [16, -24] },
          { a: "U", b: "V", tone: "derived" },
          { a: "U", b: "W", tone: "derived" },
        ],
        angles: [
          {
            vertex: "U",
            arm1: "V",
            arm2: "W",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [4, -6],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "T", arm2: "V" },
        { kind: "angle", vertex: "W", arm1: "T", arm2: "U" },
      ],
      callout: {
        theorem: {
          zh: "半圓上的圓周角",
          en: "∠ in semi-circle",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "U", arm1: "V", arm2: "W", tone: "primary", rightAngle: true, radius: 16 },
        ],
      },
    },
    {
      id: "f6-side-ratio",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "再借 (a) 相似三角形對應邊，得出直角兩邊比例 $UV : UW = 5 : 12$，設 $UV = 5k$、$UW = 12k$。",
        en: "Reuse corresponding sides from (a) to get leg ratio $UV : UW = 5 : 12$, so let $UV = 5k$ and $UW = 12k$.",
      },
      formula: {
        "zh-HK": "$\\dfrac{UV}{UW} = \\dfrac{TV}{TU} = \\dfrac{325}{780} = \\dfrac{5}{12} \\implies UV = 5k,\\; UW = 12k$",
        en: "$\\dfrac{UV}{UW} = \\dfrac{TV}{TU} = \\dfrac{325}{780} = \\dfrac{5}{12} \\implies UV = 5k,\\; UW = 12k$",
      },
      highlight: {
        id: "h-f6-side-ratio",
        caption: {
          "zh-HK": "相似邊比得 UV : UW = 5 : 12",
          en: "Similar side ratio gives UV : UW = 5 : 12",
        },
        segments: [
          { a: "T", b: "V", tone: "primary", label: "325 cm", labelOffset: [16, -20] },
          { a: "T", b: "U", tone: "primary", label: "780 cm", labelOffset: [12, 22] },
          { a: "U", b: "V", tone: "derived", label: "5k", labelOffset: [20, 18] },
          { a: "U", b: "W", tone: "derived", label: "12k", labelOffset: [-42, 18] },
          { a: "V", b: "W", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "U", b: "V" },
            to: { kind: "segment", a: "U", b: "W" },
            tone: "derived",
            curve: 46,
            label: "5 : 12",
            labelOffset: [4, -8],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "T", arm2: "V" },
        { kind: "angle", vertex: "W", arm1: "T", arm2: "U" },
      ],
      callout: {
        theorem: {
          zh: "相似三角形對應邊",
          en: "corr. sides, ~ △s",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "U", b: "V", tone: "derived", strokeHidden: true, label: "5k", labelOffset: [20, 18] },
          { a: "U", b: "W", tone: "derived", strokeHidden: true, label: "12k", labelOffset: [-42, 18] },
        ],
      },
    },
    {
      id: "f7-pythagoras",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "在直角 $\\triangle UVW$ 套用畢氏定理（5-12-13），解得 $k = 119$，立即算出 $UV = 595\\,\\mathrm{cm}$、$UW = 1428\\,\\mathrm{cm}$！",
        en: "By Pythagoras' theorem in right $\\triangle UVW$ (5-12-13), $k = 119$, giving $UV = 595\\,\\mathrm{cm}$ and $UW = 1428\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$(5k)^{2}+(12k)^{2}=1547^{2} \\implies 13k=1547,\\; k=119 \\implies UV=595,\\; UW=1428$",
        en: "$(5k)^{2}+(12k)^{2}=1547^{2} \\implies 13k=1547,\\; k=119 \\implies UV=595,\\; UW=1428$",
      },
      highlight: {
        id: "h-f7-pythagoras",
        caption: {
          "zh-HK": "畢氏定理求得 UV = 595 cm、UW = 1428 cm",
          en: "Pythagoras' theorem gives UV = 595 cm and UW = 1428 cm",
        },
        polygons: [{ points: ["U", "V", "W"], tone: "derived" }],
        segments: [
          { a: "V", b: "W", tone: "primary", label: "1547 cm", labelOffset: [16, -24] },
          { a: "U", b: "V", tone: "derived", label: "595 cm", labelOffset: [26, 20] },
          { a: "U", b: "W", tone: "derived", label: "1428 cm", labelOffset: [-48, 22] },
        ],
        angles: [
          { vertex: "U", arm1: "V", arm2: "W", tone: "primary", rightAngle: true, radius: 16 },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "T", arm2: "V" },
        { kind: "angle", vertex: "W", arm1: "T", arm2: "U" },
      ],
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "U", b: "V", tone: "derived", strokeHidden: true, label: "595 cm", labelOffset: [26, 20] },
          { a: "U", b: "W", tone: "derived", strokeHidden: true, label: "1428 cm", labelOffset: [-48, 22] },
        ],
      },
    },
    {
      id: "f8-perimeter-verdict",
      phase: "solve",
      partTag: "(b)(ii)",
      subtitle: {
        "zh-HK": "三邊相加得 $\\triangle UVW$ 周界 $3570\\,\\mathrm{cm} = 35.7\\,\\mathrm{m} > 35\\,\\mathrm{m}$，因此同意該聲稱！",
        en: "The perimeter of $\\triangle UVW$ is $3570\\,\\mathrm{cm} = 35.7\\,\\mathrm{m} > 35\\,\\mathrm{m}$, so we agree!",
      },
      formula: {
        "zh-HK": "$595 + 1428 + 1547 = 3570\\,\\mathrm{cm} = 35.7\\,\\mathrm{m} > 35\\,\\mathrm{m}$",
        en: "$595 + 1428 + 1547 = 3570\\,\\mathrm{cm} = 35.7\\,\\mathrm{m} > 35\\,\\mathrm{m}$",
      },
      highlight: {
        id: "h-f8-perimeter-verdict",
        caption: {
          "zh-HK": "△UVW 三邊和為 35.7 m > 35 m，同意該聲稱",
          en: "Perimeter of △UVW is 35.7 m > 35 m, so agree",
        },
        polygons: [
          {
            points: ["U", "V", "W"],
            tone: "target",
            label: { "zh-HK": "周界 35.7 m > 35 m", en: "Perim. 35.7 m > 35 m" },
            labelOffset: [-6, -12],
          },
        ],
        segments: [
          { a: "V", b: "W", tone: "target", label: "1547 cm", labelOffset: [16, -24] },
          { a: "U", b: "V", tone: "target", label: "595 cm", labelOffset: [26, 20] },
          { a: "U", b: "W", tone: "target", label: "1428 cm", labelOffset: [-48, 22] },
        ],
        angles: [
          { vertex: "U", arm1: "V", arm2: "W", tone: "target", rightAngle: true, radius: 16 },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "U", arm1: "T", arm2: "V" },
        { kind: "angle", vertex: "W", arm1: "T", arm2: "U" },
      ],
      callout: {
        custom: { "zh-HK": "同意該聲稱", en: "Agree with claim" },
        tone: "target",
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "核心相似", en: "Key Similarity" },
      text: {
        "zh-HK": "切線 $TU$ 與弦 $UV$ 藉交錯弓形的圓周角得 $\\angle TUV = \\angle TWU$，配公共角 $\\angle T$ 即證 $\\triangle UTV \\sim \\triangle WTU$。",
        en: "Tangent $TU$ and chord $UV$ give $\\angle TUV = \\angle TWU$ ($\\angle$ in alt. segment); with common $\\angle T$, $\\triangle UTV \\sim \\triangle WTU$.",
      },
    },
    {
      badge: { zh: "貫通 (b)", en: "Link to (b)" },
      text: {
        "zh-HK": "直徑 $VW$ 既定出圓周 $\\pi \\cdot VW$，亦令 $\\angle VUW = 90^{\\circ}$，結合相似邊比 $5:12$ 與畢氏定理即可求三邊長。",
        en: "Diameter $VW$ gives circumference $\\pi \\cdot VW$ and $\\angle VUW = 90^{\\circ}$; combining ratio $5:12$ with Pythagoras' theorem finds all sides.",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\triangle UTV \\sim \\triangle WTU$（AAA）",
        en: "$\\triangle UTV \\sim \\triangle WTU$ (AAA)",
      },
    },
    {
      part: "(b)(i)",
      text: {
        "zh-HK": "圓周 $= 1547\\pi\\,\\mathrm{cm}$",
        en: "Circumference $= 1547\\pi\\,\\mathrm{cm}$",
      },
    },
    {
      part: "(b)(ii)",
      text: {
        "zh-HK": "同意；周界 $= 35.7\\,\\mathrm{m} > 35\\,\\mathrm{m}$",
        en: "Yes; perimeter $= 35.7\\,\\mathrm{m} > 35\\,\\mathrm{m}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "這道 DSE 乙部經典題把「交錯弓形的圓周角 → 相似三角形 → 切割線求直徑 → 半圓直角與 5-12-13 畢氏定理」連成一氣；作答 (b)(ii) 切記把 cm 換算成 m（3570 cm = 35.7 m > 35 m）再清楚表態同意！",
    en: "This classic Section B question chains angle in the alternate segment, similar triangles, diameter via secant length, angle in a semi-circle, and a 5-12-13 right triangle—always convert cm to m ($3570\\,\\mathrm{cm} = 35.7\\,\\mathrm{m} > 35\\,\\mathrm{m}$) before stating your conclusion!",
  },
};
