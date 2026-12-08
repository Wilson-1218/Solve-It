import type { LabPrototype } from "../types.ts";

export const Q_2022_P2_Q17: LabPrototype = {
  id: "dse-2022-p2-q17",
  questionId: "dse-2022-p2-q17",
  wave: 2,
  topicIds: ["jr-22", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2022 P2 Q17 · 面積比例 · 三角形雙邊比例分割",
    en: "2022 P2 Q17 · Area Ratios · Triangle Two-Side Ratio Split",
  },
  topicTag: {
    "zh-HK": "jr-22 / jr-19 同高三角形底邊比",
    en: "jr-22 / jr-19 Equal-Height Base Ratios",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，$M$ 及 $N$ 分別是位於 $PQ$ 及 $QR$ 上的點，使得 ", en: "In the figure, $M$ and $N$ are points on $PQ$ and $QR$ respectively such that " },
    },
    {
      text: { "zh-HK": "$PM : MQ = 5 : 6$", en: "$PM : MQ = 5 : 6$" },
      givenId: "g-pm-mq",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: { "zh-HK": "$QN : NR = 3 : 4$", en: "$QN : NR = 3 : 4$" },
      givenId: "g-qn-nr",
    },
    {
      text: { "zh-HK": "。若", en: ". If " },
    },
    {
      text: { "zh-HK": "四邊形 $MNRP$ 的面積是 $59\\,\\mathrm{cm}^2$", en: "the area of quadrilateral $MNRP$ is $59\\,\\mathrm{cm}^2$" },
      givenId: "g-area-mnrp",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\triangle MNQ$ 的面積是", en: "the area of $\\triangle MNQ$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-pm-mq": {
      id: "g-pm-mq",
      caption: { "zh-HK": "PM : MQ = 5 : 6", en: "PM : MQ = 5 : 6" },
      segments: [
        { a: "P", b: "M", tone: "primary", label: "5", labelOffset: [-20, -4] },
        { a: "M", b: "Q", tone: "primary", label: "6", labelOffset: [-20, 4] },
      ],
    },
    "g-qn-nr": {
      id: "g-qn-nr",
      caption: { "zh-HK": "QN : NR = 3 : 4", en: "QN : NR = 3 : 4" },
      segments: [
        { a: "Q", b: "N", tone: "primary", label: "3", labelOffset: [0, 20] },
        { a: "N", b: "R", tone: "primary", label: "4", labelOffset: [0, 20] },
      ],
    },
    "g-area-mnrp": {
      id: "g-area-mnrp",
      caption: { "zh-HK": "已知四邊形 MNRP 面積 = 59 cm²", en: "Given Area(MNRP) = 59 cm²" },
      polygons: [{ points: ["M", "N", "R", "P"], tone: "primary", label: "59 cm²", labelOffset: [34, 8] }],
    },
  },
  targetHighlight: {
    id: "h-target-mnq",
    caption: { "zh-HK": "所求 △MNQ 的面積", en: "Target area of △MNQ" },
    polygons: [{ points: ["M", "N", "Q"], tone: "target", label: "?", labelOffset: [6, 8] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Build Scale & Bridge Auxiliary Line PN ────────────────────────
    {
      id: "s1-edge-scales",
      phase: "setup",
      subtitle: {
        "zh-HK": "先將兩條邊長分段比例釘上圖：$PQ = 5 + 6 = 11$ 份，$QR = 3 + 4 = 7$ 份。",
        en: "Pin both edge splits onto the figure: $PQ = 5 + 6 = 11$ parts and $QR = 3 + 4 = 7$ parts.",
      },
      formula: {
        "zh-HK": "$MQ : PQ = 6 : 11,\\quad QN : QR = 3 : 7$",
        en: "$MQ : PQ = 6 : 11,\\quad QN : QR = 3 : 7$",
      },
      highlight: {
        id: "h-s1-scales",
        caption: { "zh-HK": "兩邊比例尺 5:6 與 3:4", en: "Two-side ratio scale 5:6 and 3:4" },
        segments: [
          { a: "P", b: "M", tone: "primary" },
          { a: "M", b: "Q", tone: "secondary" },
          { a: "Q", b: "N", tone: "secondary" },
          { a: "N", b: "R", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "標出雙邊比例尺", en: "Pin both edge ratios" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "P", b: "M", tone: "primary", strokeHidden: true, label: "5", labelOffset: [-20, -4] },
          { a: "M", b: "Q", tone: "primary", strokeHidden: true, label: "6", labelOffset: [-20, 4] },
          { a: "Q", b: "N", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, 20] },
          { a: "N", b: "R", tone: "primary", strokeHidden: true, label: "4", labelOffset: [0, 20] },
        ],
      },
      isRatioScalePersist: true,
    },
    {
      id: "s2-aux-cp",
      phase: "setup",
      subtitle: {
        "zh-HK": "$MNRP$ 是四邊形而 $\\triangle MNQ$ 與 $\\triangle PQR$ 尚未接通；只要加一條輔助線就能逐層接力！",
        en: "$MNRP$ is a quadrilateral and $\\triangle MNQ$ isn't bridged to $\\triangle PQR$ yet — one auxiliary segment connects both!",
      },
      highlight: {
        id: "h-s2-cp",
        caption: { "zh-HK": "選擇接通兩邊的輔助線", en: "Choose bridging auxiliary segment" },
        polygons: [{ points: ["M", "N", "Q"], tone: "target" }],
        segments: [
          { a: "P", b: "R", tone: "primary" },
          { a: "M", b: "N", tone: "secondary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "選擇接橋輔助線", en: "Choose bridge segment" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2022-q17-aux",
        prompt: {
          "zh-HK": "動動腦：連哪條輔助線能同時把 $\\triangle MNQ$ 接上 $\\triangle PQR$，一步步沿兩邊底比傳遞？",
          en: "Think: which auxiliary line connects $\\triangle MNQ$ to $\\triangle PQR$ along the two base splits?",
        },
        options: [
          {
            id: "opt-parallel",
            label: { "zh-HK": "過 $M$ 作平行 $QR$ 的直線", en: "Draw line through $M$ parallel to $QR$" },
            correct: false,
            hint: {
              "zh-HK": "圖上沒有交點配合，直接連起對角頂點形成同高三角形會快得多！",
              en: "Adding a new parallel creates extra intersections — join existing vertices for equal-height triangles!",
            },
          },
          {
            id: "opt-pn",
            label: { "zh-HK": "連輔助線 $PN$", en: "Join auxiliary segment $PN$" },
            correct: true,
            hint: {
              "zh-HK": "漂亮！連 $PN$ 後，$\\triangle MNQ \\rightarrow \\triangle PNQ \\rightarrow \\triangle PQR$ 兩步直通！",
              en: "Spot on! Joining $PN$ creates the clean two-step chain $\\triangle MNQ \\rightarrow \\triangle PNQ \\rightarrow \\triangle PQR$!",
            },
          },
          {
            id: "opt-perp",
            label: { "zh-HK": "由 $M$ 向 $QR$ 作垂線", en: "Drop perpendicular from $M$ to $QR$" },
            correct: false,
            hint: {
              "zh-HK": "沒有任何高與垂直邊的長度數字，作垂線無法寫出比例！",
              en: "No perpendicular heights are given, so dropping a perpendicular won't unlock any ratio!",
            },
          },
        ],
      },
    },
    {
      id: "s3-aux-pn",
      phase: "setup",
      subtitle: {
        "zh-HK": "作綠色輔助線 $PN$，鎖定兩級「同高比例傳遞鏈」：$MQ : PQ = 6 : 11$ 與 $QN : QR = 3 : 7$！",
        en: "Draw auxiliary $PN$ to lock in the two-stage equal-height chain: $MQ : PQ = 6 : 11$ and $QN : QR = 3 : 7$!",
      },
      formula: {
        "zh-HK": "作輔助線 $PN$（接通 $\\triangle MNQ \\rightarrow \\triangle PNQ \\rightarrow \\triangle PQR$）",
        en: "Construct $PN$ (bridging $\\triangle MNQ \\rightarrow \\triangle PNQ \\rightarrow \\triangle PQR$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "P", b: "N", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-pn",
        caption: { "zh-HK": "作輔助線 PN 接通兩級底比", en: "Auxiliary PN links both base ratios" },
        segments: [
          { a: "P", b: "N", tone: "auxiliary", dashed: true, label: { "zh-HK": "連 PN", en: "Join PN" }, labelOffset: [18, -10] },
          { a: "P", b: "Q", tone: "primary" },
          { a: "Q", b: "R", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 PN", en: "Draw aux PN" },
        tone: "auxiliary",
      },
    },

    // ── Part 2: 2-Step Base Ratio Chain -> Total PQR = 77 -> MNQ = 18 ────────
    {
      id: "f1-pnq-frac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：沿底邊 $QR$，$\\triangle PNQ$ 與整塊 $\\triangle PQR$ 共頂點 $P$ 同高，面積佔 $\\frac{3}{7}$！",
        en: "Step 1: Sharing vertex $P$ along base $QR$, $\\triangle PNQ$ takes $\\frac{3}{7}$ of $\\triangle PQR$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle PNQ) = \\frac{3}{3+4}\\,\\mathrm{Area}(\\triangle PQR) = \\frac{3}{7}\\,\\mathrm{Area}(\\triangle PQR)$",
        en: "$\\mathrm{Area}(\\triangle PNQ) = \\frac{3}{3+4}\\,\\mathrm{Area}(\\triangle PQR) = \\frac{3}{7}\\,\\mathrm{Area}(\\triangle PQR)$",
      },
      highlight: {
        id: "h-f1-pnq",
        caption: { "zh-HK": "同高底比 QN : QR = 3 : 7", en: "Equal heights: QN : QR = 3 : 7" },
        polygons: [
          { points: ["P", "Q", "R"], tone: "secondary", dashed: true },
          { points: ["P", "N", "Q"], tone: "derived" },
        ],
        segments: [
          { a: "P", b: "N", tone: "auxiliary", dashed: true },
          { a: "Q", b: "N", tone: "derived" },
          { a: "Q", b: "R", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["P", "Q", "R"], offset: [58, 12] },
            to: { kind: "polygon", points: ["P", "N", "Q"], offset: [-10, -8] },
            tone: "derived",
            curve: 28,
            label: "× 3/7",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
    },
    {
      id: "f2-mnq-frac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：沿側邊 $PQ$，$\\triangle MNQ$ 與 $\\triangle PNQ$ 共頂點 $N$ 同高，佔 $\\frac{6}{11}$，合共佔整塊 $\\triangle PQR$ 的 $\\frac{18}{77}$！",
        en: "Step 2: Sharing vertex $N$ along $PQ$, $\\triangle MNQ$ takes $\\frac{6}{11}$ of $\\triangle PNQ$, so $\\frac{18}{77}$ of $\\triangle PQR$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle MNQ) = \\frac{6}{11} \\times \\frac{3}{7}\\,\\mathrm{Area}(\\triangle PQR) = \\frac{18}{77}\\,\\mathrm{Area}(\\triangle PQR)$",
        en: "$\\mathrm{Area}(\\triangle MNQ) = \\frac{6}{11} \\times \\frac{3}{7}\\,\\mathrm{Area}(\\triangle PQR) = \\frac{18}{77}\\,\\mathrm{Area}(\\triangle PQR)$",
      },
      highlight: {
        id: "h-f2-mnq",
        caption: { "zh-HK": "連乘底比得 △MNQ = 18/77 △PQR", en: "Chained base ratios: △MNQ = 18/77 △PQR" },
        polygons: [
          { points: ["P", "N", "Q"], tone: "secondary", dashed: true },
          { points: ["M", "N", "Q"], tone: "derived" },
        ],
        segments: [
          { a: "P", b: "N", tone: "auxiliary", dashed: true },
          { a: "M", b: "Q", tone: "derived" },
          { a: "P", b: "Q", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["P", "N", "Q"], offset: [-14, -22] },
            to: { kind: "polygon", points: ["M", "N", "Q"], offset: [0, 12] },
            tone: "derived",
            curve: -28,
            label: "× 6/11",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
    },
    {
      id: "f3-mnrp-frac",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：整塊扣去 $\\triangle MNQ$ 的 $\\frac{18}{77}$，餘下四邊形 $MNRP$ 剛好佔 $\\triangle PQR$ 的 $\\frac{59}{77}$！",
        en: "Step 3: Subtracting $\\frac{18}{77}$ from the whole leaves quadrilateral $MNRP$ as $\\frac{59}{77}$ of $\\triangle PQR$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(MNRP) = \\left(1 - \\frac{18}{77}\\right)\\mathrm{Area}(\\triangle PQR) = \\frac{59}{77}\\,\\mathrm{Area}(\\triangle PQR)$",
        en: "$\\mathrm{Area}(MNRP) = \\left(1 - \\frac{18}{77}\\right)\\mathrm{Area}(\\triangle PQR) = \\frac{59}{77}\\,\\mathrm{Area}(\\triangle PQR)$",
      },
      highlight: {
        id: "h-f3-mnrp",
        caption: { "zh-HK": "四邊形 MNRP 佔整塊的 59/77", en: "Quadrilateral MNRP = 59/77 of △PQR" },
        polygons: [
          { points: ["M", "N", "R", "P"], tone: "derived", label: "59 cm²", labelOffset: [34, 8] },
        ],
      },
      callout: {
        custom: { "zh-HK": "求剩餘面積佔比", en: "Remaining area fraction" },
        tone: "derived",
      },
    },
    {
      id: "f4-pqr-total",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：已知 $MNRP = 59\\,\\mathrm{cm}^2$ 正好對應 $\\frac{59}{77}$，反推整塊 $\\triangle PQR = 77\\,\\mathrm{cm}^2$！",
        en: "Step 4: Matching $MNRP = 59\\,\\mathrm{cm}^2$ with $\\frac{59}{77}$ immediately gives total $\\triangle PQR = 77\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle PQR) = 59 \\times \\frac{77}{59} = 77\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle PQR) = 59 \\times \\frac{77}{59} = 77\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-pqr",
        caption: { "zh-HK": "反推整塊 △PQR = 77 cm²", en: "Total Area(△PQR) = 77 cm²" },
        polygons: [
          { points: ["P", "Q", "R"], tone: "derived", label: "△PQR = 77 cm²", labelOffset: [64, -36], leader: true },
          { points: ["M", "N", "R", "P"], tone: "secondary", label: "59 cm²", labelOffset: [34, 8] },
        ],
      },
      callout: {
        custom: { "zh-HK": "由份數反推總面積", en: "Scale up to total △PQR" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["M", "N", "R", "P"], tone: "primary", strokeHidden: true, label: "59 cm²", labelOffset: [34, 8] },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：從整塊 $\\triangle PQR$（$77$）減去 $MNRP$（$59$），即得所求 $\\triangle MNQ = 18\\,\\mathrm{cm}^2$！（選 B）",
        en: "Step 5: Subtract $MNRP$ ($59$) from total $\\triangle PQR$ ($77$) to get target $\\triangle MNQ = 18\\,\\mathrm{cm}^2$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle MNQ) = 77 - 59 = 18\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle MNQ) = 77 - 59 = 18\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求 △MNQ = 18 cm²", en: "Final Area(△MNQ) = 18 cm²" },
        polygons: [
          { points: ["M", "N", "Q"], tone: "target", label: "18 cm²", labelOffset: [6, 8] },
        ],
      },
      callout: {
        custom: { "zh-HK": "總面積扣去 MNRP", en: "Subtract MNRP" },
        tone: "target",
      },
      persistOverlay: {
        polygons: [
          { points: ["M", "N", "Q"], tone: "target", label: "18 cm²", labelOffset: [6, 8] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "比例尺＋輔助線", en: "Scale & Aux PN" },
      text: {
        "zh-HK": "釘上雙邊比例 $MQ : PQ = 6 : 11$ 與 $QN : QR = 3 : 7$，連輔助線 $PN$ 接通 $\\triangle MNQ \\rightarrow \\triangle PNQ \\rightarrow \\triangle PQR$",
        en: "Pin $MQ : PQ = 6 : 11$ & $QN : QR = 3 : 7$, then join $PN$ to bridge $\\triangle MNQ \\rightarrow \\triangle PNQ \\rightarrow \\triangle PQR$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "大三角形兩邊各切一刀時，連一條對角輔助線 $PN$，把兩個同高分數直接相乘（$\\frac{6}{11} \\times \\frac{3}{7} = \\frac{18}{77}$）即可秒求剩餘塊！",
    en: "When both legs of a triangle are divided, join one diagonal $PN$ and multiply the two base fractions ($\\frac{6}{11} \\times \\frac{3}{7} = \\frac{18}{77}$) to solve effortlessly.",
  },
};
