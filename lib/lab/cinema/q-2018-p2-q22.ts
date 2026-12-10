import type { LabPrototype } from "../types.ts";

export const Q_2018_P2_Q22: LabPrototype = {
  id: "dse-2018-p2-q22",
  questionId: "dse-2018-p2-q22",
  wave: 9,
  topicIds: ["cp-11"],
  strategy: "backward",
  badge: {
    "zh-HK": "圓形求角 · 倒推找路",
    en: "Circle Angles · Backwards Plan",
  },
  title: {
    "zh-HK": "2018 P2 Q22 · 圓形求角 · 外延割線與等腰三角形",
    en: "2018 P2 Q22 · Circle Angles · Secants & Isosceles Triangle",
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
      text: { "zh-HK": "$ABCD$ 是圓", en: "$ABCD$ is a circle" },
      givenId: "g-circle",
    },
    {
      text: { "zh-HK": "。", en: ". " },
    },
    {
      text: {
        "zh-HK": "$AD$ 的延長線與 $BC$ 的延長線相交於點 $E$",
        en: "$AD$ produced and $BC$ produced meet at the point $E$",
      },
      givenId: "g-secants",
    },
    {
      text: { "zh-HK": "。已知 ", en: ". It is given that " },
    },
    {
      text: { "zh-HK": "$BD = DE$", en: "$BD = DE$" },
      givenId: "g-equal",
    },
    {
      text: { "zh-HK": "、", en: ", " },
    },
    {
      text: {
        "zh-HK": "$\\angle BAC = 66^{\\circ}$",
        en: "$\\angle BAC = 66^{\\circ}$",
      },
      givenId: "g-bac",
    },
    {
      text: { "zh-HK": " 及 ", en: " and " },
    },
    {
      text: {
        "zh-HK": "$\\angle ABD = 30^{\\circ}$",
        en: "$\\angle ABD = 30^{\\circ}$",
      },
      givenId: "g-abd",
    },
    {
      text: { "zh-HK": "。求 ", en: ". Find " },
    },
    {
      text: { "zh-HK": "$\\angle CED$", en: "$\\angle CED$" },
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
        "zh-HK": "圓周上四點 A, B, C, D",
        en: "Four concyclic points A, B, C, D",
      },
      circles: [{ centerId: "O", tone: "primary" }],
      points: [
        { id: "A", tone: "primary" },
        { id: "B", tone: "primary" },
        { id: "C", tone: "primary" },
        { id: "D", tone: "primary" },
      ],
    },
    "g-secants": {
      id: "g-secants",
      caption: {
        "zh-HK": "AD 延長線與 BC 延長線交於點 E",
        en: "AD produced and BC produced meet at E",
      },
      segments: [
        { a: "A", b: "E", tone: "primary" },
        { a: "B", b: "E", tone: "primary" },
      ],
      points: [{ id: "E", tone: "primary" }],
    },
    "g-equal": {
      id: "g-equal",
      caption: {
        "zh-HK": "題幹已知等長線段 BD = DE",
        en: "Given equal segments BD = DE",
      },
      segments: [
        { a: "B", b: "D", tone: "primary", tickCount: 1 },
        { a: "D", b: "E", tone: "primary", tickCount: 1 },
      ],
    },
    "g-bac": {
      id: "g-bac",
      caption: {
        "zh-HK": "題幹已知 ∠BAC = 66°",
        en: "Given ∠BAC = 66°",
      },
      segments: [
        { a: "A", b: "B", tone: "primary" },
        { a: "A", b: "C", tone: "primary" },
      ],
      angles: [
        { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 34, label: "66°" },
      ],
    },
    "g-abd": {
      id: "g-abd",
      caption: {
        "zh-HK": "題幹已知 ∠ABD = 30°",
        en: "Given ∠ABD = 30°",
      },
      segments: [
        { a: "B", b: "A", tone: "primary" },
        { a: "B", b: "D", tone: "primary" },
      ],
      angles: [
        { vertex: "B", arm1: "A", arm2: "D", tone: "primary", radius: 34, label: "30°" },
      ],
    },
  },
  targetHighlight: {
    id: "h-target-ced",
    caption: { "zh-HK": "所求目標角 ∠CED", en: "Target angle ∠CED" },
    segments: [
      { a: "E", b: "D", tone: "target" },
      { a: "E", b: "C", tone: "target" },
    ],
    angles: [
      { vertex: "E", arm1: "D", arm2: "C", tone: "target", radius: 50, label: "?" },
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
        "zh-HK": "目標角 $\\angle CED$ 在圓外，離已知的 $66^{\\circ}$ 與 $30^{\\circ}$ 較遠。先設 $\\angle CED = x$，留意 $BD = DE$ 構成等腰 $\\triangle BDE$！",
        en: "Target $\\angle CED$ lies outside the circle, away from given $66^{\\circ}$ and $30^{\\circ}$. Set $\\angle CED = x$ and spot isosceles $\\triangle BDE$ ($BD = DE$)!",
      },
      formula: {
        "zh-HK": "設 $\\angle CED = x$，且已知 $BD = DE$",
        en: "Let $\\angle CED = x$, with given $BD = DE$",
      },
      highlight: {
        id: "h-s1-target",
        caption: {
          "zh-HK": "設目標角 ∠CED = x，並標記已知 BD = DE、66° 與 30°",
          en: "Set target ∠CED = x and mark given BD = DE, 66°, and 30°",
        },
        segments: [
          { a: "B", b: "D", tone: "primary", tickCount: 1 },
          { a: "D", b: "E", tone: "primary", tickCount: 1 },
          { a: "E", b: "C", tone: "target" },
        ],
        angles: [
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", radius: 50, label: "x" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 34, label: "66°" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "primary", radius: 34, label: "30°" },
        ],
      },
      callout: {
        custom: { "zh-HK": "設目標角為 x", en: "Set target ∠ = x" },
        tone: "target",
      },
      persistOverlay: {
        segments: [
          { a: "B", b: "D", tone: "primary", strokeHidden: true, tickCount: 1 },
          { a: "D", b: "E", tone: "primary", strokeHidden: true, tickCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "primary", radius: 34, label: "66°" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "primary", radius: 34, label: "30°" },
        ],
      },
    },
    {
      id: "s2-isos-bde",
      phase: "setup",
      subtitle: {
        "zh-HK": "利用等腰 $\\triangle BDE$（$BD = DE$），底角相等馬上把 $x$ 搬進圓內：$\\angle DBE = x$（即 $\\angle CBD = x$）。",
        en: "In isosceles $\\triangle BDE$ ($BD = DE$), equal base angles pull $x$ inside the circle: $\\angle DBE = x$ (i.e. $\\angle CBD = x$).",
      },
      formula: {
        "zh-HK": "$BD = DE \\implies \\angle DBE = \\angle DEB = x$",
        en: "$BD = DE \\implies \\angle DBE = \\angle DEB = x$",
      },
      highlight: {
        id: "h-s2-isos-bde",
        caption: {
          "zh-HK": "等腰 △BDE 底角把 x 從 ∠CED 搬到 ∠DBE（即 ∠CBD）",
          en: "Base angles of isosceles △BDE carry x from ∠CED to ∠DBE (∠CBD)",
        },
        polygons: [{ points: ["B", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "B", b: "D", tone: "secondary", tickCount: 1 },
          { a: "D", b: "E", tone: "secondary", tickCount: 1 },
          { a: "B", b: "E", tone: "secondary" },
        ],
        angles: [
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", radius: 50, label: "x" },
          { vertex: "B", arm1: "D", arm2: "E", tone: "secondary", radius: 64, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "D", arm2: "C", radius: 50, offset: [-12, -2] },
            to: { kind: "angle", vertex: "B", arm1: "D", arm2: "E", radius: 64, offset: [12, 0] },
            tone: "secondary",
            dashed: true,
            curve: 72,
          },
        ],
      },
      callout: {
        theorem: {
          zh: "等腰三角形底角",
          en: "base ∠s, isos. △",
        },
        tone: "secondary",
      },
      checkpoint: {
        id: "cp-2018-q22-transfer",
        prompt: {
          "zh-HK": "動動腦：$\\angle CBD = x$ 對著弧 $CD$。下一步把 $x$ 搬去哪隻角，才能和 $66^{\\circ}$ 拼出大三角形的頂角？",
          en: "Think: $\\angle CBD = x$ stands on arc $CD$. Which angle should we copy $x$ to next so it combines with $66^{\\circ}$?",
        },
        options: [
          {
            id: "opt-abd",
            label: { "zh-HK": "搬去 $\\angle ABD$", en: "Copy to $\\angle ABD$" },
            correct: false,
            hint: {
              "zh-HK": "$\\angle ABD = 30^{\\circ}$ 已經是已知角，而且它對著弧 $AD$，和弧 $CD$ 無關。",
              en: "$\\angle ABD = 30^{\\circ}$ is already given and stands on arc $AD$, not arc $CD$.",
            },
          },
          {
            id: "opt-cad",
            label: { "zh-HK": "搬去 $\\angle CAD$", en: "Copy to $\\angle CAD$" },
            correct: true,
            hint: {
              "zh-HK": "答對！$\\angle CAD$ 與 $\\angle CBD$ 同對弧 $CD$，搬過去就和 $66^{\\circ}$ 合成大角 $\\angle BAE$！",
              en: "Spot on! $\\angle CAD$ shares arc $CD$ with $\\angle CBD$, combining right with $66^{\\circ}$ into $\\angle BAE$!",
            },
          },
          {
            id: "opt-acb",
            label: { "zh-HK": "搬去 $\\angle ACB$", en: "Copy to $\\angle ACB$" },
            correct: false,
            hint: {
              "zh-HK": "$\\angle ACB$ 對著弧 $AB$，並非對著弧 $CD$，試找出同樣對著弧 $CD$ 的圓周角。",
              en: "$\\angle ACB$ stands on arc $AB$ rather than arc $CD$ — look for another angle standing on arc $CD$.",
            },
          },
        ],
      },
    },
    {
      id: "s3-same-seg-cd",
      phase: "setup",
      subtitle: {
        "zh-HK": "在同弧 $CD$ 上，$\\angle CAD$ 與 $\\angle CBD$ 是同弓形內的圓周角，把 $x$ 搬上頂點 $A$ 得 $\\angle CAD = x$！",
        en: "On arc $CD$, $\\angle CAD$ and $\\angle CBD$ are angles in the same segment, copying $x$ up to vertex $A$ so $\\angle CAD = x$!",
      },
      formula: {
        "zh-HK": "$\\angle CAD = \\angle CBD = x$（同對弧 $CD$）",
        en: "$\\angle CAD = \\angle CBD = x$ (same arc $CD$)",
      },
      highlight: {
        id: "h-s3-same-seg-cd",
        caption: {
          "zh-HK": "同弧 CD 上的圓周角 ∠CAD = ∠CBD = x",
          en: "Angles in the same segment on arc CD give ∠CAD = ∠CBD = x",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "C",
            to: "D",
            tone: "secondary",
            label: { "zh-HK": "同弧 CD", en: "Arc CD" },
            labelOffset: [22, 0],
          },
        ],
        segments: [
          { a: "B", b: "C", tone: "secondary" },
          { a: "B", b: "D", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "D", arm2: "C", tone: "secondary", radius: 64, label: "x" },
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 64, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "D", arm2: "C", radius: 64, offset: [8, -8] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 64, offset: [-4, 10] },
            tone: "secondary",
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
      id: "s4-plan-abe",
      phase: "setup",
      subtitle: {
        "zh-HK": "看整個大三角形 $\\triangle ABE$：三個內角全數用 $x$ 寫出來了——$\\angle BAE = 66^{\\circ}+x$、$\\angle ABE = 30^{\\circ}+x$、$\\angle AEB = x$，列一條方程即破題！",
        en: "Now look at the large $\\triangle ABE$: all three interior angles are written in $x$ — $\\angle BAE = 66^{\\circ}+x$, $\\angle ABE = 30^{\\circ}+x$, and $\\angle AEB = x$ — ready to solve!",
      },
      formula: {
        "zh-HK": "$\\triangle ABE$ 三角為 $66^{\\circ}+x,\\; 30^{\\circ}+x,\\; x \\Longrightarrow$ 進下半場解方程",
        en: "Angles of $\\triangle ABE$ are $66^{\\circ}+x,\\; 30^{\\circ}+x,\\; x \\Longrightarrow$ ready to solve",
      },
      highlight: {
        id: "h-s4-plan-abe",
        caption: {
          "zh-HK": "大三角形 △ABE 三個內角全以 x 表示，路線全通",
          en: "All three angles of △ABE expressed in x — route closed",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "E", tone: "secondary" },
          { a: "B", b: "E", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "E", tone: "secondary", radius: 44, label: "66°+x", labelOffset: [-6, 6] },
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", radius: 46, label: "30°+x", labelOffset: [-4, -4] },
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", radius: 50, label: "x" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
      ],
      callout: {
        custom: { "zh-HK": "路線全通：鎖定 △ABE 方程", en: "Route closed: △ABE equation" },
        tone: "secondary",
      },
    },

    // ── Part 2: Atomic Forward Solve (1 theorem & 1 move per frame, solid purple transfer arrows!) ─
    {
      id: "f1-isos-dbe",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 1 步：設 $\\angle CED = x$。在 $\\triangle BDE$ 中，由已知 $BD = DE$ 及等腰三角形底角相等，得 $\\angle DBE = x$（即 $\\angle CBD = x$）。",
        en: "Step 1: Let $\\angle CED = x$. In $\\triangle BDE$, since $BD = DE$, equal base angles give $\\angle DBE = x$ (i.e. $\\angle CBD = x$).",
      },
      formula: {
        "zh-HK": "$\\angle CED = x,\\; BD = DE \\implies \\angle DBE = \\angle CED = x$",
        en: "$\\angle CED = x,\\; BD = DE \\implies \\angle DBE = \\angle CED = x$",
      },
      highlight: {
        id: "h-f1-isos-dbe",
        caption: {
          "zh-HK": "等腰 △BDE 底角得 ∠DBE = x",
          en: "Base angles of isosceles △BDE give ∠DBE = x",
        },
        polygons: [{ points: ["B", "D", "E"], tone: "derived" }],
        segments: [
          { a: "B", b: "D", tone: "derived", tickCount: 1 },
          { a: "D", b: "E", tone: "derived", tickCount: 1 },
          { a: "B", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", radius: 50, label: "x" },
          { vertex: "B", arm1: "D", arm2: "E", tone: "derived", radius: 64, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "E", arm1: "D", arm2: "C", radius: 50, offset: [-12, -2] },
            to: { kind: "angle", vertex: "B", arm1: "D", arm2: "E", radius: 64, offset: [12, 0] },
            tone: "derived",
            curve: 72,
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
          { vertex: "B", arm1: "D", arm2: "E", tone: "derived", radius: 64, label: "x" },
        ],
      },
    },
    {
      id: "f2-same-seg-cad",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 2 步：在圓 $ABCD$ 中，$\\angle CAD$ 與 $\\angle CBD$ 同對弧 $CD$，由同弓形內的圓周角得 $\\angle CAD = \\angle CBD = x$。",
        en: "Step 2: In circle $ABCD$, $\\angle CAD$ and $\\angle CBD$ stand on the same arc $CD$, so angles in the same segment give $\\angle CAD = \\angle CBD = x$.",
      },
      formula: {
        "zh-HK": "$\\angle CAD = \\angle CBD = x$",
        en: "$\\angle CAD = \\angle CBD = x$",
      },
      highlight: {
        id: "h-f2-same-seg-cad",
        caption: {
          "zh-HK": "同弓形內的圓周角得 ∠CAD = x",
          en: "Angles in the same segment give ∠CAD = x",
        },
        circleArcs: [
          {
            centerId: "O",
            from: "C",
            to: "D",
            tone: "derived",
            label: { "zh-HK": "同弧 CD", en: "Arc CD" },
            labelOffset: [22, 0],
          },
        ],
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "D", arm2: "C", tone: "secondary", radius: 64, label: "x" },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 64, label: "x" },
        ],
        arrows: [
          {
            from: { kind: "angle", vertex: "B", arm1: "D", arm2: "C", radius: 64, offset: [8, -8] },
            to: { kind: "angle", vertex: "A", arm1: "C", arm2: "D", radius: 64, offset: [-4, 10] },
            tone: "derived",
            curve: 42,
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
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 64, label: "x" },
        ],
      },
    },
    {
      id: "f3-sum-abe",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 3 步：在 $\\triangle ABE$ 中，$\\angle BAE = 66^{\\circ}+x$、$\\angle ABE = 30^{\\circ}+x$、$\\angle AEB = x$，由三角形內角和一次解出 $x = 28^{\\circ}$！",
        en: "Step 3: In $\\triangle ABE$, $\\angle BAE = 66^{\\circ}+x$, $\\angle ABE = 30^{\\circ}+x$, and $\\angle AEB = x$; the angle sum of $\\triangle ABE$ gives $x = 28^{\\circ}$!",
      },
      formula: {
        "zh-HK": "$(66^{\\circ}+x) + (30^{\\circ}+x) + x = 180^{\\circ} \\implies 3x = 84^{\\circ} \\implies x = 28^{\\circ}$",
        en: "$(66^{\\circ}+x) + (30^{\\circ}+x) + x = 180^{\\circ} \\implies 3x = 84^{\\circ} \\implies x = 28^{\\circ}$",
      },
      highlight: {
        id: "h-f3-sum-abe",
        caption: {
          "zh-HK": "△ABE 內角和方程解出 x = 28°",
          en: "Angle sum of △ABE solves x = 28°",
        },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
          { a: "B", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "E", tone: "secondary", radius: 44, label: "66°+x", labelOffset: [-6, 6] },
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", radius: 46, label: "30°+x", labelOffset: [-4, -4] },
          { vertex: "E", arm1: "D", arm2: "C", tone: "derived", radius: 50, label: "x = 28°", labelOffset: [-26, -6] },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "C", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "D", arm2: "E" },
      ],
      callout: {
        theorem: {
          zh: "三角形內角和",
          en: "∠ sum of △",
        },
        tone: "derived",
      },
    },
    {
      id: "f4-final",
      phase: "solve",
      subtitle: {
        "zh-HK": "第 4 步：由於所設未知數正好是目標角 $\\angle CED = x$，故得 $\\angle CED = 28^{\\circ}$！（選 B）",
        en: "Step 4: Since our unknown $x$ is target $\\angle CED$ directly, we obtain $\\angle CED = 28^{\\circ}$! (Ans: B)",
      },
      formula: {
        "zh-HK": "$\\angle CED = x = 28^{\\circ}$",
        en: "$\\angle CED = x = 28^{\\circ}$",
      },
      highlight: {
        id: "h-f4-final",
        caption: {
          "zh-HK": "得出所求目標角 ∠CED = 28°",
          en: "Final answer ∠CED = 28°",
        },
        segments: [
          { a: "E", b: "D", tone: "target" },
          { a: "E", b: "C", tone: "target" },
        ],
        angles: [
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", radius: 50, label: "28°" },
        ],
      },
      suppressPersistent: [
        { kind: "angle", vertex: "A", arm1: "B", arm2: "C" },
        { kind: "angle", vertex: "A", arm1: "C", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "A", arm2: "D" },
        { kind: "angle", vertex: "B", arm1: "D", arm2: "E" },
      ],
      callout: {
        custom: { "zh-HK": "得出所求目標角", en: "Final target angle" },
        tone: "target",
      },
      persistOverlay: {
        angles: [
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", radius: 50, label: "28°" },
        ],
      },
    },
  ],
  setupSummary: [
    {
      badge: { zh: "等腰搬角", en: "Isosceles Transfer" },
      text: {
        "zh-HK": "設 $\\angle CED = x$，由 $BD = DE$ 在等腰 $\\triangle BDE$ 得底角 $\\angle CBD = \\angle DBE = x$",
        en: "Let $\\angle CED = x$; in isosceles $\\triangle BDE$ ($BD = DE$), base angles give $\\angle CBD = \\angle DBE = x$",
      },
    },
    {
      badge: { zh: "同弧串角", en: "Same-Segment Link" },
      text: {
        "zh-HK": "在同弧 $CD$ 上搬角得 $\\angle CAD = x$，隨即用 $x$ 寫齊大三角形 $\\triangle ABE$ 的三個內角並解方程",
        en: "Angles in the same segment on arc $CD$ give $\\angle CAD = x$, expressing all three angles of $\\triangle ABE$ in $x$",
      },
    },
  ],
  finalTakeaway: {
    "zh-HK": "圓外割線配等腰三角形（$BD = DE$）時，直接設圓外角為 $x$，先借等腰底角把 $x$ 拉進圓周角 $\\angle CBD$，再用同弧 $CD$ 搬到 $\\angle CAD$，一條 $\\triangle ABE$ 內角和方程即得 $28^{\\circ}$！",
    en: "When exterior secants pair with an isosceles triangle ($BD = DE$), set the exterior angle to $x$, pull $x$ inside via base angles to $\\angle CBD$, carry it across arc $CD$ to $\\angle CAD$, and solve $\\triangle ABE$ in one equation to get $28^{\\circ}$!",
  },
};
