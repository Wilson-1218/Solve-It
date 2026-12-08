import type { LabPrototype } from "../types.ts";

export const Q_2012_P2_Q41: LabPrototype = {
  id: "dse-2012-p2-q41",
  questionId: "dse-2012-p2-q41",
  wave: 7,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2012 P2 Q41 · 圓形求角 · 半圓與切線",
    en: "2012 P2 Q41 · Circle Angles · Semicircle & Tangent",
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
        "zh-HK": "$PQ$ 是圓 $ABC$ 在 $O$ 的切線",
        en: "$PQ$ is the tangent to the circle $ABC$ at $O$",
      },
      givenId: "g-tangent",
    },
    {
      text: { "zh-HK": "，其中 ", en: ", where " },
    },
    {
      text: {
        "zh-HK": "$O$ 是半圓 $PBQ$ 的圓心",
        en: "$O$ is the centre of the semicircle $PBQ$",
      },
      givenId: "g-semi",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: {
        "zh-HK": "$BCP$ 是一條直線",
        en: "$BCP$ is a straight line",
      },
      givenId: "g-bcp",
    },
    {
      text: { "zh-HK": "。若 ", en: ". If " },
    },
    {
      text: {
        "zh-HK": "$\\angle BPQ = 12^{\\circ}$",
        en: "$\\angle BPQ = 12^{\\circ}$",
      },
      givenId: "g-bpq",
    },
    {
      text: { "zh-HK": "，則 ", en: ", then " },
    },
    {
      text: { "zh-HK": "$\\angle BAC =$", en: "$\\angle BAC =$" },
      isTarget: true,
    },
  ],
  givenHighlights: {
    "g-tangent": {
      id: "g-tangent",
      caption: {
        "zh-HK": "PQ 是圓 ABC 在 O 的切線",
        en: "PQ is tangent to circle ABC at O",
      },
      circles: [{ centerId: "K", tone: "primary" }],
      segments: [
        {
          a: "P",
          b: "Q",
          tone: "primary",
          label: { "zh-HK": "切線", en: "Tangent" },
          labelOffset: [94, 24],
        },
      ],
      points: [
        { id: "O", tone: "primary" },
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
      ],
    },
    "g-semi": {
      id: "g-semi",
      caption: {
        "zh-HK": "O 是半圓 PBQ 的圓心",
        en: "O is the centre of semicircle PBQ",
      },
      circleArcs: [
        {
          centerId: "O",
          from: "P",
          to: "Q",
          tone: "primary",
          label: { "zh-HK": "半圓 PBQ", en: "Semicircle PBQ" },
          labelOffset: [0, -16],
        },
      ],
      segments: [{ a: "P", b: "Q", tone: "primary" }],
      points: [
        { id: "O", tone: "primary" },
        { id: "P", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "Q", tone: "primary" },
      ],
    },
    "g-bcp": {
      id: "g-bcp",
      caption: {
        "zh-HK": "BCP 是一條直線",
        en: "BCP is a straight line",
      },
      segments: [{ a: "P", b: "B", tone: "primary" }],
      points: [
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "P", tone: "primary" },
      ],
    },
    "g-bpq": {
      id: "g-bpq",
      caption: {
        "zh-HK": "題幹已知 ∠BPQ = 12°",
        en: "Given ∠BPQ = 12°",
      },
      segments: [
        { a: "P", b: "B", tone: "primary" },
        { a: "P", b: "Q", tone: "primary" },
      ],
      angles: [
        {
          vertex: "P",
          arm1: "B",
          arm2: "Q",
          tone: "primary",
          radius: 56,
          label: "12°",
          labelOffset: [-77, 8],
        },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-bac",
    caption: { "zh-HK": "所求目標角 ∠BAC", en: "Target angle ∠BAC" },
    segments: [
      { a: "A", b: "B", tone: "target" },
      { a: "A", b: "C", tone: "target" },
    ],
    angles: [
      {
        vertex: "A",
        arm1: "C",
        arm2: "B",
        tone: "target",
        radius: 40,
        label: "?",
        labelOffset: [2, 2],
      },
    ],
  },
  partLabels: {
    setup: { "zh-HK": "① 倒推找路", en: "① Plan Backwards" },
    solve: { "zh-HK": "② 順推求角", en: "② Solve Forward" },
  },
  frames: [
    // ── Part 1: Atomic Backwards Plan (1 move / 1 theorem per frame, ZERO computed numbers!) ─
    {
      id: "s1-target",
      phase: "setup",
      subtitle: {
        "zh-HK":
          "目標角 $\\angle BAC$ 在圓 $ABC$ 上；下方的點 $O$ 既是切點也是半圓圓心，卻未連往 $B$、$C$。",
        en: "Target $\\angle BAC$ lies on circle $ABC$; point $O$ below is both the tangent point and semicircle centre, not yet linked to $B$ or $C$.",
      },
      formula: {
        "zh-HK": "目標：$\\angle BAC$（連哪兩條線段能同時接通圓 $ABC$ 與半圓圓心 $O$？）",
        en: "Goal: $\\angle BAC$ (which two segments link circle $ABC$ to semicircle centre $O$?)",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "鎖定目標角 ∠BAC 與關鍵點 O",
          en: "Target angle ∠BAC and key point O",
        },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "A", b: "C", tone: "target" },
          { a: "P", b: "Q", tone: "primary" },
        ],
        points: [{ id: "O", tone: "primary" }],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "target",
            radius: 40,
            label: "∠BAC",
            labelOffset: [8, 2],
          },
        ],
      },
      callout: {
        custom: { "zh-HK": "鎖定目標角", en: "Target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "P",
            arm1: "B",
            arm2: "Q",
            tone: "primary",
            radius: 56,
            label: "12°",
            labelOffset: [-77, 8],
          },
        ],
      },
      checkpoint: {
        id: "cp-2012-q41-aux",
        prompt: {
          "zh-HK": "動動腦：連哪兩條線段，能把目標角所在的圓接上點 $O$，同時造出半圓半徑？",
          en: "Think: which two segments connect circle $ABC$ to point $O$ while forming a semicircle radius?",
        },
        options: [
          {
            id: "opt-oa-bq",
            label: { "zh-HK": "連 $OA$ 與 $BQ$", en: "Join $OA$ and $BQ$" },
            correct: false,
            hint: {
              "zh-HK": "$BQ$ 不在圓 $ABC$ 內，暫難直接連起已知角 $\\angle BPQ$，試試把 $O$ 連到直線 $BCP$ 上的兩點。",
              en: "$BQ$ lies outside circle $ABC$ and misses $\\angle BPQ$ — try linking $O$ to the two circle points on line $BCP$.",
            },
          },
          {
            id: "opt-ob-oc",
            label: { "zh-HK": "連 $OB$ 與 $OC$", en: "Join $OB$ and $OC$" },
            correct: true,
            hint: {
              "zh-HK": "答對！連 $OB$、$OC$ 既圍成圓內接四邊形 $ABOC$，又畫出半圓半徑 $OB$！",
              en: "Spot on! Joining $OB$ and $OC$ forms cyclic quad $ABOC$ and draws semicircle radius $OB$!",
            },
          },
          {
            id: "opt-ap-aq",
            label: { "zh-HK": "連 $AP$ 與 $AQ$", en: "Join $AP$ and $AQ$" },
            correct: false,
            hint: {
              "zh-HK": "$P$、$Q$ 都在圓 $ABC$ 外，連 $AP$、$AQ$ 無法運用圓內接四邊形或切線定理。",
              en: "$P$ and $Q$ lie outside circle $ABC$, so $AP$ and $AQ$ cannot use cyclic quad or tangent theorems.",
            },
          },
        ],
      },
    },
    {
      id: "s2-aux-ob-oc",
      phase: "setup",
      subtitle: {
        "zh-HK": "先畫關鍵輔助線：連接 $OB$ 與 $OC$，圍成圓內接四邊形 $ABOC$ 並引出半圓半徑 $OB$。",
        en: "Draw the key auxiliary lines: join $OB$ and $OC$ to form cyclic quad $ABOC$ and semicircle radius $OB$.",
      },
      formula: {
        "zh-HK": "作輔助線 $OB$ 與 $OC$（連起圓上點 $B, C$ 至切點兼半圓圓心 $O$）",
        en: "Construct auxiliary segments $OB$ and $OC$ (linking $B, C$ to tangent point & semicircle centre $O$)",
      },
      unlockAuxOps: [
        { op: "addSegment", a: "O", b: "B", dashed: true, stroke: "#059669" },
        { op: "addSegment", a: "O", b: "C", dashed: true, stroke: "#059669" },
      ],
      highlight: {
        id: "h-s2-aux-ob-oc",
        caption: { "zh-HK": "作輔助線 OB 與 OC", en: "Draw auxiliary segments OB and OC" },
        segments: [
          {
            a: "O",
            b: "B",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 OB", en: "Join OB" },
            labelOffset: [12, 16],
          },
          {
            a: "O",
            b: "C",
            tone: "auxiliary",
            dashed: true,
            label: { "zh-HK": "連 OC", en: "Join OC" },
            labelOffset: [-6, 26],
          },
          { a: "A", b: "B", tone: "primary" },
          { a: "A", b: "C", tone: "primary" },
        ],
        points: [{ id: "O", tone: "primary" }],
      },
      callout: {
        custom: { "zh-HK": "作輔助線 OB、OC", en: "Draw aux OB & OC" },
        tone: "auxiliary",
      },
      persistOverlay: {
        segments: [
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
    },
    {
      id: "s3-cyclic-aboc",
      phase: "setup",
      subtitle: {
        "zh-HK": "$A, B, O, C$ 四點共圓，圓內接四邊形對角互補，把目標 $\\angle BAC$ 轉求對角 $\\angle BOC$！",
        en: "$A, B, O, C$ are concyclic; opposite angles of cyclic quad $ABOC$ are supplementary, redirecting $\\angle BAC$ to $\\angle BOC$!",
      },
      formula: {
        "zh-HK": "$\\angle BAC = 180^{\\circ} - \\angle BOC \\Longleftarrow \\angle BOC$",
        en: "$\\angle BAC = 180^{\\circ} - \\angle BOC \\Longleftarrow \\angle BOC$",
      },
      highlight: {
        id: "h-s3-cyclic-aboc",
        caption: {
          "zh-HK": "圓內接四邊形 ABOC 對角互補",
          en: "Opposite angles of cyclic quad ABOC",
        },
        polygons: [{ points: ["A", "B", "O", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "A", b: "C", tone: "target" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "target",
            radius: 40,
            label: "∠BAC",
            labelOffset: [8, 2],
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "secondary",
            radius: 24,
            label: "∠BOC",
            labelOffset: [0, -18],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "A", arm1: "C", arm2: "B", radius: 40, offset: [14, 18] },
            to: { kind: "angle", vertex: "O", arm1: "B", arm2: "C", radius: 24, offset: [-8, -32] },
            tone: "target",
            dashed: true,
            curve: 46,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "secondary",
      },
    },
    {
      id: "s4-tri-obc",
      phase: "setup",
      subtitle: {
        "zh-HK": "鎖定 $\\triangle OBC$：要求大角 $\\angle BOC$，拆成先找另外兩隻內角 $\\angle OBC$ 與 $\\angle OCB$。",
        en: "Focus on $\\triangle OBC$: finding $\\angle BOC$ splits into finding the other two angles $\\angle OBC$ and $\\angle OCB$.",
      },
      formula: {
        "zh-HK": "$\\angle BOC = 180^{\\circ} - \\angle OBC - \\angle OCB$",
        en: "$\\angle BOC = 180^{\\circ} - \\angle OBC - \\angle OCB$",
      },
      highlight: {
        id: "h-s4-tri-obc",
        caption: { "zh-HK": "鎖定 △OBC 內角和", en: "Angle sum of △OBC" },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "B", b: "C", tone: "primary" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "target",
            radius: 24,
            label: "∠BOC",
            labelOffset: [0, -20],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "P",
            tone: "secondary",
            radius: 68,
            label: "∠OBC",
            labelOffset: [48, -18],
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "primary",
            radius: 40,
            label: "∠OCB",
            labelOffset: [-18, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "O", arm1: "B", arm2: "C", radius: 24, offset: [22, -22] },
            to: { kind: "angle", vertex: "B", arm1: "O", arm2: "P", radius: 68, offset: [38, -30] },
            tone: "secondary",
            dashed: true,
            curve: 24,
          },
          {
            from: { kind: "angle", vertex: "O", arm1: "B", arm2: "C", radius: 24, offset: [-22, -20] },
            to: { kind: "angle", vertex: "C", arm1: "O", arm2: "B", radius: 40, offset: [-26, -16] },
            tone: "secondary",
            dashed: true,
            curve: -24,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "primary",
      },
    },
    {
      id: "s5-alt-seg",
      phase: "setup",
      subtitle: {
        "zh-HK": "$PQ$ 切圓 $ABC$ 於 $O$，對照圓內接 $\\triangle OBC$：交錯弓形的圓周角把 $\\angle OCB$ 連去 $\\angle BOQ$！",
        en: "$PQ$ is tangent to circle $ABC$ at $O$; in inscribed $\\triangle OBC$, the alternate segment theorem links $\\angle OCB$ to $\\angle BOQ$!",
      },
      formula: {
        "zh-HK": "$\\angle OCB \\Longleftarrow \\angle BOQ$",
        en: "$\\angle OCB \\Longleftarrow \\angle BOQ$",
      },
      highlight: {
        id: "h-s5-alt-seg",
        caption: {
          "zh-HK": "交錯弓形的圓周角 ∠OCB = ∠BOQ",
          en: "Angle in the alternate segment ∠OCB = ∠BOQ",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "P",
            b: "Q",
            tone: "secondary",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [94, 24],
          },
          { a: "B", b: "C", tone: "secondary" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "primary",
            radius: 40,
            label: "∠OCB",
            labelOffset: [-18, -2],
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "Q",
            tone: "secondary",
            radius: 66,
            label: "∠BOQ",
            labelOffset: [26, 2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "C", arm1: "O", arm2: "B", radius: 40, offset: [-14, -18] },
            to: { kind: "angle", vertex: "O", arm1: "B", arm2: "Q", radius: 66, offset: [18, -14] },
            tone: "secondary",
            dashed: true,
            curve: 46,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "secondary",
      },
    },
    {
      id: "s6-isos-opb",
      phase: "setup",
      subtitle: {
        "zh-HK": "半圓 $PBQ$ 圓心在 $O$，故半徑 $OP = OB$！等腰 $\\triangle OPB$ 配 $12^{\\circ}$，同時打通 $\\angle OBC$ 與 $\\angle BOQ$！",
        en: "Semicircle $PBQ$ has centre $O$, so radii $OP = OB$! Isosceles $\\triangle OPB$ with $12^{\\circ}$ unlocks both $\\angle OBC$ and $\\angle BOQ$!",
      },
      formula: {
        "zh-HK": "$OP = OB,\\; \\angle BPQ = 12^{\\circ} \\Longrightarrow \\text{可算出 } \\angle OBC \\text{ 與 } \\angle BOQ$",
        en: "$OP = OB,\\; \\angle BPQ = 12^{\\circ} \\Longrightarrow \\text{ready to find } \\angle OBC \\text{ and } \\angle BOQ$",
      },
      highlight: {
        id: "h-s6-isos-opb",
        caption: {
          "zh-HK": "半圓半徑 OP = OB 鎖定等腰 △OPB",
          en: "Semicircle radii OP = OB lock isosceles △OPB",
        },
        circleArcs: [{ centerId: "O", from: "P", to: "Q", tone: "secondary" }],
        polygons: [{ points: ["O", "P", "B"], tone: "secondary" }],
        segments: [
          { a: "O", b: "P", tone: "primary", tickCount: 1 },
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "P", b: "B", tone: "primary" },
          { a: "O", b: "Q", tone: "secondary" },
        ],
        points: [{ id: "O", tone: "primary" }],
        angles: [
          {
            vertex: "P",
            arm1: "B",
            arm2: "Q",
            tone: "primary",
            radius: 56,
            label: "12°",
            labelOffset: [-77, 8],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "P",
            tone: "secondary",
            radius: 68,
            label: "∠OBC",
            labelOffset: [48, -18],
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "Q",
            tone: "secondary",
            radius: 66,
            label: "∠BOQ",
            labelOffset: [26, 2],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "同圓半徑相等",
          en: "radii",
        },
        tone: "secondary",
      },
      persistOverlay: {
        segments: [
          { a: "O", b: "P", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "O", b: "B", tone: "auxiliary", strokeHidden: true, tickCount: 1 },
        ],
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-obc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：等腰 $\\triangle OPB$ 中 $OP = OB$，底角相等，又因 $BCP$ 共線故 $\\angle OBC = \\angle OBP$。",
        en: "Step 1: In isosceles $\\triangle OPB$, $OP = OB$ gives equal base angles; since $BCP$ is straight, $\\angle OBC = \\angle OBP$.",
      },
      formula: {
        "zh-HK": "$\\angle OBC = \\angle OBP = \\angle BPQ = 12^{\\circ}$",
        en: "$\\angle OBC = \\angle OBP = \\angle BPQ = 12^{\\circ}$",
      },
      highlight: {
        id: "h-f1-obc",
        caption: {
          "zh-HK": "等腰 △OPB 底角得 ∠OBC = 12°",
          en: "Base angles of isos. △OPB give ∠OBC = 12°",
        },
        polygons: [{ points: ["O", "P", "B"], tone: "derived" }],
        segments: [
          { a: "O", b: "P", tone: "derived", tickCount: 1 },
          { a: "O", b: "B", tone: "auxiliary", dashed: true, tickCount: 1 },
          { a: "P", b: "B", tone: "derived" },
        ],
        angles: [
          {
            vertex: "P",
            arm1: "B",
            arm2: "Q",
            tone: "primary",
            radius: 56,
            label: "12°",
            labelOffset: [-77, 8],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "P",
            tone: "derived",
            radius: 68,
            label: "12°",
            labelOffset: [47, -18],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "P", arm1: "B", arm2: "Q", radius: 56, offset: [-70, -8] },
            to: { kind: "angle", vertex: "B", arm1: "O", arm2: "P", radius: 68, offset: [38, -30] },
            tone: "derived",
            curve: 44,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "derived",
      },
      persistOverlay: {
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "P",
            tone: "derived",
            radius: 68,
            label: "12°",
            labelOffset: [47, -18],
          },
        ],
      },
    },
    {
      id: "f2-boq",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：$POQ$ 為直線，由 $\\triangle OPB$ 的三角形外角定理算出 $\\angle BOQ$。",
        en: "Step 2: Since $POQ$ is a straight line, apply the exterior angle of $\\triangle OPB$ to find $\\angle BOQ$.",
      },
      formula: {
        "zh-HK": "$\\angle BOQ = \\angle OPB + \\angle OBP = 12^{\\circ} + 12^{\\circ} = 24^{\\circ}$",
        en: "$\\angle BOQ = \\angle OPB + \\angle OBP = 12^{\\circ} + 12^{\\circ} = 24^{\\circ}$",
      },
      highlight: {
        id: "h-f2-boq",
        caption: {
          "zh-HK": "△OPB 外角得 ∠BOQ = 24°",
          en: "Exterior angle of △OPB gives ∠BOQ = 24°",
        },
        polygons: [{ points: ["O", "P", "B"], tone: "secondary" }],
        segments: [
          { a: "P", b: "Q", tone: "derived" },
          { a: "P", b: "B", tone: "derived" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "P",
            arm1: "B",
            arm2: "Q",
            tone: "primary",
            radius: 56,
            label: "12°",
            labelOffset: [-77, 8],
          },
          {
            vertex: "B",
            arm1: "O",
            arm2: "P",
            tone: "secondary",
            radius: 68,
            label: "12°",
            labelOffset: [47, -18],
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "Q",
            tone: "derived",
            radius: 66,
            label: "24°",
            labelOffset: [22, 4],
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
          {
            vertex: "O",
            arm1: "B",
            arm2: "Q",
            tone: "derived",
            radius: 66,
            label: "24°",
            labelOffset: [22, 4],
          },
        ],
      },
    },
    {
      id: "f3-ocb",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：$PQ$ 切圓 $ABC$ 於 $O$，由交錯弓形的圓周角，把 $24^{\\circ}$ 從 $\\angle BOQ$ 搬進 $\\angle OCB$！",
        en: "Step 3: $PQ$ is tangent to circle $ABC$ at $O$; angle in the alternate segment transfers $24^{\\circ}$ from $\\angle BOQ$ to $\\angle OCB$!",
      },
      formula: {
        "zh-HK": "$\\angle OCB = \\angle BOQ = 24^{\\circ}$",
        en: "$\\angle OCB = \\angle BOQ = 24^{\\circ}$",
      },
      highlight: {
        id: "h-f3-ocb",
        caption: {
          "zh-HK": "交錯弓形圓周角傳遞 24° 至 ∠OCB",
          en: "Alternate segment transfers 24° to ∠OCB",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary", dashed: true }],
        segments: [
          {
            a: "P",
            b: "Q",
            tone: "derived",
            label: { "zh-HK": "切線", en: "Tangent" },
            labelOffset: [94, 24],
          },
          { a: "B", b: "C", tone: "derived" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "Q",
            tone: "secondary",
            radius: 66,
            label: "24°",
            labelOffset: [22, 4],
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 40,
            label: "24°",
            labelOffset: [-16, -2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "O", arm1: "B", arm2: "Q", radius: 66, offset: [18, -14] },
            to: { kind: "angle", vertex: "C", arm1: "O", arm2: "B", radius: 40, offset: [-14, -18] },
            tone: "derived",
            curve: -48,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "交錯弓形的圓周角",
          en: "∠ in alt. segment",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P", arm1: "B", arm2: "Q" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "derived",
            radius: 40,
            label: "24°",
            labelOffset: [-16, -2],
          },
        ],
      },
    },
    {
      id: "f4-boc",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：在 $\\triangle OBC$ 內用三角形內角和，算出大鈍角 $\\angle BOC$。",
        en: "Step 4: Apply the angle sum of $\\triangle OBC$ to compute the obtuse angle $\\angle BOC$.",
      },
      formula: {
        "zh-HK": "$\\angle BOC = 180^{\\circ} - 12^{\\circ} - 24^{\\circ} = 144^{\\circ}$",
        en: "$\\angle BOC = 180^{\\circ} - 12^{\\circ} - 24^{\\circ} = 144^{\\circ}$",
      },
      highlight: {
        id: "h-f4-boc",
        caption: {
          "zh-HK": "△OBC 內角和算出 ∠BOC = 144°",
          en: "Angle sum of △OBC gives ∠BOC = 144°",
        },
        polygons: [{ points: ["O", "B", "C"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "B",
            arm1: "O",
            arm2: "P",
            tone: "secondary",
            radius: 68,
            label: "12°",
            labelOffset: [47, -18],
          },
          {
            vertex: "C",
            arm1: "O",
            arm2: "B",
            tone: "secondary",
            radius: 40,
            label: "24°",
            labelOffset: [-16, -2],
          },
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 24,
            label: "144°",
            labelOffset: [0, -18],
          },
        ],
      },
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P", arm1: "B", arm2: "Q" },
        { kind: "angle", vertex: "O", arm1: "B", arm2: "Q" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 24,
            label: "144°",
            labelOffset: [0, -18],
          },
        ],
      },
    },
    {
      id: "f5-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 5 步：圓內接四邊形 $ABOC$ 對角互補，由 $144^{\\circ}$ 立即算出 $\\angle BAC = 36^{\\circ}$！（選 C）",
        en: "Step 5: Opposite angles of cyclic quad $ABOC$ are supplementary, giving target $\\angle BAC = 36^{\\circ}$! (Ans: C)",
      },
      formula: {
        "zh-HK": "$\\angle BAC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ}$",
        en: "$\\angle BAC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ}$",
      },
      highlight: {
        id: "h-f5-final",
        caption: { "zh-HK": "得出所求角 ∠BAC = 36°", en: "Final answer ∠BAC = 36°" },
        polygons: [{ points: ["A", "B", "O", "C"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "A", b: "C", tone: "target" },
          { a: "O", b: "B", tone: "auxiliary", dashed: true },
          { a: "O", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          {
            vertex: "O",
            arm1: "B",
            arm2: "C",
            tone: "derived",
            radius: 24,
            label: "144°",
            labelOffset: [0, -18],
          },
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "target",
            radius: 40,
            label: "36°",
            labelOffset: [4, 2],
          },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "O", arm1: "B", arm2: "C", radius: 24, offset: [-8, -32] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "B", radius: 40, offset: [14, 18] },
            tone: "derived",
            curve: -46,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "圓內接四邊形對角",
          en: "opp. ∠s, cyclic quad.",
        },
        tone: "target",
      },
      suppressPersistent: [
        { kind: "angle", vertex: "P", arm1: "B", arm2: "Q" },
        { kind: "angle", vertex: "B", arm1: "O", arm2: "P" },
        { kind: "angle", vertex: "O", arm1: "B", arm2: "Q" },
        { kind: "angle", vertex: "C", arm1: "O", arm2: "B" },
      ],
      persistOverlay: {
        angles: [
          {
            vertex: "A",
            arm1: "C",
            arm2: "B",
            tone: "target",
            radius: 40,
            label: "36°",
            labelOffset: [4, 2],
          },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "輔助線", en: "Aux Lines" },
      text: {
        "zh-HK": "連 $OB$、$OC$：一方面圍出圓內接四邊形 $ABOC$，另一方面利用半圓半徑 $OP = OB$ 造出等腰 $\\triangle OPB$。",
        en: "Join $OB$ and $OC$: this forms cyclic quad $ABOC$ and uses semicircle radii $OP = OB$ to create isosceles $\\triangle OPB$.",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "遇到「半圓圓心兼作另一圓切點」：先從 $O$ 連起兩條輔助線 $OB$、$OC$，半徑等腰＋外角＋交錯弓形的圓周角＋圓內接四邊形，一路順推無需設 $x$！",
    en: "When a semicircle centre doubles as a tangent point of another circle, joining $OB$ and $OC$ chains isosceles radii, exterior angle, alternate segment, and cyclic quad straight to the answer.",
  },
};
