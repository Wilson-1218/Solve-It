import type { LabPrototype } from "../types.ts";

export const Q_2023_P2_Q16: LabPrototype = {
  id: "dse-2023-p2-q16",
  questionId: "dse-2023-p2-q16",
  wave: 10,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "雙圓弓形 · 倒推拆解",
    en: "Two Circles · Area Plan",
  },
  title: {
    "zh-HK": "2023 P2 Q16 · 扇形與弓形 · 雙相交圓陰影面積",
    en: "2023 P2 Q16 · Sectors & Segments · Two Intersecting Circles",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質與弓形面積",
    en: "cp-11 Circles, Sectors & Segments",
  },
  vertexLabelOffsets: {
    G: [32, 0],
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$AC$ 是圓 $ABCD$ 的直徑",
        en: "$AC$ is a diameter of the circle $ABCD$",
      },
      givenId: "g-circle-abcd",
    },
    {
      text: { "zh-HK": "，而 ", en: " while " },
    },
    {
      text: {
        "zh-HK": "$BD$ 及 $EF$ 是圓 $BEDF$ 的直徑",
        en: "$BD$ and $EF$ are diameters of the circle $BEDF$",
      },
      givenId: "g-circle-bedf",
    },
    {
      text: {
        "zh-HK": "。已知 $C$ 及 $E$ 位於 $AF$ 上。令 $G$ 為 $AF$ 與 $BD$ 的交點。若 ",
        en: ". It is given that $C$ and $E$ lie on $AF$. Let $G$ be the point of intersection of $AF$ and $BD$. If ",
      },
    },
    {
      text: {
        "zh-HK": "$AG = 30\\,\\mathrm{cm}$ 及 $CG = 10\\,\\mathrm{cm}$",
        en: "$AG = 30\\,\\mathrm{cm}$ and $CG = 10\\,\\mathrm{cm}$",
      },
      givenId: "g-ag-cg",
    },
    {
      text: { "zh-HK": "，求", en: ", find " },
    },
    {
      text: {
        "zh-HK": "陰影區域的面積",
        en: "the area of the shaded region",
      },
      isTarget: true,
    },
    {
      text: {
        "zh-HK": "，準確至最接近的 $\\mathrm{cm}^{2}$。",
        en: " correct to the nearest $\\mathrm{cm}^{2}$.",
      },
    },
  ],
  givenHighlights: {
    "g-circle-abcd": {
      id: "g-circle-abcd",
      caption: {
        "zh-HK": "AC 是大圓 ABCD 的直徑",
        en: "AC is a diameter of circle ABCD",
      },
      circles: [{ centerId: "O1", tone: "primary" }],
      segments: [{ a: "A", b: "C", tone: "primary" }],
    },
    "g-circle-bedf": {
      id: "g-circle-bedf",
      caption: {
        "zh-HK": "BD 及 EF 是小圓 BEDF 的兩條直徑，交於點 G",
        en: "BD and EF are diameters of circle BEDF meeting at G",
      },
      circles: [{ centerId: "G", tone: "secondary" }],
      segments: [
        { a: "B", b: "D", tone: "secondary" },
        { a: "E", b: "F", tone: "secondary" },
      ],
      points: [{ id: "G", tone: "secondary" }],
    },
    "g-ag-cg": {
      id: "g-ag-cg",
      caption: {
        "zh-HK": "已知線段長 AG = 30 cm 及 CG = 10 cm",
        en: "Given lengths AG = 30 cm and CG = 10 cm",
      },
      segments: [
        { a: "A", b: "G", tone: "primary", label: "30 cm", labelOffset: [-16, -22] },
        { a: "C", b: "G", tone: "primary", label: "10 cm", labelOffset: [0, -22] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-shaded",
    caption: {
      "zh-HK": "所求左側月牙陰影區域的面積",
      en: "Target area of the shaded crescent region",
    },
    sectors: [
      {
        kind: "segment",
        centerId: "O1",
        from: "D",
        to: "B",
        via: "A",
        tone: "target",
        label: "?",
        labelOffset: [-72, -56],
      },
      {
        kind: "segment",
        centerId: "G",
        from: "D",
        to: "B",
        via: "E",
        tone: "secondary",
        dashed: true,
      },
    ],
  },
  targetLabel: {
    "zh-HK": "陰影月牙區域的面積",
    en: "Area of the shaded crescent",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推拆解", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求面積", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO computed numbers, ZERO derived tone!) ──
    {
      id: "s1-target-split",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定左側月牙陰影！它夾在大圓優弧 $DAB$ 與小圓半圓 $DEB$ 之間：用「大弓形 $DAB$ 減去小半圓 $DEB$」即可求出。",
        en: "Lock the shaded crescent! It sits between major arc $DAB$ of circle $ABCD$ and semicircle $DEB$ of circle $BEDF$: subtract semicircle $DEB$ from major segment $DAB$.",
      },
      formula: {
        "zh-HK": "$\\text{陰影面積} = \\text{大弓形 } DAB - \\text{小半圓 } DEB$",
        en: "$\\mathrm{Shaded\\ Area} = \\mathrm{Major\\ Segment}\\;DAB - \\mathrm{Semicircle}\\;DEB$",
      },
      highlight: {
        id: "h-s1-target-split",
        caption: {
          "zh-HK": "陰影區域 = 大弓形 DAB − 小半圓 DEB",
          en: "Shaded region = Major segment DAB − Semicircle DEB",
        },
        sectors: [
          {
            kind: "segment",
            centerId: "O1",
            from: "D",
            to: "B",
            via: "A",
            tone: "target",
            dashed: true,
            label: { "zh-HK": "大弓形 DAB", en: "Major Seg. DAB" },
            labelOffset: [-68, -118],
            leader: true,
          },
          {
            kind: "segment",
            centerId: "G",
            from: "D",
            to: "B",
            via: "E",
            tone: "secondary",
            label: { "zh-HK": "小半圓 DEB", en: "Semicircle DEB" },
            labelOffset: [4, 74],
          },
        ],
        segments: [
          { a: "A", b: "G", tone: "primary", label: "30 cm", labelOffset: [-16, -22] },
          { a: "C", b: "G", tone: "primary", label: "10 cm", labelOffset: [0, -22] },
        ],
      },
      callout: {
        custom: { "zh-HK": "大弓形減小半圓", en: "Major segment − semicircle" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "G", tone: "primary", strokeHidden: true, label: "30 cm", labelOffset: [-16, -22] },
          { a: "C", b: "G", tone: "primary", strokeHidden: true, label: "10 cm", labelOffset: [0, -22] },
        ],
      },
    },
    {
      id: "s2-checkpoint-split",
      phase: "setup",
      subtitle: {
        "zh-HK": "小半圓 $DEB$ 只需知道半徑 $DG$；但大弓形 $DAB$ 的直邊只是弦 $BD$，並非大圓直徑，應怎樣拆開計算？",
        en: "Semicircle $DEB$ only needs radius $DG$, but chord $BD$ is not a diameter of circle $ABCD$ — how should we split major segment $DAB$?",
      },
      highlight: {
        id: "h-s2-checkpoint",
        caption: {
          "zh-HK": "思考如何把大弓形 DAB 拆成可算圖形",
          en: "Decide how to decompose major segment DAB",
        },
        sectors: [
          {
            kind: "segment",
            centerId: "O1",
            from: "D",
            to: "B",
            via: "A",
            tone: "target",
            label: "?",
            labelOffset: [-72, -56],
          },
        ],
        circles: [{ centerId: "O1", tone: "primary" }],
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "D", tone: "secondary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "拆解大弓形 DAB", en: "Split major segment DAB" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2023-q16-split",
        prompt: {
          "zh-HK": "動動腦：要算出大圓 $ABCD$ 的大弓形 $DAB$ 面積，最關鍵的一步是甚麼？",
          en: "Think: what is the key step to find the area of major segment $DAB$?",
        },
        options: [
          {
            id: "opt-semi",
            label: {
              "zh-HK": "把大弓形 $DAB$ 直接當作大圓半圓計算",
              en: "Treat major segment $DAB$ directly as a semicircle",
            },
            correct: false,
            hint: {
              "zh-HK": "弦 $BD$ 並沒經過大圓圓心，大弓形 $DAB$ 比大圓半圓更大！",
              en: "Chord $BD$ does not pass through the centre of circle $ABCD$, so major segment $DAB$ is larger than a semicircle!",
            },
          },
          {
            id: "opt-chords",
            label: {
              "zh-HK": "連弦 $AD$ 與 $AB$ 把月牙切成三角形",
              en: "Join chords $AD$ and $AB$ into triangles",
            },
            correct: false,
            hint: {
              "zh-HK": "陰影邊界是圓弧，只連弦 $AD$、$AB$ 仍無法處理弧邊面積。",
              en: "The shaded region is bounded by circular arcs, so chords $AD$ and $AB$ alone cannot handle the curved area.",
            },
          },
          {
            id: "opt-centre-radii",
            label: {
              "zh-HK": "標出大圓圓心 $O$ 並連半徑 $OD$、$OB$",
              en: "Mark centre $O$ of circle $ABCD$ and join radii $OD$, $OB$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！標出大圓圓心 $O$ 並連半徑 $OD$、$OB$ 後，大弓形便乾淨拆成「優扇形 $ODAB$ ＋ $\\triangle OBD$」！",
              en: "Spot on! Marking centre $O$ and joining radii $OD$, $OB$ splits major segment $DAB$ into major sector $ODAB$ plus $\\triangle OBD$!",
            },
          },
        ],
      },
    },
    {
      id: "s3-unlock-centre-radii",
      phase: "setup",
      subtitle: {
        "zh-HK": "標出直徑 $AC$ 的中點即大圓圓心 $O$，連起半徑 $OD$、$OB$：大弓形 $DAB$ 立刻拆成「優扇形 $ODAB$ ＋ $\\triangle OBD$」！",
        en: "Mark centre $O$ on diameter $AC$ and join radii $OD$, $OB$: major segment $DAB$ splits into major sector $ODAB$ plus $\\triangle OBD$!",
      },
      formula: {
        "zh-HK": "$\\text{大弓形 } DAB = \\text{優扇形 } ODAB + \\triangle OBD$",
        en: "$\\mathrm{Major\\ Segment}\\;DAB = \\mathrm{Major\\ Sector}\\;ODAB + \\triangle OBD$",
      },
      unlockAuxOps: [
        { op: "addLabel", pointId: "O1", text: "O", ox: -12, oy: -14 },
        { op: "addSegment", a: "O1", b: "D", dashed: true, stroke: "#059669" },
        { op: "addSegment", a: "O1", b: "B", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-split-sector-tri",
        caption: {
          "zh-HK": "連半徑 OD、OB，將大弓形拆成優扇形 ODAB 與 △OBD",
          en: "Join radii OD, OB to split major segment into sector ODAB and △OBD",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O1",
            from: "D",
            to: "B",
            via: "A",
            tone: "auxiliary",
            label: { "zh-HK": "優扇形 ODAB", en: "Major Sector" },
            labelOffset: [-6, -78],
          },
        ],
        polygons: [
          {
            points: ["O1", "D", "B"],
            tone: "secondary",
            label: "△OBD",
            labelOffset: [80, 62],
            leader: true,
          },
        ],
        segments: [
          { a: "O1", b: "D", tone: "auxiliary", dashed: true },
          { a: "O1", b: "B", tone: "auxiliary", dashed: true },
          { a: "B", b: "D", tone: "secondary" },
        ],
        points: [{ id: "O1", tone: "auxiliary" }],
      },
      callout: {
        custom: { "zh-HK": "連半徑拆出扇形與三角形", en: "Join radii to split segment" },
        tone: "auxiliary",
      },
      persistOverlay: {
        points: [{ id: "O1", tone: "auxiliary" }],
      },
    },
    {
      id: "s4-small-centre-g",
      phase: "setup",
      subtitle: {
        "zh-HK": "再看小圓 $BEDF$：$BD$ 與 $EF$ 皆是它的直徑，交點 $G$ 正是小圓圓心，故半徑相等 $DG = BG$（$G$ 為弦 $BD$ 中點）！",
        en: "In circle $BEDF$, diameters $BD$ and $EF$ meet at $G$, so $G$ is its centre and $DG = BG$ ($G$ is the midpoint of chord $BD$)!",
      },
      formula: {
        "zh-HK": "$G \\text{ 為圓 } BEDF \\text{ 圓心} \\Longrightarrow DG = BG = r$",
        en: "$G \\text{ is the centre of circle } BEDF \\Longrightarrow DG = BG = r$",
      },
      highlight: {
        id: "h-s4-small-centre",
        caption: {
          "zh-HK": "小圓雙直徑交於圓心 G，得 DG = BG",
          en: "Diameters of circle BEDF meet at centre G, giving DG = BG",
        },
        circles: [{ centerId: "G", tone: "secondary" }],
        segments: [
          { a: "G", b: "D", tone: "secondary", tickCount: 1, label: "r", labelOffset: [18, -6] },
          { a: "G", b: "B", tone: "secondary", tickCount: 1, label: "r", labelOffset: [18, 6] },
          { a: "E", b: "F", tone: "primary" },
        ],
        points: [{ id: "G", tone: "secondary" }],
      },
      callout: {
        theorem: { zh: "同圓半徑相等", en: "radii" },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [
          { a: "G", b: "D", tone: "secondary", strokeHidden: true, tickCount: 1 },
          { a: "G", b: "B", tone: "secondary", strokeHidden: true, tickCount: 1 },
        ],
        points: [{ id: "G", tone: "secondary" }],
      },
    },
    {
      id: "s5-perp-og-bd",
      phase: "setup",
      subtitle: {
        "zh-HK": "大圓中，$OG$ 連接圓心 $O$ 與弦 $BD$ 中點 $G$，必有 $OG \\perp BD$！直角 $\\triangle OGD$ 一次串起半徑與圓心角，進下半場計算！",
        en: "In circle $ABCD$, $OG$ joins centre $O$ to midpoint $G$ of chord $BD$, so $OG \\perp BD$! Right $\\triangle OGD$ unlocks the radii and angle — ready to solve!",
      },
      formula: {
        "zh-HK": "$DG = BG \\Longrightarrow OG \\perp BD\\quad(\\angle OGD = 90^{\\circ})$",
        en: "$DG = BG \\Longrightarrow OG \\perp BD\\quad(\\angle OGD = 90^{\\circ})$",
      },
      highlight: {
        id: "h-s5-perp-og-bd",
        caption: {
          "zh-HK": "圓心至弦中點連線垂直弦：OG ⊥ BD",
          en: "Line joining centre to midpoint of chord is perpendicular to chord: OG ⊥ BD",
        },
        polygons: [{ points: ["O1", "G", "D"], tone: "secondary" }],
        segments: [
          { a: "O1", b: "G", tone: "secondary" },
          { a: "O1", b: "D", tone: "secondary" },
          { a: "G", b: "D", tone: "secondary", tickCount: 1 },
          { a: "G", b: "B", tone: "primary", tickCount: 1 },
        ],
        angles: [
          { vertex: "G", arm1: "O1", arm2: "D", tone: "secondary", rightAngle: true, radius: 13 },
        ],
        points: [
          { id: "O1", tone: "auxiliary" },
          { id: "G", tone: "secondary" },
        ],
      },
      callout: {
        theorem: {
          zh: "圓心至弦中點連線垂直弦",
          en: "line joining centre to mid-pt. of chord ⊥ chord",
        },
        tone: "secondary",
      },
      persistOverlay: {
        angles: [
          { vertex: "G", arm1: "O1", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
        ],
      },
    },

    // ── Part 2: Forward Calculation ───────────────────────────────────────────
    {
      id: "f1-big-radius-og",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：直徑 $AC = 30 + 10 = 40\\,\\mathrm{cm}$，故大圓半徑 $OD = OC = 20\\,\\mathrm{cm}$，且 $OG = OC - CG = 20 - 10 = 10\\,\\mathrm{cm}$！",
        en: "Step 1: Diameter $AC = 30 + 10 = 40\\,\\mathrm{cm}$, so big radius $OD = OC = 20\\,\\mathrm{cm}$ and $OG = 20 - 10 = 10\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$R = OD = \\dfrac{30 + 10}{2} = 20\\,\\mathrm{cm},\\quad OG = 20 - 10 = 10\\,\\mathrm{cm}$",
        en: "$R = OD = \\dfrac{30 + 10}{2} = 20\\,\\mathrm{cm},\\quad OG = 20 - 10 = 10\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f1-big-radius-og",
        caption: {
          "zh-HK": "由直徑 AC = 40 cm 求得半徑 OD = 20 cm 及 OG = 10 cm",
          en: "Diameter AC = 40 cm gives radius OD = 20 cm and OG = 10 cm",
        },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "O1", b: "D", tone: "derived", label: "20 cm", labelOffset: [-34, -4] },
          { a: "O1", b: "G", tone: "derived", label: "10 cm", labelOffset: [-4, 22] },
        ],
        points: [
          { id: "O1", tone: "derived" },
          { id: "G", tone: "primary" },
        ],
      },
      callout: {
        theorem: { zh: "同圓半徑相等", en: "radii" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "O1", b: "D", tone: "derived", strokeHidden: true, label: "20 cm", labelOffset: [-34, -4] },
        ],
      },
    },
    {
      id: "f2-small-radius-dg",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在直角 $\\triangle OGD$ 中，已知斜邊 $OD = 20\\,\\mathrm{cm}$ 及 $OG = 10\\,\\mathrm{cm}$，用畢氏定理求小圓半徑 $DG$！",
        en: "Step 2: In right $\\triangle OGD$ with $OD = 20\\,\\mathrm{cm}$ and $OG = 10\\,\\mathrm{cm}$, use Pythagoras' theorem to find small radius $DG$!",
      },
      formula: {
        "zh-HK": "$DG = \\sqrt{OD^2 - OG^2} = \\sqrt{20^2 - 10^2} = 10\\sqrt{3}\\,\\mathrm{cm}$",
        en: "$DG = \\sqrt{OD^2 - OG^2} = \\sqrt{20^2 - 10^2} = 10\\sqrt{3}\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f2-small-radius-dg",
        caption: {
          "zh-HK": "畢氏定理求得小圓半徑 DG = 10√3 cm",
          en: "Pythagoras' theorem gives small radius DG = 10√3 cm",
        },
        polygons: [{ points: ["O1", "G", "D"], tone: "derived" }],
        segments: [
          { a: "O1", b: "D", tone: "primary", label: "20 cm", labelOffset: [-34, -4] },
          { a: "O1", b: "G", tone: "primary", label: "10 cm", labelOffset: [-4, 22] },
          { a: "G", b: "D", tone: "derived", label: "10√3 cm", labelOffset: [42, -6] },
        ],
        angles: [
          { vertex: "G", arm1: "O1", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
        ],
      },
      callout: {
        theorem: { zh: "畢氏定理", en: "Pyth. theorem" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "G", b: "D", tone: "derived", strokeHidden: true, label: "10√3 cm", labelOffset: [42, -6] },
        ],
      },
    },
    {
      id: "f3-angle-dog",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：留在直角 $\\triangle OGD$！鄰邊 $OG = 10\\,\\mathrm{cm}$ 正好是斜邊 $OD = 20\\,\\mathrm{cm}$ 的一半，用餘弦立刻得 $\\angle DOG = 60^{\\circ}$。",
        en: "Step 3: Stay in right $\\triangle OGD$! Adjacent $OG = 10\\,\\mathrm{cm}$ is half of hypotenuse $OD = 20\\,\\mathrm{cm}$, so cosine gives $\\angle DOG = 60^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\cos \\angle DOG = \\dfrac{OG}{OD} = \\dfrac{10}{20} = \\dfrac{1}{2} \\Longrightarrow \\angle DOG = 60^{\\circ}$",
        en: "$\\cos \\angle DOG = \\dfrac{OG}{OD} = \\dfrac{10}{20} = \\dfrac{1}{2} \\Longrightarrow \\angle DOG = 60^{\\circ}$",
      },
      highlight: {
        id: "h-f3-angle-dog",
        caption: {
          "zh-HK": "在直角 △OGD 中用餘弦求得 ∠DOG = 60°",
          en: "Cosine in right △OGD gives ∠DOG = 60°",
        },
        polygons: [{ points: ["O1", "G", "D"], tone: "secondary" }],
        segments: [
          { a: "O1", b: "D", tone: "primary", label: "20 cm", labelOffset: [-34, -4] },
          { a: "O1", b: "G", tone: "primary", label: "10 cm", labelOffset: [-4, 22] },
          { a: "G", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "G", arm1: "O1", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "O1", arm1: "D", arm2: "G", tone: "derived", radius: 22, label: "60°", labelOffset: [-10, 4] },
        ],
      },
      callout: {
        custom: { "zh-HK": "直角三角形餘弦比", en: "Cosine ratio in right △" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "O1", arm1: "D", arm2: "G", tone: "derived", radius: 22, label: "60°", labelOffset: [-10, 4] },
        ],
      },
    },
    {
      id: "f4-reflex-angle-dob",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由上下對稱得 $\\angle BOG = 60^{\\circ}$，所以 $\\angle DOB = 120^{\\circ}$；同頂角一減即得優扇形圓心角 $= 360^{\\circ} - 120^{\\circ} = 240^{\\circ}$！",
        en: "Step 4: By symmetry $\\angle BOG = 60^{\\circ}$, so $\\angle DOB = 120^{\\circ}$; angles at a point give reflex $\\angle DOB = 360^{\\circ} - 120^{\\circ} = 240^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle DOB = 2 \\times 60^{\\circ} = 120^{\\circ} \\Longrightarrow \\text{優角 } \\angle DOB = 360^{\\circ} - 120^{\\circ} = 240^{\\circ}$",
        en: "$\\angle DOB = 2 \\times 60^{\\circ} = 120^{\\circ} \\Longrightarrow \\mathrm{reflex}\\;\\angle DOB = 360^{\\circ} - 120^{\\circ} = 240^{\\circ}$",
      },
      highlight: {
        id: "h-f4-reflex-dob",
        caption: {
          "zh-HK": "由對稱得 ∠DOB = 120°，再由同頂角得優角 240°",
          en: "Symmetry gives ∠DOB = 120°, then angles at a point give reflex 240°",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O1",
            from: "D",
            to: "B",
            via: "A",
            tone: "derived",
            dashed: true,
          },
        ],
        segments: [
          { a: "O1", b: "D", tone: "derived" },
          { a: "O1", b: "B", tone: "derived" },
          { a: "O1", b: "G", tone: "primary" },
        ],
        angles: [
          { vertex: "O1", arm1: "D", arm2: "G", tone: "primary", radius: 22, label: "60°", labelOffset: [-10, 4] },
          { vertex: "O1", arm1: "G", arm2: "B", tone: "secondary", radius: 22, label: "60°", labelOffset: [-10, -2] },
          { vertex: "O1", arm1: "D", arm2: "B", tone: "derived", radius: 34, reflex: true, label: "240°", labelOffset: [-4, 24] },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "O1", arm1: "D", arm2: "G", radius: 22, offset: [6, 0] },
            to: { kind: "angle", vertex: "O1", arm1: "G", arm2: "B", radius: 22, offset: [6, 0] },
            tone: "secondary",
            curve: 24,
          },
        ],
      },
      callout: {
        theorem: { zh: "同頂角", en: "∠s at a pt." },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "O1", arm1: "D", arm2: "B", tone: "derived", radius: 34, reflex: true, label: "240°", labelOffset: [-4, 24] },
        ],
      },
    },
    {
      id: "f5-major-sector",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：先算大弓形的第一塊——大圓優扇形 $ODAB$（半徑 $20\\,\\mathrm{cm}$、圓心角 $240^{\\circ}$），剛好佔整圓的 $\\dfrac{2}{3}$！",
        en: "Step 5: Compute the first piece of the major segment — major sector $ODAB$ (radius $20\\,\\mathrm{cm}$, angle $240^{\\circ}$), which is $\\dfrac{2}{3}$ of the big circle!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\text{優扇形 } ODAB) = \\pi(20)^2 \\times \\dfrac{240^{\\circ}}{360^{\\circ}} = \\dfrac{800\\pi}{3}\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\mathrm{Major\\ Sector}\\;ODAB) = \\pi(20)^2 \\times \\dfrac{240^{\\circ}}{360^{\\circ}} = \\dfrac{800\\pi}{3}\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f5-major-sector",
        caption: {
          "zh-HK": "大圓優扇形 ODAB 面積 = 800π/3 cm²",
          en: "Area of major sector ODAB = 800π/3 cm²",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O1",
            from: "D",
            to: "B",
            via: "A",
            tone: "derived",
            label: "800π/3 cm²",
            labelOffset: [-6, -78],
          },
        ],
        segments: [
          { a: "O1", b: "D", tone: "primary", label: "20 cm", labelOffset: [-34, -4] },
          { a: "O1", b: "B", tone: "primary" },
        ],
        angles: [
          { vertex: "O1", arm1: "D", arm2: "B", tone: "derived", radius: 34, reflex: true, label: "240°", labelOffset: [-4, 24] },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "O1", arm1: "D", arm2: "G" },
      ],
      callout: {
        custom: { "zh-HK": "優扇形面積公式", en: "Major sector area" },
        tone: "derived",
      },
      persistOverlay: {
        sectors: [
          {
            kind: "sector",
            centerId: "O1",
            from: "D",
            to: "B",
            via: "A",
            tone: "derived",
            strokeHidden: true,
            fillHidden: true,
            label: "800π/3 cm²",
            labelOffset: [-6, -78],
          },
        ],
      },
    },
    {
      id: "f6-tri-obd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：再算大弓形的第二塊 $\\triangle OBD$！底 $BD = 2 \\times 10\\sqrt{3} = 20\\sqrt{3}\\,\\mathrm{cm}$，高 $OG = 10\\,\\mathrm{cm}$，底乘高除二立得 $100\\sqrt{3}\\,\\mathrm{cm}^2$！",
        en: "Step 6: Find the second piece $\\triangle OBD$! Base $BD = 2 \\times 10\\sqrt{3} = 20\\sqrt{3}\\,\\mathrm{cm}$ and height $OG = 10\\,\\mathrm{cm}$ give $100\\sqrt{3}\\,\\mathrm{cm}^2$!",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\triangle OBD) = \\dfrac{1}{2} \\times 20\\sqrt{3} \\times 10 = 100\\sqrt{3}\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\triangle OBD) = \\dfrac{1}{2} \\times 20\\sqrt{3} \\times 10 = 100\\sqrt{3}\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f6-tri-obd",
        caption: {
          "zh-HK": "△OBD 面積 = ½ × 20√3 × 10 = 100√3 cm²",
          en: "Area(△OBD) = ½ × 20√3 × 10 = 100√3 cm²",
        },
        polygons: [
          {
            points: ["O1", "D", "B"],
            tone: "derived",
            label: "100√3 cm²",
            labelOffset: [86, 56],
            leader: true,
          },
        ],
        segments: [
          { a: "O1", b: "G", tone: "primary", label: "10 cm", labelOffset: [-4, 22] },
          { a: "G", b: "D", tone: "primary", label: "10√3 cm", labelOffset: [42, -6] },
          { a: "G", b: "B", tone: "primary" },
          { a: "O1", b: "D", tone: "derived" },
          { a: "O1", b: "B", tone: "derived" },
        ],
        angles: [
          { vertex: "G", arm1: "O1", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "O1", arm1: "D", arm2: "G" },
        { kind: "angle", vertex: "O1", arm1: "D", arm2: "B" },
      ],
      callout: {
        custom: { "zh-HK": "三角形面積公式", en: "Area of △OBD" },
        tone: "derived",
      },
      persistOverlay: {
        polygons: [
          {
            points: ["O1", "D", "B"],
            tone: "derived",
            strokeHidden: true,
            fillHidden: true,
            label: "100√3 cm²",
            labelOffset: [86, 56],
            leader: true,
          },
        ],
      },
    },
    {
      id: "f7-small-semicircle",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 7 步：最後算要扣掉的小半圓 $DEB$！圓心為 $G$、半徑 $r = DG = 10\\sqrt{3}\\,\\mathrm{cm}$，半圓面積等於 $150\\pi\\,\\mathrm{cm}^2$。",
        en: "Step 7: Now find the subtracted semicircle $DEB$! With centre $G$ and radius $r = DG = 10\\sqrt{3}\\,\\mathrm{cm}$, its area is $150\\pi\\,\\mathrm{cm}^2$.",
      },
      formula: {
        "zh-HK": "$\\mathrm{Area}(\\text{小半圓 } DEB) = \\dfrac{1}{2}\\pi(10\\sqrt{3})^2 = 150\\pi\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Area}(\\mathrm{Semicircle}\\;DEB) = \\dfrac{1}{2}\\pi(10\\sqrt{3})^2 = 150\\pi\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f7-small-semicircle",
        caption: {
          "zh-HK": "小半圓 DEB 面積 = ½ π(10√3)² = 150π cm²",
          en: "Area of semicircle DEB = ½ π(10√3)² = 150π cm²",
        },
        sectors: [
          {
            kind: "segment",
            centerId: "G",
            from: "D",
            to: "B",
            via: "E",
            tone: "secondary",
            label: "150π cm²",
            labelOffset: [0, 76],
          },
        ],
        segments: [
          { a: "G", b: "D", tone: "secondary", label: "10√3 cm", labelOffset: [42, -6] },
          { a: "G", b: "B", tone: "secondary" },
        ],
        points: [{ id: "G", tone: "secondary" }],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "O1", arm1: "D", arm2: "G" },
        { kind: "angle", vertex: "O1", arm1: "D", arm2: "B" },
      ],
      callout: {
        custom: { "zh-HK": "半圓面積公式", en: "Area of semicircle DEB" },
        tone: "secondary",
      },
      persistOverlay: {
        sectors: [
          {
            kind: "segment",
            centerId: "G",
            from: "D",
            to: "B",
            via: "E",
            tone: "secondary",
            strokeHidden: true,
            fillHidden: true,
            label: "150π cm²",
            labelOffset: [0, 76],
          },
        ],
      },
    },
    {
      id: "f8-final-shaded",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 8 步：大弓形（優扇形 $+ \\triangle OBD$）減去小半圓 $DEB$，計出陰影面積 $\\approx 539.73 \\approx 540\\,\\mathrm{cm}^2$，選 D！",
        en: "Step 8: Subtract semicircle $DEB$ from major segment $DAB$ (major sector $+ \\triangle OBD$) to get $\\approx 539.73 \\approx 540\\,\\mathrm{cm}^2$ — Option D!",
      },
      formula: {
        "zh-HK": "$\\text{陰影} = \\left(\\dfrac{800\\pi}{3} + 100\\sqrt{3}\\right) - 150\\pi = \\dfrac{350\\pi}{3} + 100\\sqrt{3} \\approx 540\\,\\mathrm{cm}^2$",
        en: "$\\mathrm{Shaded} = \\left(\\dfrac{800\\pi}{3} + 100\\sqrt{3}\\right) - 150\\pi = \\dfrac{350\\pi}{3} + 100\\sqrt{3} \\approx 540\\,\\mathrm{cm}^2$",
      },
      highlight: {
        id: "h-f8-final-shaded",
        caption: {
          "zh-HK": "大弓形 DAB 減小半圓 DEB ≈ 540 cm²（選 D）",
          en: "Major segment DAB minus semicircle DEB ≈ 540 cm² (Option D)",
        },
        sectors: [
          {
            kind: "segment",
            centerId: "O1",
            from: "D",
            to: "B",
            via: "A",
            tone: "target",
            label: "540 cm²",
            labelOffset: [-72, -60],
          },
          {
            kind: "segment",
            centerId: "G",
            from: "D",
            to: "B",
            via: "E",
            tone: "secondary",
            dashed: true,
            label: "150π cm²",
            labelOffset: [0, 76],
          },
        ],
        circleArcs: [
          { centerId: "O1", from: "D", to: "B", major: true, tone: "target" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "O1", arm1: "D", arm2: "G" },
        { kind: "angle", vertex: "O1", arm1: "D", arm2: "B" },
        { kind: "polygon", points: ["O1", "D", "B"] },
        { kind: "sector", kindMode: "sector", centerId: "O1", from: "D", to: "B" },
        { kind: "sector", kindMode: "segment", centerId: "G", from: "D", to: "B" },
      ],
      callout: {
        custom: { "zh-HK": "大弓形減小半圓", en: "Major segment − semicircle" },
        tone: "target",
      },
      persistOverlay: {
        sectors: [
          {
            kind: "segment",
            centerId: "O1",
            from: "D",
            to: "B",
            via: "A",
            tone: "target",
            label: "540 cm²",
            labelOffset: [-72, -60],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "區域拆解", en: "Area Split" },
      text: {
        "zh-HK": "陰影月牙 $= \\text{大弓形 } DAB - \\text{小半圓 } DEB = (\\text{優扇形 } ODAB + \\triangle OBD) - \\text{小半圓 } DEB$",
        en: "Shaded crescent $= \\mathrm{Major\\ Segment}\\;DAB - \\mathrm{Semicircle}\\;DEB = (\\mathrm{Major\\ Sector}\\;ODAB + \\triangle OBD) - \\mathrm{Semicircle}\\;DEB$",
      },
    },
    {
      badge: { zh: "垂直直角", en: "Right Angle" },
      text: {
        "zh-HK": "$G$ 為小圓圓心 $\\Rightarrow DG = BG$；大圓圓心 $O$ 連至弦 $BD$ 中點 $G$ 得 $OG \\perp BD$，在直角 $\\triangle OGD$ 中齊求半徑 $DG$ 與圓心角",
        en: "$G$ is the centre of circle $BEDF$ $\\Rightarrow DG = BG$; joining centre $O$ to midpoint $G$ gives $OG \\perp BD$, unlocking $DG$ and $\\angle DOG$ in right $\\triangle OGD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "遇到雙相交圓月牙陰影，先看清各自圓心（大圓圓心 $O$ vs 小圓圓心 $G$）！把大弓形拆成「優扇形 ＋ 圓心三角形」直接相加再減去小半圓，既避免減負括號出錯，直角 $\\triangle OGD$ 亦一次拿下半徑與特殊角 $60^{\\circ}$。",
    en: "For intersecting-circle crescents, always separate the two centres ($O$ for the big circle, $G$ for the small circle)! Splitting the major segment into major sector plus $\\triangle OBD$ avoids sign errors, while right $\\triangle OGD$ yields both radius $r$ and $60^{\\circ}$ in one shot.",
  },
};
