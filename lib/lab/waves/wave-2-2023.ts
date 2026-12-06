import type { LabPrototype } from "../types";

export const WAVE_2_2023: LabPrototype[] = [
  {
    id: "dse-2023-p2-q38",
    questionId: "dse-2023-p2-q38",
    wave: 2,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 2 · 切線等長與交錯弓形（Section B）",
      en: "Wave 2 · Tangent Pair & Alternate Segment (Section B)",
    },
    title: {
      "zh-HK": "2023 P2 Q38 · 連弦 $PR$ 一箭雙鵰：等腰切線遇上交錯弓形的圓周角",
      en: "2023 P2 Q38 · Draw Chord PR: Isosceles Tangents Meet Alternate Segment",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 切線性質與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · Tangents & Alternate Segment",
    },
    summary: {
      "zh-HK":
        "看到 $S$ 引出兩條切線 $SP, SR$，馬上連弦 $PR$：一方面做出等腰 $\\triangle SPR$ 把 $\\angle PSR=34^{\\circ}$ 變成 $\\angle SPR=73^{\\circ}$；另一方面將弦切出交錯弓形的圓周角 $\\angle PRQ=\\angle QPT=46^{\\circ}$，外角一減即得 $\\angle PVQ=27^{\\circ}$。",
      en: "With external tangents $SP$ and $SR$ from $S$, drawing chord $PR$ forms isosceles $\\triangle SPR$ ($\\angle SPR=73^{\\circ}$) AND unlocks alternate-segment angle $\\angle PRQ=\\angle QPT=46^{\\circ}$; the exterior angle of $\\triangle PRV$ gives $\\angle PVQ=27^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，$P$、$Q$ 及 $R$ 是位於一圓上的點。", en: "In the figure, $P$, $Q$ and $R$ are points lying on a circle. " } },
      {
        text: { "zh-HK": "$ST$、$TU$ 及 $SU$ 分別是該圓於 $P$、$Q$ 及 $R$ 的切線", en: "$ST$, $TU$ and $SU$ are the tangents to the circle at $P$, $Q$ and $R$ respectively" },
        translationId: "t-tangents",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$RQ$ 的延線與 $ST$ 的延線相交於點 $V$", en: "$RQ$ produced and $ST$ produced meet at the point $V$" },
        translationId: "t-produced",
      },
      { text: { "zh-HK": "。若 $\\angle PSR=34^{\\circ}$ 及 ", en: ". If $\\angle PSR=34^{\\circ}$ and " } },
      {
        text: { "zh-HK": "$\\angle QPT=46^{\\circ}$", en: "$\\angle QPT=46^{\\circ}$" },
        translationId: "t-altseg",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\angle PVQ=$", en: "$\\angle PVQ=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q38-23-tangents",
        kind: "equal",
        kindLabel: { "zh-HK": "切點標記", en: "Tangent points" },
        stemFact: { "zh-HK": "$ST, TU, SU$ 於 $P, Q, R$ 切圓", en: "Tangents at $P, Q, R$" },
        markNote: {
          "zh-HK": "在圓周切點 $P, Q, R$ 標出藍色切點",
          en: "Mark blue tangent points at $P, Q, R$",
        },
        highlightId: "h-given-tangents",
        persistentOverlay: {
          points: [
            { id: "P", tone: "primary" },
            { id: "Q", tone: "primary" },
            { id: "R", tone: "primary" },
          ],
        },
      },
      {
        id: "dm-q38-23-psr",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle PSR = 34^{\\circ}$", en: "$\\angle PSR = 34^{\\circ}$" },
        markNote: {
          "zh-HK": "在左側外點 $S$ 標出藍色角扇與 $34^{\\circ}$",
          en: "Mark blue angle wedge and $34^{\\circ}$ at $S$",
        },
        highlightId: "h-given-psr",
        persistentOverlay: {
          angles: [
            { vertex: "S", arm1: "R", arm2: "P", tone: "primary", radius: 48, label: "34°", labelOffset: [16, -4] },
          ],
        },
      },
      {
        id: "dm-q38-23-qpt",
        kind: "angle",
        kindLabel: { "zh-HK": "切線夾角", en: "Tangent angle" },
        stemFact: { "zh-HK": "$\\angle QPT = 46^{\\circ}$", en: "$\\angle QPT = 46^{\\circ}$" },
        markNote: {
          "zh-HK": "在底切點 $P$ 右側標出藍色角扇與 $46^{\\circ}$",
          en: "Mark blue angle wedge and $46^{\\circ}$ at $P$",
        },
        highlightId: "h-given-qpt",
        persistentOverlay: {
          angles: [
            { vertex: "P", arm1: "Q", arm2: "T", tone: "primary", radius: 30, label: "46°", labelOffset: [10, -2] },
          ],
        },
      },
      {
        id: "dm-q38-23-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle PVQ$", en: "Find $\\angle PVQ$" },
        markNote: {
          "zh-HK": "在右下延線交點 $V$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at $V$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "V", arm1: "R", arm2: "S", tone: "target", radius: 54, label: "?", labelOffset: [-14, -4] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-tangents",
        cue: {
          "zh-HK": "$ST, SU$ 分別是圓於 $P, R$ 的切線（從同外點 $S$ 出發）",
          en: "$ST, SU$ are tangents to the circle at $P, R$ from external point $S$",
        },
        translation: {
          "zh-HK": "由外點 $S$ 引出的兩條切線段必然等長：$SP = SR$！只要連輔助弦 $PR$，立刻做出頂角 $34^{\\circ}$ 的等腰 $\\triangle SPR$！",
          en: "Tangents from the same external point $S$ are equal ($SP = SR$)! Joining chord $PR$ completes isosceles $\\triangle SPR$ with apex $34^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $PR$，標出 $SP = SR$ 並盯緊等腰底角 $\\angle SPR$",
          en: "Draw chord $PR$, mark $SP = SR$, and focus on base angle $\\angle SPR$",
        },
        highlightId: "h-t-tangents",
        reasonChips: [
          {
            id: "rc-23q38-t1",
            label: { "zh-HK": "切線性質 (SP = SR)", en: "Tangent properties (SP = SR)" },
            highlightId: "h-t-tangents",
          },
        ],
      },
      {
        id: "t-altseg",
        cue: {
          "zh-HK": "切點 $P$ 上的切線 $ST$ 與弦 $PQ$ 夾出 $\\angle QPT = 46^{\\circ}$",
          en: "Tangent $ST$ at $P$ meets chord $PQ$ at $\\angle QPT = 46^{\\circ}$",
        },
        translation: {
          "zh-HK": "「切線配弦 $PQ$」立刻觸發交錯弓形的圓周角：弦 $PQ$ 對到圓周上點 $R$ 的圓周角 $\\angle PRQ$，正好就等於 $\\angle QPT$！",
          en: "Tangent-chord $\\angle QPT$ immediately triggers the alternate segment theorem: chord $PQ$ subtends $\\angle PRQ = \\angle QPT$!",
        },
        figureAction: {
          "zh-HK": "連 $PR$ 後認出交錯弓形的圓周角 $\\angle PRQ = \\angle QPT$",
          en: "Match $\\angle QPT$ with alternate-segment angle $\\angle PRQ$ after drawing $PR$",
        },
        highlightId: "h-t-altseg",
        reasonChips: [
          {
            id: "rc-23q38-t2",
            label: { "zh-HK": "交錯弓形的圓周角 (∠PRQ = ∠QPT)", en: "∠ in alt. segment (∠PRQ = ∠QPT)" },
            highlightId: "h-t-altseg",
          },
        ],
      },
      {
        id: "t-produced",
        cue: {
          "zh-HK": "$RQ$ 的延線與 $ST$ 的延線相交於點 $V$",
          en: "$RQ$ produced and $ST$ produced meet at $V$",
        },
        translation: {
          "zh-HK": "連出 $PR$ 後，$S-P-T-V$ 與 $R-Q-V$ 把 $\\angle SPR$ 放在 $\\triangle PRV$ 的頂點 $P$ 外角位置！只要有底邊兩隻角 $\\angle SPR$ 與 $\\angle PRQ$，相減就是 $\\angle PVQ$！",
          en: "With $PR$ drawn, $\\angle SPR$ is the exterior angle of $\\triangle PRV$ along straight line $SPV$, so $\\angle PVQ = \\angle SPR - \\angle PRQ$!",
        },
        figureAction: {
          "zh-HK": "框出 $\\triangle PRV$，外角 $\\angle SPR$ 等於兩內對角 $\\angle PRQ$ 與 $\\angle PVQ$ 之和",
          en: "Highlight $\\triangle PRV$: exterior $\\angle SPR = \\angle PRQ + \\angle PVQ$",
        },
        highlightId: "h-t-ext",
        reasonChips: [
          {
            id: "rc-23q38-t3",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △PRV", en: "ext. ∠ of △PRV" },
            highlightId: "h-t-ext",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "23q38-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle PVQ$", en: "Goal: find $\\angle PVQ$" },
        questionPrompt: {
          "zh-HK": "只看原本圖形中的 $P-Q-V$，切線性質 $SP=SR$ 還沒落實成三角形，因此先把圓周切點 $P, R$ 連起來！",
          en: "Without connecting tangent points $P$ and $R$, tangent property $SP=SR$ isn't inside any closed triangle yet!",
        },
        move: {
          "zh-HK": "連輔助弦 $PR$ 構造出 $\\triangle PRV$：在直線 $S-P-V$ 上，外角 $\\angle SPR = \\angle PRQ + \\angle PVQ$！",
          en: "Draw chord $PR$ to form $\\triangle PRV$: exterior $\\angle SPR = \\angle PRQ + \\angle PVQ$ along straight line $SPV$!",
        },
        needsLabel: {
          "zh-HK": "把 $\\angle PVQ$ 拆為求左邊 $\\angle SPR$ 減去上方 $\\angle PRQ$",
          en: "Express $\\angle PVQ = \\angle SPR - \\angle PRQ$",
        },
        highlightId: "h-t-ext",
        reasonChips: [
          {
            id: "rc-23q38-l0",
            label: { "zh-HK": "連 PR 出 △PRV 外角", en: "Chord PR creates ext. ∠ of △PRV" },
            highlightId: "h-t-ext",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "P", b: "R", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "23q38-l1a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: { "zh-HK": "支線 A：求等腰底角 $\\angle SPR$", en: "Branch A: find base angle $\\angle SPR$" },
        questionPrompt: {
          "zh-HK": "從外點 $S$ 引出切線 $SP$ 與 $SR$，對 $\\triangle SPR$ 有什麼限制？",
          en: "Tangents $SP$ and $SR$ come from the same external point $S$—what does that say about $\\triangle SPR$?",
        },
        move: {
          "zh-HK": "由切線性質得 $SP = SR$，配已知頂角 $\\angle PSR = 34^{\\circ}$ 即得 $\\angle SPR = \\frac{180^{\\circ}-34^{\\circ}}{2} = 73^{\\circ}$！",
          en: "By tangent properties, $SP = SR$, so $\\angle SPR = \\frac{180^{\\circ}-34^{\\circ}}{2} = 73^{\\circ}$!",
        },
        highlightId: "h-t-tangents",
        reasonChips: [
          {
            id: "rc-23q38-l1a",
            label: { "zh-HK": "切線性質 & 等腰底角", en: "Tangent prop. & base ∠s" },
            highlightId: "h-t-tangents",
          },
        ],
      },
      {
        id: "23q38-l1b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: { "zh-HK": "支線 B：求圓周角 $\\angle PRQ$", en: "Branch B: find inscribed angle $\\angle PRQ$" },
        questionPrompt: {
          "zh-HK": "$\\angle PRQ$ 對着弦 $PQ$，而切線在 $P$ 點和弦 $PQ$ 夾出了已知 $\\angle QPT = 46^{\\circ}$：",
          en: "$\\angle PRQ$ stands on chord $PQ$, matching tangent-chord angle $\\angle QPT = 46^{\\circ}$:",
        },
        move: {
          "zh-HK": "由交錯弓形的圓周角得 $\\angle PRQ = \\angle QPT = 46^{\\circ}$！兩支線一齊匯進 $\\triangle PRV$！",
          en: "By angle in the alternate segment, $\\angle PRQ = \\angle QPT = 46^{\\circ}$!",
        },
        highlightId: "h-t-altseg",
        reasonChips: [
          {
            id: "rc-23q38-l1b",
            label: { "zh-HK": "交錯弓形的圓周角 / ∠ in alt. segment", en: "∠ in alt. segment" },
            highlightId: "h-t-altseg",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連 $PR$，由切線等長求 $\\angle SPR$", en: "Join $PR$ and find $\\angle SPR$" },
        latex: [
          "SP = SR \\quad (\\text{切線性質})",
          "\\angle SPR = \\dfrac{180^{\\circ} - 34^{\\circ}}{2} = 73^{\\circ}",
        ],
        explanation: {
          "zh-HK": "連弦 $PR$ 後，$\\triangle SPR$ 是頂角為 $34^{\\circ}$ 的等腰三角形，兩底角各為 $73^{\\circ}$。",
          en: "After drawing chord $PR$, tangent equality $SP=SR$ makes $\\triangle SPR$ isosceles with base angle $73^{\\circ}$.",
        },
        highlightId: "h-fwd-23q38-1",
        reasonChips: [
          {
            id: "rc-23q38-f1",
            label: { "zh-HK": "切線性質 & 等腰底角", en: "Tangent prop. & base ∠s" },
            highlightId: "h-fwd-23q38-1",
            derivedOverlay: {
              angles: [
                { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 28, label: "73°", labelOffset: [-10, -8] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由交錯弓形的圓周角求 $\\angle PRQ$", en: "Find $\\angle PRQ$ in alternate segment" },
        latex: "\\angle PRQ = \\angle QPT = 46^{\\circ}",
        explanation: {
          "zh-HK": "弦 $PQ$ 與切線 $PT$ 夾角為 $46^{\\circ}$，故其所對的交錯弓形的圓周角 $\\angle PRQ = 46^{\\circ}$。",
          en: "Chord $PQ$ and tangent $PT$ form $46^{\\circ}$, so alternate-segment angle $\\angle PRQ = 46^{\\circ}$.",
        },
        highlightId: "h-fwd-23q38-2",
        reasonChips: [
          {
            id: "rc-23q38-f2",
            label: { "zh-HK": "交錯弓形的圓周角 / ∠ in alt. segment", en: "∠ in alt. segment" },
            highlightId: "h-fwd-23q38-2",
            derivedOverlay: {
              angles: [
                { vertex: "R", arm1: "P", arm2: "Q", tone: "derived", radius: 30, label: "46°", labelOffset: [12, 8] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由 $\\triangle PRV$ 外角相減得 $\\angle PVQ$", en: "Subtract exterior angle in $\\triangle PRV$" },
        latex: "\\angle PVQ = \\angle SPR - \\angle PRQ = 73^{\\circ} - 46^{\\circ} = 27^{\\circ}\\quad (\\text{選 C})",
        explanation: {
          "zh-HK": "沿直線 $S-P-V$，外角 $\\angle SPR$ 等於 $\\angle PRV + \\angle PVQ$，一減即得 $27^{\\circ}$。",
          en: "In $\\triangle PRV$, exterior $\\angle SPR = \\angle PRQ + \\angle PVQ$, yielding $73^{\\circ} - 46^{\\circ} = 27^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-23q38-3",
        reasonChips: [
          {
            id: "rc-23q38-f3",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △PRV", en: "ext. ∠ of △PRV" },
            highlightId: "h-fwd-23q38-3",
            derivedOverlay: {
              angles: [
                { vertex: "V", arm1: "R", arm2: "S", tone: "target", radius: 54, label: "27°", labelOffset: [-14, -4] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "題幹只要從外點畫出兩條切線並給定夾角，務必優先把兩切點連成弦——立刻產生「等腰底角」兼打開「交錯弓形的圓周角」通道！",
      en: "Whenever two tangents meet outside a circle at a given angle, connect the two points of contact ($PR$) first: it hands you both an isosceles triangle and an alternate segment bridge.",
    },
    commonTrap: {
      "zh-HK": "題目同時畫出第三條切線 $TU$ 與點 $U$ 來幹擾視線，其實全程不必求 $\\angle U$！若誤用等腰分一半得 $17^{\\circ}$ 便錯選 A。",
      en: "Getting distracted by unused point $U$ on tangent $TU$, or halving $34^{\\circ}$ directly to get $17^{\\circ}$ (A).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把 $34^{\\circ}$ 減半或算錯底角差得 $17^{\\circ}$。", en: "Halves $34^{\\circ}$ to get $17^{\\circ}$." },
        check: { "zh-HK": "$\\frac{180^{\\circ}-34^{\\circ}}{2} - 46^{\\circ} = 73^{\\circ} - 46^{\\circ} = 27^{\\circ}$。", en: "Compute $\\frac{180^{\\circ}-34^{\\circ}}{2} - 46^{\\circ} = 27^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "錯用 $(180^{\\circ}-46^{\\circ})/2 - 46^{\\circ}$ 等混配算出 $22^{\\circ}$。", en: "Confuses apex/base angles ($22^{\\circ}$)." },
        check: { "zh-HK": "頂角是 $\\angle PSR = 34^{\\circ}$，算出的等腰底角應為 $73^{\\circ}$。", en: "Apex is $\\angle PSR = 34^{\\circ}$, so base angle is $73^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$73^{\\circ} - 46^{\\circ} = 27^{\\circ}$。", en: "Correct: $73^{\\circ} - 46^{\\circ} = 27^{\\circ}$." },
        check: { "zh-HK": "用齊切線等長與交錯弓形的圓周角，全程精準閉合。", en: "Tangents ($73^{\\circ}$) minus alternate segment ($46^{\\circ}$) $= 27^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤估或錯把 $\\angle QPV$ 配別的三角形得出 $28^{\\circ}$。", en: "Arithmetic error by $1^{\\circ}$ ($28^{\\circ}$)." },
        check: { "zh-HK": "$73 - 46 = 27$，個位 $13 - 6 = 7$。", en: "Check $73 - 46 = 27$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle PVQ$", en: "Target: $\\angle PVQ$" },
        segments: [
          { a: "P", b: "V", tone: "target" },
          { a: "Q", b: "V", tone: "target" },
        ],
        angles: [{ vertex: "V", arm1: "R", arm2: "S", tone: "target", radius: 54, label: "?", labelOffset: [-14, -4] }],
      },
      "h-given-tangents": {
        id: "h-given-tangents",
        caption: { "zh-HK": "題幹直接資料：切點 $P, Q, R$", en: "Direct stem data: tangent points $P, Q, R$" },
        points: [
          { id: "P", tone: "primary" },
          { id: "Q", tone: "primary" },
          { id: "R", tone: "primary" },
        ],
      },
      "h-given-psr": {
        id: "h-given-psr",
        caption: { "zh-HK": "題幹直接資料：$\\angle PSR = 34^{\\circ}$", en: "Direct stem data: $\\angle PSR = 34^{\\circ}$" },
        segments: [
          { a: "S", b: "R", tone: "primary" },
          { a: "S", b: "P", tone: "primary" },
        ],
        angles: [{ vertex: "S", arm1: "R", arm2: "P", tone: "primary", radius: 48, label: "34°", labelOffset: [16, -4] }],
      },
      "h-given-qpt": {
        id: "h-given-qpt",
        caption: { "zh-HK": "題幹直接資料：$\\angle QPT = 46^{\\circ}$", en: "Direct stem data: $\\angle QPT = 46^{\\circ}$" },
        segments: [
          { a: "P", b: "Q", tone: "primary" },
          { a: "P", b: "T", tone: "primary" },
        ],
        angles: [{ vertex: "P", arm1: "Q", arm2: "T", tone: "primary", radius: 30, label: "46°", labelOffset: [10, -2] }],
      },
      "h-t-tangents": {
        id: "h-t-tangents",
        caption: { "zh-HK": "連弦 $PR$：切線性質 $SP = SR$ 構成等腰 $\\triangle SPR$", en: "Draw $PR$: tangent lengths $SP = SR$ form isosceles $\\triangle SPR$" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "P", b: "R", tone: "auxiliary", dashed: true, label: "連 PR" },
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "S", arm1: "R", arm2: "P", tone: "secondary", radius: 48, label: "34°", labelOffset: [16, -4] },
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 28, label: "∠SPR", labelOffset: [-10, -8] },
        ],
      },
      "h-t-altseg": {
        id: "h-t-altseg",
        caption: { "zh-HK": "切線 $ST$ 與弦 $PQ$ 出交錯弓形的圓周角：$\\angle PRQ = \\angle QPT$", en: "Alternate segment: $\\angle PRQ = \\angle QPT$" },
        segments: [
          { a: "P", b: "T", tone: "secondary" },
          { a: "P", b: "Q", tone: "derived" },
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
          { a: "R", b: "Q", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "Q", arm2: "T", tone: "secondary", radius: 30, label: "46°", labelOffset: [10, -2] },
          { vertex: "R", arm1: "P", arm2: "Q", tone: "derived", radius: 30, label: "∠PRQ", labelOffset: [12, 8] },
        ],
      },
      "h-t-ext": {
        id: "h-t-ext",
        caption: { "zh-HK": "連 $PR$ 後看 $\\triangle PRV$：外角 $\\angle SPR = \\angle PRQ + \\angle PVQ$", en: "In $\\triangle PRV$, exterior $\\angle SPR = \\angle PRQ + \\angle PVQ$" },
        polygons: [{ points: ["P", "R", "V"], tone: "secondary", dashed: true }],
        segments: [
          { a: "P", b: "R", tone: "auxiliary", dashed: true, label: "連 PR" },
          { a: "S", b: "P", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 28, label: "∠SPR", labelOffset: [-10, -8] },
          { vertex: "R", arm1: "P", arm2: "Q", tone: "secondary", radius: 30, label: "∠PRQ", labelOffset: [12, 8] },
          { vertex: "V", arm1: "R", arm2: "S", tone: "target", radius: 54, label: "∠PVQ", labelOffset: [-14, -4] },
        ],
      },
      "h-fwd-23q38-1": {
        id: "h-fwd-23q38-1",
        caption: { "zh-HK": "切線性質 $SP=SR$ 得出 $\\angle SPR = 73^{\\circ}$", en: "Isosceles tangents: $\\angle SPR = 73^{\\circ}$" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "S", arm1: "R", arm2: "P", tone: "secondary", radius: 48, label: "34°", labelOffset: [16, -4] },
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 28, label: "73°", labelOffset: [-10, -8] },
        ],
      },
      "h-fwd-23q38-2": {
        id: "h-fwd-23q38-2",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle PRQ = 46^{\\circ}$", en: "Alternate segment: $\\angle PRQ = 46^{\\circ}$" },
        segments: [
          { a: "P", b: "Q", tone: "derived" },
          { a: "P", b: "R", tone: "derived" },
          { a: "R", b: "Q", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "Q", arm2: "T", tone: "secondary", radius: 30, label: "46°", labelOffset: [10, -2] },
          { vertex: "R", arm1: "P", arm2: "Q", tone: "derived", radius: 30, label: "46°", labelOffset: [12, 8] },
        ],
      },
      "h-fwd-23q38-3": {
        id: "h-fwd-23q38-3",
        caption: { "zh-HK": "$\\triangle PRV$ 外角：$73^{\\circ} - 46^{\\circ} = 27^{\\circ}$", en: "Exterior angle in $\\triangle PRV$: $73^{\\circ} - 46^{\\circ} = 27^{\\circ}$" },
        polygons: [{ points: ["P", "R", "V"], tone: "derived" }],
        angles: [
          { vertex: "P", arm1: "R", arm2: "S", tone: "secondary", radius: 28, label: "73°", labelOffset: [-10, -8] },
          { vertex: "R", arm1: "P", arm2: "Q", tone: "secondary", radius: 30, label: "46°", labelOffset: [12, 8] },
          { vertex: "V", arm1: "R", arm2: "S", tone: "target", radius: 54, label: "27°", labelOffset: [-14, -4] },
        ],
      },
    },
  },
  {
    id: "dse-2023-p2-q22",
    questionId: "dse-2023-p2-q22",
    wave: 2,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 2 · 圓內接四邊形與方程聯立（Section A）",
      en: "Wave 2 · Cyclic Quad & Angle Equation (Section A)",
    },
    title: {
      "zh-HK": "2023 P2 Q22 · 設 $\\angle SRU = x$ 串通兩條外延長線：外角配圓內接四邊形一次解方程",
      en: "2023 P2 Q22 · Let ∠SRU = x: Two Exterior Lines Unlock Cyclic Quad RSTU",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 圓內接四邊形與等腰三角形",
      en: "cp-11 Basic Properties of Circles · Cyclic Quadrilaterals",
    },
    summary: {
      "zh-HK":
        "這題沒有直接給任何一個「四邊形內角」，所以果斷設左下角 $\\angle SRU = x$：沿 $\\triangle RUV$ 出外角 $x+48^{\\circ}$，靠圓內接四邊形外角送到 $\\angle RST=x+48^{\\circ}$，放進 $\\triangle RSW$ 一列內角和即秒殺 $x=50^{\\circ}$、$\\angle STU=130^{\\circ}$、$\\angle RSU=73^{\\circ}$。",
      en: "When no angle inside cyclic quad $RSTU$ is given directly, let $\\angle SRU = x$. Exterior angle of $\\triangle RUV$ + cyclic exterior angle yield $\\angle RST = x + 48^{\\circ}$. Angle sum of $\\triangle RSW$ solves $x=50^{\\circ}$, leading straight to $\\angle STU=130^{\\circ}$, base angle $25^{\\circ}$, and $\\angle RSU=73^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中所示為", en: "The figure shows the " } },
      {
        text: { "zh-HK": "圓內接四邊形 $RSTU$，其中 $ST=TU$", en: "cyclic quadrilateral $RSTU$, where $ST=TU$" },
        translationId: "t-cyclic",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$RS$ 的延線與 $UT$ 的延線相交於點 $V$，而 $RU$ 的延線與 $ST$ 的延線相交於點 $W$", en: "$RS$ produced and $UT$ produced meet at the point $V$ while $RU$ produced and $ST$ produced meet at the point $W$" },
        translationId: "t-ext",
      },
      { text: { "zh-HK": "。若 $\\angle RWS=32^{\\circ}$ 及 $\\angle RVU=48^{\\circ}$，則 ", en: ". If $\\angle RWS=32^{\\circ}$ and $\\angle RVU=48^{\\circ}$, then " } },
      {
        text: { "zh-HK": "$\\angle RSU=$", en: "$\\angle RSU=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q22-23-equal",
        kind: "equal",
        kindLabel: { "zh-HK": "等邊記號", en: "Equal sides" },
        stemFact: { "zh-HK": "$ST = TU$", en: "$ST = TU$" },
        markNote: {
          "zh-HK": "在弦 $ST$ 與 $TU$ 上標藍色單短線（等邊）",
          en: "Mark equal single ticks on $ST$ and $TU$",
        },
        highlightId: "h-given-equal",
        persistentOverlay: {
          segments: [
            { a: "S", b: "T", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "T", b: "U", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q22-23-rws",
        kind: "angle",
        kindLabel: { "zh-HK": "頂點角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle RWS = 32^{\\circ}$", en: "$\\angle RWS = 32^{\\circ}$" },
        markNote: {
          "zh-HK": "在上方交點 $W$ 標出藍色角扇與 $32^{\\circ}$",
          en: "Mark blue angle wedge and $32^{\\circ}$ at top vertex $W$",
        },
        highlightId: "h-given-rws",
        persistentOverlay: {
          angles: [
            { vertex: "W", arm1: "R", arm2: "S", tone: "primary", radius: 66, label: "32°", labelOffset: [-4, 16] },
          ],
        },
      },
      {
        id: "dm-q22-23-rvu",
        kind: "angle",
        kindLabel: { "zh-HK": "外點角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle RVU = 48^{\\circ}$", en: "$\\angle RVU = 48^{\\circ}$" },
        markNote: {
          "zh-HK": "在右側交點 $V$ 標出藍色角扇與 $48^{\\circ}$",
          en: "Mark blue angle wedge and $48^{\\circ}$ at right vertex $V$",
        },
        highlightId: "h-given-rvu",
        persistentOverlay: {
          angles: [
            { vertex: "V", arm1: "U", arm2: "R", tone: "primary", radius: 42, label: "48°", labelOffset: [-12, -2] },
          ],
        },
      },
      {
        id: "dm-q22-23-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle RSU$", en: "Find $\\angle RSU$" },
        markNote: {
          "zh-HK": "在頂點 $S$ 左側標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at $S$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "S", arm1: "U", arm2: "R", tone: "target", radius: 24, label: "?", labelOffset: [-10, -4] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-ext",
        cue: {
          "zh-HK": "兩組延線分別交於 $V$ 與 $W$（僅知 $\\angle RWS=32^{\\circ},\\ \\angle RVU=48^{\\circ}$）",
          en: "Two pairs of produced sides meet at $V$ ($48^{\\circ}$) and $W$ ($32^{\\circ}$)",
        },
        translation: {
          "zh-HK": "兩個已知角都落在四邊形外面的兩個尖端！關鍵代數思維：設共用左下角 $\\angle SRU = x$，立刻沿 $\\triangle RUV$ 外角把 $x$ 與 $48^{\\circ}$ 推到頂點 $U$ 的外角 $\\angle TUW$！",
          en: "Both given angles sit at outer tips $W$ and $V$! Let $\\angle SRU = x$: exterior angle of $\\triangle RUV$ pushes $x + 48^{\\circ}$ straight to $\\angle TUW$!",
        },
        figureAction: {
          "zh-HK": "設左下公用角為 $x$，先在 $\\triangle RUV$ 追蹤外角 $\\angle TUW$，再放入大 $\\triangle RSW$",
          en: "Assign $\\angle SRU = x$ and trace exterior $\\angle TUW$ into $\\triangle RSW$",
        },
        highlightId: "h-t-ext",
        reasonChips: [
          {
            id: "rc-23q22-t1",
            label: { "zh-HK": "設 ∠SRU = x & 三角形外角", en: "Let ∠SRU = x & ext. ∠" },
            highlightId: "h-t-ext",
          },
        ],
      },
      {
        id: "t-cyclic",
        cue: {
          "zh-HK": "圓內接四邊形 $RSTU$（且 $ST = TU$）",
          en: "Cyclic quadrilateral $RSTU$ with $ST = TU$",
        },
        translation: {
          "zh-HK": "圓內接四邊形同時送兩大性質：(1) 外角等於內對角 $\\angle RST = \\angle TUW$；(2) 對角互補 $\\angle STU = 180^{\\circ} - \\angle SRU$！配上 $ST=TU$ 就從 $\\triangle STU$ 剪出底角 $\\angle TSU$！",
          en: "Cyclic $RSTU$ unlocks two facts: exterior $\\angle RST = \\angle TUW$ AND opposite $\\angle STU = 180^{\\circ} - x$. Then $ST=TU$ gives $\\angle TSU$ in $\\triangle STU$!",
        },
        figureAction: {
          "zh-HK": "框出圓內接四邊形 $RSTU$ 與等腰 $\\triangle STU$（對角互補 + 外角相等）",
          en: "Highlight cyclic $RSTU$ and isosceles $\\triangle STU$",
        },
        highlightId: "h-t-cyclic",
        reasonChips: [
          {
            id: "rc-23q22-t2",
            label: { "zh-HK": "圓內接四邊形兩大性質 + 等腰", en: "Cyclic quad. props + isos. △STU" },
            highlightId: "h-t-cyclic",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "23q22-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle RSU$", en: "Goal: find $\\angle RSU$" },
        questionPrompt: {
          "zh-HK": "對角線 $US$ 把四邊形角 $\\angle RST$ 劈成左右兩半：目標 $\\angle RSU$ 與等腰 $\\triangle STU$ 的底角 $\\angle TSU$。",
          en: "Diagonal $US$ splits corner $\\angle RST$ into target $\\angle RSU$ and $\\angle TSU$.",
        },
        move: {
          "zh-HK": "寫成 $\\angle RSU = \\angle RST - \\angle TSU$，只要把整個角 $\\angle RST$ 與等腰底角 $\\angle TSU$ 都用同一個未知數表示出來！",
          en: "Write $\\angle RSU = \\angle RST - \\angle TSU$, and link both pieces to $\\angle SRU = x$.",
        },
        needsLabel: {
          "zh-HK": "先看等腰 $\\triangle STU$ 需從對角 $\\angle SRU$ 算出 $\\angle STU$",
          en: "Link $\\angle STU$ in isosceles $\\triangle STU$ to opposite $\\angle SRU$",
        },
        highlightId: "h-b-split-s",
        reasonChips: [
          {
            id: "rc-23q22-l0",
            label: { "zh-HK": "拆角：∠RSU = ∠RST − ∠TSU", en: "Split: ∠RSU = ∠RST − ∠TSU" },
            highlightId: "h-b-split-s",
          },
        ],
      },
      {
        id: "23q22-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "串連兩邊：設 $\\angle SRU = x$", en: "Unify both pieces: let $\\angle SRU = x$" },
        questionPrompt: {
          "zh-HK": "在圓內接四邊形 $RSTU$ 中，只要知道對角 $\\angle SRU = x$，立刻可得 $\\angle STU = 180^{\\circ} - x$，進而在等腰 $\\triangle STU$ 求出 $\\angle TSU$。",
          en: "In cyclic $RSTU$, letting $\\angle SRU = x$ gives $\\angle STU = 180^{\\circ} - x$ and base angle $\\angle TSU = x/2$!",
        },
        move: {
          "zh-HK": "同時沿邊 $RU$ 延出去：$\\triangle RUV$ 的外角得出 $\\angle TUW = x + 48^{\\circ}$，由圓內接四邊形外角即得 $\\angle RST = \\angle TUW = x + 48^{\\circ}$！",
          en: "Simultaneously, exterior angle of $\\triangle RUV$ gives $\\angle TUW = x + 48^{\\circ}$, and cyclic exterior angle gives $\\angle RST = x + 48^{\\circ}$!",
        },
        needsLabel: {
          "zh-HK": "把 $x$ 與 $x + 48^{\\circ}$ 一起代進大 $\\triangle RSW$",
          en: "Substitute both into large $\\triangle RSW$ with $32^{\\circ}$",
        },
        highlightId: "h-t-cyclic",
        reasonChips: [
          {
            id: "rc-23q22-l1",
            label: { "zh-HK": "圓內接四邊形對角與外角", en: "Opp. ∠s & ext. ∠, cyclic quad." },
            highlightId: "h-t-cyclic",
          },
        ],
      },
      {
        id: "23q22-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "方程收口：在 $\\triangle RSW$ 解出 $x$", en: "Solve $x$ inside $\\triangle RSW$" },
        questionPrompt: {
          "zh-HK": "大三角形 $\\triangle RSW$ 的三個內角現在全齊了：$\\angle SRW = x$、$\\angle RSW = x + 48^{\\circ}$、$\\angle RWS = 32^{\\circ}$！",
          en: "In $\\triangle RSW$, all three angles are known in terms of $x$: $x$, $x + 48^{\\circ}$, and $32^{\\circ}$!",
        },
        move: {
          "zh-HK": "列方程 $x + (x + 48^{\\circ}) + 32^{\\circ} = 180^{\\circ}$，直接解出 $x = 50^{\\circ}$，進而算出 $\\angle RST = 98^{\\circ}$、$\\angle STU = 130^{\\circ}$、$\\angle TSU = 25^{\\circ}$！",
          en: "Solve $x + (x+48^{\\circ}) + 32^{\\circ} = 180^{\\circ} \\implies x = 50^{\\circ}$, then get $\\angle RST = 98^{\\circ}$, $\\angle STU = 130^{\\circ}$, $\\angle TSU = 25^{\\circ}$!",
        },
        highlightId: "h-t-ext",
        reasonChips: [
          {
            id: "rc-23q22-l2",
            label: { "zh-HK": "三角形內角和解 x = 50°", en: "∠ sum of △RSW gives x = 50°" },
            highlightId: "h-t-ext",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "設 $\\angle SRU = x$，在大 $\\triangle RSW$ 列方程求 $x$", en: "Let $\\angle SRU = x$ and solve for $x$" },
        latex: [
          "\\angle TUW = x + 48^{\\circ}\\quad (\\triangle RUV \\text{ 外角}),\\quad \\angle RST = \\angle TUW = x + 48^{\\circ}",
          "x + (x + 48^{\\circ}) + 32^{\\circ} = 180^{\\circ} \\implies x = 50^{\\circ}",
        ],
        explanation: {
          "zh-HK": "由 $\\triangle RUV$ 外角及圓內接四邊形外角得 $\\angle RST = x + 48^{\\circ}$，代入 $\\triangle RSW$ 內角和求出 $x = 50^{\\circ}$。",
          en: "Using exterior angle of $\\triangle RUV$ and cyclic quad property gives $\\angle RST = x+48^{\\circ}$; angle sum of $\\triangle RSW$ solves $x=50^{\\circ}$.",
        },
        highlightId: "h-fwd-23q22-1",
        reasonChips: [
          {
            id: "rc-23q22-f1",
            label: { "zh-HK": "設元與 △RSW 內角和", en: "Algebra + ∠ sum of △RSW" },
            highlightId: "h-fwd-23q22-1",
            derivedOverlay: {
              angles: [
                { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "50°", labelOffset: [8, -2] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "寫出外角 $\\angle TUW$ 與內角 $\\angle RST$", en: "Evaluate $\\angle TUW = \\angle RST = 98^{\\circ}$" },
        latex: "\\angle TUW = \\angle RST = 50^{\\circ} + 48^{\\circ} = 98^{\\circ}",
        explanation: {
          "zh-HK": "圓內接四邊形 $RSTU$ 的外角 $\\angle TUW$ 與內對角 $\\angle RST$ 同為 $98^{\\circ}$。",
          en: "Both cyclic exterior angle $\\angle TUW$ and interior opposite $\\angle RST$ equal $98^{\\circ}$.",
        },
        highlightId: "h-fwd-23q22-2",
        reasonChips: [
          {
            id: "rc-23q22-f2",
            label: { "zh-HK": "圓內接四邊形外角 (∠TUW = ∠RST)", en: "ext. ∠, cyclic quad. (= 98°)" },
            highlightId: "h-fwd-23q22-2",
            derivedOverlay: {
              angles: [
                { vertex: "U", arm1: "T", arm2: "W", tone: "derived", radius: 26, label: "98°", labelOffset: [10, -2] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "對角互補求 $\\angle STU$ 與等腰底角 $\\angle TSU$", en: "Find opposite $\\angle STU$ & base $\\angle TSU$" },
        latex: [
          "\\angle STU = 180^{\\circ} - 50^{\\circ} = 130^{\\circ}\\quad (\\text{對角互補})",
          "\\angle TSU = \\dfrac{180^{\\circ} - 130^{\\circ}}{2} = 25^{\\circ}\\quad (ST=TU)",
        ],
        explanation: {
          "zh-HK": "圓內接四邊形對角互補得出頂角 $\\angle STU=130^{\\circ}$，再由 $ST=TU$ 得底角 $25^{\\circ}$。",
          en: "Opposite angles of cyclic $RSTU$ give $\\angle STU=130^{\\circ}$, so $ST=TU$ yields base angle $\\angle TSU=25^{\\circ}$.",
        },
        highlightId: "h-fwd-23q22-3",
        reasonChips: [
          {
            id: "rc-23q22-f3a",
            label: { "zh-HK": "圓內接四邊形對角 (∠STU = 130°)", en: "opp. ∠s, cyclic quad. (130°)" },
            highlightId: "h-fwd-23q22-3",
            derivedOverlay: {
              angles: [
                { vertex: "T", arm1: "S", arm2: "U", tone: "derived", radius: 18, label: "130°", labelOffset: [-2, 4] },
              ],
            },
          },
          {
            id: "rc-23q22-f3b",
            label: { "zh-HK": "等腰底角 (∠TSU = 25°)", en: "base ∠s, isos. △STU (25°)" },
            highlightId: "h-fwd-23q22-3",
            derivedOverlay: {
              angles: [
                { vertex: "S", arm1: "T", arm2: "U", tone: "derived", radius: 56, label: "25°", labelOffset: [0, -10] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "相減得出所求角 $\\angle RSU$", en: "Subtract to find $\\angle RSU$" },
        latex: "\\angle RSU = \\angle RST - \\angle TSU = 98^{\\circ} - 25^{\\circ} = 73^{\\circ}\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "整隻 $\\angle RST = 98^{\\circ}$ 減去右上半隻底角 $\\angle TSU = 25^{\\circ}$，得 $\\angle RSU = 73^{\\circ}$。",
          en: "Subtracting $\\angle TSU=25^{\\circ}$ from $\\angle RST=98^{\\circ}$ gives $\\angle RSU=73^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-23q22-4",
        reasonChips: [
          {
            id: "rc-23q22-f4",
            label: { "zh-HK": "角度相減 (98° − 25° = 73°)", en: "Subtract angles (98° − 25°)" },
            highlightId: "h-fwd-23q22-4",
            derivedOverlay: {
              angles: [
                { vertex: "S", arm1: "U", arm2: "R", tone: "target", radius: 24, label: "73°", labelOffset: [-10, -4] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "面對有兩條交錯外延線且沒直接給出內角的圓內接四邊形，大膽設一隻內角為 $x$，外角方程在兩行內就會消出 $x$。",
      en: "When both given angles lie on outer intersections outside a cyclic quadrilateral, let one interior corner be $x$: exterior angles close a 1-variable equation in two steps.",
    },
    commonTrap: {
      "zh-HK": "忘記「圓內接四邊形外角 = 內對角」而用錯對角互補，或求完 $x=50^{\\circ}$ 後忘記從 $98^{\\circ}$ 減走底角 $25^{\\circ}$。",
      en: "Mixing up interior opposite angles vs supplementary angles, or forgetting to subtract $25^{\\circ}$ from $98^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "把底角當成 $33^{\\circ}$ 再減，或誤減多一個數得出 $65^{\\circ}$。", en: "Uses wrong base angle ($65^{\\circ}$)." },
        check: { "zh-HK": "$\\angle STU = 130^{\\circ}$ 的等腰底角是 $25^{\\circ}$，所以 $98^{\\circ} - 25^{\\circ} = 73^{\\circ}$。", en: "Base angle of $130^{\\circ}$ apex is $25^{\\circ}$, giving $98^{\\circ} - 25^{\\circ} = 73^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$98^{\\circ} - 25^{\\circ} = 73^{\\circ}$。", en: "Correct: $98^{\\circ} - 25^{\\circ} = 73^{\\circ}$." },
        check: { "zh-HK": "方程求得 $x=50^{\\circ} \\implies 98^{\\circ} - 25^{\\circ} = 73^{\\circ}$。", en: "Solving $x=50^{\\circ}$ checks all triangles cleanly." },
      },
      {
        choice: "C",
        why: { "zh-HK": "將 $48^{\\circ} + 32^{\\circ}$ 直接相加當成 $80^{\\circ}$。", en: "Simply adds $48^{\\circ} + 32^{\\circ} = 80^{\\circ}$." },
        check: { "zh-HK": "$80^{\\circ}$ 其實等於 $180^{\\circ} - 2x$，而非目標角。", en: "$48^{\\circ}+32^{\\circ}$ is part of the equation, not $\\angle RSU$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "停在 $\\angle RUT = 180^{\\circ} - 98^{\\circ} = 82^{\\circ}$ 當成所求角。", en: "Stops at $\\angle RUT = 82^{\\circ}$." },
        check: { "zh-HK": "$82^{\\circ}$ 是頂點 $U$ 的四邊形內角，所求是底角旁的 $\\angle RSU = 73^{\\circ}$。", en: "$82^{\\circ}$ is $\\angle RUT$, whereas $\\angle RSU = 73^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle RSU$", en: "Target: $\\angle RSU$" },
        segments: [
          { a: "S", b: "R", tone: "target" },
          { a: "S", b: "U", tone: "target" },
        ],
        angles: [
          { vertex: "S", arm1: "U", arm2: "R", tone: "target", radius: 24, label: "?", labelOffset: [-10, -4] },
        ],
      },
      "h-b-split-s": {
        id: "h-b-split-s",
        caption: { "zh-HK": "所求目標：$\\angle RSU = \\angle RST - \\angle TSU$", en: "Target split: $\\angle RSU = \\angle RST - \\angle TSU$" },
        segments: [
          { a: "S", b: "R", tone: "target" },
          { a: "S", b: "U", tone: "target" },
        ],
        angles: [
          { vertex: "S", arm1: "U", arm2: "R", tone: "target", radius: 24, label: "?", labelOffset: [-10, -4] },
          { vertex: "S", arm1: "T", arm2: "U", tone: "secondary", radius: 52, label: "∠TSU", labelOffset: [0, -10] },
        ],
      },
      "h-given-equal": {
        id: "h-given-equal",
        caption: { "zh-HK": "題幹直接資料：等腰邊 $ST = TU$", en: "Direct stem data: $ST = TU$" },
        segments: [
          { a: "S", b: "T", tone: "primary", tickCount: 1 },
          { a: "T", b: "U", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-rws": {
        id: "h-given-rws",
        caption: { "zh-HK": "題幹直接資料：$\\angle RWS = 32^{\\circ}$", en: "Direct stem data: $\\angle RWS = 32^{\\circ}$" },
        segments: [
          { a: "W", b: "R", tone: "primary" },
          { a: "W", b: "S", tone: "primary" },
        ],
        angles: [{ vertex: "W", arm1: "R", arm2: "S", tone: "primary", radius: 66, label: "32°", labelOffset: [-4, 16] }],
      },
      "h-given-rvu": {
        id: "h-given-rvu",
        caption: { "zh-HK": "題幹直接資料：$\\angle RVU = 48^{\\circ}$", en: "Direct stem data: $\\angle RVU = 48^{\\circ}$" },
        segments: [
          { a: "V", b: "U", tone: "primary" },
          { a: "V", b: "R", tone: "primary" },
        ],
        angles: [{ vertex: "V", arm1: "U", arm2: "R", tone: "primary", radius: 42, label: "48°", labelOffset: [-12, -2] }],
      },
      "h-t-ext": {
        id: "h-t-ext",
        caption: { "zh-HK": "設 $\\angle SRU = x$，由 $\\triangle RUV$ 外角接通 $\\triangle RSW$", en: "Let $\\angle SRU = x$: bridge $\\triangle RUV$ exterior angle into $\\triangle RSW$" },
        polygons: [
          { points: ["R", "S", "W"], tone: "secondary", dashed: true },
          { points: ["R", "U", "V"], tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "x", labelOffset: [8, -2] },
          { vertex: "U", arm1: "T", arm2: "W", tone: "derived", radius: 26, label: "x+48°", labelOffset: [16, -2] },
          { vertex: "W", arm1: "R", arm2: "S", tone: "secondary", radius: 66, label: "32°", labelOffset: [-4, 16] },
          { vertex: "V", arm1: "U", arm2: "R", tone: "secondary", radius: 42, label: "48°", labelOffset: [-12, -2] },
        ],
      },
      "h-t-cyclic": {
        id: "h-t-cyclic",
        caption: { "zh-HK": "圓內接四邊形 $RSTU$：$ST=TU$ 配外角 $\\angle RST = \\angle TUW$ 及對角互補 $\\angle STU$", en: "Cyclic $RSTU$ ($ST=TU$): $\\angle RST = \\angle TUW$ and $\\angle STU + \\angle SRU = 180^{\\circ}$" },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "derived" }],
        segments: [
          { a: "S", b: "T", tone: "secondary", tickCount: 1 },
          { a: "T", b: "U", tone: "secondary", tickCount: 1 },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "secondary", radius: 34, label: "∠SRU", labelOffset: [12, -2] },
          { vertex: "T", arm1: "S", arm2: "U", tone: "derived", radius: 22, label: "∠STU", labelOffset: [-12, 4] },
          { vertex: "U", arm1: "T", arm2: "W", tone: "secondary", radius: 26, label: "∠TUW", labelOffset: [12, -2] },
        ],
      },
      "h-fwd-23q22-1": {
        id: "h-fwd-23q22-1",
        caption: { "zh-HK": "$\\triangle RSW$ 方程解出 $\\angle SRU = 50^{\\circ}$", en: "$\\triangle RSW$ solves $\\angle SRU = 50^{\\circ}$" },
        polygons: [{ points: ["R", "S", "W"], tone: "derived" }],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "50°", labelOffset: [8, -2] },
          { vertex: "W", arm1: "R", arm2: "S", tone: "secondary", radius: 66, label: "32°", labelOffset: [-4, 16] },
          { vertex: "V", arm1: "U", arm2: "R", tone: "secondary", radius: 42, label: "48°", labelOffset: [-12, -2] },
        ],
      },
      "h-fwd-23q22-2": {
        id: "h-fwd-23q22-2",
        caption: { "zh-HK": "外角與內對角同為 $50^{\\circ} + 48^{\\circ} = 98^{\\circ}$", en: "Exterior angle & $\\angle RST$ both equal $98^{\\circ}$" },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "secondary", dashed: true }],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "secondary", radius: 34, label: "50°", labelOffset: [8, -2] },
          { vertex: "V", arm1: "U", arm2: "R", tone: "secondary", radius: 42, label: "48°", labelOffset: [-12, -2] },
          { vertex: "U", arm1: "T", arm2: "W", tone: "derived", radius: 26, label: "98°", labelOffset: [10, -2] },
        ],
      },
      "h-fwd-23q22-3": {
        id: "h-fwd-23q22-3",
        caption: { "zh-HK": "對角互補得 $130^{\\circ}$，等腰 $\\triangle STU$ 底角 $25^{\\circ}$", en: "Opposite angle $130^{\\circ}$ yields base angle $25^{\\circ}$" },
        polygons: [{ points: ["S", "T", "U"], tone: "derived" }],
        angles: [
          { vertex: "T", arm1: "S", arm2: "U", tone: "derived", radius: 18, label: "130°", labelOffset: [-2, 4] },
          { vertex: "S", arm1: "T", arm2: "U", tone: "derived", radius: 56, label: "25°", labelOffset: [0, -10] },
        ],
      },
      "h-fwd-23q22-4": {
        id: "h-fwd-23q22-4",
        caption: { "zh-HK": "$98^{\\circ} - 25^{\\circ} = 73^{\\circ}$", en: "$98^{\\circ} - 25^{\\circ} = 73^{\\circ}$" },
        angles: [
          { vertex: "S", arm1: "T", arm2: "U", tone: "secondary", radius: 56, label: "25°", labelOffset: [0, -10] },
          { vertex: "S", arm1: "U", arm2: "R", tone: "target", radius: 24, label: "73°", labelOffset: [-10, -4] },
        ],
      },
    },
  },
  {
    id: "dse-2023-p2-q17",
    questionId: "dse-2023-p2-q17",
    wave: 2,
    topicIds: ["jr-23", "jr-19"],
    badge: {
      "zh-HK": "Wave 2 · 平行四邊形與沙漏面積比例（Section A）",
      en: "Wave 2 · Parallelogram & Hourglass Areas (Section A)",
    },
    title: {
      "zh-HK": "2023 P2 Q17 · 平行四邊形對角線切出半數面積 $90$：一條比例方程算出沙漏面積",
      en: "2023 P2 Q17 · Diagonal Halves Area (90): Proportional Equation via Hourglass",
    },
    topicTag: {
      "zh-HK": "jr-23 / jr-19 相似與全等 · 平行四邊形與同高三角形面積比",
      en: "jr-23 / jr-19 Area & Similarity · Proportional Triangle Splitting",
    },
    summary: {
      "zh-HK":
        "對角線 $PR$ 平分平行四邊形，使上右兩半面積同樣等於 $32+58=90\\text{ cm}^2$。利用沙漏相似 $\\triangle PXY \\sim \\triangle RSY$ 把線段比兩頭貫通到左下角 $\\triangle PSY$，設其面積為 $m$ 列比例方程 $\\frac{32}{m}=\\frac{m}{90-m}$，解出 $m=40$ 即得目標面積 $50\\text{ cm}^2$。",
      en: "Diagonal $PR$ splits $PQRS$ into two $90\\text{ cm}^2$ halves ($32+58$). Hourglass similarity gives $XY/SY = PY/RY$, so shared-height triangles yield $\\frac{32}{m} = \\frac{m}{90-m}$ for $m = \\mathrm{Area}(\\triangle PSY) = 40$, leaving $\\mathrm{Area}(\\triangle RSY) = 50\\text{ cm}^2$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$PQRS$ 為一平行四邊形", en: "$PQRS$ is a parallelogram" },
        translationId: "t-pgram",
      },
      { text: { "zh-HK": "。令 $X$ 為位於 $PQ$ 上的一點。把 ", en: ". Let $X$ be a point lying on $PQ$. Denote the point of intersection of " } },
      {
        text: { "zh-HK": "$PR$ 與 $SX$ 的交點記為 $Y$", en: "$PR$ and $SX$ by $Y$" },
        translationId: "t-hourglass",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\triangle PXY$ 的面積及四邊形 $QRYX$ 的面積分別為 $32\\,\\text{cm}^2$ 及 $58\\,\\text{cm}^2$", en: "the area of $\\triangle PXY$ and the area of the quadrilateral $QRYX$ are $32\\,\\text{cm}^2$ and $58\\,\\text{cm}^2$ respectively" },
        translationId: "t-half",
      },
      { text: { "zh-HK": "，則", en: ", then " } },
      {
        text: { "zh-HK": "$\\triangle RSY$ 的面積為", en: "the area of $\\triangle RSY$ is" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q17-23-pgram",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行標記", en: "Parallelogram" },
        stemFact: { "zh-HK": "$PQRS$ 為平行四邊形", en: "$PQRS$ is a parallelogram" },
        markNote: {
          "zh-HK": "標出對邊 $PQ \\parallel SR$（單箭號）與 $PS \\parallel QR$（雙箭號）",
          en: "Mark parallel pairs $PQ \\parallel SR$ and $PS \\parallel QR$",
        },
        highlightId: "h-given-pgram",
        persistentOverlay: {
          segments: [
            { a: "P", b: "Q", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "S", b: "R", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "P", b: "S", tone: "primary", parallelCount: 2, strokeHidden: true },
            { a: "Q", b: "R", tone: "primary", parallelCount: 2, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q17-23-pxy",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle PXY) = 32\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle PXY) = 32\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在底部 $\\triangle PXY$ 內標上藍色 $32\\text{ cm}^2$",
          en: "Label blue $32\\text{ cm}^2$ inside $\\triangle PXY$",
        },
        highlightId: "h-given-pxy",
        persistentOverlay: {
          polygons: [
            { points: ["P", "X", "Y"], tone: "primary", strokeHidden: true, fillHidden: true, label: "32 cm²", labelOffset: [4, 6] },
          ],
        },
      },
      {
        id: "dm-q17-23-qryx",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(QRYX) = 58\\text{ cm}^2$", en: "$\\mathrm{Area}(QRYX) = 58\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在右側四邊形 $QRYX$ 內標上藍色 $58\\text{ cm}^2$",
          en: "Label blue $58\\text{ cm}^2$ inside quadrilateral $QRYX$",
        },
        highlightId: "h-given-qryx",
        persistentOverlay: {
          polygons: [
            { points: ["Q", "R", "Y", "X"], tone: "primary", strokeHidden: true, fillHidden: true, label: "58 cm²", labelOffset: [16, 12] },
          ],
        },
      },
      {
        id: "dm-q17-23-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(\\triangle RSY)$", en: "Find $\\mathrm{Area}(\\triangle RSY)$" },
        markNote: {
          "zh-HK": "在上方 $\\triangle RSY$ 標上紅色「?」",
          en: "Mark target '?' inside $\\triangle RSY$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["R", "S", "Y"], tone: "target", strokeHidden: true, fillHidden: true, label: "?" },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-half",
        cue: {
          "zh-HK": "$\\triangle PXY = 32\\text{ cm}^2$ 及 四邊形 $QRYX = 58\\text{ cm}^2$",
          en: "$\\mathrm{Area}(\\triangle PXY) = 32\\text{ cm}^2$ and $\\mathrm{Area}(QRYX) = 58\\text{ cm}^2$",
        },
        translation: {
          "zh-HK": "這兩塊面積加起來正好拼滿對角線 $PR$ 的整個右下半邊 $\\triangle PQR$（$= 90\\text{ cm}^2$）！因為平行四邊形對角線對半平分面積，上面 $\\triangle PSR$ 面積也一定等於 $90\\text{ cm}^2$！",
          en: "Adding $32 + 58 = 90\\text{ cm}^2$ gives the entire lower half $\\triangle PQR$! By symmetry along diagonal $PR$, upper half $\\triangle PSR$ is also $90\\text{ cm}^2$!",
        },
        figureAction: {
          "zh-HK": "看出對角線 $PR$ 平分面積，上方兩塊合共 $= 32 + 58$",
          en: "See diagonal $PR$ splitting $PQRS$ into two equal halves",
        },
        highlightId: "h-t-half",
        reasonChips: [
          {
            id: "rc-23q17-t1",
            label: { "zh-HK": "對角線平分平行四邊形", en: "Diagonal halves area (△PSR = △PQR)" },
            highlightId: "h-t-half",
          },
        ],
      },
      {
        id: "t-pgram",
        cue: {
          "zh-HK": "$PQRS$ 為平行四邊形（$PX \\parallel RS$）",
          en: "$PQRS$ is a parallelogram ($PX \\parallel RS$)",
        },
        translation: {
          "zh-HK": "上下平行線對著交點 $Y$，立刻出標準「沙漏相似」：$\\triangle PXY \\sim \\triangle RSY$（AAA），代表左右段比等於上下段比 $XY:SY = PY:RY$！",
          en: "Parallel bases $PX \\parallel RS$ crossing at $Y$ produce hourglass similarity $\\triangle PXY \\sim \\triangle RSY$ (AAA), linking $XY:SY = PY:RY$!",
        },
        figureAction: {
          "zh-HK": "對比沙漏狀的 $\\triangle PXY$ 與 $\\triangle RSY$（兩條交叉直線與等比例邊）",
          en: "Highlight hourglass $\\triangle PXY \\sim \\triangle RSY$",
        },
        highlightId: "h-t-hourglass",
        reasonChips: [
          {
            id: "rc-23q17-t2",
            label: { "zh-HK": "沙漏相似 (△PXY ~ △RSY)", en: "Hourglass △PXY ~ △RSY" },
            highlightId: "h-t-hourglass",
          },
        ],
      },
      {
        id: "t-hourglass",
        cue: {
          "zh-HK": "$PR$ 與 $SX$ 交叉於 $Y$，分出橋樑 $\\triangle PSY$",
          en: "$PR$ meets $SX$ at $Y$, adjacent to bridge $\\triangle PSY$",
        },
        translation: {
          "zh-HK": "左下角 $\\triangle PSY$ 是關鍵橋樑：它與 $\\triangle PXY$ 共頂點 $P$（面積比 $= XY:SY$），同時與 $\\triangle RSY$ 共頂點 $S$（面積比 $= PY:RY$）！兩邊比相等即出聯立比例方程！",
          en: "Bridge $\\triangle PSY$ shares vertex $P$ with $\\triangle PXY$ (base ratio $XY:SY$) AND shares vertex $S$ with $\\triangle RSY$ (base ratio $PY:RY$)—giving one quadratic proportion!",
        },
        figureAction: {
          "zh-HK": "盯緊橋樑 $\\triangle PSY$ 兩側的同高共線底（沿 $SX$ 與 $PR$）",
          en: "Spot shared-height ratio along $SX$ and $PR$ across bridge $\\triangle PSY$",
        },
        highlightId: "h-t-bridge",
        reasonChips: [
          {
            id: "rc-23q17-t3",
            label: { "zh-HK": "共頂點同高面積比", en: "Shared-vertex equal-height ratio" },
            highlightId: "h-t-bridge",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "23q17-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\mathrm{Area}(\\triangle RSY)$", en: "Goal: find Area($\\triangle RSY$)" },
        questionPrompt: {
          "zh-HK": "直接盯着 $\\triangle RSY$ 的話，只知道下面平行邊對應 $PX:RS$ 的相似三角形 $\\triangle PXY = 32$，但還不知邊長比。",
          en: "We have similar $\\triangle PXY = 32$, yet no side length ratio is given directly!",
        },
        move: {
          "zh-HK": "留意右半邊給齊 $32+58=90$，說明左上半邊 $\\triangle PSR$ 面積一樣是 $90$！我們把目標跟緊鄰的 $\\triangle PSY$ 綁定。",
          en: "Notice $\\mathrm{Area}(\\triangle PSR) = 32+58 = 90$: link target $\\triangle RSY$ with neighbour $\\triangle PSY$!",
        },
        needsLabel: {
          "zh-HK": "設 $\\mathrm{Area}(\\triangle PSY) = m$，表出 $\\mathrm{Area}(\\triangle RSY) = 90 - m$",
          en: "Let $\\mathrm{Area}(\\triangle PSY) = m$, so target $= 90 - m$",
        },
        highlightId: "h-t-half",
        reasonChips: [
          {
            id: "rc-23q17-l0",
            label: { "zh-HK": "對角線平分面積 (△PSR = 90)", en: "Diagonal splits area (△PSR = 90)" },
            highlightId: "h-t-half",
          },
        ],
      },
      {
        id: "23q17-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "找聯立關係：串連 $32$、$m$ 與 $90-m$", en: "Bridge: relate $32$, $m$, and $90-m$" },
        questionPrompt: {
          "zh-HK": "怎麼利用未知數 $m$ 搭出一條方程？看三塊相連三角形沿兩條對線的比例！",
          en: "How do the three triangles form an equation for $m$?",
        },
        move: {
          "zh-HK": "沿 $SX$ 同高比得 $\\frac{32}{m} = \\frac{XY}{SY}$；沿 $PR$ 同高比得 $\\frac{m}{90-m} = \\frac{PY}{RY}$！",
          en: "Along $SX$: $\\frac{32}{m} = \\frac{XY}{SY}$; along $PR$: $\\frac{m}{90-m} = \\frac{PY}{RY}$!",
        },
        needsLabel: {
          "zh-HK": "需要證明 $XY:SY = PY:RY$ 以把兩邊畫等號",
          en: "Need $XY:SY = PY:RY$ to equate both ratios",
        },
        highlightId: "h-t-bridge",
        reasonChips: [
          {
            id: "rc-23q17-l1",
            label: { "zh-HK": "兩組共頂點同高面積比", en: "Equal-height ratios on SX & PR" },
            highlightId: "h-t-bridge",
          },
        ],
      },
      {
        id: "23q17-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "沙漏收口：用 $PX \\parallel RS$ 畫出等號", en: "Close loop via $\\triangle PXY \\sim \\triangle RSY$" },
        questionPrompt: {
          "zh-HK": "為什麼 $XY:SY$ 必定等於 $PY:RY$？",
          en: "Why must $XY:SY = PY:RY$?",
        },
        move: {
          "zh-HK": "平行四邊形給出 $PQ \\parallel SR$，令沙漏 $\\triangle PXY \\sim \\triangle RSY$（AAA）！代入 $\\frac{32}{m} = \\frac{m}{90-m}$ 立刻解出 $m=40$，得答案 $50$！",
          en: "Parallel lines give $\\triangle PXY \\sim \\triangle RSY$ (AAA), equating $\\frac{32}{m} = \\frac{m}{90-m} \\implies m=40 \\implies \\triangle RSY=50$!",
        },
        highlightId: "h-t-hourglass",
        reasonChips: [
          {
            id: "rc-23q17-l2",
            label: { "zh-HK": "沙漏相似對應邊成比例", en: "corr. sides, similar △s" },
            highlightId: "h-t-hourglass",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由對角線平分平行四邊形得 $\\triangle PSR$", en: "Find $\\mathrm{Area}(\\triangle PSR)$ via diagonal" },
        latex: "\\mathrm{Area}(\\triangle PSR) = \\mathrm{Area}(\\triangle PQR) = 32 + 58 = 90\\text{ cm}^2",
        explanation: {
          "zh-HK": "對角線 $PR$ 把平行四邊形平分成面積相等的兩半，$\\triangle PSR$ 同為 $90\\text{ cm}^2$。",
          en: "Diagonal $PR$ halves $PQRS$, so $\\mathrm{Area}(\\triangle PSR) = 32 + 58 = 90\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-23q17-1",
        reasonChips: [
          {
            id: "rc-23q17-f1",
            label: { "zh-HK": "對角線平分面積 (△PSR = 90)", en: "Diagonal splits area (90 cm²)" },
            highlightId: "h-fwd-23q17-1",
            derivedOverlay: {
              polygons: [
                { points: ["P", "S", "R"], tone: "derived", strokeHidden: true, fillHidden: true, label: "△PSR = 90", labelOffset: [-100, -10] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "證沙漏相似並建立比例關係", en: "Show $\\triangle PXY \\sim \\triangle RSY$ (AAA)" },
        latex: [
          "\\triangle PXY \\sim \\triangle RSY\\quad (\\text{AAA},\\ PQ \\parallel SR)",
          "\\therefore \\dfrac{XY}{SY} = \\dfrac{PY}{RY}",
        ],
        explanation: {
          "zh-HK": "對頂角與內錯角相等得沙漏相似，對應邊比例打通兩條對線的比例。",
          en: "Alternate and vertical angles prove $\\triangle PXY \\sim \\triangle RSY$, linking $XY/SY = PY/RY$.",
        },
        highlightId: "h-fwd-23q17-2",
        reasonChips: [
          {
            id: "rc-23q17-f2",
            label: { "zh-HK": "沙漏相似 (AAA) 與對頂角", en: "Hourglass △s & vert. opp. ∠s" },
            highlightId: "h-fwd-23q17-2",
            derivedOverlay: {
              angles: [
                { vertex: "Y", arm1: "P", arm2: "X", tone: "derived", radius: 11 },
                { vertex: "Y", arm1: "R", arm2: "S", tone: "derived", radius: 11 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "設 $\\mathrm{Area}(\\triangle PSY) = m$ 列方程求解", en: "Let Area($\\triangle PSY$) $= m$ and solve" },
        latex: [
          "\\dfrac{32}{m} = \\dfrac{m}{90 - m} \\implies m^2 + 32m - 2880 = 0",
          "(m - 40)(m + 72) = 0 \\implies m = 40\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "合用同高三角形面積比方程，負根 $m=-72$ 捨去，得出橋樑面積 $40\\text{ cm}^2$。",
          en: "Solving $\\frac{32}{m} = \\frac{m}{90-m}$ and rejecting $m=-72$ gives $\\mathrm{Area}(\\triangle PSY) = 40\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-23q17-3",
        reasonChips: [
          {
            id: "rc-23q17-f3",
            label: { "zh-HK": "二次比例方程 (m = 40)", en: "Proportion equation (m = 40)" },
            highlightId: "h-fwd-23q17-3",
            derivedOverlay: {
              polygons: [
                { points: ["P", "S", "Y"], tone: "derived", strokeHidden: true, fillHidden: true, label: "40 cm²", labelOffset: [-6, 24] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "扣減求目標 $\\triangle RSY$ 面積", en: "Subtract from $90$ for $\\mathrm{Area}(\\triangle RSY)$" },
        latex: "\\mathrm{Area}(\\triangle RSY) = 90 - 40 = 50\\text{ cm}^2\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "從總半邊面積 $90$ 減去 $\\triangle PSY = 40$，立刻得到 $\\mathrm{Area}(\\triangle RSY) = 50\\text{ cm}^2$。",
          en: "Subtracting $40$ from $90$ yields $\\mathrm{Area}(\\triangle RSY) = 50\\text{ cm}^2$ (Option B).",
        },
        highlightId: "h-fwd-23q17-4",
        reasonChips: [
          {
            id: "rc-23q17-f4",
            label: { "zh-HK": "減去橋樑面積 (90 − 40 = 50)", en: "Subtract bridge (90 − 40)" },
            highlightId: "h-fwd-23q17-4",
            derivedOverlay: {
              polygons: [
                { points: ["R", "S", "Y"], tone: "target", strokeHidden: true, fillHidden: true, label: "50 cm²" },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "這是極經典的平行四邊形「對線分面積」題！沙漏比例必滿足 $\\mathrm{Area}(\\triangle PSY)^2 = \\mathrm{Area}(\\triangle PXY) \\times \\mathrm{Area}(\\triangle RSY)$，這題剛好是 $m = \\sqrt{32 \\times 50} = 40$！",
      en: "Classic parallelogram diagonal rule: shared-height area ratios equate $\\frac{\\mathrm{Area}(\\triangle PXY)}{\\mathrm{Area}(\\triangle PSY)} = \\frac{\\mathrm{Area}(\\triangle PSY)}{\\mathrm{Area}(\\triangle RSY)}$, giving geometric mean $m = \\sqrt{32 \\times 50} = 40$!",
    },
    commonTrap: {
      "zh-HK": "只算到中間橋樑 $\\triangle PSY = 40\\text{ cm}^2$ 便選了 A，或者把四邊形 $QRYX = 58$ 當成平行比例選了 C。",
      en: "Stopping at bridge area $m = 40$ (A) instead of subtracting $90 - 40 = 50$, or picking $58$ (C).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "解出橋樑 $\\mathrm{Area}(\\triangle PSY) = 40$ 就直接停步選了 $40$。", en: "Stops at bridge $\\mathrm{Area}(\\triangle PSY) = 40$." },
        check: { "zh-HK": "$40\\text{ cm}^2$ 是左下 $\\triangle PSY$，題目要求是頂部 $\\triangle RSY = 90 - 40 = 50$。", en: "$40$ is $\\triangle PSY$; subtract from $90$ to get $\\triangle RSY = 50$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$90 - 40 = 50\\text{ cm}^2$（此時相似比 $4:5$，$32:50 = 16:25$）。", en: "Correct: $50\\text{ cm}^2$ (checking ratio $32:50 = 16:25 = (4:5)^2$!)." },
        check: { "zh-HK": "驗算邊比 $4:5 \\implies 32/50 = (4/5)^2$，且 $40$ 為等比中項，完全吻合！", en: "Check $32/50 = (4/5)^2$ and $40/50 = 4/5$: 100% consistent." },
      },
      {
        choice: "C",
        why: { "zh-HK": "誤以為 $\\triangle RSY$ 與四邊形 $QRYX$ 等面積（$58\\text{ cm}^2$）。", en: "Assumes $\\mathrm{Area}(\\triangle RSY) = \\mathrm{Area}(QRYX) = 58$." },
        check: { "zh-HK": "$X$ 並非中點，所以兩側不等，須透過相似比例聯立計算。", en: "$X$ is not midpoint of $PQ$, so areas aren't symmetrical." },
      },
      {
        choice: "D",
        why: { "zh-HK": "直接取 $90 - 18$ 等錯算或猜倍數得出 $72\\text{ cm}^2$。", en: "Guesses multiple ($72\\text{ cm}^2$)." },
        check: { "zh-HK": "注意方程中另一負根數值是 $-72$，不要看錯正負號！", en: "Do not misread the rejected root $-72$ as $+72$!" },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\mathrm{Area}(\\triangle RSY)$", en: "Target: $\\mathrm{Area}(\\triangle RSY)$" },
        polygons: [{ points: ["R", "S", "Y"], tone: "target", label: "△RSY = ?" }],
      },
      "h-given-pgram": {
        id: "h-given-pgram",
        caption: { "zh-HK": "題幹直接資料：平行四邊形 $PQRS$", en: "Direct stem data: parallelogram $PQRS$" },
        segments: [
          { a: "P", b: "Q", tone: "primary", parallelCount: 1 },
          { a: "S", b: "R", tone: "primary", parallelCount: 1 },
          { a: "P", b: "S", tone: "primary", parallelCount: 2 },
          { a: "Q", b: "R", tone: "primary", parallelCount: 2 },
        ],
      },
      "h-given-pxy": {
        id: "h-given-pxy",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle PXY) = 32\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle PXY) = 32\\text{ cm}^2$" },
        polygons: [{ points: ["P", "X", "Y"], tone: "primary", label: "32 cm²", labelOffset: [4, 6] }],
      },
      "h-given-qryx": {
        id: "h-given-qryx",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(QRYX) = 58\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(QRYX) = 58\\text{ cm}^2$" },
        polygons: [{ points: ["Q", "R", "Y", "X"], tone: "primary", label: "58 cm²", labelOffset: [16, 12] }],
      },
      "h-t-half": {
        id: "h-t-half",
        caption: { "zh-HK": "對角線 $PR$ 平分平行四邊形：$\\mathrm{Area}(\\triangle PSR) = \\mathrm{Area}(\\triangle PQR)$", en: "Diagonal $PR$ halves area: $\\mathrm{Area}(\\triangle PSR) = \\mathrm{Area}(\\triangle PQR)$" },
        polygons: [
          { points: ["P", "S", "R"], tone: "derived", dashed: true, label: "△PSR", labelOffset: [-70, -10] },
          { points: ["P", "Q", "R"], tone: "secondary", dashed: true },
        ],
        segments: [{ a: "P", b: "R", tone: "derived" }],
      },
      "h-t-hourglass": {
        id: "h-t-hourglass",
        caption: { "zh-HK": "$PQ \\parallel SR$ 得出沙漏相似 $\\triangle PXY \\sim \\triangle RSY$（AAA）", en: "Hourglass similarity $\\triangle PXY \\sim \\triangle RSY$ (AAA)" },
        polygons: [
          { points: ["P", "X", "Y"], tone: "secondary", label: "32 cm²", labelOffset: [4, 6] },
          { points: ["R", "S", "Y"], tone: "derived" },
        ],
        angles: [
          { vertex: "Y", arm1: "P", arm2: "X", tone: "derived", radius: 11 },
          { vertex: "Y", arm1: "R", arm2: "S", tone: "derived", radius: 11 },
        ],
      },
      "h-t-bridge": {
        id: "h-t-bridge",
        caption: { "zh-HK": "橋樑 $\\triangle PSY$ 同時與兩邊同高，將比例 $XY:SY$ 與 $PY:RY$ 連成等式", en: "Bridge $\\triangle PSY$ connects ratios along both $SX$ and $PR$" },
        polygons: [
          { points: ["P", "S", "Y"], tone: "derived", label: "△PSY (橋樑)" },
          { points: ["P", "X", "Y"], tone: "secondary", dashed: true },
          { points: ["R", "S", "Y"], tone: "secondary", dashed: true },
        ],
      },
      "h-fwd-23q17-1": {
        id: "h-fwd-23q17-1",
        caption: { "zh-HK": "對角線平分平行四邊形：$\\mathrm{Area}(\\triangle PSR) = 32 + 58 = 90\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle PSR) = 90\\text{ cm}^2$" },
        polygons: [{ points: ["P", "S", "R"], tone: "derived", label: "△PSR = 90", labelOffset: [-100, -10] }],
      },
      "h-fwd-23q17-2": {
        id: "h-fwd-23q17-2",
        caption: { "zh-HK": "沙漏 $\\triangle PXY \\sim \\triangle RSY$（AAA）得出邊比相等 $XY/SY = PY/RY$", en: "Hourglass similarity gives $XY/SY = PY/RY$" },
        polygons: [
          { points: ["P", "X", "Y"], tone: "secondary", dashed: true },
          { points: ["R", "S", "Y"], tone: "derived", dashed: true },
        ],
        angles: [
          { vertex: "Y", arm1: "P", arm2: "X", tone: "derived", radius: 11 },
          { vertex: "Y", arm1: "R", arm2: "S", tone: "derived", radius: 11 },
        ],
      },
      "h-fwd-23q17-3": {
        id: "h-fwd-23q17-3",
        caption: { "zh-HK": "由 $\\frac{32}{m} = \\frac{m}{90-m}$ 解出 $\\mathrm{Area}(\\triangle PSY) = 40\\text{ cm}^2$", en: "Solving gives $\\mathrm{Area}(\\triangle PSY) = 40\\text{ cm}^2$" },
        polygons: [{ points: ["P", "S", "Y"], tone: "derived", label: "40 cm²", labelOffset: [-6, 24] }],
      },
      "h-fwd-23q17-4": {
        id: "h-fwd-23q17-4",
        caption: { "zh-HK": "$90 - 40 = 50\\text{ cm}^2$", en: "$90 - 40 = 50\\text{ cm}^2$" },
        polygons: [
          { points: ["P", "S", "Y"], tone: "secondary", dashed: true, label: "40 cm²", labelOffset: [-6, 24] },
          { points: ["R", "S", "Y"], tone: "target", label: "50 cm²" },
        ],
      },
    },
  },
  {
    id: "dse-2023-p2-q20",
    questionId: "dse-2023-p2-q20",
    wave: 2,
    topicIds: ["jr-20"],
    badge: {
      "zh-HK": "Wave 2 · 正多邊形內角與公共邊等腰（Section A）",
      en: "Wave 2 · Regular Polygons & Shared-Side Triangle (Section A)",
    },
    title: {
      "zh-HK": "2023 P2 Q20 · 繞點 $A$ 湊足 $360^{\\circ}$：公共邊把三隻正多邊形變成等腰 $\\triangle ABK$",
      en: "2023 P2 Q20 · Sum at Point A: Regular Polygon Sides Make Isosceles △ABK",
    },
    topicTag: {
      "zh-HK": "jr-20 多邊形 · 正多邊形內角與同頂角和",
      en: "jr-20 Polygons · Interior Angles & Angles at a Point",
    },
    summary: {
      "zh-HK":
        "沒有任何數字？三個正多邊形的邊數（$4, 5, 6$）就是全部密碼！它們共有相鄰邊 $AB = AD = AG = AK$，立即讓 $\\triangle ABK$ 變成等腰三角形；再圍繞共頂點 $A$ 湊齊 $90^{\\circ} + 108^{\\circ} + 120^{\\circ} + \\angle BAK = 360^{\\circ}$ 求頂角 $42^{\\circ}$，一算即得 $\\angle ABK = 69^{\\circ}$。",
      en: "No numbers are printed, yet the side counts $4, 5, 6$ unlock everything! Shared edges give $AB=AD=AG=AK$ (making $\\triangle ABK$ isosceles), while angles around point $A$ ($90^{\\circ}+108^{\\circ}+120^{\\circ}+\\angle BAK=360^{\\circ}$) give apex $42^{\\circ}$ and base angle $69^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中所示為", en: "The figure shows the " } },
      {
        text: { "zh-HK": "正方形 $ABCD$、正五邊形 $ADEFG$ 及正六邊形 $AGHIJK$", en: "square $ABCD$, the regular pentagon $ADEFG$ and the regular hexagon $AGHIJK$" },
        translationId: "t-polygons",
      },
      { text: { "zh-HK": "。求 ", en: ". Find " } },
      {
        text: { "zh-HK": "$\\angle ABK$", en: "$\\angle ABK$" },
        isTarget: true,
      },
      { text: { "zh-HK": "。", en: "." } },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-23-sq",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "正方形性質", en: "Square" },
        stemFact: { "zh-HK": "正方形 $ABCD$", en: "Square $ABCD$" },
        markNote: {
          "zh-HK": "在點 $A$ 標上正方形直角記號與等邊符號（$AB=AD$）",
          en: "Mark right angle and equal side ticks on square $ABCD$",
        },
        highlightId: "h-given-sq",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 14 },
          ],
          segments: [
            { a: "A", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "A", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q20-23-pent",
        kind: "equal",
        kindLabel: { "zh-HK": "正五邊形", en: "Pentagon" },
        stemFact: { "zh-HK": "正五邊形 $ADEFG$", en: "Regular pentagon $ADEFG$" },
        markNote: {
          "zh-HK": "在 $ADEFG$ 內部標註「正五邊形」並在共邊 $AG$ 標等邊符號",
          en: "Label pentagon $ADEFG$ and mark shared side $AG$",
        },
        highlightId: "h-given-pent",
        persistentOverlay: {
          polygons: [
            { points: ["A", "D", "E", "F", "G"], tone: "primary", strokeHidden: true, fillHidden: true, label: "正五邊形", labelOffset: [-6, 0] },
          ],
          segments: [
            { a: "A", b: "G", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q20-23-hex",
        kind: "equal",
        kindLabel: { "zh-HK": "正六邊形", en: "Hexagon" },
        stemFact: { "zh-HK": "正六邊形 $AGHIJK$", en: "Regular hexagon $AGHIJK$" },
        markNote: {
          "zh-HK": "在 $AGHIJK$ 內部標註「正六邊形」並在邊 $AK$ 傳遞等邊符號",
          en: "Label hexagon $AGHIJK$ and mark equal side $AK$",
        },
        highlightId: "h-given-hex",
        persistentOverlay: {
          polygons: [
            { points: ["A", "G", "H", "I", "J", "K"], tone: "primary", strokeHidden: true, fillHidden: true, label: "正六邊形", labelOffset: [6, 0] },
          ],
          segments: [
            { a: "A", b: "K", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q20-23-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ABK$", en: "Find $\\angle ABK$" },
        markNote: {
          "zh-HK": "在頂點 $B$ 下方標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at $B$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "K", tone: "target", radius: 22, label: "?", labelOffset: [2, -6] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-polygons",
        cue: {
          "zh-HK": "三個正多邊形（正方形、正五邊形、正六邊形）共用頂點 $A$ 與相鄰邊",
          en: "Square, regular pentagon, and regular hexagon share vertex $A$ and common sides",
        },
        translation: {
          "zh-HK": "正多邊形帶來雙重威力：(1) 共邊相連使 $AB = AD = AG = AK$，令右側 $\\triangle ABK$ 成等腰三角形；(2) 用內角公式 $(n-2)\\times 180^{\\circ} \\div n$ 立刻得到點 $A$ 旁邊三隻角，湊齊同頂角 $360^{\\circ}$ 即可！",
          en: "Regular polygons do double duty: (1) shared sides make $AB=AD=AG=AK$, so $\\triangle ABK$ is isosceles; (2) the interior-angle formula fills all three adjacent angles around $A$!",
        },
        figureAction: {
          "zh-HK": "順着等邊線段 $AB=AD=AG=AK$ 鎖定頂角在 $A$ 的等腰 $\\triangle ABK$",
          en: "Follow shared edges $AB=AD=AG=AK$ into isosceles $\\triangle ABK$",
        },
        highlightId: "h-t-poly",
        reasonChips: [
          {
            id: "rc-23q20-t1",
            label: { "zh-HK": "公共等邊與正多邊形內角", en: "Equal shared sides & interior ∠s" },
            highlightId: "h-t-poly",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "23q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle ABK$", en: "Goal: find $\\angle ABK$" },
        questionPrompt: {
          "zh-HK": "$\\angle ABK$ 坐落在右上斜向的 $\\triangle ABK$ 中；看起點邊是正方形的 $AB$、六邊形的 $AK$，兩邊竟一樣長嗎？",
          en: "$\\angle ABK$ lies inside $\\triangle ABK$ between side $AB$ of the square and $AK$ of the hexagon—are they equal?",
        },
        move: {
          "zh-HK": "沿公共邊接力傳遞：$AB = AD = AG = AK$，確認 $\\triangle ABK$ 是等腰三角形！只欠頂角 $\\angle BAK$。",
          en: "Follow shared sides $AB = AD = AG = AK$ to show $\\triangle ABK$ is isosceles, reducing target to apex $\\angle BAK$!",
        },
        needsLabel: {
          "zh-HK": "轉求頂角 $\\angle BAK$",
          en: "Shift goal to finding apex angle $\\angle BAK$",
        },
        highlightId: "h-b-isos",
        reasonChips: [
          {
            id: "rc-23q20-l0",
            label: { "zh-HK": "等腰底角 / base ∠s, isos. △ABK", en: "base ∠s, isos. △ABK" },
            highlightId: "h-b-isos",
          },
        ],
      },
      {
        id: "23q20-l1",
        layer: 1,
        kind: "given",
        targetExpr: { "zh-HK": "繞頂點 $A$ 湊齊 $360^{\\circ}$ 求 $\\angle BAK$", en: "Angles around $A$ give $\\angle BAK$" },
        questionPrompt: {
          "zh-HK": "頂點 $A$ 四周剛好被四隻角塞滿：正方形內角 $\\angle BAD$、正五邊形內角 $\\angle DAG$、正六邊形內角 $\\angle GAK$ 與目標頂角 $\\angle BAK$！",
          en: "Four angles completely surround vertex $A$: $\\angle BAD$ (square), $\\angle DAG$ (pentagon), $\\angle GAK$ (hexagon), and $\\angle BAK$!",
        },
        move: {
          "zh-HK": "用多邊形內角公式求出 $90^{\\circ}, 108^{\\circ}, 120^{\\circ}$，從 $360^{\\circ}$ 減掉得 $\\angle BAK = 42^{\\circ}$，再由 $(180^{\\circ}-42^{\\circ}) \\div 2$ 收尾得出 $69^{\\circ}$！",
          en: "Compute $90^{\\circ}, 108^{\\circ}, 120^{\\circ}$, subtract from $360^{\\circ}$ for $\\angle BAK = 42^{\\circ}$, then $(180^{\\circ}-42^{\\circ})/2 = 69^{\\circ}$!",
        },
        highlightId: "h-t-poly",
        reasonChips: [
          {
            id: "rc-23q20-l1",
            label: { "zh-HK": "同頂角 / ∠s at a pt. (360°)", en: "∠s at a pt. (360°)" },
            highlightId: "h-t-poly",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "求三正多邊形的內角", en: "Find interior angles of all three regular polygons" },
        latex: [
          "\\angle BAD = 90^{\\circ},\\quad \\angle DAG = \\dfrac{(5-2)\\times 180^{\\circ}}{5} = 108^{\\circ}",
          "\\angle GAK = \\dfrac{(6-2)\\times 180^{\\circ}}{6} = 120^{\\circ}",
        ],
        explanation: {
          "zh-HK": "利用正 $n$ 邊形內角公式 $(n-2)\\times 180^{\\circ}/n$，填好包圍點 $A$ 的三隻角。",
          en: "Apply $\\frac{(n-2)\\times 180^{\\circ}}{n}$ for $n=4, 5, 6$ to fill the three polygon corners around $A$.",
        },
        highlightId: "h-fwd-23q20-1",
        reasonChips: [
          {
            id: "rc-23q20-f1",
            label: { "zh-HK": "正多邊形內角公式", en: "Interior ∠ of regular polygons" },
            highlightId: "h-fwd-23q20-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 26, label: "90°", labelOffset: [-8, -8] },
                { vertex: "A", arm1: "D", arm2: "G", tone: "derived", radius: 28, label: "108°", labelOffset: [-14, 10] },
                { vertex: "A", arm1: "G", arm2: "K", tone: "derived", radius: 36, label: "120°", labelOffset: [16, 12] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由同頂角求頂角 $\\angle BAK$", en: "Find $\\angle BAK$ via angles at a point" },
        latex: "\\angle BAK = 360^{\\circ} - 90^{\\circ} - 108^{\\circ} - 120^{\\circ} = 42^{\\circ}",
        explanation: {
          "zh-HK": "圍繞頂點 $A$ 旋轉一圈總和為 $360^{\\circ}$，相減直接鎖定夾角 $\\angle BAK = 42^{\\circ}$。",
          en: "Angles around point $A$ sum to $360^{\\circ}$, yielding $\\angle BAK = 42^{\\circ}$.",
        },
        highlightId: "h-fwd-23q20-2",
        reasonChips: [
          {
            id: "rc-23q20-f2",
            label: { "zh-HK": "同頂角 / ∠s at a pt.", en: "∠s at a pt." },
            highlightId: "h-fwd-23q20-2",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "K", tone: "derived", radius: 28, label: "42°", labelOffset: [4, 8] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由公共邊等腰得出 $\\angle ABK$", en: "Conclude $\\angle ABK$ in isosceles $\\triangle ABK$" },
        latex: [
          "AB = AD = AG = AK\\quad (\\text{共邊等長})",
          "\\angle ABK = \\dfrac{180^{\\circ} - 42^{\\circ}}{2} = 69^{\\circ}\\quad (\\text{選 A})",
        ],
        explanation: {
          "zh-HK": "由 $AB = AK$ 得 $\\triangle ABK$ 等腰，把 $180^{\\circ} - 42^{\\circ}$ 平分兩底角即得 $69^{\\circ}$。",
          en: "Since $AB = AK$, $\\triangle ABK$ is isosceles with base angle $(180^{\\circ}-42^{\\circ})/2 = 69^{\\circ}$ (Option A).",
        },
        highlightId: "h-fwd-23q20-3",
        reasonChips: [
          {
            id: "rc-23q20-f3",
            label: { "zh-HK": "等腰底角 / base ∠s, isos. △ABK", en: "base ∠s, isos. △ABK" },
            highlightId: "h-fwd-23q20-3",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "K", tone: "target", radius: 22, label: "69°", labelOffset: [2, -6] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "見到多隻共邊連在一起的正多邊形，第一時間先追蹤「公共邊傳遞的等邊鏈」，再把圍著共頂點的各內角湊齊 $360^{\\circ}$。",
      en: "Whenever regular polygons are glued edge-to-edge at one vertex, trace the equal shared-side chain first and sum angles at that vertex to $360^{\\circ}$.",
    },
    commonTrap: {
      "zh-HK": "把正六邊形或正五邊形內角記錯（例如誤把 $108^{\\circ}$ 算成 $100^{\\circ}$ 或 $110^{\\circ}$），或在同頂角算出 $42^{\\circ}$ 後錯用正三角形當 $60^{\\circ}$ 減錯。",
      en: "Misremembering regular pentagon interior angle ($108^{\\circ}$) or hexagon ($120^{\\circ}$), causing apex $\\angle BAK$ to drift off $42^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "正確答案：$\\frac{180^{\\circ} - (360^{\\circ}-90^{\\circ}-108^{\\circ}-120^{\\circ})}{2} = 69^{\\circ}$。", en: "Correct: $\\frac{180^{\\circ} - 42^{\\circ}}{2} = 69^{\\circ}$." },
        check: { "zh-HK": "驗算同頂角 $90+108+120+42 = 360$，等腰兩底角 $69+69+42=180$。", en: "Verify $90+108+120+42=360$ and $69+69+42=180$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤以為內角間等於 $36^{\\circ}$ 得到 $(180^{\\circ}-36^{\\circ})/2 = 72^{\\circ}$。", en: "Uses $\\angle BAK = 36^{\\circ}$ to get $72^{\\circ}$." },
        check: { "zh-HK": "$360 - 90 - 108 - 120 = 42^{\\circ}$，不是正五邊形外角的一半 $36^{\\circ}$。", en: "$360-90-108-120=42^{\\circ}$, not $36^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "拼錯或手誤計算得到接近值 $74^{\\circ}$。", en: "Estimation or arithmetic slip ($74^{\\circ}$)." },
        check: { "zh-HK": "準確計算 $\\frac{138^{\\circ}}{2} = 69^{\\circ}$。", en: "Exact value is $138^{\\circ}/2 = 69^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤以為 $\\angle BAK = 30^{\\circ}$ 得到 $(180^{\\circ}-30^{\\circ})/2 = 75^{\\circ}$。", en: "Assumes $\\angle BAK = 30^{\\circ}$ ($75^{\\circ}$)." },
        check: { "zh-HK": "只有全算成 $330^{\\circ}$ 才會剩 $30^{\\circ}$；這裡是 $318^{\\circ}$ 剩 $42^{\\circ}$。", en: "$90+108+120 = 318^{\\circ}$, leaving $42^{\\circ}$, not $30^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ABK$（等腰 $\\triangle ABK$ 的底角）", en: "Target: base angle $\\angle ABK$" },
        segments: [
          { a: "B", b: "A", tone: "target" },
          { a: "B", b: "K", tone: "target" },
        ],
        angles: [{ vertex: "B", arm1: "A", arm2: "K", tone: "target", radius: 22, label: "?", labelOffset: [2, -6] }],
      },
      "h-given-sq": {
        id: "h-given-sq",
        caption: { "zh-HK": "題幹直接資料：正方形 $ABCD$（$\\angle BAD = 90^{\\circ}$ 且 $AB=AD$）", en: "Direct stem data: square $ABCD$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
        angles: [{ vertex: "A", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 14 }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-pent": {
        id: "h-given-pent",
        caption: { "zh-HK": "題幹直接資料：正五邊形 $ADEFG$（共邊 $AD = AG$）", en: "Direct stem data: regular pentagon $ADEFG$" },
        polygons: [{ points: ["A", "D", "E", "F", "G"], tone: "primary", label: "正五邊形", labelOffset: [-6, 0] }],
        segments: [{ a: "A", b: "G", tone: "primary", tickCount: 1 }],
      },
      "h-given-hex": {
        id: "h-given-hex",
        caption: { "zh-HK": "題幹直接資料：正六邊形 $AGHIJK$（共邊 $AG = AK$）", en: "Direct stem data: regular hexagon $AGHIJK$" },
        polygons: [{ points: ["A", "G", "H", "I", "J", "K"], tone: "primary", label: "正六邊形", labelOffset: [6, 0] }],
        segments: [{ a: "A", b: "K", tone: "primary", tickCount: 1 }],
      },
      "h-t-poly": {
        id: "h-t-poly",
        caption: { "zh-HK": "圍繞頂點 $A$ 四隻角總和 $= 360^{\\circ}$，且公共邊 $AB=AD=AG=AK$", en: "Angles at $A$ sum to $360^{\\circ}$ & shared edges $AB=AD=AG=AK$" },
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1 },
          { a: "A", b: "D", tone: "secondary", tickCount: 1 },
          { a: "A", b: "G", tone: "secondary", tickCount: 1 },
          { a: "A", b: "K", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 26, label: "∠BAD", labelOffset: [-10, -8] },
          { vertex: "A", arm1: "D", arm2: "G", tone: "secondary", radius: 28, label: "∠DAG", labelOffset: [-14, 10] },
          { vertex: "A", arm1: "G", arm2: "K", tone: "secondary", radius: 36, label: "∠GAK", labelOffset: [16, 12] },
          { vertex: "A", arm1: "B", arm2: "K", tone: "derived", radius: 28, label: "∠BAK", labelOffset: [4, 8] },
        ],
      },
      "h-b-isos": {
        id: "h-b-isos",
        caption: { "zh-HK": "等腰 $\\triangle ABK$（$AB = AK$）：只要找到頂角 $\\angle BAK$ 即得底角 $\\angle ABK$", en: "Isosceles $\\triangle ABK$ ($AB=AK$): apex $\\angle BAK$ unlocks $\\angle ABK$" },
        polygons: [{ points: ["A", "B", "K"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1 },
          { a: "A", b: "K", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "K", tone: "secondary", radius: 28, label: "∠BAK", labelOffset: [4, 8] },
          { vertex: "B", arm1: "A", arm2: "K", tone: "target", radius: 22, label: "∠ABK", labelOffset: [2, -6] },
        ],
      },
      "h-fwd-23q20-1": {
        id: "h-fwd-23q20-1",
        caption: { "zh-HK": "正 $n$ 邊形內角：$90^{\\circ},\\ 108^{\\circ},\\ 120^{\\circ}$", en: "Regular polygon interior angles: $90^{\\circ}, 108^{\\circ}, 120^{\\circ}$" },
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 26, label: "90°", labelOffset: [-8, -8] },
          { vertex: "A", arm1: "D", arm2: "G", tone: "derived", radius: 28, label: "108°", labelOffset: [-14, 10] },
          { vertex: "A", arm1: "G", arm2: "K", tone: "derived", radius: 36, label: "120°", labelOffset: [16, 12] },
        ],
      },
      "h-fwd-23q20-2": {
        id: "h-fwd-23q20-2",
        caption: { "zh-HK": "同頂角：$360^{\\circ} - 90^{\\circ} - 108^{\\circ} - 120^{\\circ} = 42^{\\circ}$", en: "Angles at a point: $\\angle BAK = 42^{\\circ}$" },
        polygons: [{ points: ["A", "B", "K"], tone: "secondary", dashed: true }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 26, label: "90°", labelOffset: [-8, -8] },
          { vertex: "A", arm1: "D", arm2: "G", tone: "secondary", radius: 28, label: "108°", labelOffset: [-14, 10] },
          { vertex: "A", arm1: "G", arm2: "K", tone: "secondary", radius: 36, label: "120°", labelOffset: [16, 12] },
          { vertex: "A", arm1: "B", arm2: "K", tone: "derived", radius: 28, label: "42°", labelOffset: [4, 8] },
        ],
      },
      "h-fwd-23q20-3": {
        id: "h-fwd-23q20-3",
        caption: { "zh-HK": "等腰 $\\triangle ABK$ 底角：$(180^{\\circ} - 42^{\\circ}) \\div 2 = 69^{\\circ}$", en: "Isosceles $\\triangle ABK$: $(180^{\\circ}-42^{\\circ})/2 = 69^{\\circ}$" },
        polygons: [{ points: ["A", "B", "K"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "secondary", tickCount: 1 },
          { a: "A", b: "K", tone: "secondary", tickCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "K", tone: "secondary", radius: 28, label: "42°", labelOffset: [4, 8] },
          { vertex: "B", arm1: "A", arm2: "K", tone: "target", radius: 22, label: "69°", labelOffset: [2, -6] },
        ],
      },
    },
  },
];
