import type { LabPrototype } from "../types.ts";

export const Q_2020_P2_Q22: LabPrototype = {
  id: "dse-2020-p2-q22",
  questionId: "dse-2020-p2-q22",
  wave: 10,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求弦長 · 倒推找路",
    en: "Circle Chord · Backwards Plan",
  },
  title: {
    "zh-HK": "2020 P2 Q22 · 圓的性質 · 直角與圓周角求弦長",
    en: "2020 P2 Q22 · Circle Properties · Chord Length from Angles",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "圖中，", en: "In the figure, " },
    },
    {
      text: {
        "zh-HK": "$ABCDE$ 是一個圓",
        en: "$ABCDE$ is a circle",
      },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$AB = 10\\,\\mathrm{cm}$，$BC = 5\\,\\mathrm{cm}$",
        en: "$AB = 10\\,\\mathrm{cm}$, $BC = 5\\,\\mathrm{cm}$",
      },
      givenId: "g-lengths",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "$\\angle ABC = 90^{\\circ}$",
        en: "$\\angle ABC = 90^{\\circ}$",
      },
      givenId: "g-abc",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle CED = 40^{\\circ}$",
        en: "$\\angle CED = 40^{\\circ}$",
      },
      givenId: "g-ced",
    },
    {
      text: { "zh-HK": "，求 ", en: ", find " },
    },
    {
      text: {
        "zh-HK": "$CD$ 準確至最接近的 $\\mathrm{cm}$",
        en: "$CD$ correct to the nearest $\\mathrm{cm}$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-circle": {
      id: "g-circle",
      caption: {
        "zh-HK": "已知五點 A、B、C、D、E 共圓",
        en: "Given circle ABCDE passing through all five vertices",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-lengths": {
      id: "g-lengths",
      caption: {
        "zh-HK": "已知兩弦長 AB = 10 cm、BC = 5 cm",
        en: "Given chord lengths AB = 10 cm and BC = 5 cm",
      },
      segments: [
        { a: "A", b: "B", tone: "primary", label: "10 cm", labelOffset: [-34, -22] },
        { a: "B", b: "C", tone: "primary", label: "5 cm", labelOffset: [32, -26] },
      ],
    },
    "g-abc": {
      id: "g-abc",
      caption: {
        "zh-HK": "已知圓周角 ∠ABC = 90°",
        en: "Given angle at circumference ∠ABC = 90°",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "B", b: "C", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
      ],
    },
    "g-ced": {
      id: "g-ced",
      caption: {
        "zh-HK": "已知圓周角 ∠CED = 40°",
        en: "Given angle at circumference ∠CED = 40°",
      },
      segments: [
        { a: "E", b: "C", tone: "secondary" },
        { a: "E", b: "D", tone: "secondary" },
      ],
      angles: [
        {
          vertex: "E",
          arm1: "C",
          arm2: "D",
          tone: "secondary",
          radius: 34,
          label: "40°",
          labelOffset: [8, 2],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cd",
    caption: { "zh-HK": "所求目標弦長 CD", en: "Target chord length CD" },
    segments: [
      { a: "C", b: "D", tone: "target", label: "?", labelOffset: [22, 6] },
    ],
    points: [
      { id: "C", tone: "target" },
      { id: "D", tone: "target" },
    ],
  },
  targetLabel: {
    "zh-HK": "弦 $CD$ 的長度（準確至最接近的 $\\mathrm{cm}$）",
    en: "Length of chord $CD$ (nearest $\\mathrm{cm}$)",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求長", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO computed numbers, ZERO derived tone!) ──
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定目標弦 $CD$！已知 $AB = 10\\,\\mathrm{cm}$、$BC = 5\\,\\mathrm{cm}$、$\\angle ABC = 90^{\\circ}$ 與 $\\angle CED = 40^{\\circ}$，先標齊原圖條件。",
        en: "Lock target chord $CD$! Given $AB = 10\\,\\mathrm{cm}$, $BC = 5\\,\\mathrm{cm}$, $\\angle ABC = 90^{\\circ}$, and $\\angle CED = 40^{\\circ}$, mark all givens first.",
      },
      formula: {
        "zh-HK": "目標：$CD$（已知 $AB = 10\\,\\mathrm{cm},\\; BC = 5\\,\\mathrm{cm},\\; \\angle ABC = 90^{\\circ},\\; \\angle CED = 40^{\\circ}$）",
        en: "Goal: $CD$ (given $AB = 10\\,\\mathrm{cm},\\; BC = 5\\,\\mathrm{cm},\\; \\angle ABC = 90^{\\circ},\\; \\angle CED = 40^{\\circ}$)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "標出已知邊長、直角、40° 與目標弦 CD",
          en: "Mark given lengths, right angle, 40°, and target chord CD",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", label: "10 cm", labelOffset: [-34, -22] },
          { a: "B", b: "C", tone: "primary", label: "5 cm", labelOffset: [32, -26] },
          { a: "E", b: "C", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
          { a: "C", b: "D", tone: "target", label: "?", labelOffset: [22, 6] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "40°",
            labelOffset: [8, 2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標弦 CD", en: "Lock target chord CD" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "10 cm", labelOffset: [-34, -22] },
          { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "5 cm", labelOffset: [32, -26] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "40°",
            labelOffset: [8, 2],
          },
        ],
      },
    },
    {
      id: "s2-spot-diameter",
      phase: "setup",
      subtitle: {
        "zh-HK": "點 $A$、$B$、$C$ 共圓且 $\\angle ABC = 90^{\\circ}$，這個圓周直角藏著全題關鍵！",
        en: "Points $A$, $B$, $C$ lie on the circle with $\\angle ABC = 90^{\\circ}$ — this right angle unlocks the key!",
      },
      highlight: {
        id: "h-s2-spot-diameter",
        caption: {
          "zh-HK": "觀察圓周上的直角 ∠ABC = 90°",
          en: "Focus on the right angle ∠ABC = 90° on the circle",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          { a: "C", b: "D", tone: "target", label: "?", labelOffset: [22, 6] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
        ],
        points: [
          { id: "A", tone: "primary" },
          { id: "B", tone: "primary" },
          { id: "C", tone: "primary" },
        ],
      },
      callout: {
        custom: { "zh-HK": "留意圓周上 90°", en: "Spot 90° on circle" },
        tone: "primary",
      },
      checkpoint: {
        id: "cp-2020-q22-diameter",
        prompt: {
          "zh-HK": "動動腦：由圓周角 $\\angle ABC = 90^{\\circ}$，應先連哪條線作圓的直徑？",
          en: "Think: since $\\angle ABC = 90^{\\circ}$ on the circle, which chord is a diameter?",
        },
        options: [
          {
            id: "opt-bd",
            label: { "zh-HK": "連弦 $BD$", en: "Join chord $BD$" },
            correct: false,
            hint: {
              "zh-HK": "$BD$ 並非 $\\angle ABC = 90^{\\circ}$ 所對的弦，看看直角的兩端點！",
              en: "$BD$ is not opposite $\\angle ABC = 90^{\\circ}$ — check the two endpoints of the right angle!",
            },
          },
          {
            id: "opt-ae",
            label: { "zh-HK": "連弦 $AE$", en: "Join chord $AE$" },
            correct: false,
            hint: {
              "zh-HK": "$AE$ 沒接通直角 $\\angle ABC$ 的端點 $A$ 與 $C$，再看看！",
              en: "$AE$ does not connect endpoints $A$ and $C$ of $\\angle ABC$ — look again!",
            },
          },
          {
            id: "opt-ac",
            label: { "zh-HK": "連弦 $AC$", en: "Join chord $AC$" },
            correct: true,
            hint: {
              "zh-HK": "答對！$\\angle ABC = 90^{\\circ}$ 所對的弦 $AC$ 就是圓的直徑！",
              en: "Spot on! Chord $AC$ opposite $\\angle ABC = 90^{\\circ}$ is a diameter!",
            },
          },
        ],
      },
    },
    {
      id: "s3-aux-ac",
      phase: "setup",
      subtitle: {
        "zh-HK": "連輔助弦 $AC$！由半圓上的圓周角逆定理知 $AC$ 是圓的直徑，同時在直角 $\\triangle ABC$ 中已知兩股，可先求直徑 $AC$！",
        en: "Join chord $AC$! By the converse of angle in a semi-circle, $AC$ is a diameter, and right $\\triangle ABC$ has both legs to find $AC$!",
      },
      formula: {
        "zh-HK": "$\\angle ABC = 90^{\\circ} \\implies AC \\text{ 為直徑}$（可在直角 $\\triangle ABC$ 求 $AC$）",
        en: "$\\angle ABC = 90^{\\circ} \\implies AC \\text{ is a diameter}$ (find $AC$ in right $\\triangle ABC$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s3-aux-ac",
        caption: {
          "zh-HK": "連直徑 AC 並形成直角三角形 △ABC",
          en: "Join diameter AC forming right-angled △ABC",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        polygons: [{ points: ["A", "B", "C"], tone: "primary" }],
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "C", tone: "primary" },
          {
            a: "A",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "直徑 AC", en: "Diameter AC" },
            labelOffset: [-12, -24],
          },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
        ],
      },
      callout: {
        theorem: {
          zh: "半圓上的圓周角逆定理",
          en: "converse of ∠ in semi-circle",
        },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s4-aux-ad-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "再連 $AD$ 築起 $\\triangle ADC$！直徑 $AC$ 送出 $\\angle ADC = 90^{\\circ}$，同弧 $CD$ 把 $40^{\\circ}$ 搬到 $\\angle CAD$，直角三角形一招正弦即出 $CD$！",
        en: "Join $AD$ to form $\\triangle ADC$! Diameter $AC$ gives $\\angle ADC = 90^{\\circ}$, and arc $CD$ moves $40^{\\circ}$ to $\\angle CAD$, letting sine solve $CD$!",
      },
      formula: {
        "zh-HK": "路線：$\\triangle ABC \\to \\text{直徑 } AC \\to \\angle ADC = 90^{\\circ},\\; \\angle CAD = 40^{\\circ} \\to CD$",
        en: "Plan: $\\triangle ABC \\to \\text{diameter } AC \\to \\angle ADC = 90^{\\circ},\\; \\angle CAD = 40^{\\circ} \\to CD$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "D", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s4-aux-ad-plan",
        caption: {
          "zh-HK": "連 AD 築直角 △ADC 並藉弧 CD 把 40° 搬至 ∠CAD",
          en: "Join AD to form right △ADC and move 40° via arc CD to ∠CAD",
        },
        polygons: [{ points: ["A", "D", "C"], tone: "secondary" }],
        circleArcs: [{ centerId: "O", from: "C", to: "D", tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          {
            a: "A",
            b: "D",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AD", en: "Join AD" },
            labelOffset: [42, -16],
          },
          { a: "C", b: "D", tone: "target", label: "?", labelOffset: [22, 6] },
          { a: "E", b: "C", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 14 },
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "40°",
            labelOffset: [8, 2],
          },
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 38 },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "C", arm2: "D", radius: 34, offset: [0, -8] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 38, offset: [8, 6] },
            tone: "secondary",
            dashed: true,
            curve: 34,
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "築直角 △ADC 打通路線", en: "Build right △ADC plan" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame!) ─────────
    {
      id: "f1-diameter",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：因 $A$、$B$、$C$ 共圓且 $\\angle ABC = 90^{\\circ}$，由半圓上的圓周角逆定理，弦 $AC$ 是圓的一條直徑！",
        en: "Step 1: Since $A$, $B$, $C$ lie on the circle with $\\angle ABC = 90^{\\circ}$, by the converse of angle in a semi-circle, chord $AC$ is a diameter!",
      },
      formula: {
        "zh-HK": "$\\angle ABC = 90^{\\circ} \\implies AC \\text{ 是圓的直徑}$",
        en: "$\\angle ABC = 90^{\\circ} \\implies AC \\text{ is a diameter of the circle}$",
      },
      highlight: {
        id: "h-f1-diameter",
        caption: {
          "zh-HK": "由半圓上的圓周角逆定理確認 AC 為直徑",
          en: "Converse of angle in semi-circle confirms AC is a diameter",
        },
        circles: [{ centerId: "O", tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "B", b: "C", tone: "derived" },
          {
            a: "A",
            b: "C",
            tone: "derived",
            dashed: true,
            label: { "zh-HK": "直徑", en: "Diameter" },
            labelOffset: [-12, -24],
          },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
        ],
        points: [
          { id: "A", tone: "derived" },
          { id: "B", tone: "derived" },
          { id: "C", tone: "derived" },
        ],
      },
      callout: {
        theorem: {
          zh: "半圓上的圓周角逆定理",
          en: "converse of ∠ in semi-circle",
        },
        tone: "derived",
      },
    },
    {
      id: "f2-ac-pyth",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在直角 $\\triangle ABC$ 中，$AB = 10\\,\\mathrm{cm}$、$BC = 5\\,\\mathrm{cm}$，用畢氏定理求直徑 $AC = 5\\sqrt{5}\\,\\mathrm{cm}$！",
        en: "Step 2: In right $\\triangle ABC$ with $AB = 10\\,\\mathrm{cm}$ and $BC = 5\\,\\mathrm{cm}$, Pythagoras' theorem gives diameter $AC = 5\\sqrt{5}\\,\\mathrm{cm}$!",
      },
      formula: {
        "zh-HK": "$AC = \\sqrt{10^2 + 5^2} = \\sqrt{125} = 5\\sqrt{5}\\,\\mathrm{cm}$",
        en: "$AC = \\sqrt{10^2 + 5^2} = \\sqrt{125} = 5\\sqrt{5}\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f2-ac-pyth",
        caption: {
          "zh-HK": "直角 △ABC 用畢氏定理得直徑 AC = 5√5 cm",
          en: "Pythagoras in right △ABC gives diameter AC = 5√5 cm",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", label: "10 cm", labelOffset: [-34, -22] },
          { a: "B", b: "C", tone: "derived", label: "5 cm", labelOffset: [32, -26] },
          { a: "A", b: "C", tone: "derived", dashed: true, label: "5√5 cm", labelOffset: [-12, -24] },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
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
          { a: "A", b: "C", tone: "derived", strokeHidden: true, label: "5√5 cm", labelOffset: [-12, -24] },
        ],
      },
    },
    {
      id: "f3-adc-90",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：因為 $AC$ 是圓的直徑而點 $D$ 在圓周上，由半圓上的圓周角得 $\\angle ADC = 90^{\\circ}$！",
        en: "Step 3: Since $AC$ is a diameter and $D$ lies on the circle, angle in a semi-circle gives $\\angle ADC = 90^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$AC \\text{ 為直徑} \\implies \\angle ADC = 90^{\\circ}$",
        en: "$AC \\text{ is a diameter} \\implies \\angle ADC = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f3-adc-90",
        caption: {
          "zh-HK": "直徑 AC 所對半圓上的圓周角 ∠ADC = 90°",
          en: "Angle in semi-circle on diameter AC gives ∠ADC = 90°",
        },
        circles: [{ centerId: "O", tone: "secondary" }],
        polygons: [{ points: ["A", "D", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived", dashed: true, label: "5√5 cm", labelOffset: [-12, -24] },
          { a: "A", b: "D", tone: "derived", dashed: true },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            rightAngle: true,
            radius: 14,
            label: "90°",
            labelOffset: [-14, -8],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "半圓上的圓周角",
          en: "∠ in semi-circle",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
    },
    {
      id: "f4-cad-40",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：$\\angle CAD$ 與 $\\angle CED$ 同對弧 $CD$，由同弓形內的圓周角得 $\\angle CAD = \\angle CED = 40^{\\circ}$！",
        en: "Step 4: Both $\\angle CAD$ and $\\angle CED$ stand on arc $CD$, so angles in the same segment give $\\angle CAD = \\angle CED = 40^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle CAD = \\angle CED = 40^{\\circ}$",
        en: "$\\angle CAD = \\angle CED = 40^{\\circ}$",
      },
      highlight: {
        id: "h-f4-cad-40",
        caption: {
          "zh-HK": "同弓形內的圓周角將 ∠CED = 40° 搬至 ∠CAD",
          en: "Angles in the same segment copy ∠CED = 40° to ∠CAD",
        },
        circleArcs: [{ centerId: "O", from: "C", to: "D", tone: "derived" }],
        segments: [
          { a: "E", b: "C", tone: "secondary" },
          { a: "E", b: "D", tone: "secondary" },
          { a: "A", b: "C", tone: "derived", dashed: true },
          { a: "A", b: "D", tone: "derived", dashed: true },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "C",
            arm2: "D",
            tone: "secondary",
            radius: 34,
            label: "40°",
            labelOffset: [8, 2],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 38,
            label: "40°",
            labelOffset: [4, 0],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "C", arm2: "D", radius: 34, offset: [0, -8] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 38, offset: [8, 6] },
            tone: "derived",
            curve: 34,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 38,
            label: "40°",
            labelOffset: [4, 0],
          },
        ],
      },
    },
    {
      id: "f5-final-cd",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：在直角 $\\triangle ADC$ 中，斜邊 $AC = 5\\sqrt{5}\\,\\mathrm{cm}$、$\\angle CAD = 40^{\\circ}$，以正弦三角比得 $CD \\approx 7.19 \\approx 7\\,\\mathrm{cm}$！（選 C）",
        en: "Step 5: In right $\\triangle ADC$, hypotenuse $AC = 5\\sqrt{5}\\,\\mathrm{cm}$ and $\\angle CAD = 40^{\\circ}$ give $CD \\approx 7.19 \\approx 7\\,\\mathrm{cm}$ by sine! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\sin 40^{\\circ} = \\frac{CD}{AC} \\implies CD = 5\\sqrt{5}\\sin 40^{\\circ} \\approx 7.19 \\approx 7\\,\\mathrm{cm}$",
        en: "$\\sin 40^{\\circ} = \\frac{CD}{AC} \\implies CD = 5\\sqrt{5}\\sin 40^{\\circ} \\approx 7.19 \\approx 7\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f5-final-cd",
        caption: {
          "zh-HK": "直角 △ADC 用正弦三角比得出 CD ≈ 7 cm",
          en: "Sine ratio in right △ADC gives CD ≈ 7 cm",
        },
        polygons: [{ points: ["A", "D", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived", dashed: true, label: "5√5 cm", labelOffset: [-12, -24] },
          { a: "A", b: "D", tone: "derived", dashed: true },
          { a: "C", b: "D", tone: "target", label: "≈ 7 cm", labelOffset: [64, 6] },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 },
          {
            vertex: "A",
            arm1: "C",
            arm2: "D",
            tone: "derived",
            radius: 38,
            label: "40°",
            labelOffset: [4, 0],
          },
        ],
        points: [
          { id: "C", tone: "target" },
          { id: "D", tone: "target" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "E", arm1: "C", arm2: "D" },
      ],
      callout: {
        theorem: {
          zh: "正弦三角比",
          en: "sine ratio",
        },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "C", b: "D", tone: "target", label: "≈ 7 cm", labelOffset: [64, 6] },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "鎖定直徑", en: "Find Diameter" },
      text: {
        "zh-HK": "由圓周角 $\\angle ABC = 90^{\\circ}$ 連弦 $AC$ 作圓的直徑，在直角 $\\triangle ABC$ 用畢氏定理先求 $AC$",
        en: "Since $\\angle ABC = 90^{\\circ}$ on the circle, join chord $AC$ as a diameter and find $AC$ in right $\\triangle ABC$",
      },
    },
    {
      badge: { zh: "築直角 △ADC", en: "Build △ADC" },
      text: {
        "zh-HK": "再連弦 $AD$，同時取用半圓直角 $\\angle ADC = 90^{\\circ}$ 與同弓形搬角 $\\angle CAD = \\angle CED = 40^{\\circ}$，正弦即得 $CD$",
        en: "Join chord $AD$ to unlock semi-circle right angle $\\angle ADC = 90^{\\circ}$ and same-segment angle $\\angle CAD = \\angle CED = 40^{\\circ}$, then use sine for $CD$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓內見 $90^{\\circ}$ 圓周角：立即連對邊作直徑（畢氏求直徑 $AC = 5\\sqrt{5}\\,\\mathrm{cm}$），再把直徑另一端連去目標弦端點 $D$，一舉解鎖半圓直角與同弓形搬角，正弦秒出 $CD = 5\\sqrt{5}\\sin 40^{\\circ} \\approx 7\\,\\mathrm{cm}$！",
    en: "When a $90^{\\circ}$ angle sits on a circle, immediately join its opposite chord as a diameter ($AC = 5\\sqrt{5}\\,\\mathrm{cm}$ by Pythagoras), then connect to endpoint $D$ to unlock a semi-circle right angle and same-segment angle, giving $CD = 5\\sqrt{5}\\sin 40^{\\circ} \\approx 7\\,\\mathrm{cm}$!",
  },
};
