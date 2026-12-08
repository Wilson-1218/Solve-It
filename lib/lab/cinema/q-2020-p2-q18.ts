import type { LabPrototype } from "../types.ts";

export const Q_2020_P2_Q18: LabPrototype = {
  id: "dse-2020-p2-q18",
  questionId: "dse-2020-p2-q18",
  wave: 3,
  topicIds: ["jr-23", "jr-19"],
  strategy: "ratio-area",
  badge: {
    "zh-HK": "面積比例 · 建尺傳遞",
    en: "Area Ratios · Scale & Propagate",
  },
  title: {
    "zh-HK": "2020 P2 Q18 · 面積比例 · 平行四邊形與延伸線",
    en: "2020 P2 Q18 · Area Ratios · Parallelogram & Produced Side",
  },
  topicTag: {
    "zh-HK": "jr-23 / jr-19 相似三角形與平行四邊形",
    en: "jr-23 / jr-19 Similarity & Parallelogram",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: { "zh-HK": "$ABCD$ 是一個平行四邊形", en: "$ABCD$ is a parallelogram" },
      givenId: "g-abcd",
    },
    {
      text: { "zh-HK": "。設 $E$ 為 $AD$ 上的一點，使得 ", en: ". Let $E$ be a point lying on $AD$ such that " },
    },
    {
      text: { "zh-HK": "$AE : ED = 2 : 5$", en: "$AE : ED = 2 : 5$" },
      givenId: "g-ae-ed",
    },
    {
      text: { "zh-HK": "。把 $CB$ 延長至點 $F$，使得 ", en: ". $CB$ is produced to the point $F$ such that " },
    },
    {
      text: { "zh-HK": "$BF = DE$", en: "$BF = DE$" },
      givenId: "g-bf-de",
    },
    {
      text: {
        "zh-HK": "。$AB$ 與 $EF$ 的交點記為 $G$。已知 $BD$ 與 $CG$ 相交於點 $H$。若 ",
        en: ". Denote the point of intersection of $AB$ and $EF$ by $G$. It is given that $BD$ and $CG$ intersect at $H$. If ",
      },
    },
    {
      text: { "zh-HK": "$\\triangle AEG$ 的面積是 $48\\,\\mathrm{cm}^2$", en: "the area of $\\triangle AEG$ is $48\\,\\mathrm{cm}^2$" },
      givenId: "g-area-aeg",
    },
    {
      text: { "zh-HK": "，則", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\triangle CDH$ 的面積是", en: "the area of $\\triangle CDH$ is" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-abcd": {
      id: "g-abcd",
      caption: { "zh-HK": "ABCD 為平行四邊形", en: "ABCD is a parallelogram" },
      polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      segments: [
        { a: "A", b: "D", tone: "primary", parallelCount: 1 },
        { a: "B", b: "C", tone: "primary", parallelCount: 1 },
        { a: "A", b: "B", tone: "primary", parallelCount: 2 },
        { a: "D", b: "C", tone: "primary", parallelCount: 2 },
      ],
    },
    "g-ae-ed": {
      id: "g-ae-ed",
      caption: { "zh-HK": "AE : ED = 2 : 5", en: "AE : ED = 2 : 5" },
      segments: [
        { a: "A", b: "E", tone: "primary", label: "2k", labelOffset: [0, -18] },
        { a: "E", b: "D", tone: "primary", label: "5k", labelOffset: [0, -18] },
      ],
    },
    "g-bf-de": {
      id: "g-bf-de",
      caption: { "zh-HK": "BF = DE = 5k", en: "BF = DE = 5k" },
      segments: [
        { a: "E", b: "D", tone: "primary", label: "5k", labelOffset: [0, -18] },
        { a: "B", b: "F", tone: "primary", label: "5k", labelOffset: [0, 18] },
      ],
    },
    "g-area-aeg": {
      id: "g-area-aeg",
      caption: { "zh-HK": "已知 △AEG 面積 = 48 cm²", en: "Given Area(△AEG) = 48 cm²" },
      polygons: [
        { points: ["A", "E", "G"], tone: "primary", label: "48 cm²", labelOffset: [64, -18], leader: true },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cdh",
    caption: { "zh-HK": "所求 △CDH 的面積", en: "Target area of △CDH" },
    polygons: [{ points: ["C", "D", "H"], tone: "target", label: "?", labelOffset: [0, 0] }],
  },
  partLabels: {
    setup: { "zh-HK": "① 建立比例尺", en: "① Build Ratio Scale" },
    solve: { "zh-HK": "② 面積傳遞推演", en: "② Area Propagation" },
  },
  frames: [
    // ── Part 1: Pure Ratio Scale ─────────────────────────────────────────────
    {
      id: "s1-ad-cf-scale",
      phase: "setup",
      subtitle: {
        "zh-HK": "由 $AE : ED = 2 : 5$ 設 $AE = 2k, ED = 5k$；因 $ABCD$ 是平行四邊形，得對邊 $CB = AD = 7k$，連同 $BF = DE = 5k$ 標好上下線段！",
        en: "Let $AE = 2k, ED = 5k$; opposite side $CB = AD = 7k$, and $BF = DE = 5k$ locks the horizontal scale!",
      },
      visualRatioAlign: [
        { left: "AE = 2k, ED = 5k", multiplier: "AD = BC", right: "CB = 7k, BF = 5k", highlightToken: "7k" },
      ],
      highlight: {
        id: "h-s1-ad-cf",
        caption: { "zh-HK": "上下平行線段標好 k 比例尺", en: "Horizontal k-scale across AD and CF" },
        segments: [
          { a: "A", b: "E", tone: "primary", label: "2k", labelOffset: [0, -18], parallelCount: 1 },
          { a: "E", b: "D", tone: "primary", label: "5k", labelOffset: [0, -18], parallelCount: 1 },
          { a: "C", b: "B", tone: "secondary", label: "7k", labelOffset: [0, 18], parallelCount: 1 },
          { a: "B", b: "F", tone: "secondary", label: "5k", labelOffset: [0, 18], parallelCount: 1 },
        ],
      },
      callout: {
        theorem: { zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        tone: "primary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, -18] },
          { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, -18] },
          { a: "C", b: "B", tone: "primary", strokeHidden: true, label: "7k", labelOffset: [0, 18] },
          { a: "B", b: "F", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, 18] },
        ],
      },
    },
    {
      id: "s2-sim-ag-bg",
      phase: "setup",
      subtitle: {
        "zh-HK": "因 $AE // BF$，漏斗形 $\\triangle AEG \\sim \\triangle BFG$，故 $AG : GB = AE : BF = 2 : 5$，準備同步釘出斜邊比例尺 $m$！",
        en: "Since $AE // BF$, $\\triangle AEG \\sim \\triangle BFG$ gives $AG : GB = 2 : 5$; let's lock slanted $m$-scale!",
      },
      highlight: {
        id: "h-s2-ag-bg",
        caption: { "zh-HK": "漏斗相似 △AEG ~ △BFG 鎖定 AB", en: "Hourglass similarity △AEG ~ △BFG" },
        polygons: [
          { points: ["A", "E", "G"], tone: "primary" },
          { points: ["B", "F", "G"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "E", tone: "primary", parallelCount: 1 },
          { a: "B", b: "F", tone: "secondary", parallelCount: 1 },
          { a: "A", b: "G", tone: "primary" },
          { a: "G", b: "B", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "A", b: "E", offset: [0, 0] },
            to: { kind: "segment", a: "B", b: "F", offset: [0, 0] },
            tone: "primary",
            dashed: true,
            curve: 36,
            label: "2 : 5",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2020-q18-mscale",
        prompt: {
          "zh-HK": "動動腦：若按 $AG : GB = 2 : 5$ 設 $AG = 2m$、$GB = 5m$，則平行四邊形的對邊 $CD$ 佔幾多 $m$？",
          en: "Think: If $AG = 2m$ and $GB = 5m$, how many $m$ is the opposite side $CD$?",
        },
        options: [
          {
            id: "opt-5m",
            label: { "zh-HK": "$CD = 5m$", en: "$CD = 5m$" },
            correct: false,
            hint: {
              "zh-HK": "$5m$ 只是 $GB$ 的長度，對邊 $CD$ 等於整條 $AB = AG + GB$ 啊！",
              en: "$5m$ is only $GB$; opposite side $CD$ equals full $AB = AG + GB$!",
            },
          },
          {
            id: "opt-7m",
            label: { "zh-HK": "$CD = 7m$", en: "$CD = 7m$" },
            correct: true,
            hint: {
              "zh-HK": "完全正確！$AB = 2m + 5m = 7m$，對邊 $CD = 7m$！",
              en: "Spot on! $AB = 2m + 5m = 7m$, so opposite side $CD = 7m$!",
            },
          },
          {
            id: "opt-12m",
            label: { "zh-HK": "$CD = 12m$", en: "$CD = 12m$" },
            correct: false,
            hint: {
              "zh-HK": "$12$ 是底邊 $CF$ 的 $k$ 份數，與斜邊 $AB = CD$ 的 $m$ 不同組！",
              en: "$12$ is for horizontal $CF$ in $k$, not slanted $AB = CD$ in $m$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-sim-gh-hc",
      phase: "setup",
      subtitle: {
        "zh-HK": "再由 $BG // CD$ 得 $\\triangle BGH \\sim \\triangle DCH$（邊比 $5m : 7m$），因此斜線 $CG$ 也被分作 $GH : HC = 5p : 7p$！",
        en: "Also $BG // CD$ gives $\\triangle BGH \\sim \\triangle DCH$ ($5m : 7m$), so $GH : HC = 5p : 7p$!",
      },
      visualRatioAlign: [
        { left: "AG : GB = 2m : 5m", multiplier: "AB = CD", right: "CD = 7m", highlightToken: "7m" },
        { left: "BG : CD = 5m : 7m", multiplier: "\\implies", right: "GH : HC = 5p : 7p", highlightToken: "5p" },
      ],
      highlight: {
        id: "h-s3-gh-hc",
        caption: { "zh-HK": "相似鎖定完整比例尺 (k, m, p)", en: "Complete scales locked (k, m, p)" },
        polygons: [
          { points: ["B", "G", "H"], tone: "primary" },
          { points: ["D", "C", "H"], tone: "secondary" },
        ],
        segments: [
          { a: "G", b: "B", tone: "primary", parallelCount: 2 },
          { a: "D", b: "C", tone: "secondary", parallelCount: 2 },
          { a: "G", b: "H", tone: "primary", label: "5p", labelOffset: [-10, -14] },
          { a: "H", b: "C", tone: "secondary", label: "7p", labelOffset: [14, 16] },
        ],
        arrows: [
          {
            from: { kind: "segment", a: "G", b: "B", offset: [0, 0] },
            to: { kind: "segment", a: "D", b: "C", offset: [0, 0] },
            tone: "secondary",
            dashed: true,
            curve: -30,
            label: "5 : 7",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形 (AAA)", en: "AAA" },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, -18] },
          { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, -18] },
          { a: "C", b: "B", tone: "primary", strokeHidden: true, label: "7k", labelOffset: [0, 18] },
          { a: "B", b: "F", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, 18] },
          { a: "A", b: "G", tone: "primary", strokeHidden: true, label: "2m", labelOffset: [22, 0] },
          { a: "G", b: "B", tone: "primary", strokeHidden: true, label: "5m", labelOffset: [24, 4] },
          { a: "D", b: "C", tone: "primary", strokeHidden: true, label: "7m", labelOffset: [-24, -2] },
          { a: "G", b: "H", tone: "primary", strokeHidden: true, label: "5p", labelOffset: [-10, -14] },
          { a: "H", b: "C", tone: "primary", strokeHidden: true, label: "7p", labelOffset: [14, 16] },
        ],
      },
      isRatioScalePersist: true,
    },

    // ── Part 2: Atomic Area Propagation ──────────────────────────────────────
    {
      id: "f1-bfg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$\\triangle AEG \\sim \\triangle BFG$，邊比 $2k : 5k$，面積比等於邊比平方，從 $48\\,\\mathrm{cm}^2$ 放大至 $\\triangle BFG$！",
        en: "Step 1: $\\triangle AEG \\sim \\triangle BFG$ ($2k : 5k$); square the side ratio to scale $48\\,\\mathrm{cm}^2$ to $\\triangle BFG$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BFG) = 48 \\times \\left(\\frac{5}{2}\\right)^2 = 48 \\times \\frac{25}{4} = 300\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BFG) = 48 \\times \\left(\\frac{5}{2}\\right)^2 = 48 \\times \\frac{25}{4} = 300\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f1-bfg",
        caption: { "zh-HK": "相似面積平方倍得 △BFG = 300 cm²", en: "Area(△BFG) = 300 cm² via squared side ratio" },
        polygons: [
          { points: ["A", "E", "G"], tone: "primary", label: "48 cm²", labelOffset: [64, -18], leader: true },
          { points: ["B", "F", "G"], tone: "derived", label: "300 cm²", labelOffset: [0, 8] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["A", "E", "G"], offset: [0, 8] },
            to: { kind: "polygon", points: ["B", "F", "G"], offset: [0, -12] },
            tone: "derived",
            curve: -34,
            label: "× 25/4",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          { points: ["A", "E", "G"], tone: "primary", strokeHidden: true, fillHidden: true, label: "48 cm²", labelOffset: [64, -18], leader: true },
          { points: ["B", "F", "G"], tone: "derived", strokeHidden: true, label: "300 cm²", labelOffset: [0, 8] },
        ],
      },
    },
    {
      id: "f2-cbg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：$\\triangle CBG$ 與 $\\triangle BFG$ 共頂點 $G$ 且底邊共線（$CB = 7k, BF = 5k$），按底比 $7 : 5$ 算出 $\\triangle CBG$！",
        en: "Step 2: $\\triangle CBG$ and $\\triangle BFG$ share vertex $G$ along $CF$ ($7k : 5k$), giving $\\triangle CBG$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle CBG) = 300 \\times \\frac{7k}{5k} = 420\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle CBG) = 300 \\times \\frac{7k}{5k} = 420\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f2-cbg",
        caption: { "zh-HK": "同高底比 7k : 5k 傳遞至 △CBG = 420 cm²", en: "Equal heights (7k : 5k) give △CBG = 420 cm²" },
        polygons: [
          { points: ["B", "F", "G"], tone: "secondary", label: "300 cm²", labelOffset: [0, 8] },
          { points: ["C", "B", "G"], tone: "derived", label: "420 cm²", labelOffset: [0, 8] },
        ],
        segments: [
          { a: "C", b: "B", tone: "derived" },
          { a: "B", b: "F", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["B", "F", "G"], offset: [-14, 0] },
            to: { kind: "polygon", points: ["C", "B", "G"], offset: [24, 0] },
            tone: "derived",
            curve: 34,
            label: "× 7/5",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["B", "F", "G"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["C", "B", "G"], tone: "derived", strokeHidden: true, label: "△CBG = 420 cm²", labelOffset: [-26, 12] },
        ],
      },
    },
    {
      id: "f3-bgh",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在大三角形 $\\triangle CBG$（$420\\,\\mathrm{cm}^2$）內，沿 $CG$ 上底比 $5p : 12p$ 拆出右上小角 $\\triangle BGH$！",
        en: "Step 3: Inside $\\triangle CBG$ ($420\\,\\mathrm{cm}^2$), split $\\triangle BGH$ along $GH : GC = 5p : 12p$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle BGH) = 420 \\times \\frac{5p}{5p + 7p} = 420 \\times \\frac{5}{12} = 175\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle BGH) = 420 \\times \\frac{5p}{5p + 7p} = 420 \\times \\frac{5}{12} = 175\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f3-bgh",
        caption: { "zh-HK": "從外框 △CBG 拆出 △BGH = 175 cm²", en: "Split △BGH = 175 cm² from △CBG" },
        polygons: [
          { points: ["C", "B", "G"], tone: "secondary", dashed: true, fillHidden: true, label: "△CBG = 420 cm²", labelOffset: [-4, 108], leader: true },
          { points: ["B", "G", "H"], tone: "derived", label: "175 cm²", labelOffset: [2, 2] },
        ],
        segments: [
          { a: "G", b: "H", tone: "derived" },
          { a: "H", b: "C", tone: "secondary" },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["C", "B", "G"], offset: [32, 106] },
            to: { kind: "polygon", points: ["B", "G", "H"], offset: [-12, 10] },
            tone: "derived",
            curve: -24,
            label: "× 5/12",
          },
        ],
      },
      callout: {
        theorem: { zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["C", "B", "G"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["B", "G", "H"], tone: "derived", strokeHidden: true, label: "175 cm²", labelOffset: [2, 2] },
        ],
      },
    },
    {
      id: "f4-cdh-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：$\\triangle BGH \\sim \\triangle DCH$ 且邊比 $5m : 7m$，面積按平方比 $(7/5)^2$ 放大，即得 $\\triangle CDH$！（選 B）",
        en: "Step 4: $\\triangle BGH \\sim \\triangle DCH$ with side ratio $5m : 7m$; scale by $(7/5)^2$ to get $\\triangle CDH$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle CDH) = 175 \\times \\left(\\frac{7}{5}\\right)^2 = 175 \\times \\frac{49}{25} = 343\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle CDH) = 175 \\times \\left(\\frac{7}{5}\\right)^2 = 175 \\times \\frac{49}{25} = 343\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f4-cdh",
        caption: { "zh-HK": "相似面積平方倍得 △CDH = 343 cm²", en: "Final target △CDH = 343 cm²" },
        polygons: [
          { points: ["B", "G", "H"], tone: "secondary", label: "175 cm²", labelOffset: [2, 2] },
          { points: ["C", "D", "H"], tone: "target", label: "343 cm²", labelOffset: [0, 0] },
        ],
        arrows: [
          {
            from: { kind: "polygon", points: ["B", "G", "H"], offset: [-14, 14] },
            to: { kind: "polygon", points: ["C", "D", "H"], offset: [20, 22] },
            tone: "target",
            curve: -42,
            label: "× 49/25",
          },
        ],
      },
      callout: {
        theorem: { zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "polygon", points: ["C", "B", "G"] },
      ],
      persistOverlay: {
        polygons: [
          { points: ["C", "D", "H"], tone: "target", label: "343 cm²", labelOffset: [0, 0] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "三組比例", en: "Chained Scale" },
      text: {
        "zh-HK": "平行四邊形對邊鎖出 $CB = 7k, BF = 5k$，兩次漏斗相似接力鎖定 $AG:GB:CD = 2m:5m:7m$ 與 $GH:HC = 5p:7p$",
        en: "Opposite sides fix $CB = 7k, BF = 5k$, then two hourglass similarities lock $AG:GB:CD = 2m:5m:7m$ and $GH:HC = 5p:7p$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "零輔助線一路串通！先鎖定三組線段比例，再「$48 \\to 300 \\to 420 \\to 175 \\to 343$」依序相似倍數與拆底即成！",
    en: "No auxiliary lines needed: lock all three edge ratios, then chain $48 \\to 300 \\to 420 \\to 175 \\to 343$ via similarity and base splits!",
  },
};
