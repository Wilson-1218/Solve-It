import type { LabPrototype } from "../types.ts";

export const Q_2016_P2_Q20: LabPrototype = {
  id: "dse-2016-p2-q20",
  questionId: "dse-2016-p2-q20",
  wave: 4,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 設份推算",
    en: "Area Ratios · Unit Scaling",
  },
  title: {
    "zh-HK": "2016 P2 Q20 · 面積比例 · 並列正方形與斜線",
    en: "2016 P2 Q20 · Area Ratios · Three Adjacent Squares",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 相似三角形與正方形面積比",
    en: "jr-23 / jr-19 Similarity & Square Area Ratio",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$、$CDEF$ 及 $EFGH$ 都是正方形", en: "$ABCD$, $CDEF$ and $EFGH$ are squares" },
      givenId: "g-squares",
    },
    {
      text: { "zh-HK": "。$AG$ 分別截 $CD$ 及 $EF$ 於 $P$ 及 $Q$。", en: ". $AG$ cuts $CD$ and $EF$ at $P$ and $Q$ respectively. " },
    },
    {
      text: { "zh-HK": "四邊形 $DEQP$ 的面積與四邊形 $ABCP$ 的面積之比是", en: "The ratio of the area of quadrilateral $DEQP$ to the area of quadrilateral $ABCP$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-squares": {
      id: "g-squares",
      caption: { "zh-HK": "三個全等正方形並列，邊長相等且互相平行", en: "Three congruent squares lined side-by-side" },
      polygons: [
        { points: ["A", "B", "C", "D"], tone: "primary" },
        { points: ["C", "D", "E", "F"], tone: "secondary" },
        { points: ["E", "F", "G", "H"], tone: "primary" },
      ],
      segments: [
        { a: "D", b: "C", tone: "primary", parallelCount: 1 },
        { a: "E", b: "F", tone: "primary", parallelCount: 1 },
        { a: "H", b: "G", tone: "primary", parallelCount: 1 },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ratio",
    caption: { "zh-HK": "所求 DEQP 與 ABCP 面積之比", en: "Target ratio Area(DEQP) : Area(ABCP)" },
    polygons: [
      { points: ["D", "E", "Q", "P"], tone: "target", label: "?", labelOffset: [0, 0] },
      { points: ["A", "B", "C", "P"], tone: "derived", label: "?", labelOffset: [-4, 12] },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-three-squares",
      phase: "setup",
      subtitle: {
        "zh-HK": "三個全等正方形並排（$AD = DE = EH = HG$）；為免之後出現分數，把每個正方形邊長都設為 $3k$！",
        en: "Three congruent squares stand side-by-side; set each square side to $3k$ so every split stays integer!",
      },
      visualRatioAlign: [
        { left: "AD = DE = EH = 3k", multiplier: "\\implies", right: "AD : AE : AH = 3k : 6k : 9k", highlightToken: "3k" },
      ],
      highlight: {
        id: "h-s1-squares",
        caption: { "zh-HK": "設每個正方形邊長皆為 3k", en: "Set each square side length to 3k" },
        segments: [
          { a: "A", b: "D", tone: "primary", label: "3k", labelOffset: [0, -18] },
          { a: "D", b: "E", tone: "primary", label: "3k", labelOffset: [0, -18] },
          { a: "E", b: "H", tone: "primary", label: "3k", labelOffset: [0, -18] },
          { a: "H", b: "G", tone: "secondary", label: "3k", labelOffset: [24, 0] },
        ],
      },
      callout: {
        theorem: { zh: "正方形性質", en: "prop. of square" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "E", b: "H", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "H", b: "G", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [24, 0] },
        ],
      },
    },
    {
      id: "s2-dp-eq-scale",
      phase: "setup",
      subtitle: {
        "zh-HK": "因 $PD // QE // HG$，直角 $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$（底邊比 $3k : 6k : 9k = 1 : 2 : 3$），高也按同比例分割！",
        en: "Since $PD // QE // HG$, $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$ ($1 : 2 : 3$) splits the verticals in the same ratio!",
      },
      highlight: {
        id: "h-s2-dp-eq",
        caption: { "zh-HK": "相似比例切分垂直邊 DP 與 EQ", en: "Similarity splits vertical edges DP and EQ" },
        polygons: [
          { points: ["A", "D", "P"], tone: "primary" },
          { points: ["A", "E", "Q"], tone: "secondary" },
          { points: ["A", "H", "G"], tone: "secondary", fillHidden: true },
        ],
        segments: [
          { a: "D", b: "P", tone: "primary", parallelCount: 1 },
          { a: "E", b: "Q", tone: "secondary", parallelCount: 1 },
          { a: "H", b: "G", tone: "secondary", parallelCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2016-q20-cuts",
        prompt: {
          "zh-HK": "動動腦：由 $AD : AE : AH = 1 : 2 : 3$ 且 $HG = 3k$，垂直段 $DP$ 與 $EQ$ 分別長幾多 $k$？",
          en: "Think: With $AD : AE : AH = 1 : 2 : 3$ and $HG = 3k$, what are $DP$ and $EQ$?",
        },
        options: [
          {
            id: "opt-15-2",
            label: { "zh-HK": "$DP = 1.5k,\\; EQ = 2k$", en: "$DP = 1.5k,\\; EQ = 2k$" },
            correct: false,
            hint: {
              "zh-HK": "把 $HG = 3k$ 分成三等份，第 $1$ 層佔 $1$ 份（$1k$）、第 $2$ 層佔 $2$ 份（$2k$）啊！",
              en: "Splitting $HG = 3k$ into $3$ equal parts gives $1k$ at the 1st cut and $2k$ at the 2nd cut!",
            },
          },
          {
            id: "opt-1-2",
            label: { "zh-HK": "$DP = 1k,\\; EQ = 2k$", en: "$DP = 1k,\\; EQ = 2k$" },
            correct: true,
            hint: {
              "zh-HK": "完美！$DP = 1k$（餘 $PC = 2k$），$EQ = 2k$（餘 $QF = 1k$），全整數零分數！",
              en: "Spot on! $DP = 1k$ ($PC = 2k$) and $EQ = 2k$ ($QF = 1k$) — clean integers!",
            },
          },
          {
            id: "opt-2-3",
            label: { "zh-HK": "$DP = 2k,\\; EQ = 3k$", en: "$DP = 2k,\\; EQ = 3k$" },
            correct: false,
            hint: {
              "zh-HK": "$3k$ 已經是第三層最右邊的 $HG$，不是中間的 $EQ$！",
              en: "$3k$ is the full rightmost edge $HG$, not the middle segment $EQ$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-scale-pinned",
      phase: "setup",
      subtitle: {
        "zh-HK": "按 $1 : 2 : 3$ 切分垂直邊，得出整數分段 $DP = 1k, PC = 2k$ 與 $EQ = 2k, QF = 1k$，釘實全圖比例尺！",
        en: "Splitting the vertical sides in $1 : 2 : 3$ locks integer segments $DP = 1k, PC = 2k$ and $EQ = 2k, QF = 1k$!",
      },
      formula: {
        "zh-HK": "$DP = 1k,\\; PC = 2k,\\quad EQ = 2k,\\; QF = 1k$",
        en: "$DP = 1k,\\; PC = 2k,\\quad EQ = 2k,\\; QF = 1k$",
      },
      highlight: {
        id: "h-s3-scale-pinned",
        caption: { "zh-HK": "鎖定 3k 整數比例尺", en: "Integer 3k scale pinned on figure" },
        segments: [
          { a: "A", b: "D", tone: "primary" },
          { a: "D", b: "E", tone: "primary" },
          { a: "E", b: "H", tone: "primary" },
          { a: "H", b: "G", tone: "primary" },
          { a: "D", b: "P", tone: "primary" },
          { a: "P", b: "C", tone: "primary" },
          { a: "E", b: "Q", tone: "primary" },
          { a: "Q", b: "F", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定 3k 整數尺", en: "Integer 3k scale locked" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "E", b: "H", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "H", b: "G", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [24, 0] },
          { a: "D", b: "P", tone: "primary", strokeHidden: true, label: "1k", labelOffset: [-22, 0] },
          { a: "P", b: "C", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [-22, 0] },
          { a: "E", b: "Q", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [22, -4] },
          { a: "Q", b: "F", tone: "primary", strokeHidden: true, label: "1k", labelOffset: [22, 0] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Normalized Area Propagation ──────────────────────────────────
    {
      id: "f1-adp-aeq",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：設左上小角 $\\triangle ADP = a$；因 $\\triangle ADP \\sim \\triangle AEQ$（邊比 $1 : 2$），整塊 $\\triangle AEQ = 4a$！",
        en: "Step 1: Let $\\triangle ADP = a$; since $\\triangle ADP \\sim \\triangle AEQ$ ($1 : 2$), full $\\triangle AEQ = 4a$!",
      },
      formula: {
        "zh-HK": "$\\text{設 } \\mathrm{Area}(\\triangle ADP) = a \\implies \\mathrm{Area}(\\triangle AEQ) = a \\times 2^2 = 4a$",
        en: "$\\text{Let } \\mathrm{Area}(\\triangle ADP) = a \\implies \\mathrm{Area}(\\triangle AEQ) = a \\times 2^2 = 4a$",
      },
      highlight: {
        id: "h-f1-aeq",
        caption: { "zh-HK": "平方倍放大得 △AEQ = 4a", en: "Squared ratio gives △AEQ = 4a" },
        polygons: [
          { points: ["A", "D", "P"], tone: "primary", label: "a", labelOffset: [4, -2] },
          { points: ["A", "E", "Q"], tone: "derived", fillHidden: true, label: "△AEQ = 4a", labelOffset: [-16, -94], leader: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "D", "P"], offset: [16, -2] },
            to: { kind: "polygon", points: ["A", "E", "Q"], offset: [30, 8] },
            tone: "derived",
            curve: -24,
            label: "× 4",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
        calloutOffset: [0, 52],
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "D", "P"], tone: "primary", strokeHidden: true, label: "a", labelOffset: [4, -2] },
        ],
      },
    },
    {
      id: "f2-deqp",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：用整塊 $\\triangle AEQ$（$4a$）扣去左上小角 $\\triangle ADP$（$a$），鎖定四邊形 $DEQP = 3a$！",
        en: "Step 2: Subtract $\\triangle ADP$ ($a$) from $\\triangle AEQ$ ($4a$) to lock quadrilateral $DEQP = 3a$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(DEQP) = 4a - a = 3a$",
        en: "$\\mathrm{Area}(DEQP) = 4a - a = 3a$",
      },
      highlight: {
        id: "h-f2-deqp",
        caption: { "zh-HK": "大減小得 DEQP = 3a", en: "Subtract △ADP to get DEQP = 3a" },
        polygons: [
          { points: ["A", "E", "Q"], tone: "secondary", dashed: true, fillHidden: true, label: "△AEQ = 4a", labelOffset: [-16, -94], leader: true },
          { points: ["D", "E", "Q", "P"], tone: "derived", label: "3a", labelOffset: [0, 0] },
        ],
      },
      callout: {
        custom: { "zh-HK": "大減小得 DEQP", en: "Subtract △ADP" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["D", "E", "Q", "P"], tone: "derived", strokeHidden: true, label: "3a", labelOffset: [0, 0] },
        ],
      },
    },
    {
      id: "f3-adc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：連輔助對角線 $AC$；$\\triangle ADC$（底 $DC = 3k$）與 $\\triangle ADP$（底 $DP = 1k$）同高於 $AD$，故 $\\triangle ADC = 3a$！",
        en: "Step 3: Draw diagonal $AC$; $\\triangle ADC$ ($DC = 3k$) and $\\triangle ADP$ ($DP = 1k$) share height $AD$, so $\\triangle ADC = 3a$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ADC) = a \\times \\frac{3k}{1k} = 3a$",
        en: "$\\mathrm{Area}(\\triangle ADC) = a \\times \\frac{3k}{1k} = 3a$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f3-adc",
        caption: { "zh-HK": "同高底比 3k : 1k 得 △ADC = 3a", en: "Base ratio 3k : 1k gives △ADC = 3a" },
        polygons: [
          { points: ["A", "D", "P"], tone: "primary", label: "a", labelOffset: [4, -2] },
          { points: ["A", "D", "C"], tone: "derived", label: "3a", labelOffset: [-10, 14] },
        ],
        segments: [
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "D", b: "P", tone: "primary" },
          { a: "D", b: "C", tone: "derived" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "D", "P"], offset: [0, 6] },
            to: { kind: "polygon", points: ["A", "D", "C"], offset: [0, -10] },
            tone: "derived",
            curve: 28,
            label: "× 3",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
    },
    {
      id: "f4-abcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：對角線 $AC$ 平分正方形 $ABCD$，故整塊正方形面積為 $2 \\times 3a = 6a$！",
        en: "Step 4: Diagonal $AC$ bisects square $ABCD$, so full square $ABCD$ has area $2 \\times 3a = 6a$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(ABCD) = 2 \\times 3a = 6a$",
        en: "$\\mathrm{Area}(ABCD) = 2 \\times 3a = 6a$",
      },
      highlight: {
        id: "h-f4-abcd",
        caption: { "zh-HK": "整塊正方形 ABCD = 6a", en: "Full square ABCD = 6a" },
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "derived", fillHidden: true, label: "ABCD = 6a", labelOffset: [-137, 6], leader: true },
          { points: ["A", "D", "C"], tone: "secondary", label: "3a", labelOffset: [-10, 14] },
        ],
      },
      callout: {
        theorem: { zh: "正方形性質", en: "prop. of square" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "derived", strokeHidden: true, fillHidden: true, label: "ABCD = 6a", labelOffset: [-137, 6], leader: true },
        ],
      },
    },
    {
      id: "f5-abcp",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：從正方形 $ABCD$（$6a$）扣去左上角 $\\triangle ADP$（$a$），立即得出四邊形 $ABCP = 5a$！",
        en: "Step 5: Subtract $\\triangle ADP$ ($a$) from square $ABCD$ ($6a$) to get quadrilateral $ABCP = 5a$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(ABCP) = 6a - a = 5a$",
        en: "$\\mathrm{Area}(ABCP) = 6a - a = 5a$",
      },
      highlight: {
        id: "h-f5-abcp",
        caption: { "zh-HK": "正方形扣去 △ADP 得 ABCP = 5a", en: "Subtract △ADP to get ABCP = 5a" },
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "secondary", dashed: true, fillHidden: true, label: "ABCD = 6a", labelOffset: [-137, 6], leader: true },
          { points: ["A", "B", "C", "P"], tone: "derived", label: "5a", labelOffset: [-4, 12] },
        ],
      },
      callout: {
        custom: { "zh-HK": "正方形減 △ADP", en: "Square minus △ADP" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "D", "P"] },
        { kind: "polygon", points: ["A", "B", "C", "D"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "C", "P"], tone: "derived", strokeHidden: true, label: "5a", labelOffset: [-4, 12] },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：直接比較兩塊四邊形的面積份數，得出 $\\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP) = 3a : 5a = 3 : 5$！（選 C）",
        en: "Step 6: Compare the two quadrilaterals directly: $\\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP) = 3a : 5a = 3 : 5$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP) = 3a : 5a = 3 : 5$",
        en: "$\\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP) = 3a : 5a = 3 : 5$",
      },
      highlight: {
        id: "h-f6-final",
        caption: { "zh-HK": "面積比為 3 : 5", en: "Final ratio 3 : 5" },
        polygons: [
          { points: ["D", "E", "Q", "P"], tone: "target", label: "3a", labelOffset: [0, 0] },
          { points: ["A", "B", "C", "P"], tone: "primary", label: "5a", labelOffset: [-4, 12] },
        ],
      },
      callout: {
        custom: { "zh-HK": "比值即得 3 : 5", en: "Ratio is 3 : 5" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "D", "P"] },
        { kind: "polygon", points: ["A", "B", "C", "D"] },
      ],
    },
  ],
  setupSummary: [
    {
      badge: { zh: "3k整數尺", en: "3k Integer Scale" },
      text: {
        "zh-HK": "設正方形邊長為 $3k$，利用三層相似馬上切出 $DP = 1k, PC = 2k$ 與 $EQ = 2k, QF = 1k$",
        en: "Setting square side to $3k$ yields exact integer splits $DP = 1k, PC = 2k$ and $EQ = 2k, QF = 1k$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "並列三正方形設邊長 $3k$ 最順手！令 $\\triangle ADP = a$ 後，「右邊梯形 $4a - a = 3a$、左邊正方形 $6a - a = 5a$」秒出 $3:5$！",
    en: "Set side $= 3k$ and $\\triangle ADP = a$: right strip is $4a - a = 3a$ and left strip is $6a - a = 5a$, instantly giving $3 : 5$!",
  },
};
