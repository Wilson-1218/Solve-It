import type { LabPrototype } from "../types.ts";

export const Q_2019_P1_Q13: LabPrototype = {
  id: "dse-2019-p1-q13",
  questionId: "dse-2019-p1-q13",
  wave: 12,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "卷一扇形 · 倒推判斷",
    en: "Paper 1 Sector · Backwards Plan",
  },
  title: {
    "zh-HK": "2019 P1 Q13 · 圓與扇形 · 圓形求角與扇形周界",
    en: "2019 P1 Q13 · Circles & Sectors · Circle Angles & Sector Perimeter",
  },
  topicTag: {
    "zh-HK": "cp-11 圓的基本性質與扇形周界",
    en: "cp-11 Basic Properties of Circles & Sector Perimeter",
  },
  stemSegments: [
    {
      text: { "zh-HK": "在圖 1 中，", en: "In Fig. 1, " },
    },
    {
      text: {
        "zh-HK": "$O$ 是圓 $ABCDE$ 的圓心",
        en: "$O$ is the centre of circle $ABCDE$",
      },
      givenId: "g-centre",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "$AC$ 是直徑",
        en: "$AC$ is a diameter",
      },
      givenId: "g-diameter",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "$BD$ 與 $OC$ 相交於 $F$",
        en: "$BD$ meets $OC$ at $F$",
      },
      givenId: "g-intersect",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "$\\angle AED = 115^{\\circ}$",
        en: "$\\angle AED = 115^{\\circ}$",
      },
      givenId: "g-aed",
    },
    {
      text: { "zh-HK": "。(a) ", en: ". (a) " },
    },
    {
      text: {
        "zh-HK": "求 $\\angle CBF$",
        en: "Find $\\angle CBF$",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "。(b) 設 ", en: ". (b) If " },
    },
    {
      text: {
        "zh-HK": "$BC // OD$",
        en: "$BC // OD$",
      },
      givenId: "g-parallel",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$OB = 18\\,\\mathrm{cm}$",
        en: "$OB = 18\\,\\mathrm{cm}$",
      },
      givenId: "g-radius",
    },
    {
      text: { "zh-HK": "，", en: ", " },
    },
    {
      text: {
        "zh-HK": "扇形 $OBC$ 的周界是否少於 $60\\,\\mathrm{cm}$？",
        en: "is the perimeter of sector $OBC < 60\\,\\mathrm{cm}$?",
      },
      isTarget: true,
    },
    {
      text: { "zh-HK": "試解釋。", en: " Explain." },
    },
  ],
  givenHighlights: {
    "g-centre": {
      id: "g-centre",
      caption: {
        "zh-HK": "已知 O 是圓 ABCDE 的圓心",
        en: "Given O is the centre of circle ABCDE",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "O", tone: "primary" },
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
        { id: "E", tone: "primary" },
      ],
    },
    "g-diameter": {
      id: "g-diameter",
      caption: {
        "zh-HK": "已知 AC 是該圓的直徑",
        en: "Given AC is a diameter of the circle",
      },
      circles: [{ centerId: "O", tone: "secondary" }],
      segments: [{ a: "A", b: "C", tone: "primary" }],
      points: [{ id: "O", tone: "primary" }],
    },
    "g-intersect": {
      id: "g-intersect",
      caption: {
        "zh-HK": "已知弦 BD 與半徑 OC 相交於點 F",
        en: "Given chord BD and radius OC intersect at F",
      },
      segments: [
        { a: "B", b: "D", tone: "primary" },
        { a: "O", b: "C", tone: "primary" },
      ],
      points: [{ id: "F", tone: "primary" }],
    },
    "g-aed": {
      id: "g-aed",
      caption: {
        "zh-HK": "已知圓周角 ∠AED = 115°",
        en: "Given inscribed angle ∠AED = 115°",
      },
      segments: [
        { a: "E", b: "A", tone: "primary" },
        { a: "E", b: "D", tone: "primary" },
      ],
      angles: [
        {
          vertex: "E",
          arm1: "A",
          arm2: "D",
          tone: "primary",
          radius: 36,
          label: "115°",
        },
      ],
    },
    "g-parallel": {
      id: "g-parallel",
      caption: {
        "zh-HK": "已知平行線 BC // OD",
        en: "Given parallel lines BC // OD",
      },
      segments: [
        { a: "C", b: "B", tone: "primary", parallelCount: 1 },
        { a: "D", b: "O", tone: "primary", parallelCount: 1 },
      ],
    },
    "g-radius": {
      id: "g-radius",
      caption: {
        "zh-HK": "已知圓的半徑 OB = 18 cm",
        en: "Given circle radius OB = 18 cm",
      },
      segments: [
        {
          a: "O",
          b: "B",
          tone: "primary",
          label: "18 cm",
          labelOffset: [32, 6],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-cbf-sector",
    caption: {
      "zh-HK": "(a) 求 ∠CBF；(b) 判斷扇形 OBC 周界是否少於 60 cm",
      en: "(a) Find ∠CBF; (b) Is the perimeter of sector OBC < 60 cm?",
    },
    sectors: [
      {
        kind: "sector",
        centerId: "O",
        from: "B",
        to: "C",
        tone: "target",
        label: "?",
        labelOffset: [-34, 4],
      },
    ],
    segments: [
      { a: "O", b: "B", tone: "target" },
      { a: "O", b: "C", tone: "target" },
      { a: "B", b: "C", tone: "target" },
      { a: "B", b: "F", tone: "target" },
    ],
    circleArcs: [{ centerId: "O", from: "B", to: "C", tone: "target" }],
    angles: [
      {
        vertex: "B",
        arm1: "C",
        arm2: "F",
        tone: "target",
        radius: 62,
        label: "?",
      },
    ],
  },
  targetLabel: {
    "zh-HK": "(a) $\\angle CBF$ ｜ (b) 扇形 $OBC$ 周界 $< 60\\,\\mathrm{cm}$？",
    en: "(a) $\\angle CBF$ | (b) Perimeter of sector $OBC < 60\\,\\mathrm{cm}$?",
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角與判斷", en: "② Solve & Decide" },
  },
  frames: [
    // ── Part 1: Backwards Planning (ZERO derived tone, ZERO computed numbers!) ──
    {
      id: "s1-target-a",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "先看 (a)：要求 $\\angle CBF$，已知直徑 $AC$ 與 $\\angle AED = 115^{\\circ}$，畫出一條關鍵弦即可把兩者同時連到 $B$。",
        en: "Start with (a): to find $\\angle CBF$ from diameter $AC$ and $\\angle AED = 115^{\\circ}$, one chord links both directly to $B$.",
      },
      highlight: {
        id: "h-s1-target-a",
        caption: {
          "zh-HK": "鎖定 (a) 目標角 ∠CBF 與已知直徑 AC、∠AED = 115°",
          en: "Lock (a) target ∠CBF with diameter AC and ∠AED = 115°",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "E", b: "A", tone: "primary" },
          { a: "E", b: "D", tone: "primary" },
          { a: "B", b: "C", tone: "target" },
          { a: "B", b: "F", tone: "target" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 36,
            label: "115°",
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "F",
            tone: "target",
            radius: 62,
            label: "?",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定 (a) 目標與已知", en: "Lock (a) target & givens" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 36,
            label: "115°",
          },
        ],
      },
      checkpoint: {
        id: "cp-2019-p1-q13-aux-ab",
        prompt: {
          "zh-HK": "連接哪條弦能同時用上直徑 $AC$ 與圓內接四邊形？",
          en: "Which chord unlocks both diameter $AC$ and a cyclic quad?",
        },
        options: [
          {
            id: "opt-join-cd",
            label: {
              "zh-HK": "連接弦 $CD$",
              en: "Join chord $CD$",
            },
            correct: false,
            hint: {
              "zh-HK": "弦 $CD$ 未碰到點 $B$，無法直接切出目標角 $\\angle CBF$。",
              en: "Chord $CD$ misses vertex $B$, so it does not reach target $\\angle CBF$.",
            },
          },
          {
            id: "opt-join-be",
            label: {
              "zh-HK": "連接弦 $BE$",
              en: "Join chord $BE$",
            },
            correct: false,
            hint: {
              "zh-HK": "弦 $BE$ 會把已知的 $\\angle AED$ 切開，先別拆散 $115^{\\circ}$！",
              en: "Chord $BE$ cuts right through $\\angle AED = 115^{\\circ}$ — keep it intact!",
            },
          },
          {
            id: "opt-join-ab",
            label: {
              "zh-HK": "連接弦 $AB$",
              en: "Join chord $AB$",
            },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $AB$ 立刻湊出半圓直角 $\\angle ABC$ 與圓內接四邊形 $ABDE$！",
              en: "Right! Joining $AB$ forms both semi-circle $\\angle ABC$ and cyclic quad $ABDE$!",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-ab-plan-a",
      phase: "setup",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "連接輔助弦 $AB$ 後：圓內接四邊形 $ABDE$ 對角給出 $\\angle ABD$，直徑 $AC$ 給出直角 $\\angle ABC$，一減即得 $\\angle CBF$！",
        en: "Join chord $AB$: cyclic quad $ABDE$ gives $\\angle ABD$, diameter $AC$ gives right angle $\\angle ABC$, and subtracting yields $\\angle CBF$!",
      },
      formula: {
        "zh-HK": "$\\angle CBF = \\angle ABC - \\angle ABD$",
        en: "$\\angle CBF = \\angle ABC - \\angle ABD$",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "A", b: "B", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-ab-plan-a",
        caption: {
          "zh-HK": "連接輔助弦 AB，湊出圓內接四邊形 ABDE 與半圓直角 ∠ABC",
          en: "Join aux chord AB to form cyclic quad ABDE and semi-circle ∠ABC",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        polygons: [{ points: ["A", "B", "D", "E"], tone: "secondary" }],
        segments: [
          {
            a: "A",
            b: "B",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 AB", en: "Join AB" },
            labelOffset: [22, 16],
          },
          { a: "B", b: "D", tone: "secondary" },
          { a: "D", b: "E", tone: "secondary" },
          { a: "E", b: "A", tone: "secondary" },
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "C", tone: "target" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 36,
            label: "115°",
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "secondary",
            rightAngle: true,
            radius: 16,
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "F",
            tone: "target",
            radius: 62,
            label: "?",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "連弦 AB 打通 (a)", en: "Join AB to unlock (a)" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [{ a: "A", b: "B", tone: "auxiliary", dashed: true }],
      },
    },
    {
      id: "s3-plan-b-sector",
      phase: "setup",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "再倒推 (b)：扇形 $OBC$ 周界 $= OB + OC + \\widehat{BC}$，半徑 $18\\,\\mathrm{cm}$ 已知，只差圓心角 $\\angle BOC$——藉 $BC // OD$ 與等半徑由 $\\angle CBF$ 傳入！",
        en: "Now plan (b): sector $OBC$ perimeter $= OB + OC + \\widehat{BC}$. Radius $18\\,\\mathrm{cm}$ is known, so only $\\angle BOC$ is needed — pass $\\angle CBF$ via $BC // OD$ and equal radii!",
      },
      formula: {
        "zh-HK": "$\\text{扇形周界} = OB + OC + \\widehat{BC} \\Longleftarrow \\angle BOC$",
        en: "$\\mathrm{Perimeter} = OB + OC + \\widehat{BC} \\Longleftarrow \\angle BOC$",
      },
      highlight: {
        id: "h-s3-plan-b-sector",
        caption: {
          "zh-HK": "扇形 OBC 半徑 OB = OC = 18 cm 已知，倒推鎖定圓心角 ∠BOC",
          en: "Sector OBC has radius OB = OC = 18 cm; backwards plan locks central angle ∠BOC",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "target",
            label: "?",
            labelOffset: [-34, 24],
          },
        ],
        segments: [
          {
            a: "O",
            b: "B",
            tone: "primary",
            tickCount: 1,
            tickPos: 0.48,
            label: "18 cm",
            labelOffset: [32, 6],
          },
          { a: "O", b: "C", tone: "primary", tickCount: 1, tickPos: 0.42 },
          {
            a: "D",
            b: "O",
            tone: "primary",
            tickCount: 1,
            tickPos: 0.34,
            parallelCount: 1,
            parallelPos: 0.66,
          },
          { a: "C", b: "B", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
        ],
        circleArcs: [{ centerId: "O", from: "B", to: "C", tone: "target" }],
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 42,
            label: "?",
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "倒推 (b)：鎖定 ∠BOC", en: "Plan (b): target ∠BOC" },
        tone: "target",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem per frame, full constituent edges) ──
    {
      id: "f1-angle-abd",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 1 步（(a)）：四點 $A, B, D, E$ 共圓，圓內接四邊形 $ABDE$ 對角互補，立刻由 $115^{\\circ}$ 算出 $\\angle ABD = 65^{\\circ}$。",
        en: "Step 1 ((a)): $A, B, D, E$ are concyclic; opposite angles of cyclic quad $ABDE$ sum to $180^{\\circ}$, giving $\\angle ABD = 65^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ABD = 180^{\\circ} - 115^{\\circ} = 65^{\\circ}$",
        en: "$\\angle ABD = 180^{\\circ} - 115^{\\circ} = 65^{\\circ}$",
      },
      highlight: {
        id: "h-f1-angle-abd",
        caption: {
          "zh-HK": "圓內接四邊形 ABDE 對角互補：∠ABD = 180° − 115° = 65°",
          en: "Opposite angles of cyclic quad ABDE: ∠ABD = 180° − 115° = 65°",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        polygons: [{ points: ["A", "B", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "secondary", dashed: true },
          { a: "B", b: "D", tone: "secondary" },
          { a: "D", b: "E", tone: "secondary" },
          { a: "E", b: "A", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "E",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 36,
            label: "115°",
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 44,
            label: "65°",
            labelOffset: [10, 4],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "E",
              arm1: "A",
              arm2: "D",
              radius: 36,
              offset: [-6, 18],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "A",
              arm2: "D",
              radius: 44,
              offset: [10, -18],
            },
            tone: "derived",
            curve: 36,
          },
        ],
      },
      callout: {
        theorem: { zh: "圓內接四邊形對角", en: "opp. ∠s, cyclic quad." },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "derived",
            radius: 44,
            label: "65°",
            labelOffset: [10, 4],
          },
        ],
      },
    },
    {
      id: "f2-angle-abc",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 2 步（(a)）：因為 $AC$ 是圓的直徑，半圓上的圓周角必為直角，所以 $\\angle ABC = 90^{\\circ}$。",
        en: "Step 2 ((a)): Since $AC$ is a diameter, the angle in a semi-circle is a right angle, so $\\angle ABC = 90^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle ABC = 90^{\\circ}$",
        en: "$\\angle ABC = 90^{\\circ}$",
      },
      highlight: {
        id: "h-f2-angle-abc",
        caption: {
          "zh-HK": "直徑 AC 所對半圓上的圓周角 ∠ABC = 90°",
          en: "Angle in semi-circle on diameter AC gives ∠ABC = 90°",
        },
        circles: [{ centerId: "O", tone: "primary" }],
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "A", b: "B", tone: "derived", dashed: true },
          { a: "B", b: "C", tone: "derived" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            rightAngle: true,
            radius: 18,
            label: "90°",
            labelOffset: [0, -14],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
      ],
      callout: {
        theorem: { zh: "半圓上的圓周角", en: "∠ in semi-circle" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "derived",
            rightAngle: true,
            radius: 16,
          },
        ],
      },
    },
    {
      id: "f3-angle-cbf",
      phase: "solve",
      partTag: "(a)",
      subtitle: {
        "zh-HK": "第 3 步（完成 (a)）：在頂點 $B$，用直角 $\\angle ABC = 90^{\\circ}$ 減去 $\\angle ABD = 65^{\\circ}$，即得 $\\angle CBF = 25^{\\circ}$！",
        en: "Step 3 (Done (a)): At vertex $B$, subtract $\\angle ABD = 65^{\\circ}$ from $\\angle ABC = 90^{\\circ}$ to get $\\angle CBF = 25^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle CBF = 90^{\\circ} - 65^{\\circ} = 25^{\\circ}$",
        en: "$\\angle CBF = 90^{\\circ} - 65^{\\circ} = 25^{\\circ}$",
      },
      highlight: {
        id: "h-f3-angle-cbf",
        caption: {
          "zh-HK": "在頂點 B 相減得 ∠CBF = 90° − 65° = 25°",
          en: "Subtract at B: ∠CBF = 90° − 65° = 25°",
        },
        segments: [
          { a: "A", b: "B", tone: "secondary", dashed: true },
          { a: "B", b: "D", tone: "secondary" },
          { a: "B", b: "C", tone: "target" },
          { a: "B", b: "F", tone: "target" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "A",
            arm2: "C",
            tone: "primary",
            rightAngle: true,
            radius: 16,
          },
          {
            vertex: "B",
            arm1: "A",
            arm2: "D",
            tone: "primary",
            radius: 44,
            label: "65°",
            labelOffset: [10, 4],
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "F",
            tone: "target",
            radius: 64,
            label: "25°",
            labelOffset: [-4, 2],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
      ],
      callout: {
        custom: { "zh-HK": "完成 (a)：∠CBF = 25°", en: "Done (a): ∠CBF = 25°" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "F",
            tone: "derived",
            radius: 64,
            label: "25°",
            labelOffset: [-4, 2],
          },
        ],
      },
    },
    {
      id: "f4-angle-bdo",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 4 步（(b)）：已知 $BC // OD$，截線 $BD$ 形成一組內錯角，直接把 $\\angle CBF = 25^{\\circ}$ 搬上去得 $\\angle BDO = 25^{\\circ}$。",
        en: "Step 4 ((b)): Since $BC // OD$ with transversal $BD$, alternate angles carry $\\angle CBF = 25^{\\circ}$ straight to $\\angle BDO = 25^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle BDO = \\angle CBF = 25^{\\circ}$",
        en: "$\\angle BDO = \\angle CBF = 25^{\\circ}$",
      },
      highlight: {
        id: "h-f4-angle-bdo",
        caption: {
          "zh-HK": "平行線內錯角（BC // OD）：∠BDO = ∠CBF = 25°",
          en: "Alternate angles (BC // OD): ∠BDO = ∠CBF = 25°",
        },
        segments: [
          { a: "C", b: "B", tone: "primary", parallelCount: 1 },
          { a: "D", b: "O", tone: "derived", parallelCount: 1 },
          { a: "B", b: "D", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "C",
            arm2: "F",
            tone: "primary",
            radius: 64,
            label: "25°",
            labelOffset: [-4, 2],
          },
          {
            vertex: "D",
            arm1: "B",
            arm2: "O",
            tone: "derived",
            radius: 62,
            label: "25°",
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "C",
              arm2: "F",
              radius: 64,
              offset: [-6, -16],
            },
            to: {
              kind: "angle",
              vertex: "D",
              arm1: "B",
              arm2: "O",
              radius: 62,
              offset: [-4, 18],
            },
            tone: "derived",
            curve: -34,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "F" },
      ],
      callout: {
        theorem: { zh: "平行線內錯角", en: "alt. ∠s, BC // OD" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "O",
            tone: "derived",
            radius: 62,
            label: "25°",
          },
        ],
      },
    },
    {
      id: "f5-angle-obd-obc",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 5 步（(b)）：$OB = OD$ 同為半徑，等腰 $\\triangle OBD$ 底角相等得 $\\angle OBD = 25^{\\circ}$，併合 $\\angle CBF$ 即得 $\\angle OBC = 50^{\\circ}$。",
        en: "Step 5 ((b)): Radii $OB = OD$ make $\\triangle OBD$ isosceles, so $\\angle OBD = 25^{\\circ}$; adding $\\angle CBF = 25^{\\circ}$ gives $\\angle OBC = 50^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$\\angle OBD = 25^{\\circ} \\implies \\angle OBC = 25^{\\circ} + 25^{\\circ} = 50^{\\circ}$",
        en: "$\\angle OBD = 25^{\\circ} \\implies \\angle OBC = 25^{\\circ} + 25^{\\circ} = 50^{\\circ}$",
      },
      highlight: {
        id: "h-f5-angle-obd-obc",
        caption: {
          "zh-HK": "等腰 △OBD 底角得 ∠OBD = 25°，故 ∠OBC = 50°",
          en: "Base angles of isos. △OBD give ∠OBD = 25°, so ∠OBC = 50°",
        },
        polygons: [{ points: ["O", "B", "D"], tone: "secondary" }],
        segments: [
          { a: "O", b: "B", tone: "primary", tickCount: 1, tickPos: 0.45 },
          { a: "O", b: "D", tone: "primary", tickCount: 1, tickPos: 0.55 },
          { a: "B", b: "D", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "D",
            arm1: "B",
            arm2: "O",
            tone: "primary",
            radius: 62,
            label: "25°",
          },
          {
            vertex: "B",
            arm1: "C",
            arm2: "F",
            tone: "primary",
            radius: 62,
            label: "25°",
            labelOffset: [-6, 4],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "D",
            tone: "derived",
            radius: 76,
            label: "25°",
            labelOffset: [4, -4],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "D",
              arm1: "B",
              arm2: "O",
              radius: 62,
              offset: [8, 18],
            },
            to: {
              kind: "angle",
              vertex: "B",
              arm1: "O",
              arm2: "D",
              radius: 76,
              offset: [2, -20],
            },
            tone: "derived",
            curve: 24,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "F" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "O" },
      ],
      callout: {
        theorem: { zh: "等腰三角形底角", en: "base ∠s, isos. △" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "derived",
            radius: 52,
            label: "50°",
          },
        ],
      },
    },
    {
      id: "f6-angle-ocb",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 6 步（(b)）：轉看 $\\triangle OBC$，$OB = OC$ 同為半徑，再由等腰三角形底角相等得 $\\angle OCB = \\angle OBC = 50^{\\circ}$。",
        en: "Step 6 ((b)): In $\\triangle OBC$, radii $OB = OC$ give another isosceles triangle, so $\\angle OCB = \\angle OBC = 50^{\\circ}$.",
      },
      formula: {
        "zh-HK": "$OB = OC \\implies \\angle OCB = \\angle OBC = 50^{\\circ}$",
        en: "$OB = OC \\implies \\angle OCB = \\angle OBC = 50^{\\circ}$",
      },
      highlight: {
        id: "h-f6-angle-ocb",
        caption: {
          "zh-HK": "等腰 △OBC 底角：∠OCB = ∠OBC = 50°",
          en: "Base angles of isos. △OBC: ∠OCB = ∠OBC = 50°",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "O", b: "B", tone: "primary", tickCount: 1, tickPos: 0.5 },
          { a: "O", b: "C", tone: "primary", tickCount: 1, tickPos: 0.42 },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "primary",
            radius: 52,
            label: "50°",
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 32,
            label: "50°",
            labelOffset: [-2, 2],
          },
        ],
        arrows: [
          {
            from: {
              kind: "angle",
              vertex: "B",
              arm1: "O",
              arm2: "C",
              radius: 52,
              offset: [-12, -12],
            },
            to: {
              kind: "angle",
              vertex: "C",
              arm1: "O",
              arm2: "B",
              radius: 32,
              offset: [14, 14],
            },
            tone: "derived",
            curve: 24,
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "F" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "O" },
        { kind: "angle", vertex: "B", arm1: "O", arm2: "C" },
      ],
      callout: {
        theorem: { zh: "等腰三角形底角", en: "base ∠s, isos. △" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 32,
            label: "50°",
            labelOffset: [-2, 2],
          },
        ],
      },
    },
    {
      id: "f7-angle-boc",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 7 步（(b)）：在 $\\triangle OBC$ 內用三角形內角和，順利算出扇形的圓心角 $\\angle BOC = 180^{\\circ} - 50^{\\circ} - 50^{\\circ} = 80^{\\circ}$！",
        en: "Step 7 ((b)): By angle sum of $\\triangle OBC$, the sector's central angle is $\\angle BOC = 180^{\\circ} - 50^{\\circ} - 50^{\\circ} = 80^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$\\angle BOC = 180^{\\circ} - 50^{\\circ} - 50^{\\circ} = 80^{\\circ}$",
        en: "$\\angle BOC = 180^{\\circ} - 50^{\\circ} - 50^{\\circ} = 80^{\\circ}$",
      },
      highlight: {
        id: "h-f7-angle-boc",
        caption: {
          "zh-HK": "△OBC 內角和得圓心角 ∠BOC = 80°",
          en: "Angle sum of △OBC gives central angle ∠BOC = 80°",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "O", b: "B", tone: "derived" },
          { a: "O", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "secondary" },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "C",
            tone: "primary",
            radius: 52,
            label: "50°",
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "primary",
            radius: 32,
            label: "50°",
            labelOffset: [-2, 2],
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 42,
            doubleArc: true,
            label: "80°",
            labelOffset: [2, 4],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "F" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "O" },
        { kind: "angle", vertex: "B", arm1: "O", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "O", arm2: "B" },
      ],
      callout: {
        theorem: { zh: "三角形內角和", en: "∠ sum of △" },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 42,
            label: "80°",
            labelOffset: [2, 4],
          },
        ],
      },
    },
    {
      id: "f8-arc-bc",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "第 8 步（(b)）：半徑 $r = 18\\,\\mathrm{cm}$、圓心角 $80^{\\circ}$，代入弧長公式先算出 $\\widehat{BC} = 8\\pi \\approx 25.13\\,\\mathrm{cm}$。",
        en: "Step 8 ((b)): With radius $r = 18\\,\\mathrm{cm}$ and central angle $80^{\\circ}$, the arc length formula gives $\\widehat{BC} = 8\\pi \\approx 25.13\\,\\mathrm{cm}$.",
      },
      formula: {
        "zh-HK": "$\\widehat{BC} = 2\\pi(18) \\times \\dfrac{80^{\\circ}}{360^{\\circ}} = 8\\pi \\approx 25.13\\,\\mathrm{cm}$",
        en: "$\\widehat{BC} = 2\\pi(18) \\times \\dfrac{80^{\\circ}}{360^{\\circ}} = 8\\pi \\approx 25.13\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f8-arc-bc",
        caption: {
          "zh-HK": "弧長 BC = 2π(18) × 80°/360° = 8π cm",
          en: "Arc length BC = 2π(18) × 80°/360° = 8π cm",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "secondary",
          },
        ],
        segments: [
          {
            a: "O",
            b: "B",
            tone: "primary",
            label: "18 cm",
            labelOffset: [32, 6],
          },
          { a: "O", b: "C", tone: "primary" },
        ],
        circleArcs: [
          {
            centerId: "O",
            from: "B",
            to: "C",
            tone: "derived",
            label: "8π cm",
            labelOffset: [-34, 24],
          },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "primary",
            radius: 42,
            label: "80°",
            labelOffset: [2, 4],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "F" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "O" },
        { kind: "angle", vertex: "B", arm1: "O", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "O", arm2: "B" },
        { kind: "angle", vertex: "O", arm1: "B", arm2: "C" },
      ],
      callout: {
        theorem: { zh: "弧長公式", en: "Arc length" },
        tone: "derived",
      },
    },
    {
      id: "f9-sector-perimeter",
      phase: "solve",
      partTag: "(b)",
      subtitle: {
        "zh-HK": "把兩條半徑與弧長相加，扇形 $OBC$ 周界大於 $60\\,\\mathrm{cm}$，故判斷為「否」！",
        en: "Add both radii and arc $\\widehat{BC}$: sector $OBC$ perimeter exceeds $60\\,\\mathrm{cm}$, so the answer is No!",
      },
      formula: {
        "zh-HK": "$18 + 18 + 8\\pi = 36 + 8\\pi \\approx 61.13\\,\\mathrm{cm} > 60\\,\\mathrm{cm}$",
        en: "$18 + 18 + 8\\pi = 36 + 8\\pi \\approx 61.13\\,\\mathrm{cm} > 60\\,\\mathrm{cm}$",
      },
      highlight: {
        id: "h-f9-sector-perimeter",
        caption: {
          "zh-HK": "扇形 OBC 周界 = 36 + 8π ≈ 61.1 cm > 60 cm（否）",
          en: "Perimeter of sector OBC = 36 + 8π ≈ 61.1 cm > 60 cm (No)",
        },
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "target",
            label: "36 + 8π ≈ 61.1 cm",
            labelOffset: [-26, 20],
          },
        ],
        segments: [
          {
            a: "O",
            b: "B",
            tone: "target",
            label: "18 cm",
            labelOffset: [40, 10],
          },
          {
            a: "O",
            b: "C",
            tone: "target",
            label: "18 cm",
            labelOffset: [-34, -18],
          },
        ],
        circleArcs: [
          {
            centerId: "O",
            from: "B",
            to: "C",
            tone: "target",
            label: "8π cm",
            labelOffset: [-34, 24],
          },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 42,
            label: "80°",
            labelOffset: [2, 4],
          },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "E", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "C", arm2: "F" },
        { kind: "angle", vertex: "D", arm1: "B", arm2: "O" },
        { kind: "angle", vertex: "B", arm1: "O", arm2: "C" },
        { kind: "angle", vertex: "C", arm1: "O", arm2: "B" },
        { kind: "angle", vertex: "O", arm1: "B", arm2: "C" },
      ],
      callout: {
        custom: { "zh-HK": "周界 > 60 cm（否）", en: "Perimeter > 60 cm (No)" },
        tone: "target",
      },
      persistOverlay: {
        sectors: [
          {
            kind: "sector",
            centerId: "O",
            from: "B",
            to: "C",
            tone: "target",
            label: "36 + 8π ≈ 61.1 cm",
            labelOffset: [-26, 20],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "(a) 連弦打通", en: "(a) Key Chord" },
      text: {
        "zh-HK": "連接輔助弦 $AB$，同時湊出圓內接四邊形 $ABDE$ 與直徑 $AC$ 所對的半圓直角 $\\angle ABC$，相減即求得 $\\angle CBF$",
        en: "Join chord $AB$ to form both cyclic quad $ABDE$ and semi-circle right angle $\\angle ABC$ on diameter $AC$; subtracting gives $\\angle CBF$",
      },
    },
    {
      badge: { zh: "(b) 轉求圓心角", en: "(b) Central Angle" },
      text: {
        "zh-HK": "扇形 $OBC$ 半徑 $18\\,\\mathrm{cm}$ 已知，利用 $BC // OD$ 內錯角與同圓半徑 $OB = OD = OC$ 推出圓心角 $\\angle BOC$，再把兩條半徑加弧長與 $60\\,\\mathrm{cm}$ 比較",
        en: "With radius $18\\,\\mathrm{cm}$ known, use $BC // OD$ alternate angles and equal radii $OB = OD = OC$ to get $\\angle BOC$, then compare $2r + \\widehat{BC}$ with $60\\,\\mathrm{cm}$",
      },
    },
  ],
  finalAnswers: [
    {
      part: "(a)",
      text: {
        "zh-HK": "$\\angle CBF = 25^{\\circ}$",
        en: "$\\angle CBF = 25^{\\circ}$",
      },
    },
    {
      part: "(b)",
      text: {
        "zh-HK": "否；扇形 $OBC$ 周界 $= 36 + 8\\pi \\approx 61.1\\,\\mathrm{cm} > 60\\,\\mathrm{cm}$",
        en: "No; perimeter of sector $OBC = 36 + 8\\pi \\approx 61.1\\,\\mathrm{cm} > 60\\,\\mathrm{cm}$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "見直徑 $AC$ 又見四點共圓時，補連弦 $AB$ 一舉兩得：先得 $\\angle ABD = 65^{\\circ}$ 與 $\\angle ABC = 90^{\\circ}$，相減穩取 $\\angle CBF = 25^{\\circ}$。(b) 緊記「扇形周界 = 兩條半徑 + 弧長」，千萬別漏加 $2 \\times 18 = 36\\,\\mathrm{cm}$；由內錯角與兩次等腰半徑求得 $\\angle BOC = 80^{\\circ}$ 後，$36 + 8\\pi \\approx 61.13\\,\\mathrm{cm} > 60\\,\\mathrm{cm}$，果斷答「否」！",
    en: "Seeing diameter $AC$ alongside cyclic points, joining chord $AB$ unlocks both $\\angle ABD = 65^{\\circ}$ and $\\angle ABC = 90^{\\circ}$, giving $\\angle CBF = 25^{\\circ}$. In (b), remember sector perimeter includes BOTH radii plus the arc ($2r + \\widehat{BC}$): alternate angles and equal radii yield $\\angle BOC = 80^{\\circ}$, so $36 + 8\\pi \\approx 61.13\\,\\mathrm{cm} > 60\\,\\mathrm{cm}$ — definitively No!",
  },
};
