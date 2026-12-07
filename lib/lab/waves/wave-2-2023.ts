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
      "zh-HK": "2023 P2 Q38 · 先看 $\\triangle PQV$ 外角：連弦 $PR$ 用切線等長與交錯弓形一步接通",
      en: "2023 P2 Q38 · Exterior Angle of △PQV: Join Chord PR to Link Tangents & Alternate Segment",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 切線性質與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · Tangents & Alternate Segment",
    },
    summary: {
      "zh-HK":
        "目標角 $\\angle PVQ$ 就在 $\\triangle PQV$ 內，已有一角 $\\angle QPV = \\angle QPT = 46^{\\circ}$，故外角 $\\angle PQR = 46^{\\circ} + \\angle PVQ$。連輔助弦 $PR$ 後，從外點 $S$ 出發的切線 $SP = SR$ 構成等腰 $\\triangle SPR$（底角 $73^{\\circ}$），再用交錯弓形的圓周角把 $73^{\\circ}$ 送到 $\\angle PQR$，一減即得 $\\angle PVQ = 73^{\\circ} - 46^{\\circ} = 27^{\\circ}$。",
      en: "Target $\\angle PVQ$ already sits in $\\triangle PQV$ with $\\angle QPV = \\angle QPT = 46^{\\circ}$, so exterior $\\angle PQR = 46^{\\circ} + \\angle PVQ$. Drawing chord $PR$ turns external tangents $SP = SR$ into isosceles $\\triangle SPR$ ($\\angle SPR = 73^{\\circ}$), alternate-segment theorem moves $73^{\\circ}$ to $\\angle PQR$, and subtracting gives $\\angle PVQ = 27^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$P$、$Q$ 及 $R$ 是位於一圓上的點", en: "$P$, $Q$ and $R$ are points lying on a circle" },
        translationId: "t-altseg",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$ST$、$TU$ 及 $SU$ 分別是該圓於 $P$、$Q$ 及 $R$ 的切線", en: "$ST$, $TU$ and $SU$ are the tangents to the circle at $P$, $Q$ and $R$ respectively" },
        translationId: "t-tangents",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$RQ$ 的延線與 $ST$ 的延線相交於點 $V$", en: "$RQ$ produced and $ST$ produced meet at the point $V$" },
        translationId: "t-produced",
      },
      { text: { "zh-HK": "。若 $\\angle PSR=34^{\\circ}$ 及 $\\angle QPT=46^{\\circ}$，則 ", en: ". If $\\angle PSR=34^{\\circ}$ and $\\angle QPT=46^{\\circ}$, then " } },
      {
        text: { "zh-HK": "$\\angle PVQ=$", en: "$\\angle PVQ=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q38-23-psr",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle PSR = 34^{\\circ}$", en: "$\\angle PSR = 34^{\\circ}$" },
        markNote: {
          "zh-HK": "在左側外點 $S$（切線 $SP$ 與 $SR$ 之間）標出藍色角扇與 $34^{\\circ}$",
          en: "Mark blue angle wedge and $34^{\\circ}$ between tangents $SP$ and $SR$ at $S$",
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
          "zh-HK": "在底切點 $P$ 右側（弦 $PQ$ 與直線 $SPTV$ 之間）標出藍色角扇與 $46^{\\circ}$",
          en: "Mark blue angle wedge and $46^{\\circ}$ between chord $PQ$ and tangent $PT$ at $P$",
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
          "zh-HK": "在右下延線交點 $V$ 標出紅色角扇與「?」，鎖定 $\\triangle PQV$ 內的目標角",
          en: "Mark target angle wedge and '?' at intersection $V$ inside $\\triangle PQV$",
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
          "zh-HK": "$ST, SU$ 分別於 $P, R$ 切圓，且 $\\angle PSR = 34^{\\circ}$（至於切線 $TU$ 與點 $U$ 沒有給角度）",
          en: "$ST, SU$ touch the circle at $P, R$ with $\\angle PSR = 34^{\\circ}$ (tangent $TU$ has no given angle)",
        },
        translation: {
          "zh-HK": "「同外點 $S$ 引出兩條切線」必有切線段等長：$SP = SR$！只要把兩切點 $P, R$ 連成弦，立刻得到頂角 $\\angle PSR = 34^{\\circ}$ 的等腰 $\\triangle SPR$，兩隻底角相等且可由內角和 $\\angle SPR = \\angle SRP = \\frac{180^{\\circ} - \\angle PSR}{2}$ 直接定出！（第三條切線 $TU$ 與點 $U$ 沒有給角，屬干擾線段，不必理會。）",
          en: "Tangents from the same external point $S$ must be equal: $SP = SR$! Joining contact points $P$ and $R$ creates isosceles $\\triangle SPR$ with apex $34^{\\circ}$, fixing equal base angles $\\angle SPR = \\angle SRP = \\frac{180^{\\circ}-\\angle PSR}{2}$! (Ignore distractor tangent $TU$.)",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $PR$，標出 $SP = SR$ 與等腰 $\\triangle SPR$ 的兩隻相等底角 $\\angle SPR = \\angle SRP$",
          en: "Draw chord $PR$, mark $SP = SR$, and note equal base angles $\\angle SPR = \\angle SRP$",
        },
        highlightId: "h-t-tangents",
        reasonChips: [
          {
            id: "rc-23q38-t1",
            label: { "zh-HK": "切線性質 (SP = SR → 等腰底角相等)", en: "Tangent prop. (SP = SR → equal base ∠s)" },
            highlightId: "h-t-tangents",
          },
        ],
      },
      {
        id: "t-altseg",
        cue: {
          "zh-HK": "圓上三點 $P, Q, R$ 與切線 $ST$（連弦 $PR$ 出交錯弓形的圓周角）",
          en: "Circle points $P, Q, R$ with tangent $ST$ (chord $PR$ unlocks alternate segment)",
        },
        translation: {
          "zh-HK": "切線 $SP$ 與輔助弦 $PR$ 夾住劣弧 $PR$，立刻觸發「交錯弓形的圓周角」：另一側對着同一段弧 $PR$ 的圓周角 $\\angle PQR$，必定等於切線與弦的夾角 $\\angle SPR$！這樣就把左側等腰三角形的底角直接送到右邊的頂點 $Q$！",
          en: "Tangent $SP$ and chord $PR$ enclose minor arc $PR$, triggering the alternate segment theorem: inscribed angle $\\angle PQR$ standing on the same arc $PR$ equals $\\angle SPR$—moving the left base angle straight to vertex $Q$!",
        },
        figureAction: {
          "zh-HK": "對比劣弧 $PR$ 所對的交錯弓形的圓周角：$\\angle PQR = \\angle SPR$",
          en: "Match alternate segment angles on minor arc $PR$: $\\angle PQR = \\angle SPR$",
        },
        highlightId: "h-t-altseg",
        reasonChips: [
          {
            id: "rc-23q38-t2",
            label: { "zh-HK": "交錯弓形的圓周角 (∠PQR = ∠SPR)", en: "∠ in alt. segment (∠PQR = ∠SPR)" },
            highlightId: "h-t-altseg",
          },
        ],
      },
      {
        id: "t-produced",
        cue: {
          "zh-HK": "$RQ$ 的延線與 $ST$ 的延線相交於點 $V$（配合 $\\angle QPT = 46^{\\circ}$）",
          en: "$RQ$ produced and $ST$ produced meet at $V$ (with $\\angle QPT = 46^{\\circ}$)",
        },
        translation: {
          "zh-HK": "「延線相交」告訴我們 $R-Q-V$ 與 $S-P-T-V$ 都是嚴格直線！因此原圖中底下的 $\\triangle PQV$ 就藏著兩條關鍵關係：(1) 共線得內角 $\\angle QPV = \\angle QPT = 46^{\\circ}$；(2) $\\angle PQR$ 正好是 $\\triangle PQV$ 在頂點 $Q$ 處的外角，即 $\\angle PQR = \\angle QPV + \\angle PVQ$！",
          en: "Collinear extensions $R-Q-V$ and $S-P-T-V$ hand us two facts in $\\triangle PQV$: (1) $\\angle QPV = \\angle QPT = 46^{\\circ}$, and (2) $\\angle PQR$ is the exterior angle at $Q$, so $\\angle PQR = \\angle QPV + \\angle PVQ$!",
        },
        figureAction: {
          "zh-HK": "框出原圖 $\\triangle PQV$，外角 $\\angle PQR$ 等於兩內對角 $46^{\\circ}$ 與「?」之和",
          en: "Focus on $\\triangle PQV$: exterior $\\angle PQR = 46^{\\circ} + ?$",
        },
        highlightId: "h-t-pqv-ext",
        reasonChips: [
          {
            id: "rc-23q38-t3",
            label: { "zh-HK": "△PQV 外角 (∠PQR = 46° + ∠PVQ)", en: "ext. ∠ of △PQV" },
            highlightId: "h-t-pqv-ext",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "23q38-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：在 $\\triangle PQV$ 中求 $\\angle PVQ$（先用外角關係）", en: "Goal: find $\\angle PVQ$ in $\\triangle PQV$ (via exterior angle)" },
        questionPrompt: {
          "zh-HK": "先直接看所求角 $\\angle PVQ$ 所在的 $\\triangle PQV$：由於 $S-P-T-V$ 共線，底角 $\\angle QPV = \\angle QPT = 46^{\\circ}$ 已經是已知數！還欠哪一個角就能用 $\\triangle PQV$ 算出 $\\angle PVQ$？",
          en: "Target $\\angle PVQ$ sits inside $\\triangle PQV$, where collinearity gives $\\angle QPV = \\angle QPT = 46^{\\circ}$. Which single angle outside $Q$ unlocks $\\angle PVQ$?",
        },
        move: {
          "zh-HK": "因為 $R-Q-V$ 是直線，圓周側的 $\\angle PQR$ 正好是 $\\triangle PQV$ 的外角！由三角形外角等於兩內對角之和得 $\\angle PQR = 46^{\\circ} + \\angle PVQ$（等價地也可先由鄰角 $\\angle PQV = 180^{\\circ} - \\angle PQR$ 用內角和），因此把目標轉化成求 $\\angle PQR$！",
          en: "Since $R-Q-V$ is straight, $\\angle PQR$ is the exterior angle of $\\triangle PQV$: $\\angle PQR = 46^{\\circ} + \\angle PVQ$ (equivalently $\\angle PQV = 180^{\\circ} - \\angle PQR$). Our goal reduces cleanly to finding $\\angle PQR$!",
        },
        needsLabel: {
          "zh-HK": "只需找出外角 $\\angle PQR$，一減 $46^{\\circ}$ 即得答案",
          en: "Shift goal to finding exterior angle $\\angle PQR$",
        },
        reasoning: {
          from: {
            "zh-HK": "△PQV 外角 ∠PQR 及共線已知角 ∠QPV = ∠QPT = 46°",
            en: "Exterior ∠PQR of △PQV & collinear given ∠QPV = 46°",
          },
          theorem: {
            "zh-HK": "三角形外角 (ext. ∠ of △)",
            en: "ext. ∠ of △PQV",
          },
          to: {
            "zh-HK": "∠PQR = ∠QPV + ∠PVQ（目標轉為求 ∠PQR）",
            en: "∠PQR = ∠QPV + ∠PVQ (reduce goal to ∠PQR)",
          },
        },
        highlightId: "h-b-23q38-l0",
        reasonChips: [
          {
            id: "rc-23q38-l0",
            label: { "zh-HK": "△PQV 外角 (目標轉為求 ∠PQR)", en: "ext. ∠ of △PQV (find ∠PQR)" },
            highlightId: "h-b-23q38-l0",
          },
        ],
      },
      {
        id: "23q38-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "連輔助弦 $PR$：用交錯弓形的圓周角將 $\\angle PQR$ 搬到 $\\angle SPR$", en: "Draw chord $PR$: transfer $\\angle PQR$ to $\\angle SPR$" },
        questionPrompt: {
          "zh-HK": "回頭看剛才轉化的 $\\angle PQR$：它的兩條邊在圓周上正好踏着切點 $P$ 與切點 $R$！如果把 $P$ 與 $R$ 連起來形成弦 $PR$，會出現哪條強大定理？",
          en: "The arms of $\\angle PQR$ end at tangent points $P$ and $R$! When we connect chord $PR$, which circle theorem bridges $Q$ back to $P$?",
        },
        move: {
          "zh-HK": "連輔助弦 $PR$！如此圓周角 $\\angle PQR$ 所對的是弧 $PR$，而切線 $SP$ 與弦 $PR$ 夾出的 $\\angle SPR$ 也包着同一段弧 $PR$——由「交錯弓形的圓周角」立刻得 $\\angle PQR = \\angle SPR$！這樣目標便成功搬進左側切線區域！",
          en: "Draw chord $PR$! Now $\\angle PQR$ stands on arc $PR$, while tangent $SP$ and chord $PR$ enclose that same arc $PR$—by 「angle in the alternate segment」, $\\angle PQR = \\angle SPR$, shifting our goal into tangent triangle $\\triangle SPR$!",
        },
        needsLabel: {
          "zh-HK": "把找 $\\angle PQR$ 轉移為在 $\\triangle SPR$ 中求 $\\angle SPR$",
          en: "Reduce finding $\\angle PQR$ to finding $\\angle SPR$",
        },
        reasoning: {
          from: {
            "zh-HK": "連輔助弦 PR，切線 SP 與弦 PR 夾角 ∠SPR",
            en: "Draw chord PR; tangent-chord angle ∠SPR",
          },
          theorem: {
            "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment)",
            en: "∠ in alt. segment",
          },
          to: {
            "zh-HK": "∠PQR = ∠SPR（將目標搬入 △SPR）",
            en: "∠PQR = ∠SPR (shift goal into △SPR)",
          },
        },
        highlightId: "h-b-23q38-l1",
        reasonChips: [
          {
            id: "rc-23q38-l1",
            label: { "zh-HK": "連 PR + 交錯弓形的圓周角", en: "Chord PR + ∠ in alt. segment" },
            highlightId: "h-b-23q38-l1",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "P", b: "R", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "23q38-l2",
        layer: 2,
        kind: "subgoal",
        targetExpr: { "zh-HK": "鎖定 $\\triangle SPR$：由切線性質得 $SP = SR$（等腰三角形）", en: "In $\\triangle SPR$: tangent lengths give $SP = SR$" },
        questionPrompt: {
          "zh-HK": "現在目標角 $\\angle SPR$ 位於 $\\triangle SPR$ 之中，而這個三角形只給了一隻頂角 $\\angle PSR = 34^{\\circ}$。還缺的條件藏在哪裡？",
          en: "Our goal $\\angle SPR$ sits inside $\\triangle SPR$, where only apex $\\angle PSR = 34^{\\circ}$ is given. What links sides $SP$ and $SR$?",
        },
        move: {
          "zh-HK": "因為 $SP$ 與 $SR$ 是從同一外點 $S$ 引到圓上的兩條切線段，由「切線性質」必有 $SP = SR$！所以 $\\triangle SPR$ 原來是以 $S$ 為頂點的等腰三角形，兩隻底角完全相等：$\\angle SPR = \\angle SRP$！",
          en: "Since $SP$ and $SR$ are tangents from the same external point $S$, tangent properties force $SP = SR$! Thus $\\triangle SPR$ is isosceles with equal base angles $\\angle SPR = \\angle SRP$!",
        },
        needsLabel: {
          "zh-HK": "已有兩底角相等與頂角 $34^{\\circ}$，只需用內角和算出 $\\angle SPR$",
          en: "With equal base angles and $34^{\\circ}$ apex, solve $\\angle SPR$",
        },
        reasoning: {
          from: {
            "zh-HK": "外點 S 引出兩切線 SP、SR 及頂角 ∠PSR = 34°",
            en: "Tangents SP, SR from external S & apex ∠PSR = 34°",
          },
          theorem: {
            "zh-HK": "切線性質 (tangent properties) 與等腰三角形底角",
            en: "Tangent properties (SP = SR) & base ∠s, isos. △",
          },
          to: {
            "zh-HK": "確認 △SPR 等腰（∠SPR = ∠SRP）",
            en: "Show △SPR is isosceles (∠SPR = ∠SRP)",
          },
        },
        highlightId: "h-b-23q38-l2",
        reasonChips: [
          {
            id: "rc-23q38-l2",
            label: { "zh-HK": "切線性質 (SP = SR → 等腰底角相等)", en: "Tangent prop. (SP = SR)" },
            highlightId: "h-b-23q38-l2",
          },
        ],
      },
      {
        id: "23q38-l3",
        layer: 3,
        kind: "given",
        targetExpr: { "zh-HK": "閉合求解：在等腰 $\\triangle SPR$ 用內角和鎖定底角 $\\angle SPR$", en: "Close chain: fix base angle $\\angle SPR$ in isosceles $\\triangle SPR$" },
        questionPrompt: {
          "zh-HK": "既然 $\\triangle SPR$ 是等腰三角形（$\\angle SPR = \\angle SRP$）且頂角 $\\angle PSR = 34^{\\circ}$ 已知，底角是多少？如何一路倒帶回 $\\angle PVQ$？",
          en: "In isosceles $\\triangle SPR$ with $\\angle PSR = 34^{\\circ}$, what is $\\angle SPR$ and how does it finish $\\angle PVQ$?",
        },
        move: {
          "zh-HK": "由三角形內角和列式 $2\\angle SPR + 34^{\\circ} = 180^{\\circ}$ 即可唯一解出底角 $\\angle SPR$；再經交錯弓形的圓周角送到 $\\angle PQR$，最後用 $\\triangle PQV$ 外角減去已知的 $46^{\\circ}$ 即得 $\\angle PVQ$，全條倒推鏈完滿閉合！",
          en: "Angle sum gives $2\\angle SPR + 34^{\\circ} = 180^{\\circ}$, uniquely fixing $\\angle SPR$. Alternate segment carries it to $\\angle PQR$, and subtracting given $46^{\\circ}$ in $\\triangle PQV$ finishes $\\angle PVQ$!",
        },
        reasoning: {
          from: {
            "zh-HK": "等腰 △SPR 兩底角相等且頂角 ∠PSR = 34°",
            en: "Isosceles △SPR with equal base ∠s & apex ∠PSR = 34°",
          },
          theorem: {
            "zh-HK": "三角形內角和 (∠ sum of △)",
            en: "∠ sum of △SPR",
          },
          to: {
            "zh-HK": "由 2∠SPR + 34° = 180° 定出 ∠SPR，閉合全鏈",
            en: "Fix ∠SPR via 2∠SPR + 34° = 180°, closing the chain",
          },
        },
        highlightId: "h-b-23q38-l3",
        reasonChips: [
          {
            id: "rc-23q38-l3",
            label: { "zh-HK": "等腰 △SPR 內角和鎖定 ∠SPR", en: "∠ sum of isos. △SPR locks ∠SPR" },
            highlightId: "h-b-23q38-l3",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助弦 $PR$，由切線性質證明 $\\triangle SPR$ 等腰", en: "Join $PR$ and prove $\\triangle SPR$ is isosceles" },
        latex: [
          "\\text{連輔助弦 } PR",
          "SP = SR \\quad (\\text{切線性質})",
          "\\therefore \\angle SPR = \\angle SRP \\quad (\\text{等腰 }\\triangle\\text{ 底角})",
        ],
        explanation: {
          "zh-HK": "連接圓周上兩切點 $P, R$ 構成 $\\triangle SPR$。因為 $SP$ 與 $SR$ 由同一外點 $S$ 引出且相切於圓，切線長度必相等，故 $\\triangle SPR$ 是等腰三角形，兩底角 $\\angle SPR = \\angle SRP$。",
          en: "Connect contact points $P$ and $R$ to form $\\triangle SPR$. Because $SP$ and $SR$ are tangents drawn from external point $S$, $SP = SR$, making $\\triangle SPR$ isosceles with $\\angle SPR = \\angle SRP$.",
        },
        highlightId: "h-fwd-23q38-1",
        reasonChips: [
          {
            id: "rc-23q38-f1",
            label: { "zh-HK": "切線性質 (SP = SR)", en: "Tangent properties (SP = SR)" },
            highlightId: "h-fwd-23q38-1",
            derivedOverlay: {
              segments: [
                { a: "S", b: "P", tone: "derived", tickCount: 1, strokeHidden: true },
                { a: "S", b: "R", tone: "derived", tickCount: 1, strokeHidden: true },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在等腰 $\\triangle SPR$ 由三角形內角和求 $\\angle SPR$", en: "Find $\\angle SPR$ via angle sum of $\\triangle SPR$" },
        latex: [
          "\\angle SPR + \\angle SRP + 34^{\\circ} = 180^{\\circ} \\quad (\\triangle\\text{ 內角和})",
          "2\\angle SPR = 146^{\\circ} \\implies \\angle SPR = 73^{\\circ}",
        ],
        explanation: {
          "zh-HK": "代入已知頂角 $\\angle PSR = 34^{\\circ}$ 與底角相等關係 $\\angle SPR = \\angle SRP$，從 $180^{\\circ}$ 減去 $34^{\\circ}$ 再除 $2$，算得切弦夾角 $\\angle SPR = 73^{\\circ}$。",
          en: "Using apex $\\angle PSR = 34^{\\circ}$ and equal base angles $\\angle SPR = \\angle SRP$, subtract $34^{\\circ}$ from $180^{\\circ}$ and divide by $2$ to obtain $\\angle SPR = 73^{\\circ}$.",
        },
        highlightId: "h-fwd-23q38-2",
        reasonChips: [
          {
            id: "rc-23q38-f2",
            label: { "zh-HK": "等腰底角與內角和 (∠SPR = 73°)", en: "Base ∠s & ∠ sum (73°)" },
            highlightId: "h-fwd-23q38-2",
            derivedOverlay: {
              angles: [
                { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 28, label: "73°", labelOffset: [-10, -8] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由交錯弓形的圓周角求 $\\angle PQR$", en: "Transfer $73^{\\circ}$ to $\\angle PQR$" },
        latex: "\\angle PQR = \\angle SPR = 73^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "切線 $SP$ 與弦 $PR$ 在切點 $P$ 夾成 $\\angle SPR = 73^{\\circ}$；另一側對着同一段弧 $PR$ 的圓周角正是 $\\angle PQR$，故由交錯弓形的圓周角得 $\\angle PQR = 73^{\\circ}$。",
          en: "Tangent $SP$ and chord $PR$ form $\\angle SPR = 73^{\\circ}$, so inscribed angle $\\angle PQR$ in the alternate segment (subtending arc $PR$) also equals $73^{\\circ}$.",
        },
        highlightId: "h-fwd-23q38-3",
        reasonChips: [
          {
            id: "rc-23q38-f3",
            label: { "zh-HK": "交錯弓形的圓周角 (∠PQR = 73°)", en: "∠ in alt. segment (∠PQR = 73°)" },
            highlightId: "h-fwd-23q38-3",
            derivedOverlay: {
              angles: [
                { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", radius: 30, label: "73°", labelOffset: [-8, -2] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle PQV$ 用三角形外角求 $\\angle PVQ$", en: "Subtract in $\\triangle PQV$ to find $\\angle PVQ$" },
        latex: [
          "\\angle QPV = \\angle QPT = 46^{\\circ} \\quad (P\\text{、}T\\text{、}V\\text{ 共線})",
          "\\angle PQR = \\angle QPV + \\angle PVQ \\quad (\\triangle PQV\\text{ 外角})",
          "\\angle PVQ = 73^{\\circ} - 46^{\\circ} = 27^{\\circ} \\quad (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "沿直線 $R-Q-V$，剛求出的 $\\angle PQR = 73^{\\circ}$ 是 $\\triangle PQV$ 的外角，等於兩內對角 $\\angle QPV = 46^{\\circ}$ 與 $\\angle PVQ$ 之和，故相減得 $\\angle PVQ = 27^{\\circ}$（選 C）。",
          en: "Along straight line $R-Q-V$, $\\angle PQR = 73^{\\circ}$ is the exterior angle of $\\triangle PQV$, equaling $\\angle QPV + \\angle PVQ = 46^{\\circ} + \\angle PVQ$, so $\\angle PVQ = 27^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-23q38-4",
        reasonChips: [
          {
            id: "rc-23q38-f4",
            label: { "zh-HK": "△PQV 外角相減 (73° − 46° = 27°)", en: "ext. ∠ of △PQV (27°)" },
            highlightId: "h-fwd-23q38-4",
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
      "zh-HK": "遇到同外點出發的兩條切線並給出夾角，連接兩切點弦 $PR$ 幾乎永遠是第一招：既製造出等腰三角形算出 $73^{\\circ}$，又同時打開交錯弓形的圓周角，把左邊角度送到目標三角形 $\\triangle PQV$ 的外角 $\\angle PQR$ 上！",
      en: "When two tangents share an external vertex with a given angle, draw chord $PR$ between the points of contact first: it unlocks an isosceles base angle ($73^{\\circ}$) AND sends it via alternate segment directly onto exterior $\\angle PQR$ of $\\triangle PQV$!",
    },
    commonTrap: {
      "zh-HK": "被沒有任何角度資料的第三條切線 $TU$ 與頂點 $U$ 分心繞遠路，或者忘記驗證交錯弓形的圓周角哪兩隻角對同一弧而錯配到 $\\angle PRQ$ 的算式卻沒畫清。",
      en: "Getting distracted by unused tangent $TU$ and point $U$, or halving $34^{\\circ}$ straight to $17^{\\circ}$ (Option A).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把 $34^{\\circ}$ 減半或誤以為 $\\angle PQR = 63^{\\circ}$ 等算錯底角得 $17^{\\circ}$。", en: "Halves $34^{\\circ}$ to get $17^{\\circ}$." },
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
        check: { "zh-HK": "先用切線等長得 $\\angle SPR = 73^{\\circ}$，再由交錯弓形的圓周角得 $\\angle PQR = 73^{\\circ}$，最後由 $\\triangle PQV$ 外角相減得 $27^{\\circ}$。", en: "Tangents ($73^{\\circ}$) → alternate segment ($\angle PQR = 73^{\\circ}$) → exterior angle ($73^{\\circ} - 46^{\\circ} = 27^{\\circ}$)." },
      },
      {
        choice: "D",
        why: { "zh-HK": "心算進退位出錯得出 $28^{\\circ}$。", en: "Arithmetic slip by $1^{\\circ}$ ($28^{\\circ}$)." },
        check: { "zh-HK": "驗算：$73 - 46 = 27$，個位 $13 - 6 = 7$。", en: "Check $73 - 46 = 27$." },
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
        caption: { "zh-HK": "連弦 $PR$：切線等長 $SP = SR$ 構成等腰 $\\triangle SPR$，兩底角均為 $73^{\\circ}$", en: "Draw $PR$: $SP = SR$ gives isosceles $\\triangle SPR$ with base angles $73^{\\circ}$" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "P", b: "R", tone: "auxiliary", dashed: true, label: "連 PR" },
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "S", arm1: "R", arm2: "P", tone: "secondary", radius: 48, label: "34°", labelOffset: [16, -4] },
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 28, label: "73°", labelOffset: [-10, -8] },
          { vertex: "R", arm1: "S", arm2: "P", tone: "derived", radius: 28, label: "73°", labelOffset: [-6, 10] },
        ],
      },
      "h-t-altseg": {
        id: "h-t-altseg",
        caption: { "zh-HK": "切線 $SP$ 與弦 $PR$ 夾劣弧 $PR$：交錯弓形的圓周角 $\\angle PQR = \\angle SPR = 73^{\\circ}$", en: "Alternate segment on arc $PR$: $\\angle PQR = \\angle SPR = 73^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "P", to: "R", tone: "secondary" }],
        segments: [
          { a: "S", b: "P", tone: "secondary" },
          { a: "P", b: "R", tone: "auxiliary", dashed: true },
          { a: "P", b: "Q", tone: "derived" },
          { a: "R", b: "Q", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "R", arm2: "S", tone: "secondary", doubleArc: true, radius: 28, label: "73°", labelOffset: [-10, -8] },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", doubleArc: true, radius: 30, label: "73°", labelOffset: [-8, -2] },
        ],
      },
      "h-t-pqv-ext": {
        id: "h-t-pqv-ext",
        caption: { "zh-HK": "在 $\\triangle PQV$ 中，沿直線 $R-Q-V$ 的外角 $\\angle PQR = 46^{\\circ} + \\angle PVQ$", en: "In $\\triangle PQV$, exterior $\\angle PQR = 46^{\\circ} + \\angle PVQ$" },
        polygons: [{ points: ["P", "Q", "V"], tone: "secondary", dashed: true }],
        segments: [
          { a: "R", b: "Q", tone: "derived" },
          { a: "Q", b: "V", tone: "secondary" },
          { a: "P", b: "V", tone: "secondary" },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", radius: 30, label: "∠PQR", labelOffset: [-16, -2] },
          { vertex: "P", arm1: "Q", arm2: "T", tone: "secondary", radius: 30, label: "46°", labelOffset: [10, -2] },
          { vertex: "V", arm1: "R", arm2: "S", tone: "target", radius: 54, label: "?", labelOffset: [-14, -4] },
        ],
      },
      "h-b-23q38-l0": {
        id: "h-b-23q38-l0",
        caption: { "zh-HK": "先看原圖 $\\triangle PQV$：外角 $\\angle PQR = 46^{\\circ} + \\angle PVQ$，只缺 $\\angle PQR$", en: "In $\\triangle PQV$, exterior $\\angle PQR = 46^{\\circ} + \\angle PVQ$: only $\\angle PQR$ is missing" },
        polygons: [{ points: ["P", "Q", "V"], tone: "secondary", dashed: true }],
        segments: [
          { a: "R", b: "Q", tone: "derived" },
          { a: "P", b: "Q", tone: "derived" },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", radius: 30, label: "∠PQR", labelOffset: [-16, -2] },
          { vertex: "P", arm1: "Q", arm2: "T", tone: "secondary", radius: 30, label: "46°", labelOffset: [10, -2] },
          { vertex: "V", arm1: "R", arm2: "S", tone: "target", radius: 54, label: "?", labelOffset: [-14, -4] },
        ],
      },
      "h-b-23q38-l1": {
        id: "h-b-23q38-l1",
        caption: { "zh-HK": "連輔助弦 $PR$：對同一段劣弧 $PR$ 出交錯弓形的圓周角 $\\angle PQR = \\angle SPR$", en: "Join chord $PR$: alternate segment on arc $PR$ gives $\\angle PQR = \\angle SPR$" },
        circleArcs: [{ centerId: "O", from: "P", to: "R", tone: "secondary" }],
        segments: [
          { a: "P", b: "R", tone: "auxiliary", dashed: true, label: "連 PR" },
          { a: "S", b: "P", tone: "derived" },
          { a: "P", b: "Q", tone: "secondary" },
          { a: "R", b: "Q", tone: "secondary" },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "R", tone: "secondary", doubleArc: true, radius: 30, label: "∠PQR", labelOffset: [-16, -2] },
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", doubleArc: true, radius: 28, label: "∠SPR", labelOffset: [-10, -8] },
        ],
      },
      "h-b-23q38-l2": {
        id: "h-b-23q38-l2",
        caption: { "zh-HK": "切線性質 $SP = SR$ 令 $\\triangle SPR$ 等腰，故 $\\angle SPR = \\angle SRP$", en: "Tangent property $SP = SR$ makes $\\triangle SPR$ isosceles" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "S", arm1: "R", arm2: "P", tone: "secondary", radius: 48, label: "34°", labelOffset: [16, -4] },
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", doubleArc: true, radius: 28, label: "∠SPR", labelOffset: [-10, -8] },
          { vertex: "R", arm1: "S", arm2: "P", tone: "derived", doubleArc: true, radius: 28, label: "∠SRP", labelOffset: [-6, 10] },
        ],
      },
      "h-b-23q38-l3": {
        id: "h-b-23q38-l3",
        caption: { "zh-HK": "在等腰 $\\triangle SPR$ 中：$(180^{\\circ} - 34^{\\circ}) \\div 2 = 73^{\\circ}$", en: "In isosceles $\\triangle SPR$: $(180^{\\circ} - 34^{\\circ}) / 2 = 73^{\\circ}$" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "S", arm1: "R", arm2: "P", tone: "secondary", radius: 48, label: "34°", labelOffset: [16, -4] },
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 28, label: "73°", labelOffset: [-10, -8] },
          { vertex: "R", arm1: "S", arm2: "P", tone: "derived", radius: 28, label: "73°", labelOffset: [-6, 10] },
        ],
      },
      "h-fwd-23q38-1": {
        id: "h-fwd-23q38-1",
        caption: { "zh-HK": "連輔助弦 $PR$，切線性質得 $SP = SR$（$\\triangle SPR$ 等腰）", en: "Draw $PR$; tangent properties give $SP = SR$ (isosceles $\\triangle SPR$)" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "S", arm1: "R", arm2: "P", tone: "secondary", radius: 48, label: "34°", labelOffset: [16, -4] },
        ],
      },
      "h-fwd-23q38-2": {
        id: "h-fwd-23q38-2",
        caption: { "zh-HK": "等腰 $\\triangle SPR$ 內角和：$\\angle SPR = \\angle SRP = 73^{\\circ}$", en: "Angle sum in isosceles $\\triangle SPR$: $\\angle SPR = 73^{\\circ}$" },
        polygons: [{ points: ["S", "P", "R"], tone: "derived" }],
        segments: [
          { a: "S", b: "P", tone: "derived", tickCount: 1 },
          { a: "S", b: "R", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "S", arm1: "R", arm2: "P", tone: "secondary", radius: 48, label: "34°", labelOffset: [16, -4] },
          { vertex: "P", arm1: "R", arm2: "S", tone: "derived", radius: 28, label: "73°", labelOffset: [-10, -8] },
          { vertex: "R", arm1: "S", arm2: "P", tone: "derived", radius: 28, label: "73°", labelOffset: [-6, 10] },
        ],
      },
      "h-fwd-23q38-3": {
        id: "h-fwd-23q38-3",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle PQR = \\angle SPR = 73^{\\circ}$", en: "Alternate segment: $\\angle PQR = \\angle SPR = 73^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "P", to: "R", tone: "secondary" }],
        segments: [
          { a: "S", b: "P", tone: "secondary" },
          { a: "P", b: "R", tone: "derived" },
          { a: "P", b: "Q", tone: "derived" },
          { a: "R", b: "Q", tone: "derived" },
        ],
        angles: [
          { vertex: "P", arm1: "R", arm2: "S", tone: "secondary", radius: 28, label: "73°", labelOffset: [-10, -8] },
          { vertex: "Q", arm1: "P", arm2: "R", tone: "derived", radius: 30, label: "73°", labelOffset: [-8, -2] },
        ],
      },
      "h-fwd-23q38-4": {
        id: "h-fwd-23q38-4",
        caption: { "zh-HK": "$\\triangle PQV$ 外角相減：$73^{\\circ} - 46^{\\circ} = 27^{\\circ}$", en: "Exterior angle in $\\triangle PQV$: $73^{\\circ} - 46^{\\circ} = 27^{\\circ}$" },
        polygons: [{ points: ["P", "Q", "V"], tone: "derived" }],
        segments: [
          { a: "R", b: "Q", tone: "secondary" },
          { a: "P", b: "V", tone: "secondary" },
        ],
        angles: [
          { vertex: "Q", arm1: "P", arm2: "R", tone: "secondary", radius: 30, label: "73°", labelOffset: [-8, -2] },
          { vertex: "P", arm1: "Q", arm2: "T", tone: "secondary", radius: 30, label: "46°", labelOffset: [10, -2] },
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
      "zh-HK": "2023 P2 Q22 · 設 $\\angle SRU = x$ 串通兩條外延線：外角與圓內接四邊形聯立求解",
      en: "2023 P2 Q22 · Let ∠SRU = x: Two Exterior Lines Unlock Cyclic Quad RSTU",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 圓內接四邊形與等腰三角形",
      en: "cp-11 Basic Properties of Circles · Cyclic Quadrilaterals",
    },
    summary: {
      "zh-HK":
        "兩個已知角都落在四邊形外的交點 $W$ 與 $V$，四邊形內沒有任何直接角度，所以從對角線劈角 $\\angle RSU = \\angle RST - \\angle TSU$ 出發，設公用底角 $\\angle SRU = x$：先在 $\\triangle RUV$ 出外角 $\\angle TUW = x + 48^{\\circ}$，靠圓內接四邊形外角送到 $\\angle RST = x + 48^{\\circ}$，放入 $\\triangle RSW$ 解出 $x = 50^{\\circ}$，回頭求出 $\\angle STU = 130^{\\circ}$、$\\angle TSU = 25^{\\circ}$ 與 $\\angle RSU = 73^{\\circ}$。",
      en: "Both given angles sit at exterior tips $W$ and $V$ with no interior angle given directly. Splitting $\\angle RSU = \\angle RST - \\angle TSU$ and letting $\\angle SRU = x$: exterior angle of $\\triangle RUV$ gives $\\angle TUW = x + 48^{\\circ}$, cyclic quad exterior angle moves it to $\\angle RST = x + 48^{\\circ}$, $\\triangle RSW$ solves $x = 50^{\\circ}$, yielding $\\angle STU = 130^{\\circ}$, $\\angle TSU = 25^{\\circ}$, and $\\angle RSU = 73^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中所示為", en: "The figure shows the " } },
      {
        text: { "zh-HK": "圓內接四邊形 $RSTU$", en: "cyclic quadrilateral $RSTU$" },
        translationId: "t-cyclic-opp",
      },
      { text: { "zh-HK": "，其中 ", en: ", where " } },
      {
        text: { "zh-HK": "$ST=TU$", en: "$ST=TU$" },
        translationId: "t-equal-sides",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$RS$ 的延線與 $UT$ 的延線相交於點 $V$，而 $RU$ 的延線與 $ST$ 的延線相交於點 $W$", en: "$RS$ produced and $UT$ produced meet at the point $V$ while $RU$ produced and $ST$ produced meet at the point $W$" },
        translationId: "t-cyclic-ext",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle RWS=32^{\\circ}$ 及 $\\angle RVU=48^{\\circ}$", en: "$\\angle RWS=32^{\\circ}$ and $\\angle RVU=48^{\\circ}$" },
        translationId: "t-outer-tris",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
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
        id: "t-equal-sides",
        cue: {
          "zh-HK": "$ST = TU$（等腰 $\\triangle STU$ 與對角線 $US$）",
          en: "$ST = TU$ (isosceles $\\triangle STU$ & diagonal $US$)",
        },
        translation: {
          "zh-HK": "弦 $ST = TU$ 配上對角線 $US$，立刻把右上角框成等腰 $\\triangle STU$！它的兩隻底角必定相等：$\\angle TSU = \\angle TUS$。只要算得出頂角 $\\angle STU$，就能用 $\\frac{180^{\\circ} - \\angle STU}{2}$ 求到右半側的 $\\angle TSU$！",
          en: "Equal chords $ST = TU$ with diagonal $US$ form isosceles $\\triangle STU$ with equal base angles $\\angle TSU = \\angle TUS$. Once apex $\\angle STU$ is known, $\\angle TSU = \\frac{180^{\\circ}-\\angle STU}{2}$ follows immediately!",
        },
        figureAction: {
          "zh-HK": "框出等腰 $\\triangle STU$，認出等腰底角 $\\angle TSU = \\angle TUS$",
          en: "Highlight isosceles $\\triangle STU$ and equal base angles $\\angle TSU = \\angle TUS$",
        },
        highlightId: "h-t-isos-stu",
        reasonChips: [
          {
            id: "rc-23q22-t1",
            label: { "zh-HK": "等腰 △STU 底角相等 (∠TSU = ∠TUS)", en: "Isos. △STU (∠TSU = ∠TUS)" },
            highlightId: "h-t-isos-stu",
          },
        ],
      },
      {
        id: "t-cyclic-opp",
        cue: {
          "zh-HK": "圓內接四邊形 $RSTU$（性質一：對角互補）",
          en: "Cyclic quadrilateral $RSTU$ (Property 1: opposite angles sum to $180^{\\circ}$)",
        },
        translation: {
          "zh-HK": "雖題圖沒有畫出圓周，但「圓內接四邊形 $RSTU$」代表四個頂點共圓，立刻帶來兩大必用性質之一——對角互補：$\\angle STU + \\angle SRU = 180^{\\circ}$！只要知道左下角 $\\angle SRU$，頂角 $\\angle STU$ 就會自動出來！",
          en: "Even without drawing the circle, cyclic $RSTU$ gives opposite angles supplementary: $\\angle STU + \\angle SRU = 180^{\\circ}$! Knowing bottom-left corner $\\angle SRU$ immediately locks in apex $\\angle STU$!",
        },
        figureAction: {
          "zh-HK": "盯緊四邊形 $RSTU$ 內這對對角：$\\angle SRU$ 與 $\\angle STU$ 相加等於 $180^{\\circ}$",
          en: "Pair opposite corners $\\angle SRU$ and $\\angle STU$ inside $RSTU$ ($180^{\\circ}$ sum)",
        },
        highlightId: "h-t-cyclic-opp",
        reasonChips: [
          {
            id: "rc-23q22-t2",
            label: { "zh-HK": "圓內接四邊形對角互補 (∠STU + ∠SRU = 180°)", en: "Opp. ∠s, cyclic quad (180°)" },
            highlightId: "h-t-cyclic-opp",
          },
        ],
      },
      {
        id: "t-cyclic-ext",
        cue: {
          "zh-HK": "圓內接四邊形 $RSTU$ 配延線 $RU$ 至 $W$（性質二：外角 $=$ 內對角）",
          en: "Cyclic $RSTU$ with side $RU$ produced to $W$ (Property 2: exterior angle)",
        },
        translation: {
          "zh-HK": "把邊 $RU$ 延長出去至 $W$，立刻觸發圓內接四邊形第二大性質——「圓內接四邊形外角 $=$ 內對角」：上方外角 $\\angle TUW$ 會直接等於下方內對角 $\\angle RST$！這一招瞬間把頂點 $U$ 的外角搬進底下大三角形 $\\triangle RSW$！",
          en: "Producing side $RU$ past $U$ to $W$ creates exterior angle $\\angle TUW$, which by 「ext. ∠ of cyclic quad」 equals interior opposite angle $\\angle RST$—bridging upper corner $U$ directly to bottom corner $S$!",
        },
        figureAction: {
          "zh-HK": "對照雙弧等角：上方的外角 $\\angle TUW =$ 下方的內對角 $\\angle RST$",
          en: "Match double-arc equals: exterior $\\angle TUW =$ interior opposite $\\angle RST$",
        },
        highlightId: "h-t-cyclic-ext",
        reasonChips: [
          {
            id: "rc-23q22-t3",
            label: { "zh-HK": "圓內接四邊形外角 (∠RST = ∠TUW)", en: "ext. ∠, cyclic quad (∠RST = ∠TUW)" },
            highlightId: "h-t-cyclic-ext",
          },
        ],
      },
      {
        id: "t-outer-tris",
        cue: {
          "zh-HK": "兩組延線交於 $V, W$（已知 $\\angle RWS=32^{\\circ}$ 與 $\\angle RVU=48^{\\circ}$）",
          en: "Produced lines meet at $V$ ($48^{\\circ}$) and $W$ ($32^{\\circ}$)",
        },
        translation: {
          "zh-HK": "兩個已知角都落在四邊形外側，而這兩個外伸三角形 $\\triangle RUV$ 與 $\\triangle RSW$ 剛好共用同一個左下角 $\\angle SRU$！於是果斷設 $\\angle SRU = x$：先在 $\\triangle RUV$ 由外角得 $\\angle TUW = x + 48^{\\circ}$，搬到 $\\angle RST = x + 48^{\\circ}$ 後，在 $\\triangle RSW$ 列出一條一元一次方程即可解出 $x$！",
          en: "Notice both exterior triangles $\\triangle RUV$ and $\\triangle RSW$ share corner $\\angle SRU$! Let $\\angle SRU = x$: exterior angle of $\\triangle RUV$ gives $\\angle TUW = x + 48^{\\circ}$, cycling into $\\angle RST = x + 48^{\\circ}$ inside $\\triangle RSW$ to solve $x$!",
        },
        figureAction: {
          "zh-HK": "先看 $\\triangle RUV$ 外角搬出 $x + 48^{\\circ}$，再點第二粒膠囊看 $\\triangle RSW$ 解方程",
          en: "Inspect $\\triangle RUV$ first for $x + 48^{\\circ}$, then hover the second pill for $\\triangle RSW$",
        },
        highlightId: "h-t-tri-ruv",
        reasonChips: [
          {
            id: "rc-23q22-t4a",
            label: { "zh-HK": "看 △RUV 外角 (∠TUW = x + 48°)", en: "See △RUV ext. ∠ (x + 48°)" },
            highlightId: "h-t-tri-ruv",
          },
          {
            id: "rc-23q22-t4b",
            label: { "zh-HK": "看 △RSW 內角和 (解出 x)", en: "See △RSW ∠ sum (solve x)" },
            highlightId: "h-t-tri-rsw",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "23q22-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle RSU$（先在頂點 $S$ 拆開整隻 $\\angle RST$）", en: "Goal: find $\\angle RSU$ (split $\\angle RST$ at $S$)" },
        questionPrompt: {
          "zh-HK": "對角線 $US$ 將四邊形的整個內角 $\\angle RST$ 分成左右兩部分：左邊是目標角 $\\angle RSU$，右邊是等腰三角形底角 $\\angle TSU$。目標如何改寫成這兩隻角的差？",
          en: "Diagonal $US$ splits quadrilateral corner $\\angle RST$ into left target $\\angle RSU$ and right base angle $\\angle TSU$. How do we express $\\angle RSU$?",
        },
        move: {
          "zh-HK": "寫成 $\\angle RSU = \\angle RST - \\angle TSU$！因此只要先後算出「整隻四邊形內角 $\\angle RST$」和「等腰底角 $\\angle TSU$」，兩者相減就是答案！",
          en: "Write $\\angle RSU = \\angle RST - \\angle TSU$! If we express and solve both the full corner $\\angle RST$ and base angle $\\angle TSU$, subtracting finishes the question.",
        },
        needsLabel: {
          "zh-HK": "題中沒直接給任何內角，需要設一個未知數串連 $\\angle RST$ 與 $\\angle TSU$",
          en: "With no interior angle given directly, introduce one variable $x$ to link both pieces",
        },
        reasoning: {
          from: {
            "zh-HK": "對角線 US 將整隻角 ∠RST 拆為 ∠RSU 與 ∠TSU",
            en: "Diagonal US splits full corner ∠RST into ∠RSU & ∠TSU",
          },
          theorem: {
            "zh-HK": "角度分拆（整體減部分）",
            en: "Angle splitting (whole − part)",
          },
          to: {
            "zh-HK": "∠RSU = ∠RST − ∠TSU（轉求 ∠RST 與 ∠TSU）",
            en: "∠RSU = ∠RST − ∠TSU (find both angles)",
          },
        },
        highlightId: "h-b-23q22-l0",
        reasonChips: [
          {
            id: "rc-23q22-l0",
            label: { "zh-HK": "拆角：∠RSU = ∠RST − ∠TSU", en: "Split: ∠RSU = ∠RST − ∠TSU" },
            highlightId: "h-b-23q22-l0",
          },
        ],
      },
      {
        id: "23q22-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "設共用角 $\\angle SRU = x$：同時串連 $\\angle STU$ 與 $\\angle TSU$", en: "Let $\\angle SRU = x$ to unlock $\\angle STU$ and $\\angle TSU$" },
        questionPrompt: {
          "zh-HK": "為什麼設左下角 $\\angle SRU = x$ 最關鍵？一方面它同時落在 $\\triangle RUV$ 與 $\\triangle RSW$ 內，另一方面它在圓內接四邊形中正對哪一隻角？",
          en: "Why let bottom-left $\\angle SRU = x$? It belongs to both outer triangles AND sits opposite which corner of cyclic $RSTU$?",
        },
        move: {
          "zh-HK": "設 $\\angle SRU = x$ 後，由圓內接四邊形對角互補立刻得到對面頂角 $\\angle STU = 180^{\\circ} - x$；再由等腰 $\\triangle STU$（$ST = TU$）便能把底角寫成 $\\angle TSU = \\frac{180^{\\circ} - (180^{\\circ} - x)}{2} = \\frac{x}{2}$！換言之，只要解出 $x$，$\\angle TSU$ 就自然到手！",
          en: "Let $\\angle SRU = x$: opposite angles of cyclic quad $RSTU$ give $\\angle STU = 180^{\\circ} - x$, and isosceles $\\triangle STU$ ($ST = TU$) gives $\\angle TSU = \\frac{180^{\\circ} - (180^{\\circ}-x)}{2} = \\frac{x}{2}$. Finding $x$ immediately gives $\\angle TSU$!",
        },
        needsLabel: {
          "zh-HK": "接下來要把外點 $48^{\\circ}$ 與 $32^{\\circ}$ 也用 $x$ 串進來解出 $x$",
          en: "Now bring exterior $48^{\\circ}$ and $32^{\\circ}$ in to form an equation in $x$",
        },
        reasoning: {
          from: {
            "zh-HK": "設共用角 ∠SRU = x，配合圓內接四邊形 RSTU 及 ST = TU",
            en: "Let shared ∠SRU = x with cyclic RSTU & ST = TU",
          },
          theorem: {
            "zh-HK": "圓內接四邊形對角 (opp. ∠s, cyclic quad.) 與等腰三角形底角",
            en: "opp. ∠s, cyclic quad. & base ∠s, isos. △STU",
          },
          to: {
            "zh-HK": "∠STU = 180° − x，進而得底角 ∠TSU = x/2",
            en: "∠STU = 180° − x, hence base angle ∠TSU = x/2",
          },
        },
        highlightId: "h-b-23q22-l1",
        reasonChips: [
          {
            id: "rc-23q22-l1a",
            label: { "zh-HK": "圓內接四邊形對角互補 (∠STU = 180° − x)", en: "Opp. ∠s, cyclic quad (180° − x)" },
            highlightId: "h-b-23q22-l1",
          },
          {
            id: "rc-23q22-l1b",
            label: { "zh-HK": "等腰 △STU 底角 (∠TSU = ∠TUS = x/2)", en: "Isos. △STU base ∠s (x/2)" },
            highlightId: "h-b-23q22-l1-isos",
          },
        ],
      },
      {
        id: "23q22-l2",
        layer: 2,
        kind: "subgoal",
        targetExpr: { "zh-HK": "在 $\\triangle RUV$ 用外角推出 $\\angle TUW = x + 48^{\\circ}$", en: "Exterior angle of $\\triangle RUV$ gives $\\angle TUW = x + 48^{\\circ}$" },
        questionPrompt: {
          "zh-HK": "先看已知 $\\angle RVU = 48^{\\circ}$ 與剛設好的 $\\angle SRU = x$（即 $\\angle VRW$）：沿直線 $R-U-W$ 與 $U-T-V$ 看 $\\triangle RUV$，哪一隻外角可以直接寫成它們的和？",
          en: "Look at $\\triangle RUV$ containing $\\angle SRU = x$ and $\\angle RVU = 48^{\\circ}$: along straight line $R-U-W$, what does exterior angle $\\angle TUW$ equal?",
        },
        move: {
          "zh-HK": "沿直線 $R-U-W$，頂點 $U$ 外側的 $\\angle TUW$（即 $\\angle VUW$）正好是 $\\triangle RUV$ 的外角！由三角形外角等於兩內對角之和直接得出 $\\angle TUW = x + 48^{\\circ}$！",
          en: "Along straight line $R-U-W$, exterior $\\angle TUW$ of $\\triangle RUV$ equals the sum of the two opposite interior angles: $\\angle TUW = x + 48^{\\circ}$!",
        },
        needsLabel: {
          "zh-HK": "再把剛得到的 $\\angle TUW = x + 48^{\\circ}$ 送往頂點 $S$ 的 $\\angle RST$",
          en: "Transfer $\\angle TUW = x + 48^{\\circ}$ down to interior angle $\\angle RST$",
        },
        reasoning: {
          from: {
            "zh-HK": "△RUV 兩內角 ∠SRU = x 與已知 ∠RVU = 48°",
            en: "Interior ∠SRU = x & given ∠RVU = 48° in △RUV",
          },
          theorem: {
            "zh-HK": "三角形外角 (ext. ∠ of △)",
            en: "ext. ∠ of △RUV",
          },
          to: {
            "zh-HK": "沿直線 RUW 得外角 ∠TUW = x + 48°",
            en: "Exterior ∠TUW = x + 48° along straight line RUW",
          },
        },
        highlightId: "h-t-tri-ruv",
        reasonChips: [
          {
            id: "rc-23q22-l2",
            label: { "zh-HK": "△RUV 外角 (∠TUW = x + 48°)", en: "ext. ∠ of △RUV (x + 48°)" },
            highlightId: "h-t-tri-ruv",
          },
        ],
      },
      {
        id: "23q22-l3",
        layer: 3,
        kind: "subgoal",
        targetExpr: { "zh-HK": "由圓內接四邊形外角把 $x + 48^{\\circ}$ 搬到 $\\angle RST$", en: "Move $x + 48^{\\circ}$ to $\\angle RST$ via cyclic exterior angle" },
        questionPrompt: {
          "zh-HK": "有了圓內接四邊形 $RSTU$ 邊 $RU$ 延長出的外角 $\\angle TUW = x + 48^{\\circ}$，它與四邊形內哪一隻角完全相等？",
          en: "In cyclic quadrilateral $RSTU$, exterior $\\angle TUW = x + 48^{\\circ}$ equals which interior opposite angle?",
        },
        move: {
          "zh-HK": "由「圓內接四邊形外角 $=$ 內對角」，直接得 $\\angle RST = \\angle TUW = x + 48^{\\circ}$！而因為 $S-T-W$ 共線，大三角形 $\\triangle RSW$ 底邊的內角 $\\angle RSW$ 也就是 $x + 48^{\\circ}$！",
          en: "By 「ext. ∠ of cyclic quad」, $\\angle RST = \\angle TUW = x + 48^{\\circ}$! Since $S-T-W$ is straight, interior angle $\\angle RSW$ of $\\triangle RSW$ is also $x + 48^{\\circ}$!",
        },
        needsLabel: {
          "zh-HK": "大三角形 $\\triangle RSW$ 三隻內角現在全部以 $x$ 或已知度數表示",
          en: "All three angles of $\\triangle RSW$ are now known—solve $x$!",
        },
        reasoning: {
          from: {
            "zh-HK": "圓內接四邊形 RSTU 沿 RU 延伸的外角 ∠TUW = x + 48°",
            en: "Exterior ∠TUW = x + 48° of cyclic quad RSTU",
          },
          theorem: {
            "zh-HK": "圓內接四邊形外角 (ext. ∠, cyclic quad.)",
            en: "ext. ∠, cyclic quad.",
          },
          to: {
            "zh-HK": "內對角 ∠RST = ∠TUW = x + 48°（帶入 △RSW）",
            en: "Interior opposite ∠RST = x + 48° (into △RSW)",
          },
        },
        highlightId: "h-b-23q22-l3",
        reasonChips: [
          {
            id: "rc-23q22-l3",
            label: { "zh-HK": "圓內接四邊形外角 (∠RST = x + 48°)", en: "ext. ∠, cyclic quad (x + 48°)" },
            highlightId: "h-b-23q22-l3",
          },
        ],
      },
      {
        id: "23q22-l4",
        layer: 4,
        kind: "given",
        targetExpr: { "zh-HK": "方程收口：在 $\\triangle RSW$ 用三角形內角和列方程求 $x$", en: "Close equation: use angle sum in $\\triangle RSW$ to solve for $x$" },
        questionPrompt: {
          "zh-HK": "檢視 $\\triangle RSW$ 的三隻內角：$\\angle SRW = x$、$\\angle RSW = x + 48^{\\circ}$、$\\angle RWS = 32^{\\circ}$。如何列方程求出 $x$ 並倒推完成全題？",
          en: "Check the three angles in $\\triangle RSW$: $x$, $x + 48^{\\circ}$, and $32^{\\circ}$. How does solving $x$ complete the whole chain?",
        },
        move: {
          "zh-HK": "由三角形內角和列出一元一次方程 $x + (x + 48^{\\circ}) + 32^{\\circ} = 180^{\\circ}$ 即可唯一解出 $x$！代回即得 $\\angle RST = x + 48^{\\circ}$ 與 $\\angle TSU = \\frac{x}{2}$，相減便得出目標角 $\\angle RSU$，全條推導鏈完滿閉合！",
          en: "Angle sum in $\\triangle RSW$ sets up linear equation $x + (x + 48^{\\circ}) + 32^{\\circ} = 180^{\\circ}$ to solve for $x$! Substituting back yields $\\angle RST = x + 48^{\\circ}$ and $\\angle TSU = \\frac{x}{2}$, whose difference gives target $\\angle RSU$!",
        },
        reasoning: {
          from: {
            "zh-HK": "△RSW 三內角為 x、x + 48° 及已知 ∠RWS = 32°",
            en: "Three angles x, x + 48°, & given 32° in △RSW",
          },
          theorem: {
            "zh-HK": "三角形內角和 (∠ sum of △)",
            en: "∠ sum of △RSW",
          },
          to: {
            "zh-HK": "列方程 x + (x + 48°) + 32° = 180° 解出 x，閉合全鏈",
            en: "Form x + (x + 48°) + 32° = 180° to solve x & close chain",
          },
        },
        highlightId: "h-t-tri-rsw",
        reasonChips: [
          {
            id: "rc-23q22-l4",
            label: { "zh-HK": "△RSW 內角和列方程求 x", en: "∠ sum of △RSW solves x" },
            highlightId: "h-t-tri-rsw",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "設 $\\angle SRU = x$，由 $\\triangle RUV$ 外角求 $\\angle TUW$", en: "Let $\\angle SRU = x$ and express $\\angle TUW$ in $\\triangle RUV$" },
        latex: [
          "\\text{設 } \\angle SRU = x",
          "\\angle TUW = \\angle SRU + \\angle RVU = x + 48^{\\circ} \\quad (\\triangle RUV\\text{ 外角})",
        ],
        explanation: {
          "zh-HK": "由於題幹沒有直接給出任何四邊形內角，我們設公用底角 $\\angle SRU = x$；沿直線 $R-U-W$ 看 $\\triangle RUV$，外角 $\\angle TUW$ 等於兩內對角 $\\angle SRU$ 與 $\\angle RVU$ 之和，即 $x + 48^{\\circ}$。",
          en: "With no interior angle given directly, let $\\angle SRU = x$. Along straight line $R-U-W$, exterior angle $\\angle TUW$ of $\\triangle RUV$ equals $x + 48^{\\circ}$.",
        },
        highlightId: "h-fwd-23q22-1",
        reasonChips: [
          {
            id: "rc-23q22-f1",
            label: { "zh-HK": "設 ∠SRU = x 與 △RUV 外角 (x + 48°)", en: "Let x + ext. ∠ of △RUV" },
            highlightId: "h-fwd-23q22-1",
            derivedOverlay: {
              angles: [
                { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "x", labelOffset: [8, -2] },
                { vertex: "U", arm1: "T", arm2: "W", tone: "derived", radius: 26, label: "x+48°", labelOffset: [18, -2] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由圓內接四邊形外角得 $\\angle RST = x + 48^{\\circ}$", en: "Express $\\angle RST = x + 48^{\\circ}$ via cyclic exterior angle" },
        latex: "\\angle RST = \\angle TUW = x + 48^{\\circ} \\quad (\\text{圓內接四邊形外角})",
        explanation: {
          "zh-HK": "四邊形 $RSTU$ 內接於圓，$RU$ 延至 $W$ 形成的外角 $\\angle TUW$ 必定等於其內對角 $\\angle RST$，故 $\\angle RST$（亦即 $\\triangle RSW$ 中的 $\\angle RSW$）同樣等於 $x + 48^{\\circ}$。",
          en: "In cyclic quadrilateral $RSTU$, exterior angle $\\angle TUW$ equals interior opposite angle $\\angle RST$, giving $\\angle RSW = \\angle RST = x + 48^{\\circ}$.",
        },
        highlightId: "h-fwd-23q22-2",
        reasonChips: [
          {
            id: "rc-23q22-f2",
            label: { "zh-HK": "圓內接四邊形外角 (∠RST = x + 48°)", en: "ext. ∠, cyclic quad (∠RST)" },
            highlightId: "h-fwd-23q22-2",
            derivedOverlay: {
              angles: [
                { vertex: "S", arm1: "R", arm2: "T", tone: "derived", radius: 46, label: "x+48°", labelOffset: [-26, -16] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在 $\\triangle RSW$ 用內角和解出 $x = 50^{\\circ}$，並得 $\\angle RST = 98^{\\circ}$", en: "Solve $x = 50^{\\circ}$ in $\\triangle RSW$ and evaluate $\\angle RST = 98^{\\circ}$" },
        latex: [
          "x + (x + 48^{\\circ}) + 32^{\\circ} = 180^{\\circ} \\quad (\\triangle RSW\\text{ 內角和})",
          "2x = 100^{\\circ} \\implies x = 50^{\\circ}",
          "\\therefore \\angle SRU = 50^{\\circ},\\quad \\angle RST = \\angle TUW = 50^{\\circ} + 48^{\\circ} = 98^{\\circ}",
        ],
        explanation: {
          "zh-HK": "在大 $\\triangle RSW$ 中齊集了三隻內角 $x$、$x + 48^{\\circ}$ 與已知的 $\\angle RWS = 32^{\\circ}$，利用三角形內角和等於 $180^{\\circ}$ 解出 $x = 50^{\\circ}$，隨即算出 $\\angle SRU = 50^{\\circ}$ 以及整隻角 $\\angle RST = 98^{\\circ}$。",
          en: "Inside $\\triangle RSW$, sum $x + (x+48^{\\circ}) + 32^{\\circ} = 180^{\\circ}$ to solve $x = 50^{\\circ}$, yielding $\\angle SRU = 50^{\\circ}$ and $\\angle RST = 98^{\\circ}$.",
        },
        highlightId: "h-fwd-23q22-3",
        reasonChips: [
          {
            id: "rc-23q22-f3",
            label: { "zh-HK": "△RSW 內角和 → x = 50°, ∠RST = 98°", en: "∠ sum of △RSW → 50°, 98°" },
            highlightId: "h-fwd-23q22-3",
            derivedOverlay: {
              angles: [
                { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "50°", labelOffset: [8, -2] },
                { vertex: "U", arm1: "T", arm2: "W", tone: "derived", radius: 26, label: "98°", labelOffset: [10, -2] },
                { vertex: "S", arm1: "R", arm2: "T", tone: "derived", radius: 46, label: "98°", labelOffset: [-24, -14] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由圓內接四邊形對角互補求 $\\angle STU$", en: "Find opposite angle $\\angle STU = 130^{\\circ}$" },
        latex: [
          "\\angle STU + \\angle SRU = 180^{\\circ} \\quad (\\text{圓內接四邊形對角})",
          "\\angle STU = 180^{\\circ} - 50^{\\circ} = 130^{\\circ}",
        ],
        explanation: {
          "zh-HK": "回到圓內接四邊形 $RSTU$，利用對角互補把剛算出的 $\\angle SRU = 50^{\\circ}$ 從 $180^{\\circ}$ 減去，求得等腰三角形的頂角 $\\angle STU = 130^{\\circ}$。",
          en: "Returning to cyclic $RSTU$, opposite angles sum to $180^{\\circ}$, giving apex $\\angle STU = 180^{\\circ} - 50^{\\circ} = 130^{\\circ}$.",
        },
        highlightId: "h-fwd-23q22-4",
        reasonChips: [
          {
            id: "rc-23q22-f4",
            label: { "zh-HK": "圓內接四邊形對角 (∠STU = 130°)", en: "opp. ∠s, cyclic quad (130°)" },
            highlightId: "h-fwd-23q22-4",
            derivedOverlay: {
              angles: [
                { vertex: "T", arm1: "S", arm2: "U", tone: "derived", radius: 20, label: "130°", labelOffset: [-10, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "在等腰 $\\triangle STU$ 求底角 $\\angle TSU$", en: "Find base angle $\\angle TSU = 25^{\\circ}$ in isosceles $\\triangle STU$" },
        latex: [
          "ST = TU \\implies \\angle TSU = \\angle TUS \\quad (\\text{等腰 }\\triangle\\text{ 底角})",
          "\\angle TSU = \\dfrac{180^{\\circ} - 130^{\\circ}}{2} = 25^{\\circ} \\quad (\\triangle STU\\text{ 內角和})",
        ],
        explanation: {
          "zh-HK": "題幹給出 $ST = TU$，使 $\\triangle STU$ 為等腰三角形。扣除頂角 $\\angle STU = 130^{\\circ}$ 後將剩餘的 $50^{\\circ}$ 平分給兩個底角，得 $\\angle TSU = 25^{\\circ}$。",
          en: "Given $ST = TU$, $\\triangle STU$ is isosceles. Subtracting apex $130^{\\circ}$ from $180^{\\circ}$ and halving gives base angle $\\angle TSU = 25^{\\circ}$.",
        },
        highlightId: "h-fwd-23q22-5",
        reasonChips: [
          {
            id: "rc-23q22-f5",
            label: { "zh-HK": "等腰 △STU 底角 (∠TSU = 25°)", en: "base ∠s, isos. △STU (25°)" },
            highlightId: "h-fwd-23q22-5",
            derivedOverlay: {
              angles: [
                { vertex: "S", arm1: "T", arm2: "U", tone: "derived", radius: 56, label: "25°", labelOffset: [0, -10] },
              ],
            },
          },
        ],
      },
      {
        step: 6,
        title: { "zh-HK": "相減求出目標角 $\\angle RSU$", en: "Subtract to conclude $\\angle RSU = 73^{\\circ}$" },
        latex: "\\angle RSU = \\angle RST - \\angle TSU = 98^{\\circ} - 25^{\\circ} = 73^{\\circ} \\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "最後回到頂點 $S$，用第 3 步算出的整隻內角 $\\angle RST = 98^{\\circ}$ 減去第 5 步算出的右半底角 $\\angle TSU = 25^{\\circ}$，即得目標角 $\\angle RSU = 73^{\\circ}$（選 B）。",
          en: "Finally at vertex $S$, subtract right base angle $\\angle TSU = 25^{\\circ}$ from full angle $\\angle RST = 98^{\\circ}$ to get $\\angle RSU = 73^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-23q22-6",
        reasonChips: [
          {
            id: "rc-23q22-f6",
            label: { "zh-HK": "角度相減 (98° − 25° = 73°)", en: "Subtract angles (98° − 25° = 73°)" },
            highlightId: "h-fwd-23q22-6",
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
      "zh-HK": "見到圓內接四邊形兩側各有延線夾出外角，卻沒有任何內角時，設共用的底角為 $x$，用「外角進 $\\triangle RUV$ → 圓內接四邊形外角送到 $\\angle RST$ → 在 $\\triangle RSW$ 列方程」是一氣呵成的萬用通道！",
      en: "When both given angles lie on outer intersections of a cyclic quadrilateral with no interior angle given, let the shared corner be $x$: exterior angle of $\\triangle RUV$ → cyclic exterior angle $\\angle RST$ → angle sum in $\\triangle RSW$ closes $x$ in three clean steps.",
    },
    commonTrap: {
      "zh-HK": "把「對角互補」與「外角 $=$ 內對角」混在一起錯算成 $\\angle RST = 180^{\\circ} - x$，或是算出 $\\angle RST = 98^{\\circ}$、$\\angle RUT = 82^{\\circ}$ 後停步，忘記從 $98^{\\circ}$ 減去等腰底角 $25^{\\circ}$。",
      en: "Mixing up cyclic exterior angle ($=$ opp. int.) vs supplementary opposite angles, or stopping at $\\angle RUT = 82^{\\circ}$ (Option D) without subtracting $25^{\\circ}$ from $98^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "把底角誤算為 $33^{\\circ}$ 再從 $98^{\\circ}$ 減去而得出 $65^{\\circ}$。", en: "Uses wrong base angle ($65^{\\circ}$)." },
        check: { "zh-HK": "$\\angle STU = 130^{\\circ}$ 的等腰底角是 $25^{\\circ}$，所以 $98^{\\circ} - 25^{\\circ} = 73^{\\circ}$。", en: "Base angle of $130^{\\circ}$ apex is $25^{\\circ}$, giving $98^{\\circ} - 25^{\\circ} = 73^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$98^{\\circ} - 25^{\\circ} = 73^{\\circ}$。", en: "Correct: $98^{\\circ} - 25^{\\circ} = 73^{\\circ}$." },
        check: { "zh-HK": "方程解得 $x = 50^{\\circ} \\implies \\angle RST = 98^{\\circ},\\ \\angle STU = 130^{\\circ},\\ \\angle TSU = 25^{\\circ} \\implies \\angle RSU = 73^{\\circ}$。", en: "Solving $x=50^{\\circ}$ checks every triangle and cyclic quad condition cleanly." },
      },
      {
        choice: "C",
        why: { "zh-HK": "直接把兩個已知外角 $48^{\\circ} + 32^{\\circ}$ 相加當成 $80^{\\circ}$。", en: "Simply adds $48^{\\circ} + 32^{\\circ} = 80^{\\circ}$." },
        check: { "zh-HK": "$48^{\\circ} + 32^{\\circ} = 80^{\\circ}$ 是方程式中的常數項（$2x = 180^{\\circ} - 80^{\\circ}$），並非目標角。", en: "$48^{\\circ}+32^{\\circ}$ gives $180^{\\circ} - 2x$, not $\\angle RSU$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤將鄰角或對角補角 $\\angle RUT = 180^{\\circ} - 98^{\\circ} = 82^{\\circ}$ 當成所求角。", en: "Stops at $\\angle RUT = 82^{\\circ}$." },
        check: { "zh-HK": "$82^{\\circ}$ 是頂點 $U$ 的四邊形內角 $\\angle RUT$，題目求的是左半角 $\\angle RSU = 73^{\\circ}$。", en: "$82^{\\circ}$ is $\\angle RUT$, whereas target $\\angle RSU = 73^{\\circ}$." },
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
      "h-t-isos-stu": {
        id: "h-t-isos-stu",
        caption: { "zh-HK": "等腰 $\\triangle STU$（$ST = TU$）：兩底角相等 $\\angle TSU = \\angle TUS$", en: "Isosceles $\\triangle STU$ ($ST=TU$): $\\angle TSU = \\angle TUS$" },
        polygons: [{ points: ["S", "T", "U"], tone: "derived" }],
        segments: [
          { a: "S", b: "T", tone: "derived", tickCount: 1 },
          { a: "T", b: "U", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "T", arm1: "S", arm2: "U", tone: "secondary", radius: 20, label: "∠STU", labelOffset: [-10, 4] },
          { vertex: "S", arm1: "T", arm2: "U", tone: "derived", doubleArc: true, radius: 56, label: "∠TSU", labelOffset: [0, -10] },
          { vertex: "U", arm1: "S", arm2: "T", tone: "derived", doubleArc: true, radius: 44, label: "∠TUS", labelOffset: [4, 12] },
        ],
      },
      "h-t-cyclic-opp": {
        id: "h-t-cyclic-opp",
        caption: { "zh-HK": "圓內接四邊形 $RSTU$ 對角互補：$\\angle STU + \\angle SRU = 180^{\\circ}$", en: "Cyclic $RSTU$ opposite angles: $\\angle STU + \\angle SRU = 180^{\\circ}$" },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "derived" }],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "secondary", radius: 34, label: "∠SRU", labelOffset: [12, -2] },
          { vertex: "T", arm1: "S", arm2: "U", tone: "derived", radius: 20, label: "∠STU", labelOffset: [-10, 4] },
        ],
      },
      "h-t-cyclic-ext": {
        id: "h-t-cyclic-ext",
        caption: { "zh-HK": "圓內接四邊形 $RSTU$ 外角等於內對角：$\\angle RST = \\angle TUW$", en: "Cyclic $RSTU$ exterior angle: $\\angle RST = \\angle TUW$" },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "secondary", dashed: true }],
        segments: [
          { a: "U", b: "W", tone: "derived" },
        ],
        angles: [
          { vertex: "U", arm1: "T", arm2: "W", tone: "derived", doubleArc: true, radius: 26, label: "∠TUW", labelOffset: [14, -2] },
          { vertex: "S", arm1: "R", arm2: "T", tone: "derived", doubleArc: true, radius: 46, label: "∠RST", labelOffset: [-26, -16] },
        ],
      },
      "h-t-tri-ruv": {
        id: "h-t-tri-ruv",
        caption: { "zh-HK": "只看 $\\triangle RUV$：設 $\\angle SRU = x$，由外角得 $\\angle TUW = x + 48^{\\circ}$", en: "In $\\triangle RUV$: let $\\angle SRU = x$, exterior $\\angle TUW = x + 48^{\\circ}$" },
        polygons: [{ points: ["R", "U", "V"], tone: "derived" }],
        segments: [
          { a: "U", b: "W", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "x", labelOffset: [8, -2] },
          { vertex: "V", arm1: "U", arm2: "R", tone: "secondary", radius: 42, label: "48°", labelOffset: [-12, -2] },
          { vertex: "U", arm1: "T", arm2: "W", tone: "derived", radius: 26, label: "x+48°", labelOffset: [18, -2] },
        ],
      },
      "h-t-tri-rsw": {
        id: "h-t-tri-rsw",
        caption: { "zh-HK": "只看大 $\\triangle RSW$：三隻內角 $x + (x + 48^{\\circ}) + 32^{\\circ} = 180^{\\circ}$", en: "In $\\triangle RSW$: $x + (x + 48^{\\circ}) + 32^{\\circ} = 180^{\\circ}$" },
        polygons: [{ points: ["R", "S", "W"], tone: "derived" }],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "x", labelOffset: [8, -2] },
          { vertex: "W", arm1: "R", arm2: "S", tone: "secondary", radius: 66, label: "32°", labelOffset: [-4, 16] },
          { vertex: "S", arm1: "R", arm2: "T", tone: "derived", radius: 46, label: "x+48°", labelOffset: [-26, -16] },
        ],
      },
      "h-b-23q22-l0": {
        id: "h-b-23q22-l0",
        caption: { "zh-HK": "在頂點 $S$ 拆角：所求 $\\angle RSU = \\angle RST - \\angle TSU$", en: "Split at $S$: $\\angle RSU = \\angle RST - \\angle TSU$" },
        segments: [
          { a: "S", b: "R", tone: "target" },
          { a: "S", b: "U", tone: "target" },
          { a: "S", b: "T", tone: "secondary" },
        ],
        angles: [
          { vertex: "S", arm1: "U", arm2: "R", tone: "target", radius: 24, label: "?", labelOffset: [-10, -4] },
          { vertex: "S", arm1: "T", arm2: "U", tone: "secondary", radius: 56, label: "∠TSU", labelOffset: [0, -10] },
          { vertex: "S", arm1: "R", arm2: "T", tone: "derived", radius: 46, label: "∠RST", labelOffset: [-26, -16] },
        ],
      },
      "h-b-23q22-l1": {
        id: "h-b-23q22-l1",
        caption: { "zh-HK": "設 $\\angle SRU = x$，在圓內接四邊形 $RSTU$ 得對角 $\\angle STU = 180^{\\circ} - x$", en: "Let $\\angle SRU = x$: opposite $\\angle STU = 180^{\\circ} - x$" },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "derived" }],
        segments: [
          { a: "S", b: "T", tone: "secondary", tickCount: 1 },
          { a: "T", b: "U", tone: "secondary", tickCount: 1 },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "x", labelOffset: [8, -2] },
          { vertex: "T", arm1: "S", arm2: "U", tone: "derived", radius: 20, label: "180°−x", labelOffset: [-14, 4] },
        ],
      },
      "h-b-23q22-l1-isos": {
        id: "h-b-23q22-l1-isos",
        caption: { "zh-HK": "等腰 $\\triangle STU$（頂角 $180^{\\circ} - x$）：兩底角 $\\angle TSU = \\angle TUS = \\dfrac{x}{2}$", en: "Isosceles $\\triangle STU$ (apex $180^{\\circ} - x$): base angles $\\angle TSU = \\angle TUS = x/2$" },
        polygons: [{ points: ["S", "T", "U"], tone: "derived" }],
        segments: [
          { a: "S", b: "T", tone: "derived", tickCount: 1 },
          { a: "T", b: "U", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "T", arm1: "S", arm2: "U", tone: "secondary", radius: 20, label: "180°−x", labelOffset: [-14, 4] },
          { vertex: "S", arm1: "T", arm2: "U", tone: "derived", doubleArc: true, radius: 56, label: "x/2", labelOffset: [0, -10] },
          { vertex: "U", arm1: "S", arm2: "T", tone: "derived", doubleArc: true, radius: 44, label: "x/2", labelOffset: [4, 12] },
        ],
      },
      "h-b-23q22-l3": {
        id: "h-b-23q22-l3",
        caption: { "zh-HK": "圓內接四邊形外角：把 $\\angle TUW = x + 48^{\\circ}$ 送到 $\\angle RST$", en: "Cyclic exterior angle transfers $x + 48^{\\circ}$ to $\\angle RST$" },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "secondary", dashed: true }],
        segments: [
          { a: "U", b: "W", tone: "derived" },
        ],
        angles: [
          { vertex: "U", arm1: "T", arm2: "W", tone: "secondary", radius: 26, label: "x+48°", labelOffset: [18, -2] },
          { vertex: "S", arm1: "R", arm2: "T", tone: "derived", radius: 46, label: "x+48°", labelOffset: [-26, -16] },
        ],
      },
      "h-fwd-23q22-1": {
        id: "h-fwd-23q22-1",
        caption: { "zh-HK": "設 $\\angle SRU = x$，由 $\\triangle RUV$ 外角得 $\\angle TUW = x + 48^{\\circ}$", en: "In $\\triangle RUV$, exterior $\\angle TUW = x + 48^{\\circ}$" },
        polygons: [{ points: ["R", "U", "V"], tone: "derived" }],
        segments: [
          { a: "U", b: "W", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "x", labelOffset: [8, -2] },
          { vertex: "V", arm1: "U", arm2: "R", tone: "secondary", radius: 42, label: "48°", labelOffset: [-12, -2] },
          { vertex: "U", arm1: "T", arm2: "W", tone: "derived", radius: 26, label: "x+48°", labelOffset: [18, -2] },
        ],
      },
      "h-fwd-23q22-2": {
        id: "h-fwd-23q22-2",
        caption: { "zh-HK": "圓內接四邊形外角：$\\angle RST = \\angle TUW = x + 48^{\\circ}$", en: "Cyclic quad exterior angle: $\\angle RST = x + 48^{\\circ}$" },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "secondary", dashed: true }],
        segments: [
          { a: "U", b: "W", tone: "secondary" },
        ],
        angles: [
          { vertex: "U", arm1: "T", arm2: "W", tone: "secondary", radius: 26, label: "x+48°", labelOffset: [18, -2] },
          { vertex: "S", arm1: "R", arm2: "T", tone: "derived", radius: 46, label: "x+48°", labelOffset: [-26, -16] },
        ],
      },
      "h-fwd-23q22-3": {
        id: "h-fwd-23q22-3",
        caption: { "zh-HK": "$\\triangle RSW$ 內角和解出 $x = 50^{\\circ}$，故 $\\angle RST = 98^{\\circ}$", en: "Angle sum in $\\triangle RSW$ yields $x = 50^{\\circ}$ and $\\angle RST = 98^{\\circ}$" },
        polygons: [{ points: ["R", "S", "W"], tone: "derived" }],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "derived", radius: 34, label: "50°", labelOffset: [8, -2] },
          { vertex: "W", arm1: "R", arm2: "S", tone: "secondary", radius: 66, label: "32°", labelOffset: [-4, 16] },
          { vertex: "S", arm1: "R", arm2: "T", tone: "derived", radius: 46, label: "98°", labelOffset: [-24, -14] },
        ],
      },
      "h-fwd-23q22-4": {
        id: "h-fwd-23q22-4",
        caption: { "zh-HK": "圓內接四邊形對角互補：$\\angle STU = 180^{\\circ} - 50^{\\circ} = 130^{\\circ}$", en: "Opposite angles of cyclic $RSTU$: $\\angle STU = 130^{\\circ}$" },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "derived" }],
        angles: [
          { vertex: "R", arm1: "U", arm2: "S", tone: "secondary", radius: 34, label: "50°", labelOffset: [8, -2] },
          { vertex: "T", arm1: "S", arm2: "U", tone: "derived", radius: 20, label: "130°", labelOffset: [-10, 4] },
        ],
      },
      "h-fwd-23q22-5": {
        id: "h-fwd-23q22-5",
        caption: { "zh-HK": "等腰 $\\triangle STU$ 底角：$(180^{\\circ} - 130^{\\circ}) \\div 2 = 25^{\\circ}$", en: "Isosceles $\\triangle STU$ base angle: $25^{\\circ}$" },
        polygons: [{ points: ["S", "T", "U"], tone: "derived" }],
        segments: [
          { a: "S", b: "T", tone: "secondary", tickCount: 1 },
          { a: "T", b: "U", tone: "secondary", tickCount: 1 },
        ],
        angles: [
          { vertex: "T", arm1: "S", arm2: "U", tone: "secondary", radius: 20, label: "130°", labelOffset: [-10, 4] },
          { vertex: "S", arm1: "T", arm2: "U", tone: "derived", radius: 56, label: "25°", labelOffset: [0, -10] },
        ],
      },
      "h-fwd-23q22-6": {
        id: "h-fwd-23q22-6",
        caption: { "zh-HK": "$\\angle RSU = 98^{\\circ} - 25^{\\circ} = 73^{\\circ}$", en: "$98^{\\circ} - 25^{\\circ} = 73^{\\circ}$" },
        segments: [
          { a: "S", b: "R", tone: "target" },
          { a: "S", b: "U", tone: "target" },
        ],
        angles: [
          { vertex: "S", arm1: "R", arm2: "T", tone: "secondary", radius: 46, label: "98°", labelOffset: [-24, -14] },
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
          "zh-HK": "這兩塊已知面積（$32\\text{ cm}^2$ 與 $58\\text{ cm}^2$）合起來正好拼滿對角線 $PR$ 右下半邊的整個 $\\triangle PQR$！因為平行四邊形對角線對半平分面積，左上半邊 $\\triangle PSR$ 的總面積必與 $\\triangle PQR$ 相等！",
          en: "Together, the two given regions ($32\\text{ cm}^2$ and $58\\text{ cm}^2$) fill the entire lower half $\\triangle PQR$! Since diagonal $PR$ bisects the parallelogram's area, upper half $\\triangle PSR$ has the exact same total area as $\\triangle PQR$!",
        },
        figureAction: {
          "zh-HK": "看出對角線 $PR$ 平分面積：$\\mathrm{Area}(\\triangle PSR) = \\mathrm{Area}(\\triangle PQR)$",
          en: "See diagonal $PR$ bisecting $PQRS$: $\\mathrm{Area}(\\triangle PSR) = \\mathrm{Area}(\\triangle PQR)$",
        },
        highlightId: "h-t-half",
        reasonChips: [
          {
            id: "rc-23q17-t1",
            label: { "zh-HK": "對角線平分平行四邊形 (Area △PSR = Area △PQR)", en: "Diagonal halves area (△PSR = △PQR)" },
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
          "zh-HK": "上下平行線對著交點 $Y$，立刻出標準「沙漏相似」：$\\triangle PXY \\sim \\triangle RSY$（AAA），代表兩條交叉線段的對應邊比完全相等：$XY:SY = PY:RY$！",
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
          "zh-HK": "$PR$ 與 $SX$ 交叉於 $Y$，分出橋樑 $\\triangle PSY$（設面積 $= m$）",
          en: "$PR$ meets $SX$ at $Y$, adjacent to bridge $\\triangle PSY$ (let Area $= m$)",
        },
        translation: {
          "zh-HK": "既然上方 $\\triangle PSR$ 的總面積可由右半邊直接相加得出，我們設左下角橋樑 $\\mathrm{Area}(\\triangle PSY) = m$，那麼目標 $\\mathrm{Area}(\\triangle RSY)$ 便是 $\\mathrm{Area}(\\triangle PSR) - m$！同時它與 $\\triangle PXY$ 共頂點 $P$（面積比 $= XY:SY$）、與 $\\triangle RSY$ 共頂點 $S$（面積比 $= PY:RY$），兩邊比相等即出聯立比例方程！",
          en: "Since total $\\mathrm{Area}(\\triangle PSR)$ comes directly from the lower half, let $\\mathrm{Area}(\\triangle PSY) = m$ so target $\\mathrm{Area}(\\triangle RSY) = \\mathrm{Area}(\\triangle PSR) - m$! Bridge $\\triangle PSY$ shares vertex $P$ with $\\triangle PXY$ ($XY:SY$) AND vertex $S$ with $\\triangle RSY$ ($PY:RY$), closing a quadratic equation in $m$!",
        },
        figureAction: {
          "zh-HK": "在圖中設橋樑 $\\triangle PSY$ 面積為 $m$、目標 $\\triangle RSY$ 為 $\\mathrm{Area}(\\triangle PSR) - m$，觀察沿 $SX$ 與 $PR$ 的同高比",
          en: "Let $\\mathrm{Area}(\\triangle PSY) = m$ and $\\mathrm{Area}(\\triangle RSY) = \\mathrm{Area}(\\triangle PSR) - m$, and inspect equal-height ratios along $SX$ and $PR$",
        },
        highlightId: "h-t-bridge",
        reasonChips: [
          {
            id: "rc-23q17-t3",
            label: { "zh-HK": "共頂點同高面積比 (設 △PSY = m)", en: "Equal-height ratio (let △PSY = m)" },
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
        targetExpr: { "zh-HK": "目標：求 $\\mathrm{Area}(\\triangle RSY)$（設橋樑 $\\triangle PSY = m$）", en: "Goal: find Area($\\triangle RSY$) via Area($\\triangle PSY$) $= m$" },
        questionPrompt: {
          "zh-HK": "直接盯着 $\\triangle RSY$ 的話，只有下方對應的相似三角形 $\\triangle PXY$（已知面積 $32\\text{ cm}^2$），還不知邊長比。但留意右下半邊由已知的 $32\\text{ cm}^2$ 與 $58\\text{ cm}^2$ 完整拼成 $\\triangle PQR$，這如何鎖定左上半邊 $\\triangle PSR$ 的總面積？",
          en: "We have similar $\\triangle PXY$ ($32\\text{ cm}^2$), yet no side length ratio. Notice the lower half $\\triangle PQR$ is completely covered by the given $32\\text{ cm}^2$ and $58\\text{ cm}^2$: what does that tell us about $\\mathrm{Area}(\\triangle PSR)$?",
        },
        move: {
          "zh-HK": "由對角線 $PR$ 平分平行四邊形得 $\\mathrm{Area}(\\triangle PSR) = \\mathrm{Area}(\\triangle PQR)$！於是在圖中設緊鄰的橋樑 $\\mathrm{Area}(\\triangle PSY) = m$，目標 $\\mathrm{Area}(\\triangle RSY)$ 即可寫成 $\\mathrm{Area}(\\triangle PSR) - m$！",
          en: "Diagonal $PR$ halves the area, giving $\\mathrm{Area}(\\triangle PSR) = \\mathrm{Area}(\\triangle PQR)$! Let $\\mathrm{Area}(\\triangle PSY) = m$ on the figure, so target $\\mathrm{Area}(\\triangle RSY) = \\mathrm{Area}(\\triangle PSR) - m$!",
        },
        needsLabel: {
          "zh-HK": "以 $m$ 表示兩塊面積後，找出串連 $\\mathrm{Area}(\\triangle PXY)$、$m$ 與 $\\mathrm{Area}(\\triangle RSY)$ 的比例方程",
          en: "With $\\triangle PSY = m$ and $\\triangle RSY = \\mathrm{Area}(\\triangle PSR) - m$, link $\\triangle PXY$, $\\triangle PSY$, and $\\triangle RSY$",
        },
        reasoning: {
          from: {
            "zh-HK": "平行四邊形 PQRS 對角線 PR，右半邊 △PQR 由 32 與 58 拼成",
            en: "Diagonal PR of parallelogram PQRS; lower half △PQR = 32 + 58",
          },
          theorem: {
            "zh-HK": "平行四邊形對角線平分面積",
            en: "Diagonal bisects parallelogram area",
          },
          to: {
            "zh-HK": "Area(△PSR) = Area(△PQR)，設 △PSY = m 則 △RSY = △PSR − m",
            en: "Area(△PSR) = Area(△PQR); let △PSY = m so △RSY = △PSR − m",
          },
        },
        highlightId: "h-b-23q17-l0",
        reasonChips: [
          {
            id: "rc-23q17-l0a",
            label: { "zh-HK": "對角線平分面積 (△PSR = △PQR)", en: "Diagonal splits area (△PSR = △PQR)" },
            highlightId: "h-t-half",
          },
          {
            id: "rc-23q17-l0b",
            label: { "zh-HK": "設 △PSY = m，則 △RSY = △PSR − m", en: "Let △PSY = m, △RSY = △PSR − m" },
            highlightId: "h-b-23q17-l0",
          },
        ],
      },
      {
        id: "23q17-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "找聯立關係：串連 $\\triangle PXY$、$m$ 與 $\\triangle RSY$", en: "Bridge: relate $\\triangle PXY$, $m$, and $\\triangle RSY$" },
        questionPrompt: {
          "zh-HK": "看著圖上的三塊相鄰區域 $\\triangle PXY$（$32$）、$\\triangle PSY$（$m$）與 $\\triangle RSY$：怎麼分別沿著直線 $SX$ 與直線 $PR$，用「同高三角形面積比 $=$ 底邊比」搭出線段比例？",
          en: "Looking at adjacent regions $\\triangle PXY$ ($32$), $\\triangle PSY$ ($m$), and $\\triangle RSY$, how do equal-height triangles along $SX$ and $PR$ convert area ratios into segment ratios?",
        },
        move: {
          "zh-HK": "沿直線 $SX$ 共頂點 $P$ 同高，得 $\\frac{\\mathrm{Area}(\\triangle PXY)}{m} = \\frac{XY}{SY}$；沿直線 $PR$ 共頂點 $S$ 同高，得 $\\frac{m}{\\mathrm{Area}(\\triangle RSY)} = \\frac{PY}{RY}$！只要這兩個線段比相等，立刻就能把 $m$ 寫成方程！",
          en: "Sharing vertex $P$ along $SX$ gives $\\frac{\\mathrm{Area}(\\triangle PXY)}{m} = \\frac{XY}{SY}$; sharing vertex $S$ along $PR$ gives $\\frac{m}{\\mathrm{Area}(\\triangle RSY)} = \\frac{PY}{RY}$!",
        },
        needsLabel: {
          "zh-HK": "需要證明 $XY:SY = PY:RY$ 以把兩邊畫等號",
          en: "Need $XY:SY = PY:RY$ to equate both ratios",
        },
        reasoning: {
          from: {
            "zh-HK": "共頂點 P（沿直線 SX）與共頂點 S（沿直線 PR）的同高三角形",
            en: "Equal-height △s sharing vertex P (along SX) & vertex S (along PR)",
          },
          theorem: {
            "zh-HK": "同高三角形面積比 = 底邊比",
            en: "Area ratio of equal-height △s = base ratio",
          },
          to: {
            "zh-HK": "32 / m = XY / SY 及 m / Area(△RSY) = PY / RY",
            en: "32 / m = XY / SY and m / Area(△RSY) = PY / RY",
          },
        },
        highlightId: "h-b-23q17-l1",
        reasonChips: [
          {
            id: "rc-23q17-l1a",
            label: { "zh-HK": "沿 SX 同高：32 / m = XY / SY", en: "Along SX: 32 / m = XY / SY" },
            highlightId: "h-b-23q17-sx",
          },
          {
            id: "rc-23q17-l1b",
            label: { "zh-HK": "沿 PR 同高：m / Area(△RSY) = PY / RY", en: "Along PR: m / Area(△RSY) = PY / RY" },
            highlightId: "h-b-23q17-pr",
          },
        ],
      },
      {
        id: "23q17-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "沙漏收口：用 $PX \\parallel RS$ 畫出等號並列方程求 $m$", en: "Close loop via $\\triangle PXY \\sim \\triangle RSY$ & set equation for $m$" },
        questionPrompt: {
          "zh-HK": "為什麼交叉線段上的比 $XY:SY$ 必定等於 $PY:RY$？解出 $m$ 後如何求出目標面積？",
          en: "Why must $XY:SY = PY:RY$, and how does solving for $m$ finish the target area?",
        },
        move: {
          "zh-HK": "平行四邊形給出 $PQ \\parallel SR$，令沙漏 $\\triangle PXY \\sim \\triangle RSY$（AAA），對應邊成比例即得 $\\frac{XY}{SY} = \\frac{PY}{RY}$！由此把兩個同高面積比畫等號，列出關於 $m$ 的一元二次方程，解出正根 $m$ 再由 $\\mathrm{Area}(\\triangle PSR) - m$ 即得目標面積！",
          en: "Parallel lines give hourglass $\\triangle PXY \\sim \\triangle RSY$ (AAA), so $\\frac{XY}{SY} = \\frac{PY}{RY}$! Equating the two equal-height area ratios forms a quadratic equation in $m$, whose positive root gives target $\\mathrm{Area}(\\triangle RSY) = \\mathrm{Area}(\\triangle PSR) - m$!",
        },
        reasoning: {
          from: {
            "zh-HK": "平行四邊形對邊 PX ∥ RS 構成沙漏 △PXY 與 △RSY",
            en: "Parallel sides PX ∥ RS forming hourglass △PXY & △RSY",
          },
          theorem: {
            "zh-HK": "相似三角形 (AAA) 與對應邊成比例",
            en: "Similar △s (AAA) & corr. sides proportional",
          },
          to: {
            "zh-HK": "XY / SY = PY / RY，聯立兩面積比列方程解出 m",
            en: "XY / SY = PY / RY, equating ratios to solve for m",
          },
        },
        highlightId: "h-b-23q17-l2",
        reasonChips: [
          {
            id: "rc-23q17-l2",
            label: { "zh-HK": "沙漏相似對應邊成比例 (XY/SY = PY/RY)", en: "corr. sides, similar △s (XY/SY = PY/RY)" },
            highlightId: "h-b-23q17-l2",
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
          "zh-HK": "對角線 $PR$ 把平行四邊形平分成面積相等的兩半，所以上半部 $\\triangle PSR$ 與下半部 $\\triangle PQR$ 同為 $90\\text{ cm}^2$。",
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
                { points: ["P", "S", "R"], tone: "derived", strokeHidden: true, fillHidden: true, label: "△PSR = 90", labelOffset: [40, -121] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "證沙漏相似並建立線段比例關係", en: "Show $\\triangle PXY \\sim \\triangle RSY$ (AAA)" },
        latex: [
          "\\triangle PXY \\sim \\triangle RSY\\quad (\\text{AAA},\\ PQ \\parallel SR)",
          "\\therefore \\dfrac{XY}{SY} = \\dfrac{PY}{RY}",
        ],
        explanation: {
          "zh-HK": "對頂角與內錯角相等得沙漏相似，對應邊成比例立刻打通 $SX$ 與 $PR$ 兩條線段的比。",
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
        title: { "zh-HK": "設 $\\mathrm{Area}(\\triangle PSY) = m$，標出 $m$ 與 $90 - m$ 並列方程", en: "Let Area($\\triangle PSY$) $= m$, mark $m$ & $90-m$, set equation" },
        latex: [
          "\\text{設 } \\mathrm{Area}(\\triangle PSY) = m\\text{ cm}^2,\\quad \\text{則 } \\mathrm{Area}(\\triangle RSY) = (90 - m)\\text{ cm}^2",
          "\\dfrac{32}{m} = \\dfrac{XY}{SY} = \\dfrac{PY}{RY} = \\dfrac{m}{90 - m}",
        ],
        explanation: {
          "zh-HK": "在圖中把 $\\mathrm{Area}(\\triangle PSY)$ 標記為 $m$、$\\mathrm{Area}(\\triangle RSY)$ 標記為 $90 - m$；分別用共頂點 $P$ 與共頂點 $S$ 的同高三角形面積比，即可透過 $XY:SY = PY:RY$ 列出比例方程。",
          en: "Mark $\\mathrm{Area}(\\triangle PSY) = m$ and $\\mathrm{Area}(\\triangle RSY) = 90 - m$ on the diagram; shared-height ratios along $SX$ and $PR$ equate $\\frac{32}{m} = \\frac{m}{90 - m}$.",
        },
        highlightId: "h-fwd-23q17-3-setup",
        reasonChips: [
          {
            id: "rc-23q17-f3a",
            label: { "zh-HK": "標出 △PSY = m（沿 SX 同高比）", en: "Mark △PSY = m (along SX)" },
            highlightId: "h-b-23q17-sx",
            derivedOverlay: {
              polygons: [
                { points: ["P", "S", "Y"], tone: "derived", strokeHidden: true, fillHidden: true, label: "m", labelOffset: [-6, 18] },
              ],
            },
          },
          {
            id: "rc-23q17-f3b",
            label: { "zh-HK": "標出 △RSY = 90 − m（沿 PR 同高比）", en: "Mark △RSY = 90 − m (along PR)" },
            highlightId: "h-b-23q17-pr",
            derivedOverlay: {
              polygons: [
                { points: ["R", "S", "Y"], tone: "secondary", strokeHidden: true, fillHidden: true, label: "90 − m" },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "解二次比例方程求出 $m = 40\\text{ cm}^2$", en: "Solve the quadratic equation for $m = 40\\text{ cm}^2$" },
        latex: [
          "\\dfrac{32}{m} = \\dfrac{m}{90 - m} \\implies m^2 + 32m - 2880 = 0",
          "(m - 40)(m + 72) = 0 \\implies m = 40\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "交叉相乘並因式分解得 $(m - 40)(m + 72) = 0$，負根 $m = -72$ 捨去，求得橋樑面積 $m = 40\\text{ cm}^2$。",
          en: "Cross-multiplying and factoring gives $(m - 40)(m + 72) = 0$; rejecting $m = -72$ yields $m = \\mathrm{Area}(\\triangle PSY) = 40\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-23q17-4",
        reasonChips: [
          {
            id: "rc-23q17-f4",
            label: { "zh-HK": "解出 m = 40 cm²", en: "Solve m = 40 cm²" },
            highlightId: "h-fwd-23q17-4",
            derivedOverlay: {
              polygons: [
                { points: ["P", "S", "Y"], tone: "derived", strokeHidden: true, fillHidden: true, label: "m = 40 cm²", labelOffset: [-6, 18] },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "代入 $90 - m$ 算出目標 $\\triangle RSY$ 面積", en: "Substitute $m = 40$ into $90 - m$" },
        latex: "\\mathrm{Area}(\\triangle RSY) = 90 - m = 90 - 40 = 50\\text{ cm}^2\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "把 $m = 40$ 代入上方 $90 - m$，立刻得到 $\\mathrm{Area}(\\triangle RSY) = 50\\text{ cm}^2$（選 B）。",
          en: "Substituting $m = 40$ into $90 - m$ yields $\\mathrm{Area}(\\triangle RSY) = 50\\text{ cm}^2$ (Option B).",
        },
        highlightId: "h-fwd-23q17-5",
        reasonChips: [
          {
            id: "rc-23q17-f5",
            label: { "zh-HK": "代入 90 − m 得 50 cm²", en: "Substitute 90 − m = 50 cm²" },
            highlightId: "h-fwd-23q17-5",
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
      "zh-HK": "這是極經典的平行四邊形「對線分面積」題！在圖中標出橋樑面積 $m$ 後，沙漏比例必滿足 $\\frac{32}{m} = \\frac{m}{90 - m}$（即 $m^2 = 32 \\times 50 = 1600 \\implies m = 40$）！",
      en: "Classic parallelogram diagonal rule: marking bridge $\\mathrm{Area}(\\triangle PSY) = m$ gives $\\frac{32}{m} = \\frac{m}{90 - m}$, i.e., geometric mean $m = \\sqrt{32 \\times 50} = 40$!",
    },
    commonTrap: {
      "zh-HK": "只算到中間橋樑 $m = 40\\text{ cm}^2$ 便選了 A，或者把四邊形 $QRYX = 58$ 當成對稱面積選了 C。",
      en: "Stopping at bridge area $m = 40$ (A) instead of subtracting $90 - 40 = 50$, or picking $58$ (C).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "解出橋樑 $m = \\mathrm{Area}(\\triangle PSY) = 40$ 就直接停步選了 $40$。", en: "Stops at bridge $m = \\mathrm{Area}(\\triangle PSY) = 40$." },
        check: { "zh-HK": "$m = 40\\text{ cm}^2$ 是左下 $\\triangle PSY$，題目要求是頂部 $\\triangle RSY = 90 - m = 50$。", en: "$40$ is $\\triangle PSY$; subtract from $90$ to get $\\triangle RSY = 50$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$90 - m = 90 - 40 = 50\\text{ cm}^2$（此時相似比 $4:5$，$32:50 = 16:25$）。", en: "Correct: $50\\text{ cm}^2$ (checking ratio $32:50 = 16:25 = (4:5)^2$!)." },
        check: { "zh-HK": "驗算邊比 $4:5 \\implies 32/50 = (4/5)^2$，且 $m = 40$ 為等比中項，完全吻合！", en: "Check $32/50 = (4/5)^2$ and $40/50 = 4/5$: 100% consistent." },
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
        caption: { "zh-HK": "對角線 $PR$ 平分平行四邊形：$\\mathrm{Area}(\\triangle PSR) = 32 + 58 = 90\\text{ cm}^2$", en: "Diagonal $PR$ halves area: $\\mathrm{Area}(\\triangle PSR) = 90\\text{ cm}^2$" },
        polygons: [
          { points: ["P", "S", "R"], tone: "derived", dashed: true, label: "△PSR = 90", labelOffset: [40, -121] },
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
        caption: { "zh-HK": "設橋樑面積 $\\mathrm{Area}(\\triangle PSY) = m$，目標 $\\mathrm{Area}(\\triangle RSY) = 90 - m$", en: "Let bridge $\\mathrm{Area}(\\triangle PSY) = m$, so target $\\mathrm{Area}(\\triangle RSY) = 90 - m$" },
        polygons: [
          { points: ["P", "S", "Y"], tone: "derived", label: "m", labelOffset: [-6, 18] },
          { points: ["P", "X", "Y"], tone: "secondary", dashed: true, label: "32 cm²", labelOffset: [4, 6] },
          { points: ["R", "S", "Y"], tone: "secondary", dashed: true, label: "90 − m" },
        ],
      },
      "h-b-23q17-l0": {
        id: "h-b-23q17-l0",
        caption: { "zh-HK": "因 $\\triangle PSR = 90$，設 $\\mathrm{Area}(\\triangle PSY) = m$，故 $\\mathrm{Area}(\\triangle RSY) = 90 - m$", en: "Since $\\triangle PSR = 90$, let $\\mathrm{Area}(\\triangle PSY) = m$ so $\\mathrm{Area}(\\triangle RSY) = 90 - m$" },
        polygons: [
          { points: ["P", "S", "R"], tone: "secondary", strokeHidden: true, fillHidden: true, label: "△PSR = 90", labelOffset: [40, -121] },
          { points: ["P", "S", "Y"], tone: "derived", label: "m", labelOffset: [-6, 18] },
          { points: ["R", "S", "Y"], tone: "target", label: "90 − m" },
        ],
        segments: [{ a: "P", b: "R", tone: "secondary" }],
      },
      "h-b-23q17-l1": {
        id: "h-b-23q17-l1",
        caption: { "zh-HK": "在圖中同時看三塊面積 $32$、$m$ 與 $90 - m$，沿 $SX$ 與 $PR$ 取同高面積比", en: "Compare $32$, $m$, and $90 - m$ along lines $SX$ and $PR$" },
        polygons: [
          { points: ["P", "S", "R"], tone: "secondary", strokeHidden: true, fillHidden: true, label: "△PSR = 90", labelOffset: [40, -121] },
          { points: ["P", "S", "Y"], tone: "derived", label: "m", labelOffset: [-6, 18] },
          { points: ["P", "X", "Y"], tone: "secondary", dashed: true, label: "32 cm²", labelOffset: [4, 6] },
          { points: ["R", "S", "Y"], tone: "secondary", dashed: true, label: "90 − m" },
        ],
        segments: [
          { a: "S", b: "X", tone: "auxiliary" },
          { a: "P", b: "R", tone: "derived" },
        ],
      },
      "h-b-23q17-sx": {
        id: "h-b-23q17-sx",
        caption: { "zh-HK": "共頂點 $P$ 沿直線 $SX$ 同高：$\\frac{32}{m} = \\frac{XY}{SY}$", en: "Shared vertex $P$ along $SX$: $\\frac{32}{m} = \\frac{XY}{SY}$" },
        polygons: [
          { points: ["P", "X", "Y"], tone: "secondary", label: "32 cm²", labelOffset: [4, 6] },
          { points: ["P", "S", "Y"], tone: "derived", label: "m", labelOffset: [-6, 18] },
        ],
        segments: [
          { a: "X", b: "Y", tone: "secondary", label: "XY", labelOffset: [-18, 6] },
          { a: "S", b: "Y", tone: "derived", label: "SY", labelOffset: [14, -10] },
        ],
      },
      "h-b-23q17-pr": {
        id: "h-b-23q17-pr",
        caption: { "zh-HK": "共頂點 $S$ 沿直線 $PR$ 同高：$\\frac{m}{90-m} = \\frac{PY}{RY}$", en: "Shared vertex $S$ along $PR$: $\\frac{m}{90-m} = \\frac{PY}{RY}$" },
        polygons: [
          { points: ["P", "S", "Y"], tone: "derived", label: "m", labelOffset: [-6, 18] },
          { points: ["R", "S", "Y"], tone: "secondary", label: "90 − m" },
        ],
        segments: [
          { a: "P", b: "Y", tone: "derived", label: "PY", labelOffset: [12, 6] },
          { a: "R", b: "Y", tone: "secondary", label: "RY" },
        ],
      },
      "h-b-23q17-l2": {
        id: "h-b-23q17-l2",
        caption: { "zh-HK": "沙漏 $\\triangle PXY \\sim \\triangle RSY$ 把兩比畫等號：$\\frac{32}{m} = \\frac{m}{90 - m}$", en: "Hourglass $\\triangle PXY \\sim \\triangle RSY$ equates $\\frac{32}{m} = \\frac{m}{90 - m}$" },
        polygons: [
          { points: ["P", "X", "Y"], tone: "secondary", label: "32 cm²", labelOffset: [4, 6] },
          { points: ["R", "S", "Y"], tone: "derived", label: "90 − m" },
          { points: ["P", "S", "Y"], tone: "derived", dashed: true, fillHidden: true, label: "m", labelOffset: [-6, 18] },
        ],
        angles: [
          { vertex: "Y", arm1: "P", arm2: "X", tone: "derived", radius: 11 },
          { vertex: "Y", arm1: "R", arm2: "S", tone: "derived", radius: 11 },
        ],
      },
      "h-fwd-23q17-1": {
        id: "h-fwd-23q17-1",
        caption: { "zh-HK": "對角線平分平行四邊形：$\\mathrm{Area}(\\triangle PSR) = 32 + 58 = 90\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle PSR) = 90\\text{ cm}^2$" },
        polygons: [{ points: ["P", "S", "R"], tone: "derived", label: "△PSR = 90", labelOffset: [40, -121] }],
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
      "h-fwd-23q17-3-setup": {
        id: "h-fwd-23q17-3-setup",
        caption: { "zh-HK": "標出 $\\mathrm{Area}(\\triangle PSY) = m$ 與 $\\mathrm{Area}(\\triangle RSY) = 90 - m$，得 $\\frac{32}{m} = \\frac{m}{90-m}$", en: "Mark $m$ and $90 - m$: $\\frac{32}{m} = \\frac{m}{90 - m}$" },
        polygons: [
          { points: ["P", "S", "Y"], tone: "derived", label: "m", labelOffset: [-6, 18] },
          { points: ["R", "S", "Y"], tone: "secondary", label: "90 − m" },
          { points: ["P", "X", "Y"], tone: "secondary", dashed: true, label: "32 cm²", labelOffset: [4, 6] },
        ],
      },
      "h-fwd-23q17-4": {
        id: "h-fwd-23q17-4",
        caption: { "zh-HK": "由 $\\frac{32}{m} = \\frac{m}{90-m}$ 解出 $m = \\mathrm{Area}(\\triangle PSY) = 40\\text{ cm}^2$", en: "Solving gives $m = \\mathrm{Area}(\\triangle PSY) = 40\\text{ cm}^2$" },
        polygons: [{ points: ["P", "S", "Y"], tone: "derived", label: "m = 40 cm²", labelOffset: [-6, 18] }],
      },
      "h-fwd-23q17-5": {
        id: "h-fwd-23q17-5",
        caption: { "zh-HK": "$90 - m = 90 - 40 = 50\\text{ cm}^2$", en: "$90 - m = 90 - 40 = 50\\text{ cm}^2$" },
        polygons: [
          { points: ["P", "S", "Y"], tone: "secondary", dashed: true, label: "m = 40 cm²", labelOffset: [-6, 18] },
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
        reasoning: {
          from: {
            "zh-HK": "三正多邊形公共邊傳遞 AB = AD = AG = AK",
            en: "Shared edges of regular polygons give AB = AD = AG = AK",
          },
          theorem: {
            "zh-HK": "等腰三角形底角 (base ∠s, isos. △)",
            en: "base ∠s, isos. △ABK",
          },
          to: {
            "zh-HK": "△ABK 等腰，求底角 ∠ABK 轉化為求頂角 ∠BAK",
            en: "Isosceles △ABK reduces base ∠ABK to apex ∠BAK",
          },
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
          "zh-HK": "由正多邊形內角公式 $\\frac{(n-2)\\times 180^{\\circ}}{n}$ 分別求得 $\\angle BAD$、$\\angle DAG$、$\\angle GAK$，再以同頂角和 $360^{\\circ}$ 減出頂角 $\\angle BAK$，最後在等腰 $\\triangle ABK$ 用 $\\frac{180^{\\circ} - \\angle BAK}{2}$ 即得目標 $\\angle ABK$！",
          en: "Use the regular polygon interior-angle formula $\\frac{(n-2)\\times 180^{\\circ}}{n}$ to get $\\angle BAD$, $\\angle DAG$, and $\\angle GAK$, subtract from $360^{\\circ}$ for apex $\\angle BAK$, and apply $\\frac{180^{\\circ} - \\angle BAK}{2}$ in isosceles $\\triangle ABK$ to finish $\\angle ABK$!",
        },
        reasoning: {
          from: {
            "zh-HK": "繞頂點 A 的正方形、正五邊形、正六邊形三隻內角",
            en: "Three regular polygon interior angles meeting at vertex A",
          },
          theorem: {
            "zh-HK": "正多邊形內角公式與同頂角 (∠s at a pt.)",
            en: "Regular polygon interior ∠s & ∠s at a pt. (360°)",
          },
          to: {
            "zh-HK": "由 360° 減去三內角定出頂角 ∠BAK，閉合全鏈",
            en: "Subtract the three angles from 360° to lock ∠BAK",
          },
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
