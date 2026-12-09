import type { LabPrototype } from "../types.ts";

export const Q_2023_P1_Q7: LabPrototype = {
  id: "dse-2023-p1-q7",
  questionId: "dse-2023-p1-q7",
  wave: 11,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2023 P1 Q7 · 圓形求角 · 直徑、外角與同弓形",
    en: "2023 P1 Q7 · Circle Angles · Diameter, Exterior & Same Segment",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質",
    en: "cp-11 Basic Properties of Circles",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖 1 中，", en: "In Figure 1, " },
    },
    {
      text: {
        "zh-HK": "$PR$ 是圓 $PQRS$ 的直徑",
        en: "$PR$ is a diameter of the circle $PQRS$",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "把 $PR$ 與 $QS$ 的交點記為 $T$",
        en: "Denote the point of intersection of $PR$ and $QS$ by $T$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle PSQ = 41^{\\circ}$",
        en: "$\\angle PSQ = 41^{\\circ}$",
      },
      givenId: "g-psq",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle PTQ = 68^{\\circ}$",
        en: "$\\angle PTQ = 68^{\\circ}$",
      },
      givenId: "g-ptq",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "求 $\\angle RQS$ 及 $\\angle PQS$",
        en: "find $\\angle RQS$ and $\\angle PQS$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。", en: "." },
    },
  ],
  givenHighlights: {
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "已知 PR 是圓 PQRS 的直徑",
        en: "Given PR is a diameter of circle PQRS",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      segments: [{ a: "P", b: "R", tone: "primary" }],
      points: [
        { id: "P", tone: "primary" },
        { id: "Q", tone: "primary" },
        { id: "R", tone: "primary" },
        { id: "S", tone: "primary" },
      ],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "PR 與 QS 相交於點 T",
        en: "PR and QS intersect at T",
      },
      segments: [
        { a: "P", b: "R", tone: "primary" },
        { a: "Q", b: "S", tone: "primary" },
      ],
      points: [{ id: "T", tone: "primary" }],
    },
    "g-psq": {
      id: "g-psq",
      caption: {
        "zh-HK": "題幹已知 ∠PSQ = 41°",
        en: "Given ∠PSQ = 41°",
      },
      segments: [
        { a: "P", b: "S", tone: "primary" },
        { a: "Q", b: "S", tone: "primary" },
      ],
      angles: [
        { vertex: "S", arm1: "P", arm2: "Q", tone: "primary", radius: 44, label: "41°" },
      ],
    },
    "g-ptq": {
      id: "g-ptq",
      caption: {
        "zh-HK": "題幹已知 ∠PTQ = 68°",
        en: "Given ∠PTQ = 68°",
      },
      segments: [
        { a: "P", b: "R", tone: "primary" },
        { a: "Q", b: "S", tone: "primary" },
      ],
      angles: [
        { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 30, label: "68°" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-rqs-pqs",
    caption: {
      "zh-HK": "所求目標角 ∠RQS 及 ∠PQS",
      en: "Target angles ∠RQS and ∠PQS",
    },
    segments: [
      { a: "Q", b: "R", tone: "target" },
      { a: "Q", b: "S", tone: "target" },
      { a: "Q", b: "P", tone: "target" },
    ],
    angles: [
      { vertex: "Q", arm1: "R", arm2: "S", tone: "target", radius: 56, label: "?" },
      { vertex: "Q", arm1: "P", arm2: "S", tone: "target", radius: 38, label: "?" },
    ],
  },
  targetLabel: {
    "zh-HK": "$\\angle RQS$ 及 $\\angle PQS$",
    en: "$\\angle RQS$ and $\\angle PQS$",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (ZERO derived tone, ZERO computed numbers!) ─
    {
      id: "s1-semi-circle",
      phase: "setup",
      subtitle: {
        "zh-HK": "兩隻目標角 $\\angle RQS$ 與 $\\angle PQS$ 剛好拼成 $\\angle PQR$；因 $PR$ 是直徑，由半圓上的圓周角得 $\\angle PQR = 90^{\\circ}$，先求出 $\\angle RQS$ 就能一併算出 $\\angle PQS$！",
        en: "Targets $\\angle RQS$ and $\\angle PQS$ together form $\\angle PQR$. Since $PR$ is a diameter, $\\angle PQR = 90^{\\circ}$ — finding $\\angle RQS$ immediately unlocks $\\angle PQS$!",
      },
      formula: {
        "zh-HK": "$\\angle PQR = 90^{\\circ} \\implies \\angle PQS = 90^{\\circ} - \\angle RQS$",
        en: "$\\angle PQR = 90^{\\circ} \\implies \\angle PQS = 90^{\\circ} - \\angle RQS$",
      },
      highlight: {
        id: "h-s1-semi-circle",
        caption: {
          "zh-HK": "直徑 PR 所對的 ∠PQR 為直角，拆成兩隻目標角",
          en: "Diameter PR subtends right angle ∠PQR, split into the two targets",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        segments: [
          { a: "P", b: "R", tone: "primary" },
          { a: "Q", b: "P", tone: "secondary" },
          { a: "Q", b: "R", tone: "secondary" },
          { a: "Q", b: "S", tone: "target" },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "R", tone: "secondary", rightAngle: true, radius: 16 },
          { vertex: "Q", arm1: "R", arm2: "S", tone: "target", radius: 58, label: "∠RQS" },
          { vertex: "Q", arm1: "P", arm2: "S", tone: "target", radius: 38, label: "∠PQS" },
        ],
      },
      callout: {
        theorem: {
          zh: "半圓上的圓周角",
          en: "∠ in semi-circle",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "S", arm1: "P", arm2: "Q", tone: "primary", radius: 44, label: "41°" },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 30, label: "68°" },
        ],
      },
    },
    {
      id: "s2-checkpoint-same-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "先集中求 $\\angle RQS$！它對著弧 $RS$，而已知的 $41^{\\circ}$、$68^{\\circ}$ 都在下方 $\\triangle PST$ 附近。",
        en: "Focus on $\\angle RQS$ first! It subtends arc $RS$, while givens $41^{\\circ}$ and $68^{\\circ}$ lie near $\\triangle PST$.",
      },
      highlight: {
        id: "h-s2-checkpoint-same-seg",
        caption: {
          "zh-HK": "觀察目標角 ∠RQS 所對的弧 RS 與已知角位置",
          en: "Spot arc RS subtended by ∠RQS and where the given angles sit",
        },
        circleArcs: [{ centerId: "O", from: "R", to: "S", tone: "target" }],
        segments: [
          { a: "Q", b: "R", tone: "target" },
          { a: "Q", b: "S", tone: "target" },
        ],
        angles: [
          { vertex: "Q", arm1: "R", arm2: "S", tone: "target", radius: 58, label: "∠RQS" },
          { vertex: "S", arm1: "P", arm2: "Q", tone: "primary", radius: 44, label: "41°" },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 30, label: "68°" },
        ],
      },
      callout: {
        custom: { "zh-HK": "尋找同弧等角", en: "Find equal angle on arc" },
        tone: "target",
      },
      checkpoint: {
        id: "cp-q7-same-seg",
        prompt: {
          "zh-HK": "弧 $RS$ 還對著哪隻圓周角，可把 $\\angle RQS$ 帶進 $\\triangle PST$？",
          en: "Which inscribed angle on arc $RS$ brings $\\angle RQS$ into $\\triangle PST$?",
        },
        options: [
          {
            id: "opt-qps",
            label: {
              "zh-HK": "改找對著弧 $QS$ 的 $\\angle QPS$",
              en: "Switch to $\\angle QPS$ on arc $QS$",
            },
            correct: false,
            hint: {
              "zh-HK": "$\\angle QPS$ 對著弧 $QS$ 而非弧 $RS$，無法直接等於 $\\angle RQS$。",
              en: "$\\angle QPS$ subtends arc $QS$, not arc $RS$, so it is not equal to $\\angle RQS$.",
            },
          },
          {
            id: "opt-rps",
            label: {
              "zh-HK": "轉找同對弧 $RS$ 的 $\\angle RPS$",
              en: "Switch to $\\angle RPS$ on arc $RS$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！$\\angle RQS$ 與 $\\angle RPS$ 同對弧 $RS$，一步搬進 $\\triangle PST$！",
              en: "Spot on! $\\angle RQS$ and $\\angle RPS$ share arc $RS$, moving right into $\\triangle PST$!",
            },
          },
          {
            id: "opt-rts",
            label: {
              "zh-HK": "用對頂角搬到 $\\angle RTS$",
              en: "Move to $\\angle RTS$ as vertically opposite",
            },
            correct: false,
            hint: {
              "zh-HK": "$\\angle RQS$ 的頂點在圓周 $Q$ 而非交點 $T$，應沿共對的弧 $RS$ 找等角。",
              en: "$\\angle RQS$ has vertex $Q$ on the circle, not $T$; look along shared arc $RS$ instead.",
            },
          },
        ],
      },
    },
    {
      id: "s3-same-segment",
      phase: "setup",
      subtitle: {
        "zh-HK": "由同弓形內的圓周角，$\\angle RQS$ 與 $\\angle RPS$ 同對弧 $RS$，因此把目標由 $\\angle RQS$ 轉為求 $\\angle RPS$。",
        en: "By angles in the same segment on arc $RS$, $\\angle RQS = \\angle RPS$ — so finding $\\angle RQS$ reduces to finding $\\angle RPS$.",
      },
      formula: {
        "zh-HK": "$\\angle RQS \\Longleftarrow \\angle RPS$",
        en: "$\\angle RQS \\Longleftarrow \\angle RPS$",
      },
      highlight: {
        id: "h-s3-same-segment",
        caption: {
          "zh-HK": "同對弧 RS 的四弦 QR、QS、PR、PS 鎖定 ∠RQS = ∠RPS",
          en: "Four chords QR, QS, PR, PS on arc RS lock ∠RQS = ∠RPS",
        },
        circleArcs: [{ centerId: "O", from: "R", to: "S", tone: "secondary" }],
        segments: [
          { a: "Q", b: "R", tone: "target" },
          { a: "Q", b: "S", tone: "target" },
          { a: "P", b: "R", tone: "secondary" },
          { a: "P", b: "S", tone: "secondary" },
        ],
        angles: [
          { vertex: "Q", arm1: "R", arm2: "S", tone: "target", radius: 58, doubleArc: true, label: "∠RQS" },
          { vertex: "P", arm1: "R", arm2: "S", tone: "secondary", radius: 56, doubleArc: true, label: "∠RPS" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "Q", arm1: "R", arm2: "S", radius: 58 },
            to: { kind: "angle", vertex: "P", arm1: "R", arm2: "S", radius: 56 },
            tone: "target",
            dashed: true,
            curve: 42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-ext-angle-plan",
      phase: "setup",
      subtitle: {
        "zh-HK": "在 $\\triangle PST$ 中，已知的 $\\angle PTQ$ 正是外角，等於兩內對角 $\\angle RPS$ 與 $\\angle PSQ$ 之和！全線接通已知，進下半場順推！",
        en: "In $\\triangle PST$, given $\\angle PTQ$ is an exterior angle equal to $\\angle RPS + \\angle PSQ$! The whole chain hits the givens — ready to solve!",
      },
      formula: {
        "zh-HK": "$\\angle PTQ = \\angle RPS + \\angle PSQ \\implies \\angle RPS = \\angle PTQ - \\angle PSQ$",
        en: "$\\angle PTQ = \\angle RPS + \\angle PSQ \\implies \\angle RPS = \\angle PTQ - \\angle PSQ$",
      },
      highlight: {
        id: "h-s4-ext-angle-plan",
        caption: {
          "zh-HK": "△PST 的外角 ∠PTQ 接通 ∠RPS 與已知角 41°、68°",
          en: "Exterior angle ∠PTQ of △PST links ∠RPS directly to givens 41° and 68°",
        },
        polygons: [{ points: ["P", "S", "T"], tone: "secondary" }],
        segments: [
          { a: "P", b: "T", tone: "secondary" },
          { a: "P", b: "S", tone: "secondary" },
          { a: "Q", b: "S", tone: "primary" },
        ],
        angles: [
          { vertex: "P", arm1: "R", arm2: "S", tone: "secondary", radius: 56, label: "∠RPS" },
          { vertex: "S", arm1: "P", arm2: "Q", tone: "primary", radius: 44, label: "41°" },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 30, label: "68°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P", arm1: "R", arm2: "S", radius: 56 },
            to: { kind: "angle", vertex: "T", arm1: "P", arm2: "Q", radius: 30 },
            tone: "secondary",
            dashed: true,
            curve: -28,
          },
          {
            from: { kind: "angle", vertex: "P", arm1: "R", arm2: "S", radius: 56 },
            to: { kind: "angle", vertex: "S", arm1: "P", arm2: "Q", radius: 44 },
            tone: "secondary",
            dashed: true,
            curve: 16,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid transfer arrows!) ─
    {
      id: "f1-rps",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：在 $\\triangle PST$ 中，由三角形外角等於兩內對角之和，用 $68^{\\circ}$ 減 $41^{\\circ}$ 算出 $\\angle RPS$。",
        en: "Step 1: In $\\triangle PST$, by the exterior angle of a triangle, subtract $41^{\\circ}$ from $68^{\\circ}$ to find $\\angle RPS$.",
      },
      formula: {
        "zh-HK": "$\\angle RPS = \\angle PTQ - \\angle PSQ = 68^{\\circ} - 41^{\\circ} = 27^{\\circ}$",
        en: "$\\angle RPS = \\angle PTQ - \\angle PSQ = 68^{\\circ} - 41^{\\circ} = 27^{\\circ}$",
      },
      highlight: {
        id: "h-f1-rps",
        caption: {
          "zh-HK": "△PST 外角算出 ∠RPS = 27°",
          en: "Exterior angle of △PST gives ∠RPS = 27°",
        },
        polygons: [{ points: ["P", "S", "T"], tone: "derived" }],
        segments: [
          { a: "P", b: "T", tone: "derived" },
          { a: "P", b: "S", tone: "derived" },
          { a: "Q", b: "S", tone: "primary" },
        ],
        angles: [
          { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 30, label: "68°" },
          { vertex: "S", arm1: "P", arm2: "Q", tone: "primary", radius: 44, label: "41°" },
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 56, doubleArc: true, label: "27°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "T", arm1: "P", arm2: "Q", radius: 30 },
            to: { kind: "angle", vertex: "P", arm1: "R", arm2: "S", radius: 56 },
            tone: "derived",
            curve: 28,
          },
          {
            from: { kind: "angle", vertex: "S", arm1: "P", arm2: "Q", radius: 44 },
            to: { kind: "angle", vertex: "P", arm1: "R", arm2: "S", radius: 56 },
            tone: "derived",
            curve: -16,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形外角",
          en: "ext. ∠ of △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 56, doubleArc: true, label: "27°" },
        ],
      },
    },
    {
      id: "f2-rqs",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：$\\angle RQS$ 與 $\\angle RPS$ 同對弧 $RS$，由同弓形內的圓周角直接把 $27^{\\circ}$ 搬到 $\\angle RQS$！",
        en: "Step 2: $\\angle RQS$ and $\\angle RPS$ subtend the same arc $RS$, so angles in the same segment carry $27^{\\circ}$ straight to $\\angle RQS$!",
      },
      formula: {
        "zh-HK": "$\\angle RQS = \\angle RPS = 27^{\\circ}$",
        en: "$\\angle RQS = \\angle RPS = 27^{\\circ}$",
      },
      highlight: {
        id: "h-f2-rqs",
        caption: {
          "zh-HK": "同弓形內的圓周角傳遞 27° 至 ∠RQS",
          en: "Angles in the same segment transfer 27° to ∠RQS",
        },
        circleArcs: [{ centerId: "O", from: "R", to: "S", tone: "derived" }],
        segments: [
          { a: "P", b: "R", tone: "derived" },
          { a: "P", b: "S", tone: "derived" },
          { a: "Q", b: "R", tone: "target" },
          { a: "Q", b: "S", tone: "target" },
        ],
        angles: [
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 56, doubleArc: true, label: "27°" },
          { vertex: "Q", arm1: "R", arm2: "S", tone: "target", radius: 56, doubleArc: true, label: "27°" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P", arm1: "R", arm2: "S", radius: 56 },
            to: { kind: "angle", vertex: "Q", arm1: "R", arm2: "S", radius: 56 },
            tone: "derived",
            curve: -42,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同弓形內的圓周角",
          en: "∠s in the same segment",
        },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "Q", arm1: "R", arm2: "S", tone: "target", radius: 56, doubleArc: true, label: "27°" },
        ],
      },
    },
    {
      id: "f3-pqr",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：已知 $PR$ 是圓的直徑，由半圓上的圓周角，立刻得出整隻大角 $\\angle PQR = 90^{\\circ}$。",
        en: "Step 3: Since $PR$ is a diameter of the circle, the angle in a semi-circle immediately gives $\\angle PQR = 90^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle PQR = 90^{\\circ}$",
        en: "$\\angle PQR = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f3-pqr",
        caption: {
          "zh-HK": "半圓上的圓周角得 ∠PQR = 90°",
          en: "Angle in semi-circle gives ∠PQR = 90°",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        polygons: [{ points: ["P", "Q", "R"], tone: "derived" }],
        segments: [
          { a: "P", b: "R", tone: "primary" },
          { a: "Q", b: "P", tone: "derived" },
          { a: "Q", b: "R", tone: "derived" },
        ],
        angles: [
          {
            vertex: "Q",
            arm1: "P",
            arm2: "R",
            tone: "derived",
            rightAngle: true,
            radius: 16,
            label: "90°",
            labelOffset: [4, 6],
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
          { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", rightAngle: true, radius: 16 },
        ],
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在頂點 $Q$ 用直角 $\\angle PQR$ 減去 $\\angle RQS$，算出 $\\angle PQS = 63^{\\circ}$，兩隻目標角全數求得！",
        en: "Step 4: At vertex $Q$, subtract $\\angle RQS$ from right angle $\\angle PQR$ to get $\\angle PQS = 63^{\\circ}$ — both targets solved!",
      },
      formula: {
        "zh-HK": "$\\angle PQS = \\angle PQR - \\angle RQS = 90^{\\circ} - 27^{\\circ} = 63^{\\circ}$",
        en: "$\\angle PQS = \\angle PQR - \\angle RQS = 90^{\\circ} - 27^{\\circ} = 63^{\\circ}$",
      },
      highlight: {
        id: "h-f4-final",
        caption: {
          "zh-HK": "由直角減去 27° 得 ∠PQS = 63°，兩目標角全數揭曉",
          en: "Subtracting 27° from 90° gives ∠PQS = 63°, revealing both targets",
        },
        segments: [
          { a: "Q", b: "P", tone: "target" },
          { a: "Q", b: "S", tone: "target" },
          { a: "Q", b: "R", tone: "target" },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", rightAngle: true, radius: 16 },
          { vertex: "Q", arm1: "R", arm2: "S", tone: "target", radius: 56, doubleArc: true, label: "27°" },
          { vertex: "Q", arm1: "P", arm2: "S", tone: "target", radius: 38, label: "63°" },
        ],
      },
      callout: {
        custom: { "zh-HK": "直角減分角", en: "Subtract from right ∠" },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "S", arm1: "P", arm2: "Q" },
        { kind: "angle", vertex: "T", arm1: "P", arm2: "Q" },
        { kind: "angle", vertex: "P", arm1: "R", arm2: "S" },
      ],
      persistOverlay: {
        angles: [
          { vertex: "Q", arm1: "P", arm2: "S", tone: "target", radius: 38, label: "63°" },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "半圓直角", en: "Semi-circle 90°" },
      text: {
        "zh-HK": "直徑 $PR$ 所對的 $\\angle PQR = 90^{\\circ}$，只要先求 $\\angle RQS$，用 $90^{\\circ}$ 一減便得 $\\angle PQS$",
        en: "Diameter $PR$ subtends $\\angle PQR = 90^{\\circ}$, so finding $\\angle RQS$ immediately gives $\\angle PQS = 90^{\\circ} - \\angle RQS$",
      },
    },
    {
      badge: { zh: "同弧搬角", en: "Same Segment" },
      text: {
        "zh-HK": "$\\angle RQS$ 與 $\\angle RPS$ 同對弧 $RS$ 而相等，再由 $\\triangle PST$ 外角 $\\angle PTQ = \\angle RPS + \\angle PSQ$ 接通已知",
        en: "$\\angle RQS = \\angle RPS$ on arc $RS$, and exterior angle $\\angle PTQ = \\angle RPS + \\angle PSQ$ in $\\triangle PST$ reaches the givens",
      },
    },
  ],
  finalAnswers: [
    {
      text: {
        "zh-HK": "$\\angle RQS = 27^{\\circ}$， $\\angle PQS = 63^{\\circ}$",
        en: "$\\angle RQS = 27^{\\circ}$, $\\angle PQS = 63^{\\circ}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "遇到「直徑＋圓內相交弦」：先用三角形外角扣出內角 $\\angle RPS$，沿同對弧 $RS$ 以同弓形圓周角搬到 $\\angle RQS$，最後用直徑所對的 $90^{\\circ}$ 一減即得另一目標角，全程無需加輔助線！",
    en: "With a diameter and intersecting chords, use the exterior angle of $\\triangle PST$ to find $\\angle RPS$, transfer it across shared arc $RS$ to $\\angle RQS$, then subtract from the $90^{\\circ}$ semi-circle angle to get $\\angle PQS$ — no auxiliary lines needed.",
  },
};
