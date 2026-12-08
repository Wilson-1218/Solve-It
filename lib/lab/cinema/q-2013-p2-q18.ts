import type { LabPrototype } from "../types.ts";

export const Q_2013_P2_Q18: LabPrototype = {
  id: "dse-2013-p2-q18",
  questionId: "dse-2013-p2-q18",
  wave: 4,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2013 P2 Q18 · 面積比例 · 梯形與中點對角線",
    en: "2013 P2 Q18 · Area Ratios · Trapezium & Midpoint Diagonal",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 梯形相似與同高分割",
    en: "jr-23 / jr-19 Trapezium Similarity & Area Split",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 為一梯形，其中 $AD \\parallel BC$ 且 $AD : BC = 2 : 3$", en: "$ABCD$ is a trapezium with $AD \\parallel BC$ and $AD : BC = 2 : 3$" },
      givenId: "g-trap",
    },
    {
      text: { "zh-HK": "。設 ", en: ". Let " },
    },
    {
      text: { "zh-HK": "$E$ 為 $BC$ 的中點", en: "$E$ be the mid-point of $BC$" },
      givenId: "g-mid",
    },
    {
      text: { "zh-HK": "。$AC$ 與 $DE$ 相交於 $F$。若 ", en: ". $AC$ and $DE$ intersect at $F$. If " },
    },
    {
      text: { "zh-HK": "$\\triangle CEF$ 的面積是 $36\\,\\mathrm{cm}^2$", en: "the area of $\\triangle CEF$ is $36\\,\\mathrm{cm}^2$" },
      givenId: "g-area-cef",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "梯形 $ABCD$ 的面積是", en: "the area of the trapezium $ABCD$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-trap": {
      id: "g-trap",
      caption: { "zh-HK": "AD // BC 且 AD : BC = 2 : 3", en: "AD // BC and AD : BC = 2 : 3" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "A", b: "D", tone: "primary", parallelCount: 1 },
        { a: "B", b: "C", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-mid": {
      id: "g-mid",
      caption: { "zh-HK": "E 為 BC 中點，即 BE = EC", en: "E is midpoint of BC (BE = EC)" },
      segments: [
        { a: "B", b: "E", tone: "secondary", tickCount: 1 },
        { a: "E", b: "C", tone: "secondary", tickCount: 1 },
      ],
    },
    "g-area-cef": {
      id: "g-area-cef",
      caption: { "zh-HK": "已知 △CEF 面積 = 36 cm²", en: "Given Area(△CEF) = 36 cm²" },
      polygons: [
        { points: ["C", "E", "F"], tone: "primary", label: "36 cm²", labelOffset: [0, 4] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-abcd",
    caption: { "zh-HK": "所求梯形 ABCD 的面積", en: "Target area of trapezium ABCD" },
    polygons: [{ points: ["A", "B", "C", "D"], tone: "target", label: "?", labelOffset: [-6, 0] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-scale-cp",
      phase: "setup",
      subtitle: {
        "zh-HK": "既要符合 $AD : BC = 2 : 3$，又要讓 $BC$ 被中點 $E$ 平分而不出現小數，應把 $BC$ 統一設成多長？",
        en: "We need $AD : BC = 2 : 3$ AND clean halves $BE = EC$ without decimals — how should we scale $BC$?",
      },
      highlight: {
        id: "h-s1-base",
        caption: { "zh-HK": "AD : BC = 2 : 3 且 E 平分 BC", en: "AD : BC = 2 : 3 with E midpoint of BC" },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1 },
          { a: "B", b: "E", tone: "secondary", tickCount: 1 },
          { a: "E", b: "C", tone: "secondary", tickCount: 1 },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "D", offset: [0, 0] },
            to: { kind: "segment", a: "B", b: "C", offset: [0, 0] },
            tone: "primary",
            dashed: true,
            curve: 34,
            label: "2 : 3",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "設計無分數比例尺", en: "Avoid fractional midpoints" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2013-q18-6k",
        prompt: {
          "zh-HK": "動動腦：由 $AD : BC = 2 : 3$ 且 $E$ 是 $BC$ 中點，應設哪一組整數比例才能令 $AD$、$BE$、$EC$ 全是整數？",
          en: "Think: Since $AD : BC = 2 : 3$ and $E$ bisects $BC$, which scale makes $AD, BE, EC$ all integers?",
        },
        options: [
          {
            id: "opt-2-3",
            label: { "zh-HK": "$AD = 2k,\\; BC = 3k$", en: "$AD = 2k,\\; BC = 3k$" },
            correct: false,
            hint: {
              "zh-HK": "若 $BC = 3k$，平分後 $BE = EC = 1.5k$ 會出現小數或分數！",
              en: "If $BC = 3k$, half of $3k$ becomes $1.5k$ — a decimal!",
            },
          },
          {
            id: "opt-3-4",
            label: { "zh-HK": "$AD = 3k,\\; BC = 4k$", en: "$AD = 3k,\\; BC = 4k$" },
            correct: false,
            hint: {
              "zh-HK": "$3 : 4$ 並不等於題目給的 $2 : 3$ 啊！",
              en: "$3 : 4$ does not preserve the given ratio $2 : 3$!",
            },
          },
          {
            id: "opt-4-6",
            label: { "zh-HK": "$AD = 4k,\\; BC = 6k$", en: "$AD = 4k,\\; BC = 6k$" },
            correct: true,
            hint: {
              "zh-HK": "完全正確！同時乘 $2$ 設 $AD = 4k, BC = 6k$，立即得出 $BE = EC = 3k$ 全整數！",
              en: "Spot on! Doubling to $AD = 4k, BC = 6k$ gives crisp integers $BE = EC = 3k$!",
            },
          },
        ],
      },
    },
    {
      id: "s2-sim-adf-cef",
      phase: "setup",
      subtitle: {
        "zh-HK": "因 $AD // EC$，漏斗形 $\\triangle ADF \\sim \\triangle CEF$，按底比 $4k : 3k$ 把斜線 $DF : FE$ 也鎖成 $4m : 3m$！",
        en: "Since $AD // EC$, hourglass $\\triangle ADF \\sim \\triangle CEF$ ($4k : 3k$) locks slanted ratio $DF : FE = 4m : 3m$!",
      },
      visualRatioAlign: [
        { left: "AD = 4k, BC = 6k", multiplier: "E 中點", right: "BE = EC = 3k", highlightToken: "4k" },
        { left: "AD : EC = 4k : 3k", multiplier: "\\implies", right: "DF : FE = 4m : 3m", highlightToken: "4m" },
      ],
      highlight: {
        id: "h-s2-sim",
        caption: { "zh-HK": "漏斗相似鎖定完整雙比例尺", en: "Hourglass similarity locks complete dual scale" },
        polygons: [
          { points: ["A", "D", "F"], tone: "primary" },
          { points: ["C", "E", "F"], tone: "secondary", dashed: true },
        ],
        segments: [
          { a: "A", b: "D", tone: "primary", label: "4k", labelOffset: [0, -18], parallelCount: 1 },
          { a: "E", b: "C", tone: "secondary", label: "3k", labelOffset: [0, 18], parallelCount: 1 },
          { a: "D", b: "F", tone: "primary", label: "4m", labelOffset: [-22, -10] },
          { a: "F", b: "E", tone: "secondary", label: "3m", labelOffset: [-22, -6] },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "4k", labelOffset: [0, -18] },
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 18] },
          { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 18] },
          { a: "D", b: "F", tone: "primary", strokeHidden: true, label: "4m", labelOffset: [-22, -10] },
          { a: "F", b: "E", tone: "primary", strokeHidden: true, label: "3m", labelOffset: [-22, -6] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-adf",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$\\triangle CEF \\sim \\triangle ADF$（邊比 $3k : 4k$），面積按平方比 $(4/3)^2$ 放大得 $\\triangle ADF$！",
        en: "Step 1: $\\triangle CEF \\sim \\triangle ADF$ ($3k : 4k$); scale by $(4/3)^2$ to obtain $\\triangle ADF$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ADF) = 36 \\times \\left(\\frac{4}{3}\\right)^2 = 36 \\times \\frac{16}{9} = 64\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ADF) = 36 \\times \\left(\\frac{4}{3}\\right)^2 = 36 \\times \\frac{16}{9} = 64\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-adf",
        caption: { "zh-HK": "相似面積平方倍得 △ADF = 64 cm²", en: "Squared side ratio gives △ADF = 64 cm²" },
        polygons: [
          { points: ["C", "E", "F"], tone: "primary", label: "36 cm²", labelOffset: [0, 4] },
          { points: ["A", "D", "F"], tone: "derived", label: "64 cm²", labelOffset: [0, 0] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["C", "E", "F"], offset: [0, -14] },
            to: { kind: "polygon", points: ["A", "D", "F"], offset: [0, 14] },
            tone: "derived",
            curve: 34,
            label: "× 16/9",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["C", "E", "F"], tone: "primary", strokeHidden: true, label: "36 cm²", labelOffset: [0, 4] },
          { points: ["A", "D", "F"], tone: "derived", strokeHidden: true, label: "64 cm²", labelOffset: [0, 0] },
        ],
      },
    },
    {
      id: "f2-cdf",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：$\\triangle CDF$ 與 $\\triangle CEF$（$36$）共頂點 $C$ 且底邊共線（$DF : FE = 4m : 3m$），算出 $\\triangle CDF = 48\\,\\mathrm{cm}^2$！",
        en: "Step 2: $\\triangle CDF$ and $\\triangle CEF$ ($36$) share vertex $C$ along $DE$ ($4m : 3m$), giving $\\triangle CDF = 48\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle CDF) = 36 \\times \\frac{4m}{3m} = 48\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle CDF) = 36 \\times \\frac{4m}{3m} = 48\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-cdf",
        caption: { "zh-HK": "同高底比 4m : 3m 得 △CDF = 48 cm²", en: "Base ratio 4m : 3m gives △CDF = 48 cm²" },
        polygons: [
          { points: ["C", "E", "F"], tone: "primary", label: "36 cm²", labelOffset: [0, 4] },
          { points: ["C", "D", "F"], tone: "derived", label: "48 cm²", labelOffset: [0, 0] },
        ],
        segments: [
          { a: "D", b: "F", tone: "derived" },
          { a: "F", b: "E", tone: "primary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["C", "E", "F"], offset: [10, -8] },
            to: { kind: "polygon", points: ["C", "D", "F"], offset: [-10, 10] },
            tone: "derived",
            curve: 30,
            label: "× 4/3",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
        calloutOffset: [-140, 0],
      },
      persistOverlay: {
        polygons: [
          { points: ["C", "D", "F"], tone: "derived", strokeHidden: true, label: "48 cm²", labelOffset: [0, 0] },
        ],
      },
    },
    {
      id: "f3-acd-abc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：右半 $\\triangle ACD = 64 + 48 = 112\\,\\mathrm{cm}^2$；它與左半 $\\triangle ABC$ 同夾於平行線間，按上底 $4k$ 與下底 $6k$ 求得 $\\triangle ABC$！",
        en: "Step 3: Right $\\triangle ACD = 64 + 48 = 112\\,\\mathrm{cm}^2$; sharing height with $\\triangle ABC$, scale $4k \\to 6k$ gives $\\triangle ABC$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ABC) = (64 + 48) \\times \\frac{6k}{4k} = 112 \\times \\frac{3}{2} = 168\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ABC) = (64 + 48) \\times \\frac{6k}{4k} = 112 \\times \\frac{3}{2} = 168\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-abc",
        caption: { "zh-HK": "平行線等高底比 4k : 6k 得 △ABC = 168 cm²", en: "Equal height between parallels gives △ABC = 168 cm²" },
        polygons: [
          { points: ["A", "C", "D"], tone: "secondary", dashed: true, fillHidden: true, label: "△ACD = 112 cm²", labelOffset: [98, -32], leader: true },
          { points: ["A", "B", "C"], tone: "derived", label: "168 cm²", labelOffset: [-34, 4] },
        ],
        segments: [
          { a: "A", b: "D", tone: "secondary" },
          { a: "B", b: "C", tone: "derived" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "C", "D"], offset: [-20, -10] },
            to: { kind: "polygon", points: ["A", "B", "C"], offset: [-14, 0] },
            tone: "derived",
            curve: -32,
            label: "× 3/2",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["C", "E", "F"] },
        { kind: "polygon", points: ["A", "D", "F"] },
        { kind: "polygon", points: ["C", "D", "F"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "C"], tone: "derived", strokeHidden: true, label: "168 cm²", labelOffset: [-34, 4] },
          { points: ["A", "C", "D"], tone: "secondary", strokeHidden: true, fillHidden: true, label: "△ACD = 112 cm²", labelOffset: [98, -32], leader: true },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：將對角線切開的左右兩半 $\\triangle ABC$（$168$）與 $\\triangle ACD$（$112$）相加，即得整塊梯形 $ABCD$！（選 C）",
        en: "Step 4: Add the two halves $\\triangle ABC$ ($168$) and $\\triangle ACD$ ($112$) to obtain trapezium $ABCD$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(ABCD) = 168 + 112 = 280\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(ABCD) = 168 + 112 = 280\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-final",
        caption: { "zh-HK": "得出所求梯形 ABCD = 280 cm²", en: "Final trapezium ABCD = 280 cm²" },
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "target", label: "280 cm²", labelOffset: [-6, 0] },
        ],
      },
      callout: {
        custom: { "zh-HK": "兩半合拼得 ABCD", en: "Sum △ABC + △ACD" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "B", "C"] },
        { kind: "polygon", points: ["A", "C", "D"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "target", label: "280 cm²", labelOffset: [-6, 0] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "雙倍整數", en: "4k : 6k Scale" },
      text: {
        "zh-HK": "為配合中點 $E$ 把 $2:3$ 乘倍設成 $AD = 4k, BC = 6k$，令 $BE = EC = 3k$ 全整數並接出 $DF:FE = 4m:3m$",
        en: "Double $2:3$ to $AD = 4k, BC = 6k$ for midpoint $E$ ($BE = EC = 3k$) and lock $DF:FE = 4m:3m$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "遇中點＋比例即先把總比「乘 $2$」變成 $4k : 6k$ 免分數！算出右半 $\\triangle ACD = 64 + 48 = 112$ 後按底比 $4k : 6k$ 即推全梯形 $280$！",
    en: "Double ratios with midpoints ($4k : 6k$) to avoid fractions: find $\\triangle ACD = 64 + 48 = 112$, scale $4:6$ to $\\triangle ABC = 168$, total $280$!",
  },
};
