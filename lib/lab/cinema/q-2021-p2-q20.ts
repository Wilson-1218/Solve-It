import type { LabPrototype } from "../types.ts";

export const Q_2021_P2_Q20: LabPrototype = {
  id: "dse-2021-p2-q20",
  questionId: "dse-2021-p2-q20",
  wave: 2,
  topicIds: ["jr-23"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2021 P2 Q20 · 面積比例 · 正方形與內接直角",
    en: "2021 P2 Q20 · Area Ratios · Square & Interior Right Angle",
  },
  topicTag: {
    "zh-HK": "jr-23 正方形內直角相似比例尺",
    en: "jr-23 Right-Triangle Similarity Scale in Square",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是一正方形", en: "$ABCD$ is a square" },
      givenId: "g-abcd",
    },
    {
      text: { "zh-HK": "。設 $E$ 及 $F$ 分別為 $AB$ 及 $BC$ 上的點，使 ", en: ". Let $E$ and $F$ be points on $AB$ and $BC$ respectively such that " },
    },
    {
      text: { "zh-HK": "$AE = 3BE$", en: "$AE = 3BE$" },
      givenId: "g-ae-3be",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$\\angle DEF = 90^{\\circ}$", en: "$\\angle DEF = 90^{\\circ}$" },
      givenId: "g-def-90",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\triangle DEF$ 的面積為 $25\\,\\mathrm{cm}^2$", en: "the area of $\\triangle DEF$ is $25\\,\\mathrm{cm}^2$" },
      givenId: "g-area-def",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\triangle CDF$ 的面積是", en: "the area of $\\triangle CDF$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abcd": {
      id: "g-abcd",
      caption: { "zh-HK": "ABCD 為正方形，四邊相等且內角 90°", en: "ABCD is a square (equal sides & 90° corners)" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary", tickCount: 1 },
        { a: "B", b: "C", tone: "primary", tickCount: 1 },
        { a: "C", b: "D", tone: "primary", tickCount: 1 },
        { a: "D", b: "A", tone: "primary", tickCount: 1 },
      ],
    },
    "g-ae-3be": {
      id: "g-ae-3be",
      caption: { "zh-HK": "BE : AE = 1 : 3", en: "BE : AE = 1 : 3" },
      segments: [
        { a: "A", b: "E", tone: "primary", label: "3", labelOffset: [0, 18] },
        { a: "E", b: "B", tone: "primary", label: "1", labelOffset: [0, 18] },
      ],
    },
    "g-def-90": {
      id: "g-def-90",
      caption: { "zh-HK": "∠DEF = 90°", en: "∠DEF = 90°" },
      angles: [{ vertex: "E", arm1: "D", arm2: "F", tone: "primary", rightAngle: true, radius: 14 }],
    },
    "g-area-def": {
      id: "g-area-def",
      caption: { "zh-HK": "已知 △DEF 面積 = 25 cm²", en: "Given Area(△DEF) = 25 cm²" },
      polygons: [{ points: ["D", "E", "F"], tone: "primary", label: "25 cm²", labelOffset: [-12, 6] }],
    },
  },
  targetHighlight: {
    id: "h-target-cdf",
    caption: { "zh-HK": "所求 △CDF 的面積", en: "Target area of △CDF" },
    polygons: [{ points: ["C", "D", "F"], tone: "target", label: "?", labelOffset: [10, -12] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Right-Triangle Similarity -> Integer 4k Scale + 3-4-5 Hypotenuses ─
    {
      id: "s1-sim-aaa",
      phase: "setup",
      subtitle: {
        "zh-HK": "見正方形角落與 $\\angle DEF = 90^{\\circ}$，兩隻互餘角即證「K 字形相似」$\\triangle DAE \\sim \\triangle EBF$（$\\mathrm{AAA}$）！",
        en: "With square corners and $\\angle DEF = 90^{\\circ}$, complementary angles prove $\\triangle DAE \\sim \\triangle EBF$ ($\\mathrm{AAA}$)!",
      },
      formula: {
        "zh-HK": "$\\triangle DAE \\sim \\triangle EBF\\;(\\mathrm{AAA}) \\Longrightarrow \\frac{DA}{AE} = \\frac{EB}{BF} = \\frac{4}{3}$",
        en: "$\\triangle DAE \\sim \\triangle EBF\\;(\\mathrm{AAA}) \\Longrightarrow \\frac{DA}{AE} = \\frac{EB}{BF} = \\frac{4}{3}$",
      },
      highlight: {
        id: "h-s1-sim",
        caption: { "zh-HK": "K 字形相似 △DAE ~ △EBF (AAA)", en: "Right-triangle similarity △DAE ~ △EBF (AAA)" },
        polygons: [
          { points: ["D", "A", "E"], tone: "primary" },
          { points: ["E", "B", "F"], tone: "secondary" },
        ],
        angles: [
          { vertex: "E", arm1: "D", arm2: "F", tone: "target", rightAngle: true, radius: 14 },
          { vertex: "A", arm1: "D", arm2: "E", tone: "primary", rightAngle: true, radius: 12 },
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", rightAngle: true, radius: 12 },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
    },
    {
      id: "s2-scale-cp",
      phase: "setup",
      subtitle: {
        "zh-HK": "已知 $AE : BE = 3 : 1$，且 $\\frac{EB}{BF} = \\frac{4}{3}$；要同時令正方形所有邊長與 $BF$ 都免分數！",
        en: "We have $AE : BE = 3 : 1$ and $\\frac{EB}{BF} = \\frac{4}{3}$ — let's keep all square sides and $BF$ integer!",
      },
      highlight: {
        id: "h-s2-cp",
        caption: { "zh-HK": "設定整數比例尺 EB : BF = 4 : 3", en: "Pick integer scale for EB : BF = 4 : 3" },
        segments: [
          { a: "E", b: "B", tone: "secondary" },
          { a: "B", b: "F", tone: "secondary" },
          { a: "A", b: "E", tone: "primary" },
          { a: "D", b: "A", tone: "primary" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "E", b: "B", offset: [0, 0] },
            to: { kind: "segment", a: "B", b: "F", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: -32,
            label: "4 : 3",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "設整數比例尺", en: "Choose integer scale" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2021-q20-scale",
        prompt: {
          "zh-HK": "動動腦：由於 $EB : BF = 4 : 3$，應設 $BE$ 為幾多 $k$ 才能令 $BF$、$AE$ 與正方形邊長全為整數？",
          en: "Think: since $EB : BF = 4 : 3$, what should we set $BE$ to keep $BF$, $AE$, and the square side all integers?",
        },
        options: [
          {
            id: "opt-k",
            label: { "zh-HK": "設 $BE = k$", en: "Let $BE = k$" },
            correct: false,
            hint: {
              "zh-HK": "若 $BE = k$，則 $BF = \\frac{3}{4}k$ 會出現分數，計數容易出錯！",
              en: "If $BE = k$, then $BF = \\frac{3}{4}k$ gives fractions!",
            },
          },
          {
            id: "opt-3k",
            label: { "zh-HK": "設 $BE = 3k$", en: "Let $BE = 3k$" },
            correct: false,
            hint: {
              "zh-HK": "$BF = \\frac{3}{4} BE$ 需要分母 $4$ 被整除，試試 $4$ 的倍數！",
              en: "$BF = \\frac{3}{4} BE$ needs $BE$ divisible by $4$!",
            },
          },
          {
            id: "opt-4k",
            label: { "zh-HK": "設 $BE = 4k$", en: "Let $BE = 4k$" },
            correct: true,
            hint: {
              "zh-HK": "漂亮！$BE = 4k$ 令 $BF = 3k$、$AE = 12k$、邊長 $= 16k$，更剛好湊出 $3\\text{-}4\\text{-}5$ 直角三角形！",
              en: "Nailed it! $BE = 4k$ gives $BF = 3k$, $AE = 12k$, side $= 16k$, and clean $3\\text{-}4\\text{-}5$ right triangles!",
            },
          },
        ],
      },
    },
    {
      id: "s3-pyth-hyp",
      phase: "setup",
      subtitle: {
        "zh-HK": "用畢氏定理（或 $3\\text{-}4\\text{-}5$ 比例）算出斜邊 $DE = 20k$ 與 $EF = 5k$，並扣出 $FC = 16k - 3k = 13k$！",
        en: "By Pythagoras ($3\\text{-}4\\text{-}5$), $DE = 20k$ and $EF = 5k$, while $FC = 16k - 3k = 13k$!",
      },
      visualRatioAlign: [
        { left: "BE = 4k, AE = 12k", multiplier: "\\implies", right: "AD = CD = 16k", highlightToken: "16k" },
        { left: "BF = 3k, FC = 13k", multiplier: "3\\text{-}4\\text{-}5", right: "DE = 20k, EF = 5k", highlightToken: "20k" },
      ],
      highlight: {
        id: "h-s3-pyth",
        caption: { "zh-HK": "完整青色邊長比例尺上圖", en: "Full cyan integer scale pinned on edges" },
        segments: [
          { a: "D", b: "A", tone: "primary" },
          { a: "A", b: "E", tone: "primary" },
          { a: "D", b: "E", tone: "primary" },
          { a: "E", b: "B", tone: "secondary" },
          { a: "B", b: "F", tone: "secondary" },
          { a: "E", b: "F", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "primary", rightAngle: true, radius: 12 },
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", rightAngle: true, radius: 12 },
        ],
      },
      callout: {
        theorem: { zh: "畢氏定理", en: "Pyth. theorem" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "12k", labelOffset: [0, 20] },
          { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "4k", labelOffset: [0, 20] },
          { a: "B", b: "F", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [22, 0] },
          { a: "F", b: "C", tone: "primary", strokeHidden: true, label: "13k", labelOffset: [26, 0] },
          { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "16k", labelOffset: [0, -18] },
          { a: "D", b: "A", tone: "primary", strokeHidden: true, label: "16k", labelOffset: [-26, 0] },
          { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "20k", labelOffset: [-22, 10] },
          { a: "E", b: "F", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [16, 12] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Solve k² -> Area(△CDF) = 52 cm² ──────────────────────────────
    {
      id: "f1-def-k2",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：直角 $\\triangle DEF$ 的兩條直角邊正是 $DE = 20k$ 與 $EF = 5k$，代入已知面積 $25\\,\\mathrm{cm}^2$ 鎖定 $k^2$！",
        en: "Step 1: Right $\\triangle DEF$ has legs $DE = 20k$ and $EF = 5k$; equate to $25\\,\\mathrm{cm}^2$ to find $k^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle DEF) = \\frac{1}{2}(20k)(5k) = 50k^2 = 25 \\Longrightarrow k^2 = \\frac{1}{2}$",
        en: "$\\mathrm{Area}(\\triangle DEF) = \\frac{1}{2}(20k)(5k) = 50k^2 = 25 \\Longrightarrow k^2 = \\frac{1}{2}$",
      },
      highlight: {
        id: "h-f1-def",
        caption: { "zh-HK": "由 50k² = 25 解出 k² = 1/2", en: "Solve 50k² = 25 to get k² = 1/2" },
        polygons: [{ points: ["D", "E", "F"], tone: "derived", label: "25 cm²", labelOffset: [-12, 6] }],
        angles: [{ vertex: "E", arm1: "D", arm2: "F", tone: "derived", rightAngle: true, radius: 14 }],
      },
      callout: {
        custom: { "zh-HK": "鎖定比例常數 k²", en: "Solve scale constant k²" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [{ points: ["D", "E", "F"], tone: "primary", strokeHidden: true, label: "25 cm²", labelOffset: [-12, 6] }],
      },
    },
    {
      id: "f2-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：直角 $\\triangle CDF$ 的底與高是 $CD = 16k$ 與 $FC = 13k$，代回 $k^2 = \\frac{1}{2}$ 即得 $52\\,\\mathrm{cm}^2$！（選 C）",
        en: "Step 2: Right $\\triangle CDF$ has legs $CD = 16k$ and $FC = 13k$; substitute $k^2 = \\frac{1}{2}$ for $52\\,\\mathrm{cm}^2$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle CDF) = \\frac{1}{2}(16k)(13k) = 104k^2 = 104 \\times \\frac{1}{2} = 52\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle CDF) = \\frac{1}{2}(16k)(13k) = 104k^2 = 104 \\times \\frac{1}{2} = 52\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-final",
        caption: { "zh-HK": "得出所求 △CDF = 52 cm²", en: "Final Area(△CDF) = 52 cm²" },
        polygons: [
          { points: ["C", "D", "F"], tone: "target", label: "52 cm²", labelOffset: [10, -12] },
          { points: ["D", "E", "F"], tone: "secondary", label: "25 cm²", labelOffset: [-12, 6] },
        ],
        segments: [
          { a: "C", b: "D", tone: "target" },
          { a: "C", b: "F", tone: "target" },
        ],
        angles: [{ vertex: "C", arm1: "B", arm2: "D", tone: "target", rightAngle: true, radius: 12 }],
      },
      callout: {
        theorem: { zh: "正方形性質", en: "prop. of square" },
        tone: "target",
      },
      persistOverlay: {
        polygons: [{ points: ["C", "D", "F"], tone: "target", label: "52 cm²", labelOffset: [10, -12] }],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "整數比例尺", en: "Integer Scale" },
      text: {
        "zh-HK": "$\\triangle DAE \\sim \\triangle EBF\\;(\\mathrm{AAA})$，設 $BE = 4k$ 避開分數，得 $BF=3k, AE=12k, CD=16k, FC=13k$ 及斜邊 $DE=20k, EF=5k$",
        en: "$\\triangle DAE \\sim \\triangle EBF\\;(\\mathrm{AAA})$; set $BE = 4k$ to avoid fractions, yielding $BF=3k, FC=13k, DE=20k, EF=5k$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "正方形配內部垂直線（K 字形相似）：先設大倍數 $BE = 4k$ 把所有直角邊與 $3\\text{-}4\\text{-}5$ 斜邊化成整數，不用求真實 $k$，只需代入 $k^2 = \\frac{1}{2}$ 便秒出面積！",
    en: "For K-similarity inside a square, scale up $BE = 4k$ so every leg and $3\\text{-}4\\text{-}5$ hypotenuse is an integer, then substitute $k^2 = \\frac{1}{2}$ directly!",
  },
};
