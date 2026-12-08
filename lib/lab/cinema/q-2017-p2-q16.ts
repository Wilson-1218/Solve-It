import type { LabPrototype } from "../types.ts";

export const Q_2017_P2_Q16: LabPrototype = {
  id: "dse-2017-p2-q16",
  questionId: "dse-2017-p2-q16",
  wave: 3,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2017 P2 Q16 · 面積比例 · 雙平行四邊形與對角線",
    en: "2017 P2 Q16 · Area Ratios · Twin Parallelograms & Diagonal",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 相似比例通分與對角線分割",
    en: "jr-23 / jr-19 Ratio Alignment & Diagonal Split",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 及 $BEDF$ 均為平行四邊形", en: "$ABCD$ and $BEDF$ are parallelograms" },
      givenId: "g-twin-par",
    },
    {
      text: { "zh-HK": "。$E$ 為 $BC$ 上的一點，使 ", en: ". $E$ is a point lying on $BC$ such that " },
    },
    {
      text: { "zh-HK": "$BE : EC = 2 : 3$", en: "$BE : EC = 2 : 3$" },
      givenId: "g-be-ec",
    },
    {
      text: { "zh-HK": "。$AC$ 分別交 $BF$ 及 $DE$ 於 $G$ 及 $H$。若 ", en: ". $AC$ cuts $BF$ and $DE$ at $G$ and $H$ respectively. If " },
    },
    {
      text: { "zh-HK": "$\\triangle ABG$ 的面積是 $135\\,\\mathrm{cm}^2$", en: "the area of $\\triangle ABG$ is $135\\,\\mathrm{cm}^2$" },
      givenId: "g-area-abg",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "四邊形 $DFGH$ 的面積是", en: "the area of quadrilateral $DFGH$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-twin-par": {
      id: "g-twin-par",
      caption: { "zh-HK": "ABCD 與 BEDF 皆為平行四邊形", en: "Both ABCD and BEDF are parallelograms" },
      polygons: [
        { points: ["A", "B", "C", "D"], tone: "primary" },
        { points: ["B", "E", "D", "F"], tone: "secondary" },
      ],
      segments: [
        { a: "C", b: "B", tone: "primary", parallelCount: 1 },
        { a: "D", b: "A", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-be-ec": {
      id: "g-be-ec",
      caption: { "zh-HK": "BE : EC = 2 : 3", en: "BE : EC = 2 : 3" },
      segments: [
        { a: "C", b: "E", tone: "primary", label: "3k", labelOffset: [0, 18] },
        { a: "E", b: "B", tone: "primary", label: "2k", labelOffset: [0, 18] },
      ],
    },
    "g-area-abg": {
      id: "g-area-abg",
      caption: { "zh-HK": "已知 △ABG 面積 = 135 cm²", en: "Given Area(△ABG) = 135 cm²" },
      polygons: [
        { points: ["A", "B", "G"], tone: "primary", label: "135 cm²", labelOffset: [8, 6] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-dfgh",
    caption: { "zh-HK": "所求四邊形 DFGH 的面積", en: "Target area of quadrilateral DFGH" },
    polygons: [{ points: ["D", "F", "G", "H"], tone: "target", label: "?", labelOffset: [0, 0] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-twin-par-scale",
      phase: "setup",
      subtitle: {
        "zh-HK": "設 $BE = 2k, EC = 3k$；由於 $BEDF$ 與 $ABCD$ 皆為平行四邊形，得對邊 $DF = BE = 2k$ 且 $AD = BC = 5k$，餘段 $FA = 3k$！",
        en: "Let $BE = 2k, EC = 3k$; parallelograms $BEDF$ and $ABCD$ give $DF = 2k$ and $AD = 5k$, leaving $FA = 3k$!",
      },
      visualRatioAlign: [
        { left: "BE = 2k, EC = 3k", multiplier: "DF = BE", right: "DF = 2k, FA = 3k", highlightToken: "3k" },
      ],
      highlight: {
        id: "h-s1-twin-par",
        caption: { "zh-HK": "雙平行四邊形對邊標好 k 比例尺", en: "Twin parallelograms lock horizontal k-scale" },
        segments: [
          { a: "C", b: "E", tone: "primary", label: "3k", labelOffset: [0, 18], parallelCount: 1 },
          { a: "E", b: "B", tone: "primary", label: "2k", labelOffset: [0, 18], parallelCount: 1 },
          { a: "D", b: "F", tone: "secondary", label: "2k", labelOffset: [0, -18], parallelCount: 1 },
          { a: "F", b: "A", tone: "secondary", label: "3k", labelOffset: [0, -18], parallelCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 18] },
          { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 18] },
          { a: "D", b: "F", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, -18] },
          { a: "F", b: "A", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
        ],
      },
    },
    {
      id: "s2-sim-two-points",
      phase: "setup",
      subtitle: {
        "zh-HK": "沿對角線 $AC$ 有兩對漏斗相似：$\\triangle AFG \\sim \\triangle CBG$（$3:5$）且 $\\triangle ADH \\sim \\triangle CEH$（$5:3$），把整條 $AC$ 統一分成 $8m$！",
        en: "Two hourglass similarities along $AC$: $\\triangle AFG \\sim \\triangle CBG$ ($3:5$) and $\\triangle ADH \\sim \\triangle CEH$ ($5:3$), aligning $AC = 8m$!",
      },
      visualRatioAlign: [
        { left: "AG : GC = 3 : 5", multiplier: "FG : GB = 3p : 5p", right: "AC = 8m", highlightToken: "8m" },
      ],
      highlight: {
        id: "h-s2-ac-split",
        caption: { "zh-HK": "兩組漏斗相似精準切分對角線 AC", en: "Twin hourglasses partition diagonal AC" },
        polygons: [
          { points: ["A", "F", "G"], tone: "primary" },
          { points: ["C", "B", "G"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "F", tone: "primary", parallelCount: 1 },
          { a: "C", b: "B", tone: "secondary", parallelCount: 1 },
          { a: "F", b: "G", tone: "primary", label: "3p", labelOffset: [-20, -6] },
          { a: "G", b: "B", tone: "secondary", label: "5p", labelOffset: [-20, -6] },
          { a: "A", b: "D", tone: "primary", parallelCount: 1 },
          { a: "C", b: "E", tone: "secondary", parallelCount: 1 },
          { a: "D", b: "E", tone: "primary" },
          { a: "A", b: "C", tone: "secondary" },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2017-q16-gh",
        prompt: {
          "zh-HK": "動動腦：由 $AG : GC = 3 : 5$ 與 $AH : HC = 5 : 3$（皆共 $8$ 份），設 $AC = 8m$ 時，中間段 $GH$ 佔幾多 $m$？",
          en: "Think: With $AG : GC = 3 : 5$ and $AH : HC = 5 : 3$ (both sum to $8$), if $AC = 8m$, what is the middle segment $GH$?",
        },
        options: [
          {
            id: "opt-1m",
            label: { "zh-HK": "$GH = 1m$", en: "$GH = 1m$" },
            correct: false,
            hint: {
              "zh-HK": "$AH$ 從 $A$ 起佔 $5m$、$AG$ 佔 $3m$，相減 $5m - 3m$ 不是 $1m$ 啊！",
              en: "$AH$ is $5m$ and $AG$ is $3m$ from $A$, so $5m - 3m$ is not $1m$!",
            },
          },
          {
            id: "opt-3m",
            label: { "zh-HK": "$GH = 3m$", en: "$GH = 3m$" },
            correct: false,
            hint: {
              "zh-HK": "$3m$ 是左右兩端 $AG$ 與 $HC$ 的長度，不是中間夾住的 $GH$！",
              en: "$3m$ is each outer end ($AG$ and $HC$), not the middle segment $GH$!",
            },
          },
          {
            id: "opt-2m",
            label: { "zh-HK": "$GH = 2m$", en: "$GH = 2m$" },
            correct: true,
            hint: {
              "zh-HK": "完全正確！$GH = 5m - 3m = 2m$，即 $AG : GH : HC = 3m : 2m : 3m$！",
              en: "Spot on! $GH = 5m - 3m = 2m$, so $AG : GH : HC = 3m : 2m : 3m$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-scale-pinned",
      phase: "setup",
      subtitle: {
        "zh-HK": "兩對漏斗把對角線 $AC$ 統一八等分（$AG : GH : HC = 3m : 2m : 3m$），把全圖 $k$、$m$、$p$ 比例尺釘實！",
        en: "Both hourglasses partition $AC$ into $8$ equal parts ($AG : GH : HC = 3m : 2m : 3m$), pinning every $k$, $m$, $p$ scale on the figure!",
      },
      visualRatioAlign: [
        { left: "AG : GC = 3 : 5", multiplier: "FG : GB = 3p : 5p", right: "AC = 8m", highlightToken: "8m" },
        { left: "AH : HC = 5 : 3", multiplier: "\\implies", right: "AG:GH:HC = 3m:2m:3m", highlightToken: "2m" },
      ],
      highlight: {
        id: "h-s3-scale-pinned",
        caption: { "zh-HK": "對角線八等分比例尺上圖", en: "8-part diagonal scale pinned on figure" },
        segments: [
          { a: "C", b: "E", tone: "primary" },
          { a: "E", b: "B", tone: "primary" },
          { a: "D", b: "F", tone: "primary" },
          { a: "F", b: "A", tone: "primary" },
          { a: "A", b: "G", tone: "primary" },
          { a: "G", b: "H", tone: "primary" },
          { a: "H", b: "C", tone: "primary" },
          { a: "F", b: "G", tone: "primary" },
          { a: "G", b: "B", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "對角線八等分尺", en: "8-part diagonal scale" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 18] },
          { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 18] },
          { a: "D", b: "F", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, -18] },
          { a: "F", b: "A", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "A", b: "G", tone: "primary", strokeHidden: true, label: "3m", labelOffset: [20, 12] },
          { a: "G", b: "H", tone: "primary", strokeHidden: true, label: "2m", labelOffset: [20, 12] },
          { a: "H", b: "C", tone: "primary", strokeHidden: true, label: "3m", labelOffset: [20, 12] },
          { a: "F", b: "G", tone: "primary", strokeHidden: true, label: "3p", labelOffset: [-20, -6] },
          { a: "G", b: "B", tone: "primary", strokeHidden: true, label: "5p", labelOffset: [-20, -6] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-abc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$\\triangle ABG$（底 $AG = 3m$）與 $\\triangle ABC$（底 $AC = 8m$）共頂點 $B$，立即放大算出半塊 $\\triangle ABC$！",
        en: "Step 1: $\\triangle ABG$ ($AG = 3m$) and $\\triangle ABC$ ($AC = 8m$) share vertex $B$, scaling up to $\\triangle ABC$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ABC) = 135 \\times \\frac{8m}{3m} = 360\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ABC) = 135 \\times \\frac{8m}{3m} = 360\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-abc",
        caption: { "zh-HK": "放大得半塊平行四邊形 △ABC = 360 cm²", en: "Scale up to half parallelogram △ABC = 360 cm²" },
        polygons: [
          { points: ["A", "B", "G"], tone: "primary", label: "135 cm²", labelOffset: [8, 6] },
          { points: ["A", "B", "C"], tone: "derived", label: "△ABC = 360 cm²", labelOffset: [110, 26], leader: true },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "B", "G"], offset: [16, 12] },
            to: { kind: "polygon", points: ["A", "B", "C"], offset: [96, 20] },
            tone: "derived",
            curve: 28,
            label: "× 8/3",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
    },
    {
      id: "f2-adc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：對角線 $AC$ 平分平行四邊形 $ABCD$，故左上整塊 $\\triangle ADC$ 同樣是 $360\\,\\mathrm{cm}^2$！",
        en: "Step 2: Diagonal $AC$ bisects parallelogram $ABCD$, so opposite half $\\triangle ADC$ is also $360\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ADC) = \\mathrm{Area}(\\triangle ABC) = 360\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ADC) = \\mathrm{Area}(\\triangle ABC) = 360\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-adc",
        caption: { "zh-HK": "對角線平分得 △ADC = 360 cm²", en: "Diagonal bisects so △ADC = 360 cm²" },
        polygons: [
          { points: ["A", "B", "C"], tone: "secondary", fillHidden: true, label: "△ABC = 360 cm²", labelOffset: [110, 26], leader: true },
          { points: ["A", "D", "C"], tone: "derived", label: "△ADC = 360 cm²", labelOffset: [-120, -34], leader: true },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形性質", en: "prop. of //gram" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "D", "C"], tone: "derived", strokeHidden: true, fillHidden: true, label: "△ADC = 360 cm²", labelOffset: [-120, -34], leader: true },
        ],
      },
    },
    {
      id: "f3-adh",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：從外框 $\\triangle ADC$（$360\\,\\mathrm{cm}^2$）沿對角線底比 $AH : AC = 5m : 8m$ 拆出大塊 $\\triangle ADH$！",
        en: "Step 3: Split $\\triangle ADH$ from outer $\\triangle ADC$ ($360\\,\\mathrm{cm}^2$) along $AH : AC = 5m : 8m$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ADH) = 360 \\times \\frac{5m}{8m} = 225\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ADH) = 360 \\times \\frac{5m}{8m} = 225\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-adh",
        caption: { "zh-HK": "大拆小得 △ADH = 225 cm²", en: "Split △ADH = 225 cm²" },
        polygons: [
          { points: ["A", "D", "C"], tone: "secondary", dashed: true, fillHidden: true, label: "△ADC = 360 cm²", labelOffset: [-184, -35], leader: true },
          { points: ["A", "D", "H"], tone: "derived", label: "225 cm²", labelOffset: [-58, 14] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "D", "C"], offset: [-114, -30] },
            to: { kind: "polygon", points: ["A", "D", "H"], offset: [-84, 16] },
            tone: "derived",
            curve: 30,
            label: "× 5/8",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "D", "C"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "D", "H"], tone: "derived", strokeHidden: true, fillHidden: true, label: "225 cm²", labelOffset: [-58, 14] },
        ],
      },
    },
    {
      id: "f4-afg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：再從已知 $\\triangle ABG$（$135$）沿 $BF$ 底比 $3p : 5p$ 拆出右上小角 $\\triangle AFG$！",
        en: "Step 4: From given $\\triangle ABG$ ($135$), split corner $\\triangle AFG$ along $FG : GB = 3p : 5p$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle AFG) = 135 \\times \\frac{3p}{5p} = 81\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle AFG) = 135 \\times \\frac{3p}{5p} = 81\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-afg",
        caption: { "zh-HK": "同高底比 3p : 5p 得 △AFG = 81 cm²", en: "Base ratio 3p : 5p gives △AFG = 81 cm²" },
        polygons: [
          { points: ["A", "B", "G"], tone: "primary", label: "135 cm²", labelOffset: [8, 6] },
          { points: ["A", "F", "G"], tone: "derived", label: "81 cm²", labelOffset: [-2, 0] },
        ],
        segments: [
          { a: "F", b: "G", tone: "derived" },
          { a: "G", b: "B", tone: "primary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "B", "G"], offset: [-10, -8] },
            to: { kind: "polygon", points: ["A", "F", "G"], offset: [-2, 10] },
            tone: "derived",
            curve: -6,
            label: "× 3/5",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "F", "G"], tone: "derived", strokeHidden: true, label: "81 cm²", labelOffset: [-2, 0] },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：用大塊 $\\triangle ADH$（$225$）扣去右上小角 $\\triangle AFG$（$81$），即得所求四邊形 $DFGH$！（選 D）",
        en: "Step 5: Subtract corner $\\triangle AFG$ ($81$) from $\\triangle ADH$ ($225$) to get quadrilateral $DFGH$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(DFGH) = 225 - 81 = 144\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(DFGH) = 225 - 81 = 144\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求四邊形 DFGH = 144 cm²", en: "Final quadrilateral DFGH = 144 cm²" },
        polygons: [
          { points: ["A", "D", "H"], tone: "secondary", dashed: true, fillHidden: true, label: "△ADH = 225 cm²", labelOffset: [-256, 36], leader: true },
          { points: ["A", "F", "G"], tone: "secondary", label: "81 cm²", labelOffset: [-2, 0] },
          { points: ["D", "F", "G", "H"], tone: "target", label: "144 cm²", labelOffset: [-10, 16] },
        ],
      },
      callout: {
        custom: { "zh-HK": "大減小得 DFGH", en: "Subtract △AFG" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "D", "C"] },
        { kind: "polygon", points: ["A", "D", "H"] },
        { kind: "polygon", points: ["A", "F", "G"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["D", "F", "G", "H"], tone: "target", label: "144 cm²", labelOffset: [-10, 16] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "對角八等分", en: "8-Part Diagonal" },
      text: {
        "zh-HK": "雙平行四邊形給出 $DF:FA = 2:3$，兩對漏斗相似剛好將對角線 $AC$ 統一分為 $3m : 2m : 3m$",
        en: "Twin parallelograms give $DF:FA = 2:3$, aligning diagonal $AC$ into $3m : 2m : 3m$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "零輔助線高階典範！把 $DFGH$ 看作「$\\triangle ADH (225) - \\triangle AFG (81)$」，靠對角線 $AC$ 與 $BF$ 兩條比一次收工！",
    en: "Zero auxiliary lines: express $DFGH$ as $\\triangle ADH (225) - \\triangle AFG (81)$ using the aligned ratios along $AC$ and $BF$!",
  },
};
