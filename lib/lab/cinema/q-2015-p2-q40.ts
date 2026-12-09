import type { LabPrototype } from "../types.ts";

export const Q_2015_P2_Q40: LabPrototype = {
  id: "dse-2015-p2-q40",
  questionId: "dse-2015-p2-q40",
  wave: 10,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "切線與直徑 · 倒推找路",
    en: "Tangents & Diameter · Backwards Plan",
  },
  title: {
    "zh-HK": "2015 P2 Q40 · 圓與切線 · 直徑求邊長",
    en: "2015 P2 Q40 · Circles & Tangents · Diameter Length",
  },
  topicTag: {
    "zh-HK": "cp-11 圓與切線",
    en: "cp-11 Circles & Tangents",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$AB$ 及 $AC$ 分別是該圓在 $B$ 及 $C$ 的切線",
        en: "$AB$ and $AC$ are the tangents to the circle at $B$ and $C$ respectively",
      },
      givenId: "g-tangents",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$BD$ 是該圓的直徑",
        en: "$BD$ is a diameter of the circle",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$AC$ 的延長線與 $BD$ 的延長線相交於點 $E$",
        en: "$AC$ produced and $BD$ produced meet at the point $E$",
      },
      givenId: "g-meet-e",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$AB = 6\\,\\mathrm{cm}$ 及 $AE = 10\\,\\mathrm{cm}$",
        en: "$AB = 6\\,\\mathrm{cm}$ and $AE = 10\\,\\mathrm{cm}$",
      },
      givenId: "g-lengths",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$BD =$", en: "$BD =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-tangents": {
      id: "g-tangents",
      caption: {
        "zh-HK": "已知 AB 及 AC 分別是該圓在 B 及 C 的切線",
        en: "Given AB and AC are tangents to the circle at B and C",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "A", b: "C", tone: "primary" },
      ],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
      ],
    },
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "已知 BD 是該圓的直徑",
        en: "Given BD is a diameter of the circle",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [
        {
          a: "B",
          b: "D",
          tone: "primary",
          label: { "zh-HK": "直徑", en: "Diameter" },
          labelOffset: [0, 24],
        },
      ],
      points: [
        { id: "B", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-meet-e": {
      id: "g-meet-e",
      caption: {
        "zh-HK": "AC 的延長線與 BD 的延長線相交於點 E",
        en: "AC produced and BD produced meet at E",
      },
      segments: [
        { a: "A", b: "E", tone: "secondary" },
        { a: "B", b: "E", tone: "secondary" },
      ],
      points: [{ id: "E", tone: "secondary" }],
    },
    "g-lengths": {
      id: "g-lengths",
      caption: {
        "zh-HK": "已知邊長 AB = 6 cm 及 AE = 10 cm",
        en: "Given lengths AB = 6 cm and AE = 10 cm",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", label: "6 cm", labelOffset: [34, 0] },
        { a: "A", b: "E", tone: "primary", label: "AE = 10 cm", labelOffset: [-26, -58] },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bd",
    caption: { "zh-HK": "所求目標直徑 BD", en: "Target diameter BD" },
    segments: [
      { a: "B", b: "D", tone: "target", label: "?", labelOffset: [18, -20] },
    ],
    points: [
      { id: "B", tone: "target" },
      { id: "D", tone: "target" },
    ],
  },
  targetLabel: {
    "zh-HK": "直徑 $BD$ 的長度",
    en: "Length of diameter $BD$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求長", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ─
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定目標直徑 $BD$！已知切線 $AB = 6\\,\\mathrm{cm}$ 與斜邊 $AE = 10\\,\\mathrm{cm}$，先從切點 $B$ 找出圖中隱藏的直角。",
        en: "Lock target diameter $BD$! Given tangent $AB = 6\\,\\mathrm{cm}$ and $AE = 10\\,\\mathrm{cm}$, spot the hidden right angle at $B$.",
      },
      formula: {
        "zh-HK": "目標：直徑 $BD$（已知 $AB = 6\\,\\mathrm{cm},\\; AE = 10\\,\\mathrm{cm}$）",
        en: "Goal: diameter $BD$ (given $AB = 6\\,\\mathrm{cm},\\; AE = 10\\,\\mathrm{cm}$)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "標出已知邊長 AB、AE 與目標直徑 BD",
          en: "Mark given AB, AE and target diameter BD",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", label: "6 cm", labelOffset: [34, 0] },
          { a: "A", b: "E", tone: "primary", label: "AE = 10 cm", labelOffset: [-26, -58] },
          { a: "B", b: "D", tone: "target", label: "?", labelOffset: [18, -20] },
        ],
        points: [
          { id: "B", tone: "target" },
          { id: "D", tone: "target" },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標直徑 BD", en: "Lock diameter BD" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "6 cm", labelOffset: [34, 0] },
          { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "AE = 10 cm", labelOffset: [-26, -58] },
        ],
      },
    },
    {
      id: "s2-abe-90-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "$AB$ 切圓於 $B$ 且 $BD$ 是直徑，由切線垂直於半徑得 $\\angle ABE = 90^{\\circ}$！直角 $\\triangle ABE$ 已知兩邊，可直接求出 $BE$ 與 $\\angle E$！",
        en: "$AB$ is tangent at $B$ and $BD$ is a diameter, so $\\angle ABE = 90^{\\circ}$! With two sides of right $\\triangle ABE$ known, we can directly find $BE$ and $\\angle E$!",
      },
      formula: {
        "zh-HK": "$\\angle ABE = 90^{\\circ} \\implies$ 可求 $BE$ 與 $\\angle E$",
        en: "$\\angle ABE = 90^{\\circ} \\implies BE$ and $\\angle E$ are known",
      },
      highlight: {
        id: "h-s2-abe-90-plan",
        caption: {
          "zh-HK": "由切線垂直於半徑鎖定直角 △ABE，即可求 BE 與 ∠E",
          en: "Tangent ⊥ radius locks right △ABE to find BE and ∠E",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary", fillHidden: true }],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "E", tone: "secondary" },
          { a: "A", b: "E", tone: "primary" },
          { a: "B", b: "D", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "secondary",
            rightAngle: true,
            radius: 14,
            label: "90°",
            labelOffset: [-18, -14],
          },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "secondary",
            radius: 46,
            label: "∠E",
            labelOffset: [4, -2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "切線垂直於半徑",
          en: "tangent ⊥ radius",
        },
        tone: "secondary",
      },
    },
    {
      id: "s3-checkpoint-aux",
      phase: "setup",
      subtitle: {
        "zh-HK": "$BE$ 與 $\\angle E$ 皆可求；怎樣引進半徑 $r$ 來求直徑 $BD$？",
        en: "$BE$ and $\\angle E$ are ready; how do we bring in radius $r$?",
      },
      highlight: {
        id: "h-s3-checkpoint-aux",
        caption: {
          "zh-HK": "思考如何把半徑 r 與切點 C 連入含 ∠E 的直角三角形",
          en: "Think how to link radius r and tangent point C into a right triangle with ∠E",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        segments: [
          { a: "B", b: "D", tone: "target", label: "?", labelOffset: [18, -20] },
          { a: "B", b: "E", tone: "secondary" },
          { a: "A", b: "E", tone: "primary" },
          { a: "A", b: "B", tone: "primary" },
        ],
        points: [{ id: "C", tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", rightAngle: true, radius: 14 },
          { vertex: "E", arm1: "A", arm2: "B", tone: "secondary", radius: 46, label: "∠E", labelOffset: [4, -2] },
        ],
      },
      callout: {
        custom: { "zh-HK": "引入半徑 r", en: "Bring in radius r" },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2015-q40-aux",
        prompt: {
          "zh-HK": "由圓心 $O$ 連哪條線，能同時造出半徑 $r$ 與新直角？",
          en: "From centre $O$, which line gives $r$ and a right angle?",
        },
        options: [
          {
            id: "opt-bc",
            label: { "zh-HK": "連弦 $BC$", en: "Join chord $BC$" },
            correct: false,
            hint: {
              "zh-HK": "弦 $BC$ 不是半徑，也無新直角。",
              en: "$BC$ is neither a radius nor right-angled.",
            },
          },
          {
            id: "opt-oc",
            label: { "zh-HK": "連半徑 $OC$", en: "Join radius $OC$" },
            correct: true,
            hint: {
              "zh-HK": "答對！$OC = r \\perp AE$ 造出直角 $\\triangle OCE$，配合 $\\angle E$ 與 $OE = BE - r$ 立解 $r$！",
              en: "Correct! $OC \\perp AE$ creates right $\\triangle OCE$, letting $\\angle E$ and $OE = BE - r$ solve $r$!",
            },
          },
          {
            id: "opt-cd",
            label: { "zh-HK": "連弦 $CD$", en: "Join chord $CD$" },
            correct: false,
            hint: {
              "zh-HK": "弦 $CD$ 未能直接把 $r$ 放進含 $\\angle E$ 的直角三角形。",
              en: "$CD$ does not put $r$ into a right triangle with $\\angle E$.",
            },
          },
        ],
      },
    },
    {
      id: "s4-aux-oc",
      phase: "setup",
      subtitle: {
        "zh-HK": "標出圓心 $O$ 並連半徑 $OC = r$！得 $\\angle OCE = 90^{\\circ}$，在直角 $\\triangle OCE$ 中利用 $\\angle E$ 與 $OE = BE - r$ 即直接解出 $r$！",
        en: "Mark centre $O$ and join radius $OC = r$! Since $\\angle OCE = 90^{\\circ}$, using $\\angle E$ and $OE = BE - r$ in right $\\triangle OCE$ solves for $r$ directly!",
      },
      formula: {
        "zh-HK": "路線：$BE \\to \\angle E\\;(\\sin E) \\to \\text{直角 } \\triangle OCE \\text{ 解 } r \\to BD = 2r$",
        en: "Plan: $BE \\to \\angle E\\;(\\sin E) \\to \\text{right } \\triangle OCE \\text{ for } r \\to BD = 2r$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "O", b: "C", dashed: true, stroke: "#059669" },
        { op: "addLabel", pointId: "O", text: "O", ox: 0, oy: 16 },
      ],
      highlight: {
        id: "h-s4-aux-oc",
        caption: {
          "zh-HK": "連半徑 OC 構成直角 △OCE，用 ∠E 即可解出 r",
          en: "Join radius OC to form right △OCE and solve for r using ∠E",
        },
        polygons: [
          { points: ["O", "C", "E"], tone: "secondary" },
          { points: ["A", "B", "E"], tone: "primary", fillHidden: true },
        ],
        segments: [
          { a: "O", b: "C", tone: "auxiliary", dashed: true, label: "r", labelOffset: [32, -12] },
          { a: "C", b: "E", tone: "secondary" },
          { a: "O", b: "E", tone: "secondary" },
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
          { a: "A", b: "E", tone: "primary" },
        ],
        points: [{ id: "O", tone: "auxiliary" }],
        angles: [
          { vertex: "C", arm1: "O", arm2: "E", tone: "secondary", rightAngle: true, radius: 14 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 14 },
          { vertex: "E", arm1: "C", arm2: "O", tone: "secondary", radius: 46, label: "∠E", labelOffset: [4, -2] },
        ],
      },
      callout: {
        custom: { "zh-HK": "連半徑 OC", en: "Join radius OC" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        points: [
          { id: "O", tone: "auxiliary" },
        ],
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame!) ─────────
    {
      id: "f1-abe-90",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：$AB$ 是圓在 $B$ 點的切線，$BD$ 是直徑（$OB$ 為半徑），由切線垂直於半徑得 $\\angle ABE = 90^{\\circ}$！",
        en: "Step 1: $AB$ is tangent to the circle at $B$ and $BD$ is a diameter (radius $OB$), so tangent $\\perp$ radius gives $\\angle ABE = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle ABE = 90^{\\circ}$",
        en: "$\\angle ABE = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f1-abe-90",
        caption: {
          "zh-HK": "切線 AB 垂直於半徑 OB，得 ∠ABE = 90°",
          en: "Tangent AB ⊥ radius OB gives ∠ABE = 90°",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "O", b: "B", tone: "derived" },
          { a: "B", b: "D", tone: "primary" },
        ],
        points: [
          { id: "O", tone: "primary" },
          { id: "B", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "E",
            tone: "derived",
            rightAngle: true,
            radius: 14,
            label: "90°",
            labelOffset: [-18, -14],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "切線垂直於半徑",
          en: "tangent ⊥ radius",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
    },
    {
      id: "f2-be",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在直角 $\\triangle ABE$ 中（$\\angle ABE = 90^{\\circ}$），已知 $AB = 6\\,\\mathrm{cm}$、斜邊 $AE = 10\\,\\mathrm{cm}$，用畢氏定理求得 $BE = 8\\,\\mathrm{cm}$！",
        en: "Step 2: In right-angled $\\triangle ABE$ ($\\angle ABE = 90^{\\circ}$), with $AB = 6\\,\\mathrm{cm}$ and hypotenuse $AE = 10\\,\\mathrm{cm}$, Pythagoras' theorem gives $BE = 8\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$BE = \\sqrt{AE^2 - AB^2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\,\\mathrm{cm}$",
        en: "$BE = \\sqrt{AE^2 - AB^2} = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f2-be",
        caption: {
          "zh-HK": "直角 △ABE 用畢氏定理得 BE = 8 cm",
          en: "Pythagoras in right △ABE gives BE = 8 cm",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", label: "6 cm", labelOffset: [34, 0] },
          { a: "A", b: "E", tone: "derived", label: "AE = 10 cm", labelOffset: [-26, -58] },
          { a: "B", b: "E", tone: "derived", label: "BE = 8 cm", labelOffset: [-6, 30] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        theorem: {
          zh: "畢氏定理",
          en: "Pyth. theorem",
        },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "E", tone: "derived", strokeHidden: true, label: "BE = 8 cm", labelOffset: [-6, 30] },
        ],
      },
    },
    {
      id: "f3-angle-e",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在直角 $\\triangle ABE$ 中，已知對邊 $AB = 6\\,\\mathrm{cm}$ 與斜邊 $AE = 10\\,\\mathrm{cm}$，直接求出 $\\angle E$ 的正弦值 $\\sin\\angle E = \\frac{3}{5}$！",
        en: "Step 3: In right $\\triangle ABE$, with opposite side $AB = 6\\,\\mathrm{cm}$ and hypotenuse $AE = 10\\,\\mathrm{cm}$, directly find $\\sin\\angle E = \\frac{3}{5}$!",
      },
      formula: {
        "zh-HK": "$\\sin\\angle E = \\frac{AB}{AE} = \\frac{6}{10} = \\frac{3}{5}$",
        en: "$\\sin\\angle E = \\frac{AB}{AE} = \\frac{6}{10} = \\frac{3}{5}$",
      },
      highlight: {
        id: "h-f3-angle-e",
        caption: {
          "zh-HK": "在直角 △ABE 中求得 sin ∠E = 6/10 = 3/5",
          en: "In right △ABE, find sin ∠E = 6/10 = 3/5",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", label: "6 cm", labelOffset: [34, 0] },
          { a: "A", b: "E", tone: "derived", label: "AE = 10 cm", labelOffset: [-26, -58] },
          { a: "B", b: "E", tone: "primary" },
        ],
        points: [
          { id: "A", tone: "primary" },
          { id: "B", tone: "primary" },
          { id: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 14 },
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 46,
            label: "sin E = 3/5",
            labelOffset: [20, -10],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "求 ∠E 的三角比", en: "Find trig ratio of ∠E" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 46,
            label: "sin E = 3/5",
            labelOffset: [20, -10],
          },
        ],
      },
    },
    {
      id: "f4-oce-90",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：直線 $ACE$ 是圓在 $C$ 點的切線，$OC$ 是半徑，再由切線垂直於半徑得 $\\angle OCE = 90^{\\circ}$！",
        en: "Step 4: Line $ACE$ is tangent to the circle at $C$ and $OC$ is a radius, so tangent $\\perp$ radius gives $\\angle OCE = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle OCE = 90^{\\circ}$",
        en: "$\\angle OCE = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f4-oce-90",
        caption: {
          "zh-HK": "切線 AE 垂直於半徑 OC，得 ∠OCE = 90°",
          en: "Tangent AE ⊥ radius OC gives ∠OCE = 90°",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        segments: [
          { a: "O", b: "C", tone: "derived", dashed: true, label: "r", labelOffset: [32, -12] },
          { a: "A", b: "E", tone: "derived" },
        ],
        points: [
          { id: "O", tone: "primary" },
          { id: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "O",
            arm2: "E",
            tone: "derived",
            rightAngle: true,
            radius: 14,
            label: "90°",
            labelOffset: [-4, 16],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "切線垂直於半徑",
          en: "tangent ⊥ radius",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "C", arm1: "O", arm2: "E", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
    },
    {
      id: "f5-radius-trig",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在直角 $\\triangle OCE$ 中，$OC = r$ 且 $OE = BE - OB = 8 - r$，代入 $\\sin\\angle E = \\frac{3}{5}$ 即直接解出半徑 $r = 3\\,\\mathrm{cm}$！",
        en: "Step 5: In right $\\triangle OCE$, $OC = r$ and $OE = BE - OB = 8 - r$. Substituting $\\sin\\angle E = \\frac{3}{5}$ directly solves radius $r = 3\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$\\sin\\angle E = \\frac{OC}{OE} \\implies \\frac{r}{8 - r} = \\frac{3}{5}$\n$\\implies 5r = 24 - 3r \\implies r = 3\\,\\mathrm{cm}$",
        en: "$\\sin\\angle E = \\frac{OC}{OE} \\implies \\frac{r}{8 - r} = \\frac{3}{5}$\n$\\implies 5r = 24 - 3r \\implies r = 3\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f5-radius-trig",
        caption: {
          "zh-HK": "在直角 △OCE 中代入 sin ∠E = 3/5，直接解出半徑 r = 3 cm",
          en: "Substitute sin ∠E = 3/5 in right △OCE to solve radius r = 3 cm",
        },
        polygons: [{ points: ["O", "C", "E"], tone: "derived" }],
        segments: [
          { a: "O", b: "C", tone: "derived", dashed: true, label: "r", labelOffset: [32, -12] },
          { a: "O", b: "E", tone: "derived", label: "OE = 8 - r", labelOffset: [-26, -18] },
          { a: "C", b: "E", tone: "derived" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "B",
            tone: "derived",
            radius: 46,
            label: "sin E = 3/5",
            labelOffset: [20, -10],
          },
          { vertex: "C", arm1: "O", arm2: "E", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        custom: { "zh-HK": "用 ∠E 正弦求半徑 r", en: "Solve r using sin ∠E" },
        tone: "derived",
      },
      persistOverlay: {
        segments: [
          { a: "O", b: "C", tone: "derived", strokeHidden: true, label: "3 cm", labelOffset: [-36, 18] },
        ],
      },
    },
    {
      id: "f6-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 6 步：$BD$ 是該圓的直徑，等於兩倍半徑 $2r$，故 $BD = 2 \\times 3 = 6\\,\\mathrm{cm}$！（選 C）",
        en: "Step 6: $BD$ is a diameter of the circle, equal to twice the radius $2r$, so $BD = 2 \\times 3 = 6\\,\\mathrm{cm}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$BD = 2 \\times OC = 2 \\times 3 = 6\\,\\mathrm{cm}$",
        en: "$BD = 2 \\times OC = 2 \\times 3 = 6\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f6-final",
        caption: {
          "zh-HK": "得出所求直徑 BD = 6 cm",
          en: "Final answer BD = 6 cm",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        segments: [
          { a: "O", b: "C", tone: "derived", dashed: true, label: "3 cm", labelOffset: [-36, 18] },
          { a: "B", b: "D", tone: "target", label: "BD = 6 cm", labelOffset: [0, 58] },
        ],
        points: [
          { id: "O", tone: "primary" },
          { id: "B", tone: "target" },
          { id: "D", tone: "target" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "E" },
        { kind: "angle", vertex: "C", arm1: "O", arm2: "E" },
        { kind: "angle", vertex: "E", arm1: "A", arm2: "B" },
      ],
      callout: {
        custom: { "zh-HK": "直徑等於兩倍半徑", en: "Diameter = 2 × radius" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "D", tone: "target", label: "BD = 6 cm", labelOffset: [0, 58] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "求角 E", en: "Find ∠E" },
      text: {
        "zh-HK": "先用切線垂直於半徑得 $\\angle ABE = 90^{\\circ}$，在直角 $\\triangle ABE$ 中求出 $BE = 8$ 與 $\\sin\\angle E = \\frac{3}{5}$",
        en: "Tangent $\\perp$ radius gives $\\angle ABE = 90^{\\circ}$; right $\\triangle ABE$ yields $BE = 8$ and $\\sin\\angle E = \\frac{3}{5}$",
      },
    },
    {
      badge: { zh: "連半徑解 r", en: "Radius + Trig" },
      text: {
        "zh-HK": "標出圓心 $O$ 並連半徑 $OC = r$，得 $\\angle OCE = 90^{\\circ}$ 與 $OE = 8 - r$，代入 $\\sin\\angle E = \\frac{r}{8 - r} = \\frac{3}{5}$ 直接解出 $r$ 再求 $BD = 2r$",
        en: "Mark centre $O$ and join radius $OC = r$ for $\\angle OCE = 90^{\\circ}$ and $OE = 8 - r$; solving $\\frac{r}{8 - r} = \\frac{3}{5}$ gives $r$ and $BD = 2r$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見「切線＋直徑延長相交於 $E$」：先在直角 $\\triangle ABE$ 一次求出 $BE = 8\\,\\mathrm{cm}$ 與 $\\sin\\angle E = \\frac{3}{5}$，再連半徑 $OC = r$ 放入直角 $\\triangle OCE$，用 $\\frac{r}{8 - r} = \\frac{3}{5}$ 立解 $r = 3\\,\\mathrm{cm}$、直徑 $BD = 6\\,\\mathrm{cm}$，免去切線等長與相似三角形兩步！",
    en: "With a tangent and extended diameter meeting at $E$, find $BE = 8\\,\\mathrm{cm}$ and $\\sin\\angle E = \\frac{3}{5}$ in right $\\triangle ABE$, then join radius $OC = r$ in right $\\triangle OCE$ so $\\frac{r}{8 - r} = \\frac{3}{5}$ gives $r = 3\\,\\mathrm{cm}$ and $BD = 6\\,\\mathrm{cm}$ directly!",
  },
};
