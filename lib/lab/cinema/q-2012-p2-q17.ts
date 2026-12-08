import type { LabPrototype } from "../types.ts";

export const Q_2012_P2_Q17: LabPrototype = {
  id: "dse-2012-p2-q17",
  questionId: "dse-2012-p2-q17",
  wave: 4,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2012 P2 Q17 · 面積比例 · 平行四邊形與外延交點",
    en: "2012 P2 Q17 · Area Ratios · Parallelogram & Produced Side",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 輔助對角線與同高面積比",
    en: "jr-23 / jr-19 Auxiliary Chords & Area Ratios",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是平行四邊形", en: "$ABCD$ is a parallelogram" },
      givenId: "g-abcd",
    },
    {
      text: { "zh-HK": "。$E$ 及 $F$ 分別是 $AB$ 及 $CD$ 上的點。$AD$ 的延線與 $EF$ 的延線相交於 $G$。已知 ", en: ". $E$ and $F$ lie on $AB$ and $CD$ respectively. $AD$ produced and $EF$ produced meet at $G$. Given " },
    },
    {
      text: { "zh-HK": "$DF : FC = 3 : 4$", en: "$DF : FC = 3 : 4$" },
      givenId: "g-df-fc",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$AD : DG = 1 : 1$", en: "$AD : DG = 1 : 1$" },
      givenId: "g-ad-dg",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: { "zh-HK": "$\\triangle DFG$ 的面積是 $3\\,\\mathrm{cm}^2$", en: "the area of $\\triangle DFG$ is $3\\,\\mathrm{cm}^2$" },
      givenId: "g-area-dfg",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "平行四邊形 $ABCD$ 的面積是", en: "the area of the parallelogram $ABCD$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abcd": {
      id: "g-abcd",
      caption: { "zh-HK": "ABCD 是平行四邊形", en: "ABCD is a parallelogram" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "D", b: "C", tone: "primary", parallelCount: 1 },
        { a: "A", b: "B", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-df-fc": {
      id: "g-df-fc",
      caption: { "zh-HK": "DF : FC = 3 : 4", en: "DF : FC = 3 : 4" },
      segments: [
        { a: "D", b: "F", tone: "primary", label: "3k", labelOffset: [0, -18] },
        { a: "F", b: "C", tone: "primary", label: "4k", labelOffset: [0, -18] },
      ],
    },
    "g-ad-dg": {
      id: "g-ad-dg",
      caption: { "zh-HK": "AD : DG = 1 : 1", en: "AD : DG = 1 : 1" },
      segments: [
        { a: "A", b: "D", tone: "secondary", label: "1m", labelOffset: [-22, -10] },
        { a: "D", b: "G", tone: "secondary", label: "1m", labelOffset: [-22, -10] },
      ],
    },
    "g-area-dfg": {
      id: "g-area-dfg",
      caption: { "zh-HK": "已知 △DFG 面積 = 3 cm²", en: "Given Area(△DFG) = 3 cm²" },
      polygons: [
        { points: ["D", "F", "G"], tone: "primary", label: "3 cm²", labelOffset: [0, 4] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-abcd",
    caption: { "zh-HK": "所求平行四邊形 ABCD 的面積", en: "Target area of parallelogram ABCD" },
    polygons: [{ points: ["A", "B", "C", "D"], tone: "target", label: "?", labelOffset: [16, 10] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-scale-df-ad",
      phase: "setup",
      subtitle: {
        "zh-HK": "先把兩組比例鎖上圖：水平段設 $DF = 3k, FC = 4k$（合共 $DC = 7k$），斜邊設 $AD = 1m, DG = 1m$！",
        en: "Lock both scales first: horizontal $DF = 3k, FC = 4k$ (total $DC = 7k$), and slanted $AD = 1m, DG = 1m$!",
      },
      visualRatioAlign: [
        { left: "DF = 3k, FC = 4k", multiplier: "\\implies", right: "DC = 7k", highlightToken: "7k" },
        { left: "AD : DG = 1 : 1", multiplier: "\\implies", right: "AD = DG = 1m", highlightToken: "1m" },
      ],
      highlight: {
        id: "h-s1-scale",
        caption: { "zh-HK": "兩組獨立邊比例尺標註完成", en: "Both independent edge scales marked" },
        segments: [
          { a: "D", b: "F", tone: "primary", label: "3k", labelOffset: [0, -18] },
          { a: "F", b: "C", tone: "primary", label: "4k", labelOffset: [0, -18] },
          { a: "A", b: "D", tone: "secondary", label: "1m", labelOffset: [-22, -10] },
          { a: "D", b: "G", tone: "secondary", label: "1m", labelOffset: [-22, -10] },
        ],
      },
      callout: {
        custom: { "zh-HK": "建立雙組比例尺", en: "Build dual edge scale" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "D", b: "F", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "F", b: "C", tone: "primary", strokeHidden: true, label: "4k", labelOffset: [0, -18] },
          { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "1m", labelOffset: [-22, -10] },
          { a: "D", b: "G", tone: "primary", strokeHidden: true, label: "1m", labelOffset: [-22, -10] },
        ],
      },
    },
    {
      id: "s2-bridge-af-cp",
      phase: "setup",
      subtitle: {
        "zh-HK": "注意看：目前已知 $\\triangle DFG$ 在平行四邊形外部，如何把比例無痛送進平行四邊形 $ABCD$ 裡面？",
        en: "Notice given $\\triangle DFG$ lies outside $ABCD$ — how do we carry its size straight into $ABCD$?",
      },
      highlight: {
        id: "h-s2-bridge",
        caption: { "zh-HK": "沿同線 AG 把外部線段接回內部", en: "Bridge across midpoint D along collinear AG" },
        segments: [
          { a: "G", b: "D", tone: "secondary" },
          { a: "D", b: "A", tone: "primary" },
          { a: "D", b: "F", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "找進門橋樑線", en: "Pick bridge segment" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2012-q17-bridge",
        prompt: {
          "zh-HK": "動動腦：想把頂部 $\\triangle DFG$ 沿著等長線段 $GD = DA$ 直接搬進平行四邊形內部，應連起哪一條輔助線？",
          en: "Think: To reflect $\\triangle DFG$ directly across $GD = DA$ into parallelogram $ABCD$, which auxiliary chord should we draw?",
        },
        options: [
          {
            id: "opt-bd",
            label: { "zh-HK": "連起 $BD$", en: "Draw $BD$" },
            correct: false,
            hint: {
              "zh-HK": "連 $BD$ 並不會與 $F$ 相接，無法直接利用 $DF = 3k$ 與 $GD = DA$ 的等底線！",
              en: "Drawing $BD$ misses $F$, so we cannot directly pair $\\triangle DFG$ along $GA$!",
            },
          },
          {
            id: "opt-af",
            label: { "zh-HK": "連起 $AF$", en: "Draw $AF$" },
            correct: true,
            hint: {
              "zh-HK": "太聰明了！連起 $AF$ 後，$\\triangle ADF$ 與 $\\triangle DFG$ 共頂點 $F$、等底 $AD = DG = 1m$！",
              en: "Brilliant! Drawing $AF$ pairs $\\triangle ADF$ with $\\triangle DFG$ along equal bases $AD = DG = 1m$!",
            },
          },
          {
            id: "opt-cg",
            label: { "zh-HK": "連起 $CG$", en: "Draw $CG$" },
            correct: false,
            hint: {
              "zh-HK": "連 $CG$ 會跑進右側，沒有把線段拉進左下角的 $AD$ 內！",
              en: "Drawing $CG$ goes rightward outside instead of using $AD = DG$ into $ABCD$!",
            },
          },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-adf",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：連輔助線 $AF$；$\\triangle ADF$ 與已知 $\\triangle DFG$（$3\\,\\mathrm{cm}^2$）共頂點 $F$ 且底長 $AD = DG = 1m$，兩塊面積相等！",
        en: "Step 1: Draw $AF$; $\\triangle ADF$ and $\\triangle DFG$ ($3\\,\\mathrm{cm}^2$) share vertex $F$ with equal bases $AD = DG = 1m$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ADF) = 3 \\times \\frac{1m}{1m} = 3\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ADF) = 3 \\times \\frac{1m}{1m} = 3\\,\\mathrm{cm}^2$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "F", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f1-adf",
        caption: { "zh-HK": "等底同高搬入內部得 △ADF = 3 cm²", en: "Equal bases carry Area(△ADF) = 3 cm² inside" },
        polygons: [
          { points: ["D", "F", "G"], tone: "primary", label: "3 cm²", labelOffset: [0, 4] },
          { points: ["A", "D", "F"], tone: "derived", label: "3 cm²", labelOffset: [-6, 0] },
        ],
        segments: [
          { a: "A", b: "F", tone: "auxiliary", dashed: true },
          { a: "A", b: "D", tone: "derived" },
          { a: "D", b: "G", tone: "primary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["D", "F", "G"], offset: [-14, 10] },
            to: { kind: "polygon", points: ["A", "D", "F"], offset: [10, -12] },
            tone: "derived",
            curve: 34,
            label: "× 1",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["D", "F", "G"], tone: "primary", strokeHidden: true, label: "3 cm²", labelOffset: [0, 4] },
          { points: ["A", "D", "F"], tone: "derived", strokeHidden: true, label: "3 cm²", labelOffset: [-6, 0] },
        ],
      },
    },
    {
      id: "f2-adc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：再連對角線 $AC$；$\\triangle ADC$（底 $DC = 7k$）與 $\\triangle ADF$（底 $DF = 3k$）共頂點 $A$，乘 $7/3$ 算出半塊平行四邊形！",
        en: "Step 2: Draw diagonal $AC$; $\\triangle ADC$ ($DC = 7k$) and $\\triangle ADF$ ($DF = 3k$) share vertex $A$, scaling by $7/3$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ADC) = 3 \\times \\frac{7k}{3k} = 7\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ADC) = 3 \\times \\frac{7k}{3k} = 7\\,\\mathrm{cm}^2$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-f2-adc",
        caption: { "zh-HK": "沿底邊 DF:DC = 3k:7k 放大得 △ADC = 7 cm²", en: "Base ratio 3k : 7k gives △ADC = 7 cm²" },
        polygons: [
          { points: ["A", "D", "F"], tone: "secondary", dashed: true, label: "3 cm²", labelOffset: [-6, 0] },
          { points: ["A", "D", "C"], tone: "derived", label: "7 cm²", labelOffset: [10, 12] },
        ],
        segments: [
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "D", b: "F", tone: "secondary" },
          { a: "D", b: "C", tone: "derived" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "D", "F"], offset: [12, 0] },
            to: { kind: "polygon", points: ["A", "D", "C"], offset: [24, 2] },
            tone: "derived",
            curve: -30,
            label: "× 7/3",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "D", "F"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "D", "C"], tone: "derived", strokeHidden: true, label: "7 cm²", labelOffset: [10, 12] },
        ],
      },
    },
    {
      id: "f3-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：對角線 $AC$ 平分平行四邊形 $ABCD$，把半塊 $\\triangle ADC$（$7\\,\\mathrm{cm}^2$）乘 $2$ 即得總面積！（選 B）",
        en: "Step 3: Diagonal $AC$ bisects parallelogram $ABCD$, so doubling $\\triangle ADC$ ($7\\,\\mathrm{cm}^2$) gives the answer! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(ABCD) = 2 \\times 7 = 14\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(ABCD) = 2 \\times 7 = 14\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-final",
        caption: { "zh-HK": "得出所求平行四邊形 ABCD = 14 cm²", en: "Final parallelogram ABCD = 14 cm²" },
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "target", label: "14 cm²", labelOffset: [16, 10] },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形性質", en: "prop. of //gram" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "D", "C"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "C", "D"], tone: "target", label: "14 cm²", labelOffset: [16, 10] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "中點搬橋", en: "Midpoint Bridge" },
      text: {
        "zh-HK": "利用 $AD = DG = 1m$ 先經輔助線 $AF$ 把 $3\\,\\mathrm{cm}^2$ 搬進 $\\triangle ADF$，再沿 $3k : 7k$ 放大至半塊 $\\triangle ADC$",
        en: "Use $AD = DG = 1m$ and chord $AF$ to move $3\\,\\mathrm{cm}^2$ into $\\triangle ADF$, then scale $3k : 7k$ to $\\triangle ADC$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "不要被多餘點 $E$ 迷惑！連兩條對角輔助線 $AF, AC$ 後只需「$3 \\to 3 \\to 7 \\to 14$」三步零公式直達答案！",
    en: "Don't get distracted by $E$! Draw $AF$ and $AC$ and glide straight through $3 \\to 3 \\to 7 \\to 14$!",
  },
};
