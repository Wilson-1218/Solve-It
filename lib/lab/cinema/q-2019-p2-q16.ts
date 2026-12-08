import type { LabPrototype } from "../types.ts";

export const Q_2019_P2_Q16: LabPrototype = {
  id: "dse-2019-p2-q16",
  questionId: "dse-2019-p2-q16",
  wave: 3,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2019 P2 Q16 · 面積比例 · 平行四邊形與正方形",
    en: "2019 P2 Q16 · Area Ratios · Parallelogram & Square",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 相似與正方形組合面積",
    en: "jr-23 / jr-19 Similarity & Square Area",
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
      text: { "zh-HK": "，", en: " and " },
    },
    {
      text: { "zh-HK": "$AEFG$ 是正方形", en: "$AEFG$ is a square" },
      givenId: "g-square",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: { "zh-HK": "$BE : EF : FC = 2 : 7 : 3$", en: "$BE : EF : FC = 2 : 7 : 3$" },
      givenId: "g-ratio-bc",
    },
    {
      text: { "zh-HK": "。$BD$ 分別與 $AE$ 及 $FG$ 交於點 $X$ 及 $Y$。若 ", en: ". $BD$ cuts $AE$ and $FG$ at $X$ and $Y$ respectively. If " },
    },
    {
      text: { "zh-HK": "$\\triangle ABX$ 的面積是 $24\\,\\mathrm{cm}^2$", en: "the area of $\\triangle ABX$ is $24\\,\\mathrm{cm}^2$" },
      givenId: "g-area-abx",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "四邊形 $CDYF$ 的面積是", en: "the area of quadrilateral $CDYF$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abcd": {
      id: "g-abcd",
      caption: { "zh-HK": "ABCD 是平行四邊形 (AD // BC)", en: "ABCD is a parallelogram (AD // BC)" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "C", b: "B", tone: "primary", parallelCount: 1 },
        { a: "D", b: "A", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-square": {
      id: "g-square",
      caption: { "zh-HK": "AEFG 是正方形，四邊相等且垂直 BC", en: "Square AEFG gives equal sides perpendicular to BC" },
      polygons: [{ points: ["A", "E", "F", "G"], tone: "secondary" }],
      segments: [
        { a: "A", b: "E", tone: "secondary", parallelCount: 2 },
        { a: "F", b: "G", tone: "secondary", parallelCount: 2 },
      ],
    },
    "g-ratio-bc": {
      id: "g-ratio-bc",
      caption: { "zh-HK": "BE : EF : FC = 2 : 7 : 3", en: "BE : EF : FC = 2 : 7 : 3" },
      segments: [
        { a: "B", b: "E", tone: "primary", label: "2k", labelOffset: [0, -18] },
        { a: "E", b: "F", tone: "primary", label: "7k", labelOffset: [0, -18] },
        { a: "F", b: "C", tone: "primary", label: "3k", labelOffset: [0, -18] },
      ],
    },
    "g-area-abx": {
      id: "g-area-abx",
      caption: { "zh-HK": "已知 △ABX 面積 = 24 cm²", en: "Given Area(△ABX) = 24 cm²" },
      polygons: [
        { points: ["A", "B", "X"], tone: "primary", label: "24 cm²", labelOffset: [58, 16], leader: true },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cdyf",
    caption: { "zh-HK": "所求四邊形 CDYF 的面積", en: "Target area of quadrilateral CDYF" },
    polygons: [{ points: ["C", "D", "Y", "F"], tone: "target", label: "?", labelOffset: [-6, 4] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-square-sides",
      phase: "setup",
      subtitle: {
        "zh-HK": "由 $BE : EF : FC = 2 : 7 : 3$ 設段為 $2k, 7k, 3k$；正方形 $AEFG$ 四邊皆 $7k$，而平行四邊形對邊 $AD = BC = 12k$，故 $DG = 5k$！",
        en: "Set $BE = 2k, EF = 7k, FC = 3k$; square $AEFG$ gives side $7k$, while $AD = BC = 12k$ leaves $DG = 5k$!",
      },
      visualRatioAlign: [
        { left: "BC = 2k + 7k + 3k = 12k", multiplier: "AG = EF = 7k", right: "DG = 12k - 7k = 5k", highlightToken: "5k" },
      ],
      highlight: {
        id: "h-s1-square-sides",
        caption: { "zh-HK": "正方形與對邊接出各段 k 比例", en: "Square & opposite sides lock horizontal k-scale" },
        segments: [
          { a: "B", b: "E", tone: "primary", label: "2k", labelOffset: [0, -18] },
          { a: "E", b: "F", tone: "primary", label: "7k", labelOffset: [0, -18] },
          { a: "F", b: "C", tone: "primary", label: "3k", labelOffset: [0, -18] },
          { a: "A", b: "G", tone: "secondary", label: "7k", labelOffset: [0, 18] },
          { a: "G", b: "D", tone: "secondary", label: "5k", labelOffset: [0, 18] },
          { a: "A", b: "E", tone: "secondary", label: "7k", labelOffset: [22, 0] },
        ],
      },
      callout: {
        theorem: { zh: "正方形性質", en: "prop. of square" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, -18] },
          { a: "E", b: "F", tone: "primary", strokeHidden: true, label: "7k", labelOffset: [0, -18] },
          { a: "F", b: "C", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "A", b: "G", tone: "primary", strokeHidden: true, label: "7k", labelOffset: [0, 18] },
          { a: "G", b: "D", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, 18] },
        ],
      },
    },
    {
      id: "s2-ex-xa",
      phase: "setup",
      subtitle: {
        "zh-HK": "因 $BE // AD$，漏斗形 $\\triangle BEX \\sim \\triangle DAX$（邊比 $2k : 12k = 1 : 6$），故高 $AE = 7k$ 被分成 $EX = 1k, XA = 6k$！",
        en: "Since $BE // AD$, $\\triangle BEX \\sim \\triangle DAX$ ($2k : 12k = 1 : 6$) splits $AE = 7k$ into $EX = 1k, XA = 6k$!",
      },
      highlight: {
        id: "h-s2-ex-xa",
        caption: { "zh-HK": "漏斗相似剛好把 AE = 7k 分成 1k : 6k", en: "Similarity splits AE = 7k neatly into 1k : 6k" },
        polygons: [
          { points: ["B", "E", "X"], tone: "primary" },
          { points: ["D", "A", "X"], tone: "secondary" },
        ],
        segments: [
          { a: "E", b: "X", tone: "primary", label: "1k", labelOffset: [-20, -2] },
          { a: "X", b: "A", tone: "secondary", label: "6k", labelOffset: [-20, 4] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "B", b: "E", offset: [0, 0] },
            to: { kind: "segment", a: "A", b: "D", offset: [0, 0] },
            tone: "primary",
            dashed: true,
            curve: 36,
            label: "1 : 6",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [
          { a: "E", b: "X", tone: "primary", strokeHidden: true, label: "1k", labelOffset: [-20, -2] },
          { a: "X", b: "A", tone: "primary", strokeHidden: true, label: "6k", labelOffset: [-20, 4] },
        ],
      },
    },
    {
      id: "s3-fy-yg",
      phase: "setup",
      subtitle: {
        "zh-HK": "再看左邊漏斗：$BF = 9k$ 與 $DG = 5k$ 平行，得 $\\triangle BFY \\sim \\triangle DGY$（邊比 $9 : 5$），準備拆出垂直線 $FG = 7k$ 的段長！",
        en: "Next, $BF = 9k // DG = 5k$ gives $\\triangle BFY \\sim \\triangle DGY$ ($9 : 5$) along vertical $FG = 7k$!",
      },
      highlight: {
        id: "h-s3-fy-yg",
        caption: { "zh-HK": "△BFY ~ △DGY 分割 FG = 7k", en: "△BFY ~ △DGY splits FG = 7k" },
        polygons: [
          { points: ["B", "F", "Y"], tone: "primary" },
          { points: ["D", "G", "Y"], tone: "secondary" },
        ],
        segments: [
          { a: "B", b: "F", tone: "primary", parallelCount: 1 },
          { a: "D", b: "G", tone: "secondary", parallelCount: 1 },
          { a: "F", b: "G", tone: "primary" },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2019-q16-fy",
        prompt: {
          "zh-HK": "動動腦：$\\triangle BFY \\sim \\triangle DGY$ 得 $FY : YG = BF : DG = 9 : 5$，若總高 $FG = 7k$，則 $FY$ 的長度為？",
          en: "Think: Since $FY : YG = BF : DG = 9 : 5$ and $FG = 7k$, what is the length of $FY$?",
        },
        options: [
          {
            id: "opt-5k",
            label: { "zh-HK": "$FY = 5k$", en: "$FY = 5k$" },
            correct: false,
            hint: {
              "zh-HK": "$5k$ 是底段 $DG$ 的長度，$FY$ 是 $FG = 7k$ 按 $9 : 5$ 分配後較長的一段（$\\frac{9}{14}$）！",
              en: "$5k$ is $DG$; $FY$ takes $\\frac{9}{9+5} = \\frac{9}{14}$ of $FG = 7k$!",
            },
          },
          {
            id: "opt-45k",
            label: { "zh-HK": "$FY = 4.5k$", en: "$FY = 4.5k$" },
            correct: true,
            hint: {
              "zh-HK": "完全正確！$FY = 7k \\times \\frac{9}{14} = 4.5k$（而 $YG = 2.5k$）！",
              en: "Correct! $FY = 7k \\times \\frac{9}{14} = 4.5k$ (and $YG = 2.5k$)!",
            },
          },
          {
            id: "opt-35k",
            label: { "zh-HK": "$FY = 3.5k$", en: "$FY = 3.5k$" },
            correct: false,
            hint: {
              "zh-HK": "$3.5k$ 是平分一半，但 $BF = 9k > DG = 5k$，故 $FY$ 佔較大的 $\\frac{9}{14}$！",
              en: "$3.5k$ would be equal halves, but $BF = 9k > DG = 5k$, so $FY$ takes $\\frac{9}{14}$!",
            },
          },
        ],
      },
    },
    {
      id: "s4-scale-pinned",
      phase: "setup",
      subtitle: {
        "zh-HK": "按 $9 : 5$ 拆出 $FY = 4.5k, YG = 2.5k$，把完整青色比例尺全數釘在圖上！",
        en: "Split $FG = 7k$ by $9 : 5$ into $FY = 4.5k, YG = 2.5k$ and lock the complete cyan k-scale!",
      },
      visualRatioAlign: [
        { left: "FG = 7k", multiplier: "9 : 5", right: "FY = 4.5k, YG = 2.5k", highlightToken: "4.5k" },
      ],
      highlight: {
        id: "h-s4-scale-pinned",
        caption: { "zh-HK": "鎖定完整比例尺", en: "Complete k-scale locked" },
        segments: [
          { a: "B", b: "F", tone: "primary" },
          { a: "D", b: "G", tone: "secondary" },
          { a: "F", b: "Y", tone: "primary" },
          { a: "Y", b: "G", tone: "secondary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定完整比例尺", en: "Complete k-scale locked" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, -18] },
          { a: "E", b: "F", tone: "primary", strokeHidden: true, label: "7k", labelOffset: [0, -18] },
          { a: "F", b: "C", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -18] },
          { a: "A", b: "G", tone: "primary", strokeHidden: true, label: "7k", labelOffset: [0, 18] },
          { a: "G", b: "D", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, 18] },
          { a: "E", b: "X", tone: "primary", strokeHidden: true, label: "1k", labelOffset: [-20, -2] },
          { a: "X", b: "A", tone: "primary", strokeHidden: true, label: "6k", labelOffset: [-20, 4] },
          { a: "F", b: "Y", tone: "primary", strokeHidden: true, label: "4.5k", labelOffset: [26, -2] },
          { a: "Y", b: "G", tone: "primary", strokeHidden: true, label: "2.5k", labelOffset: [-26, 4] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-bex",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$\\triangle BEX$ 與 $\\triangle ABX$ 共頂點 $B$、同高於線段 $AE$，按 $1k : 6k$ 即得 $\\triangle BEX$！",
        en: "Step 1: $\\triangle BEX$ and $\\triangle ABX$ share vertex $B$ along $AE$ ($1k : 6k$), giving $\\triangle BEX$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BEX) = 24 \\times \\frac{1k}{6k} = 4\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BEX) = 24 \\times \\frac{1k}{6k} = 4\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-bex",
        caption: { "zh-HK": "同高底比 1k : 6k 得 △BEX = 4 cm²", en: "Base ratio 1k : 6k gives △BEX = 4 cm²" },
        polygons: [
          { points: ["A", "B", "X"], tone: "primary", label: "24 cm²", labelOffset: [58, 16], leader: true },
          { points: ["B", "E", "X"], tone: "derived", label: "4 cm²", labelOffset: [102, 28], leader: true },
        ],
        segments: [
          { a: "E", b: "X", tone: "derived" },
          { a: "X", b: "A", tone: "primary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "B", "X"], offset: [8, 0] },
            to: { kind: "polygon", points: ["B", "E", "X"], offset: [-6, 0] },
            tone: "derived",
            curve: 30,
            label: "× 1/6",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "X"], tone: "primary", strokeHidden: true, fillHidden: true, label: "24 cm²", labelOffset: [58, 16], leader: true },
          { points: ["B", "E", "X"], tone: "derived", strokeHidden: true, fillHidden: true, label: "4 cm²", labelOffset: [102, 28], leader: true },
        ],
      },
    },
    {
      id: "f2-abe",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：把兩塊合拼得直角三角形 $\\triangle ABE = 24 + 4 = 28\\,\\mathrm{cm}^2$（兩直角邊分別為 $2k$ 與 $7k$）。",
        en: "Step 2: Merge the two parts into right triangle $\\triangle ABE = 24 + 4 = 28\\,\\mathrm{cm}^2$ (legs $2k, 7k$).",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle ABE) = 24 + 4 = 28\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle ABE) = 24 + 4 = 28\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-abe",
        caption: { "zh-HK": "合併得直角 △ABE = 28 cm²", en: "Merged △ABE = 28 cm²" },
        polygons: [
          { points: ["A", "B", "E"], tone: "derived", label: "28 cm²", labelOffset: [-4, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "合併得 △ABE", en: "Merge into △ABE" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "B", "X"] },
        { kind: "polygon", points: ["B", "E", "X"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["A", "B", "E"], tone: "derived", strokeHidden: true, label: "28 cm²", labelOffset: [-4, 4] },
        ],
      },
    },
    {
      id: "f3-k2",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：利用 $\\triangle ABE$ 的兩條直角邊 $BE = 2k$ 與 $AE = 7k$，代入面積 $28\\,\\mathrm{cm}^2$ 立即鎖定 $k^2 = 4$！",
        en: "Step 3: Using legs $BE = 2k$ and $AE = 7k$ in $\\mathrm{Area}(\\triangle ABE) = 28$, lock $k^2 = 4$!",
      },
      formula: {
        "zh-HK": "$\\frac{1}{2}(2k)(7k) = 7k^2 = 28 \\implies k^2 = 4$",
        en: "$\\frac{1}{2}(2k)(7k) = 7k^2 = 28 \\implies k^2 = 4$",
      },
      highlight: {
        id: "h-f3-k2",
        caption: { "zh-HK": "鎖定比例常數 k² = 4", en: "Lock scale constant k² = 4" },
        polygons: [
          { points: ["A", "B", "E"], tone: "derived", label: "28 cm²", labelOffset: [-4, 4] },
        ],
        segments: [
          { a: "B", b: "E", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定比例常數 k²", en: "Solve scale constant k²" },
        tone: "derived",
      },
    },
    {
      id: "f4-bcd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：$\\triangle BCD$ 與 $\\triangle ABE$ 同高於平行帶之間（高 $7k$），底為 $BC = 12k$，乘 $6$ 倍（或代 $42k^2$）即得 $168\\,\\mathrm{cm}^2$！",
        en: "Step 4: $\\triangle BCD$ has base $12k$ and height $7k$, so $\\mathrm{Area}(\\triangle BCD) = 42k^2 = 168\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BCD) = \\frac{1}{2}(12k)(7k) = 42k^2 = 42 \\times 4 = 168\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BCD) = \\frac{1}{2}(12k)(7k) = 42k^2 = 42 \\times 4 = 168\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-bcd",
        caption: { "zh-HK": "整塊大三角形 △BCD = 168 cm²", en: "Full △BCD = 168 cm²" },
        polygons: [
          { points: ["B", "C", "D"], tone: "derived", label: "△BCD = 168 cm²", labelOffset: [-230, -14], leader: true },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形性質", en: "prop. of //gram" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["A", "B", "E"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["B", "C", "D"], tone: "derived", strokeHidden: true, fillHidden: true, label: "△BCD = 168 cm²", labelOffset: [-230, -14], leader: true },
        ],
      },
    },
    {
      id: "f5-bfy",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：右上角直角 $\\triangle BFY$ 的兩直角邊為 $BF = 9k$ 及 $FY = 4.5k$，代 $k^2 = 4$ 立即算出 $81\\,\\mathrm{cm}^2$！",
        en: "Step 5: Right triangle $\\triangle BFY$ has legs $BF = 9k$ and $FY = 4.5k$; substitute $k^2 = 4$ to get $81\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BFY) = \\frac{1}{2}(9k)(4.5k) = \\frac{81}{4}k^2 = \\frac{81}{4} \\times 4 = 81\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BFY) = \\frac{1}{2}(9k)(4.5k) = \\frac{81}{4}k^2 = \\frac{81}{4} \\times 4 = 81\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f5-bfy",
        caption: { "zh-HK": "直角 △BFY = 81 cm²", en: "Right triangle △BFY = 81 cm²" },
        polygons: [
          { points: ["B", "F", "Y"], tone: "derived", label: "81 cm²", labelOffset: [0, 4] },
        ],
        segments: [
          { a: "B", b: "F", tone: "derived" },
          { a: "F", b: "Y", tone: "derived" },
        ],
      },
      callout: {
        theorem: { zh: "正方形性質", en: "prop. of square" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["B", "F", "Y"], tone: "derived", strokeHidden: true, label: "81 cm²", labelOffset: [0, 4] },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：用整塊 $\\triangle BCD$（$168$）扣去右上角 $\\triangle BFY$（$81$），即得所求四邊形 $CDYF$！（選 D）",
        en: "Step 6: Subtract $\\triangle BFY$ ($81$) from $\\triangle BCD$ ($168$) to get quadrilateral $CDYF$! (Ans: D)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(CDYF) = 168 - 81 = 87\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(CDYF) = 168 - 81 = 87\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f6-final",
        caption: { "zh-HK": "得出所求四邊形 CDYF = 87 cm²", en: "Final quadrilateral CDYF = 87 cm²" },
        polygons: [
          { points: ["B", "C", "D"], tone: "secondary", dashed: true, fillHidden: true, label: "△BCD = 168 cm²", labelOffset: [-230, -14], leader: true },
          { points: ["C", "D", "Y", "F"], tone: "target", label: "87 cm²", labelOffset: [-6, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "大減小得 CDYF", en: "Subtract △BFY" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["B", "C", "D"] },
        { kind: "polygon", points: ["A", "B", "X"] },
        { kind: "polygon", points: ["B", "E", "X"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["C", "D", "Y", "F"], tone: "target", label: "87 cm²", labelOffset: [-6, 4] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "統一k尺", en: "Unified k-Scale" },
      text: {
        "zh-HK": "正方形邊長 $7k$ 串通垂直線段：$EX = 1k, XA = 6k$ 及 $FY = 4.5k, YG = 2.5k$",
        en: "Square side $7k$ locks both vertical splits: $EX = 1k, XA = 6k$ and $FY = 4.5k, YG = 2.5k$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "「大減小」典範：先把全部水平／垂直段換成統一 $k$ 比例，算出 $\\triangle ABE = 28$ 鎖出 $k^2 = 4$，再用 $168 - 81 = 87$ 瞬殺！",
    en: "Convert every segment into $k$ first, solve $k^2 = 4$ from $\\triangle ABE = 28$, then subtract $\\triangle BFY (81)$ from $\\triangle BCD (168)$!",
  },
};
