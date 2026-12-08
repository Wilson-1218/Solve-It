import type { LabPrototype } from "../types";

export const WAVE_1_2026: LabPrototype[] = [
  {
    id: "dse-2026-p2-q38",
    questionId: "dse-2026-p2-q38",
    wave: 1,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 1 · 圓與切線（Section B）",
      en: "Wave 1 · Circle & Tangent (Section B)",
    },
    title: {
      "zh-HK": "2026 P2 Q38 · 平行弦遇上切線：先連 $BC$ 把目標角搬家",
      en: "2026 P2 Q38 · Parallel Chord & Tangent: Join BC to Move the Target Angle",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 切線與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · Tangent & Alternate Segment",
    },
    summary: {
      "zh-HK":
        "直接盯著所求角 $\\angle ADE$ 會在 $\\triangle ADE$ 裡卡死；從所求倒推，連輔助弦 $BC$ 後把目標轉成 $\\angle ACB$，兩條思路剛好一起匯合到 $\\triangle CET$ 的 $\\angle TCE$。",
      en: "Staring directly at $\\angle ADE$ stalls inside $\\triangle ADE$. Working backwards from the goal, drawing chord $BC$ moves $\\angle ADE$ to $\\angle ACB$, and both base angles of $\\triangle ABC$ meet at $\\angle TCE$ inside $\\triangle CET$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是一個圓", en: "$ABCD$ is a circle" },
        translationId: "t-circle",
      },
      {
        text: {
          "zh-HK": "。$AC$ 與 $BD$ 相交於點 $E$。把 $BD$ 延長至點 $T$，使得 ",
          en: ". $AC$ and $BD$ intersect at the point $E$. $BD$ is produced to the point $T$ such that ",
        },
      },
      {
        text: { "zh-HK": "$TC$ 為該圓的切線", en: "$TC$ is tangent to the circle" },
        translationId: "t-tangent",
      },
      { text: { "zh-HK": "。已知 ", en: ". It is given that " } },
      {
        text: { "zh-HK": "$AB \\parallel TC$", en: "$AB\\parallel TC$" },
        translationId: "t-parallel",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: {
          "zh-HK": "$\\angle AED=85^{\\circ}$ 及 $\\angle CTE=23^{\\circ}$",
          en: "$\\angle AED=85^{\\circ}$ and $\\angle CTE=23^{\\circ}$",
        },
        translationId: "t-angles",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\angle ADE=$", en: "$\\angle ADE=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q38-parallel",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行標記", en: "Parallel" },
        stemFact: { "zh-HK": "$AB \\parallel TC$", en: "$AB \\parallel TC$" },
        markNote: {
          "zh-HK": "在弦 $AB$ 與切線 $CT$ 上標單箭號（//）",
          en: "Mark single parallel arrows on $AB$ and $CT$",
        },
        highlightId: "h-given-parallel",
        persistentOverlay: {
          segments: [
            { a: "B", b: "A", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "C", b: "T", tone: "primary", parallelCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q38-aed",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle AED = 85^{\\circ}$", en: "$\\angle AED = 85^{\\circ}$" },
        markNote: {
          "zh-HK": "在交點 $E$ 標出藍色角扇與 $85^{\\circ}$",
          en: "Mark blue angle wedge and $85^{\\circ}$ at intersection $E$",
        },
        highlightId: "h-given-aed",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 24, label: "85°", labelOffset: [-8, -6] },
          ],
        },
      },
      {
        id: "dm-q38-cte",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle CTE = 23^{\\circ}$", en: "$\\angle CTE = 23^{\\circ}$" },
        markNote: {
          "zh-HK": "在點 $T$ 標出藍色角扇與 $23^{\\circ}$",
          en: "Mark blue angle wedge and $23^{\\circ}$ at vertex $T$",
        },
        highlightId: "h-given-cte",
        persistentOverlay: {
          angles: [
            { vertex: "T", arm1: "C", arm2: "E", tone: "primary", radius: 46, label: "23°" },
          ],
        },
      },
      {
        id: "dm-q38-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ADE$", en: "Find $\\angle ADE$" },
        markNote: {
          "zh-HK": "在頂點 $D$ 標出紅色角扇與「?」，一眼鎖定目標",
          en: "Mark target angle wedge and '?' at vertex $D$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 24, label: "?", labelOffset: [12, 6] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-circle",
        cue: {
          "zh-HK": "$ABCD$ 是一個圓（且 $A,E,C$ 與 $B,E,D,T$ 共線）",
          en: "$ABCD$ is a circle ($A,E,C$ and $B,E,D,T$ are collinear)",
        },
        translation: {
          "zh-HK": "同弓形內的圓周角相等；看目標 $\\angle ADE$，它對着弧 $AB$，可以把頂點沿圓周搬到 $C$。",
          en: "Angles in the same segment are equal; target $\\angle ADE$ subtends arc $AB$, so it can move to vertex $C$.",
        },
        figureAction: {
          "zh-HK": "認出弧 $AB$，連輔助弦 $BC$ 即可把 $\\angle ADE$ 搬到同弓形圓周角 $\\angle ACB$",
          en: "Spot arc $AB$ and draw chord $BC$ to shift $\\angle ADE$ to $\\angle ACB$",
        },
        highlightId: "h-circle",
        calloutOffset: [115, -125],
        reasonChips: [
          {
            id: "rc-t-circle",
            label: { "zh-HK": "看圖：補連 BC 與同弧圓周角 ∠ACB", en: "Figure: chord BC & ∠ACB on arc AB" },
            highlightId: "h-circle",
          },
        ],
      },
      {
        id: "t-tangent",
        cue: {
          "zh-HK": "$TC$ 為圓於點 $C$ 的切線",
          en: "$TC$ is tangent to the circle at $C$",
        },
        translation: {
          "zh-HK": "切線在 $C$ 點接出弦 $AC$，立刻想起「交錯弓形的圓周角」：只要連 $BC$，就有 $\\angle TCE = \\angle ABC$。",
          en: "A tangent at $C$ meeting chord $AC$ triggers the alternate segment theorem: once $BC$ is drawn, $\\angle TCE = \\angle ABC$.",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $BC$，把切線 $TC$ 與弦 $AC$ 夾出的 $\\angle TCE$ 對準交錯弓形的圓周角 $\\angle ABC$",
          en: "Draw chord $BC$ to pair tangent-chord angle $\\angle TCE$ with $\\angle ABC$",
        },
        highlightId: "h-tangent",
        calloutOffset: [-33, -50],
        reasonChips: [
          {
            id: "rc-t-tangent",
            label: { "zh-HK": "補連 BC 與交錯弓形的圓周角 ∠TCE = ∠ABC", en: "Chord BC & alt. segment (∠TCE = ∠ABC)" },
            highlightId: "h-tangent",
          },
        ],
      },
      {
        id: "t-parallel",
        cue: {
          "zh-HK": "$AB \\parallel TC$",
          en: "$AB \\parallel TC$",
        },
        translation: {
          "zh-HK": "平行線配截線出 Z 形內錯角：截線 $AC$ 給出 $\\angle BAC = \\angle TCE$；截線 $BT$ 給出 $\\angle ABD = \\angle CTE = 23^{\\circ}$。",
          en: "Parallel lines create Z-shaped alternate angles: transversal $AC$ gives $\\angle BAC = \\angle TCE$, and $BT$ gives $\\angle ABD = \\angle CTE = 23^{\\circ}$.",
        },
        figureAction: {
          "zh-HK": "順着左圖 // 符號，看截線 $AC$（雙弧 $\\angle BAC = \\angle TCE$）與截線 $BT$（單弧 $23^{\\circ}$）",
          en: "Follow // arrows along $AC$ (double-arc $\\angle BAC = \\angle TCE$) and $BT$ (single-arc $23^{\\circ}$)",
        },
        highlightId: "h-parallel",
        calloutOffset: [163, -38],
        reasonChips: [
          {
            id: "rc-t-parallel",
            label: { "zh-HK": "兩組內錯角 / two pairs of alt. ∠s", en: "Two pairs of alt. ∠s (AB // TC)" },
            highlightId: "h-parallel",
          },
        ],
      },
      {
        id: "t-angles",
        cue: {
          "zh-HK": "$\\angle AED=85^{\\circ}$ 且 $\\angle CTE=23^{\\circ}$",
          en: "$\\angle AED=85^{\\circ}$ and $\\angle CTE=23^{\\circ}$",
        },
        translation: {
          "zh-HK": "因為 $A,E,C$ 成直線，$\\angle AED=85^{\\circ}$ 旁邊的鄰補角 $\\angle CET$ 可由 $180^{\\circ} - \\angle AED$ 得出，令 $\\triangle CET$ 立即湊齊兩個內角！",
          en: "Because $A,E,C$ is a straight line, adjacent angle $\\angle CET = 180^{\\circ} - \\angle AED$, filling two angles of $\\triangle CET$!",
        },
        figureAction: {
          "zh-HK": "由直線 $AEC$ 補出鄰補角 $\\angle CET$（$= 180^{\\circ} - \\angle AED$），連同 $23^{\\circ}$ 湊齊 $\\triangle CET$ 兩角",
          en: "Straight line $AEC$ gives adjacent $\\angle CET$ ($= 180^{\\circ} - \\angle AED$) alongside $23^{\\circ}$ inside $\\triangle CET$",
        },
        highlightId: "h-given-angles",
        calloutOffset: [-76, 109],
        reasonChips: [
          {
            id: "rc-t-angles",
            label: { "zh-HK": "補出鄰補角 ∠CET (adj. ∠s on st. line)", en: "Adjacent ∠CET on straight line AEC" },
            highlightId: "h-given-angles",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q38-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle ADE$", en: "Goal: find $\\angle ADE$" },
        questionPrompt: {
          "zh-HK": "先看 $\\triangle ADE$，只有 $\\angle AED=85^{\\circ}$，連 $\\angle DAE$ 也不知道，直接硬算會卡死。",
          en: "Inside $\\triangle ADE$, we only know $\\angle AED=85^{\\circ}$ and lack $\\angle DAE$, so direct computation stalls.",
        },
        move: {
          "zh-HK": "不死守頂點 $D$，改問：圓上有沒有另一個角與 $\\angle ADE$ 對着同一段弧 $AB$？",
          en: "Don't stay stuck at $D$: can another inscribed angle subtend the same arc $AB$?",
        },
        needsLabel: {
          "zh-HK": "把目標角搬到同時接觸切線與平行線的頂點 $C$",
          en: "Move the target angle to vertex $C$ where both tangent and parallel meet",
        },
        reasoning: {
          from: { "zh-HK": "目標角 ∠ADE 對着弧 AB", en: "Target ∠ADE subtends arc AB" },
          theorem: { "zh-HK": "目標角定位與轉移策略", en: "Locate & transfer target angle" },
          to: { "zh-HK": "尋找同弧 AB 的等角 ∠ACB", en: "Shift target to ∠ACB on arc AB" },
        },
        highlightId: "h-target",
        calloutOffset: [118, -119],
        reasonChips: [
          {
            id: "rc-q38-l0",
            label: { "zh-HK": "所求角 $\\angle ADE$（對弧 $AB$）", en: "Target $\\angle ADE$ (on arc $AB$)" },
            highlightId: "h-target",
          },
        ],
      },
      {
        id: "q38-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "轉移目標：求 $\\angle ACB$",
          en: "Shifted goal: find $\\angle ACB$",
        },
        questionPrompt: {
          "zh-HK": "為什麼選 $C$？因為 $C$ 同時在弦 $AC$（有平行線）與切線 $TC$（可用交錯弓形的圓周角）上！",
          en: "Why move to $C$? Because $C$ touches both $AB\\parallel TC$ and the tangent $TC$!",
        },
        move: {
          "zh-HK": "連輔助線 $BC$，把對着弧 $AB$ 的 $\\angle ADE$（即 $\\angle ADB$）轉移成同弧圓周角 $\\angle ACB$。",
          en: "Draw auxiliary chord $BC$ to transfer $\\angle ADE$ ($=\\angle ADB$) on arc $AB$ to $\\angle ACB$.",
        },
        needsLabel: {
          "zh-HK": "要算 $\\angle ACB$，看 $\\triangle ABC$ 的另外兩個角：$\\angle BAC$ 與 $\\angle ABC$",
          en: "To get $\\angle ACB$, look at the other two angles in $\\triangle ABC$: $\\angle BAC$ and $\\angle ABC$",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 BC；∠ADE 與 ∠ACB 同對弧 AB", en: "Draw chord BC; ∠ADE & ∠ACB on arc AB" },
          theorem: { "zh-HK": "同弓形內的圓周角 (∠s in the same segment)", en: "∠s in the same segment" },
          to: { "zh-HK": "轉化目標：∠ADE = ∠ACB", en: "Shifted goal: ∠ADE = ∠ACB" },
        },
        highlightId: "h-same-segment",
        calloutOffset: [17, -16],
        reasonChips: [
          {
            id: "rc-q38-l1",
            label: { "zh-HK": "同弓形內的圓周角 / ∠s in the same segment", en: "∠s in the same segment (arc AB)" },
            highlightId: "h-same-segment",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "B", b: "C", role: "solution", solutionStep: 2 },
        ],
      },
      {
        id: "q38-l2",
        layer: 2,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "鎖定 $\\triangle ABC$：需找 $\\angle BAC$ 與 $\\angle ABC$",
          en: "In $\\triangle ABC$: need $\\angle BAC$ and $\\angle ABC$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle ABC$ 的三個內角和是 $180^{\\circ}$，只要知道另外兩個底角，就能立即解出 $\\angle ACB$。",
          en: "In $\\triangle ABC$, angles sum to $180^{\\circ}$; finding the two remaining angles immediately yields $\\angle ACB$.",
        },
        move: {
          "zh-HK": "把大目標分拆成兩條小線索：左線找 $\\angle BAC$，右線找 $\\angle ABC$。",
          en: "Split into two sub-questions: Branch A finds $\\angle BAC$, Branch B finds $\\angle ABC$.",
        },
        needsLabel: {
          "zh-HK": "分別對接平行線 $AB \\parallel TC$ 與切線 $TC$",
          en: "Connect each branch to $AB\\parallel TC$ and tangent $TC$",
        },
        reasoning: {
          from: { "zh-HK": "△ABC 中另外兩角 ∠BAC 與 ∠ABC", en: "Remaining angles ∠BAC & ∠ABC in △ABC" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "∠ sum of △ABC" },
          to: { "zh-HK": "∠ACB = 180° − ∠BAC − ∠ABC", en: "∠ACB = 180° − ∠BAC − ∠ABC" },
        },
        highlightId: "h-tri-abc",
        calloutOffset: [-2, 12],
        reasonChips: [
          {
            id: "rc-q38-l2",
            label: { "zh-HK": "三角形內角和 / ∠ sum of △ABC", en: "∠ sum of △ABC" },
            highlightId: "h-tri-abc",
          },
        ],
      },
      {
        id: "q38-l3a",
        layer: 3,
        branch: "A",
        kind: "bridge",
        targetExpr: {
          "zh-HK": "支線 A：求 $\\angle BAC$",
          en: "Branch A: find $\\angle BAC$",
        },
        questionPrompt: {
          "zh-HK": "$BA$ 與 $CT$ 平行，中間被 $AC$ 斜切過去，形成什麼角？",
          en: "$BA$ and $CT$ are parallel, cut by transversal $AC$. Which angle equals $\\angle BAC$?",
        },
        move: {
          "zh-HK": "用 Z 形內錯角，把 $\\angle BAC$ 直接換成切線旁的 $\\angle TCE$。",
          en: "By alternate angles on $AB\\parallel TC$, $\\angle BAC$ equals $\\angle TCE$.",
        },
        needsLabel: {
          "zh-HK": "匯合至橋樑角 $\\angle TCE$",
          en: "Converges on bridge angle $\\angle TCE$",
        },
        reasoning: {
          from: { "zh-HK": "AB // TC，截線 AC", en: "AB // TC with transversal AC" },
          theorem: { "zh-HK": "平行線內錯角 (alt. ∠s, AB // TC)", en: "alt. ∠s, AB // TC" },
          to: { "zh-HK": "∠BAC = ∠TCE", en: "∠BAC = ∠TCE" },
        },
        highlightId: "h-alt-angles-ac",
        reasonChips: [
          {
            id: "rc-q38-l3a",
            label: { "zh-HK": "平行線內錯角 / alt. ∠s, AB // TC", en: "alt. ∠s, AB // TC" },
            highlightId: "h-alt-angles-ac",
          },
        ],
      },
      {
        id: "q38-l3b",
        layer: 3,
        branch: "B",
        kind: "bridge",
        targetExpr: {
          "zh-HK": "支線 B：求 $\\angle ABC$",
          en: "Branch B: find $\\angle ABC$",
        },
        questionPrompt: {
          "zh-HK": "$TC$ 在 $C$ 點切圓，弦 $AC$ 夾出 $\\angle TCA$（即 $\\angle TCE$），它與哪一個交錯弓形的圓周角相等？",
          en: "Tangent $TC$ and chord $AC$ form $\\angle TCA$ ($=\\angle TCE$). Which inscribed angle sits in the alternate segment?",
        },
        move: {
          "zh-HK": "用交錯弓形的圓周角，竟然也得到 $\\angle ABC = \\angle TCE$！（驚喜：$\\triangle ABC$ 原來等腰！）",
          en: "By angle in the alternate segment, $\\angle ABC = \\angle TCE$ too! Both branches meet at $\\angle TCE$, making $\\triangle ABC$ isosceles!",
        },
        needsLabel: {
          "zh-HK": "同樣匯合至橋樑角 $\\angle TCE$",
          en: "Also converges on bridge angle $\\angle TCE$",
        },
        reasoning: {
          from: { "zh-HK": "切線 TC 切圓於 C，弦 AC 與輔助弦 BC", en: "Tangent TC at C, chord AC & chord BC" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment)", en: "∠ in alt. segment" },
          to: { "zh-HK": "∠ABC = ∠TCE", en: "∠ABC = ∠TCE" },
        },
        highlightId: "h-alt-segment",
        reasonChips: [
          {
            id: "rc-q38-l3b",
            label: { "zh-HK": "交錯弓形的圓周角 / ∠ in alt. segment", en: "∠ in alt. segment" },
            highlightId: "h-alt-segment",
          },
        ],
      },
      {
        id: "q38-l4",
        layer: 4,
        kind: "given",
        targetExpr: {
          "zh-HK": "匯合終點：在 $\\triangle CET$ 求 $\\angle TCE$",
          en: "Convergence: find $\\angle TCE$ in $\\triangle CET$",
        },
        questionPrompt: {
          "zh-HK": "兩條支線一起指著同一個角 $\\angle TCE$，而 $\\triangle CET$ 裡只有已知的 $23^{\\circ}$ 與外面的 $85^{\\circ}$。",
          en: "Both branches point to $\\angle TCE$. Inside $\\triangle CET$, we already have $23^{\\circ}$ and exterior-adjacent $85^{\\circ}$.",
        },
        move: {
          "zh-HK": "先用共線 $A,E,C$ 的鄰補角得 $\\angle CET = 180^{\\circ} - \\angle AED$，再在 $\\triangle CET$ 內連同已知 $\\angle CTE = 23^{\\circ}$ 用三角形內角和鎖定 $\\angle TCE$，整條推理鏈全部閉合！",
          en: "Use straight line $AEC$ for adjacent $\\angle CET = 180^{\\circ} - \\angle AED$, then combine with $\\angle CTE = 23^{\\circ}$ via angle sum of $\\triangle CET$ to determine $\\angle TCE$ — the full chain closes!",
        },
        reasoning: {
          from: { "zh-HK": "直線 AEC 上 ∠AED = 85° 與 ∠CTE = 23°", en: "∠AED = 85° on line AEC & ∠CTE = 23°" },
          theorem: { "zh-HK": "直線上的鄰角 + 三角形內角和 (adj. ∠s on st. line + ∠ sum of △)", en: "adj. ∠s on st. line + ∠ sum of △CET" },
          to: { "zh-HK": "在 △CET 鎖定橋樑角 ∠TCE", en: "Determine bridge angle ∠TCE in △CET" },
        },
        highlightId: "h-tri-cet",
        calloutOffset: [-78, 127],
        reasonChips: [
          {
            id: "rc-q38-l4-adj",
            label: { "zh-HK": "直線上的鄰角 / adj. ∠s on st. line", en: "adj. ∠s on st. line" },
            highlightId: "h-adj-line",
          },
          {
            id: "rc-q38-l4-tri",
            label: { "zh-HK": "三角形內角和 / ∠ sum of △CET", en: "∠ sum of △CET" },
            highlightId: "h-tri-cet",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "求交點鄰角 $\\angle CET$", en: "Find adjacent angle $\\angle CET$" },
        latex: "\\angle CET = 180^{\\circ} - 85^{\\circ} = 95^{\\circ}",
        explanation: {
          "zh-HK": "$A,E,C$ 共線，把已知的 $\\angle AED=85^{\\circ}$ 送進 $\\triangle CET$。",
          en: "$A,E,C$ is a straight line, bringing the given $85^{\\circ}$ into $\\triangle CET$.",
        },
        highlightId: "h-fwd-q38-adj",
        reasonChips: [
          {
            id: "rc-q38-f1",
            label: { "zh-HK": "直線上的鄰角 / adj. ∠s on st. line", en: "adj. ∠s on st. line" },
            highlightId: "h-fwd-q38-adj",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "C", arm2: "T", tone: "derived", radius: 26, label: "95°" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在 $\\triangle CET$ 算出橋樑角 $\\angle TCE$", en: "Solve bridge angle $\\angle TCE$ in $\\triangle CET$" },
        latex: "\\angle TCE = 180^{\\circ} - 95^{\\circ} - 23^{\\circ} = 62^{\\circ}",
        explanation: {
          "zh-HK": "合用剛剛的 $95^{\\circ}$ 與已知 $\\angle CTE=23^{\\circ}$，一次求得核心橋樑角。",
          en: "Combine $95^{\\circ}$ with the given $\\angle CTE=23^{\\circ}$ to get the bridge angle.",
        },
        highlightId: "h-fwd-q38-cet",
        calloutOffset: [14, 17],
        reasonChips: [
          {
            id: "rc-q38-f2",
            label: { "zh-HK": "三角形內角和 / ∠ sum of △CET", en: "∠ sum of △CET" },
            highlightId: "h-fwd-q38-cet",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "T", arm2: "E", tone: "derived", radius: 28, label: "62°" },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "雙線把 $62^{\\circ}$ 送進 $\\triangle ABC$ 的兩底角", en: "Transfer $62^{\\circ}$ to both base angles of $\\triangle ABC$" },
        latex: [
          "\\angle BAC = \\angle TCE = 62^{\\circ}",
          "\\angle ABC = \\angle TCE = 62^{\\circ}",
        ],
        explanation: {
          "zh-HK": "由平行線內錯角（$AB \\parallel TC$）得 $\\angle BAC=62^{\\circ}$，並由交錯弓形的圓周角得 $\\angle ABC=62^{\\circ}$，所以 $\\triangle ABC$ 兩底角均為 $62^{\\circ}$。",
          en: "Alternate angles ($AB \\parallel TC$) give $\\angle BAC=62^{\\circ}$ and angle in the alternate segment gives $\\angle ABC=62^{\\circ}$, making both base angles of $\\triangle ABC$ equal to $62^{\\circ}$.",
        },
        highlightId: "h-fwd-q38-base",
        calloutOffset: [-3, 21],
        proofReasons: [
          { id: "alt-segment", zh: "交錯弓形的圓周角", en: "∠ in alt. segment" },
          { id: "alt-angles", zh: "平行線內錯角", en: "alt. ∠s, // lines" },
        ],
        reasonChips: [
          {
            id: "rc-q38-f3a",
            label: { "zh-HK": "平行線內錯角 / alt. ∠s", en: "alt. ∠s, AB // TC" },
            highlightId: "h-fwd-q38-alt",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 26, label: "62°" },
              ],
            },
          },
          {
            id: "rc-q38-f3b",
            label: { "zh-HK": "交錯弓形的圓周角 / ∠ in alt. segment", en: "∠ in alt. segment" },
            highlightId: "h-fwd-q38-seg",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 26, label: "62°" },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle ABC$ 用三角形內角和求 $\\angle ACB$", en: "Find $\\angle ACB$ by angle sum of $\\triangle ABC$" },
        latex: "\\angle ACB = 180^{\\circ} - 62^{\\circ} - 62^{\\circ} = 56^{\\circ}",
        explanation: {
          "zh-HK": "在等腰 $\\triangle ABC$ 中已知兩個底角都是 $62^{\\circ}$，由三角形內角和減去兩底角即得 $\\angle ACB = 56^{\\circ}$。",
          en: "In isosceles $\\triangle ABC$, subtracting both $62^{\\circ}$ base angles from $180^{\\circ}$ gives $\\angle ACB = 56^{\\circ}$.",
        },
        highlightId: "h-fwd-q38-abc",
        proofReasons: [
          { id: "angle-sum-tri", zh: "三角形內角和", en: "∠ sum of △" },
        ],
        reasonChips: [
          {
            id: "rc-q38-f4",
            label: { "zh-HK": "三角形內角和 / ∠ sum of △", en: "∠ sum of △ABC" },
            highlightId: "h-fwd-q38-abc",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 28, label: "56°" },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "同弧搬回所求角 $\\angle ADE$", en: "Return to target $\\angle ADE$" },
        latex: "\\angle ADE = \\angle ACB = 56^{\\circ}\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "$\\angle ADE$ 與 $\\angle ACB$ 同對着弧 $AB$，大小相等，答案是 $56^{\\circ}$。",
          en: "$\\angle ADE$ and $\\angle ACB$ stand on the same arc $AB$, so $\\angle ADE = 56^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-q38-same-seg",
        reasonChips: [
          {
            id: "rc-q38-f5",
            label: { "zh-HK": "同弓形內的圓周角 / ∠s in the same segment", en: "∠s in the same segment" },
            highlightId: "h-fwd-q38-same-seg",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 22, label: "56°", labelOffset: [10, 2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK":
        "倒推時先連 $BC$ 把目標角搬到 $\\angle ACB$，才會發現內錯角與交錯弓形的圓周角竟然指著同一個 $\\angle TCE$；動筆寫時則反過來從 $\\triangle CET$ 一路順推回 $\\angle ADE$。",
      en: "Thinking backwards reveals why drawing $BC$ unlocks the symmetry: both the parallel line and the tangent point to $\\angle TCE$. Writing forwards simply walks from $\\triangle CET$ back to $\\angle ADE$.",
    },
    commonTrap: {
      "zh-HK":
        "算出 $\\angle TCE=62^{\\circ}$ 後，誤以為它直接等於 $\\angle ADE$ 而錯選 C；其實 $62^{\\circ}$ 是等腰 $\\triangle ABC$ 的兩個底角，頂角才是 $56^{\\circ}$。",
      en: "Stopping at $\\angle TCE=62^{\\circ}$ and picking C: $62^{\\circ}$ gives the two base angles of isosceles $\\triangle ABC$, while the apex angle $\\angle ACB=\\angle ADE$ is $56^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: {
          "zh-HK": "只用 $\\angle ABD=23^{\\circ}$ 與 $85^{\\circ}$ 相減或錯拼差角（$39^{\\circ}$）。",
          en: "Tries to subtract $2\\times 23^{\\circ}$ from $85^{\\circ}$ ($39^{\\circ}$).",
        },
        check: {
          "zh-HK": "沒有把目標轉到對弧 $AB$ 的 $\\angle ACB$，也沒用到切線條件。",
          en: "Never uses the tangent at $C$ or the shift to $\\angle ACB$.",
        },
      },
      {
        choice: "B",
        why: {
          "zh-HK": "正確答案：$\\angle ADE = \\angle ACB = 180^{\\circ} - 62^{\\circ} - 62^{\\circ} = 56^{\\circ}$。",
          en: "Correct: $\\angle ADE = \\angle ACB = 180^{\\circ} - 62^{\\circ} - 62^{\\circ} = 56^{\\circ}$.",
        },
        check: {
          "zh-HK": "四步推理全部閉合，完美用齊已知角與切線、平行線。",
          en: "Uses every given angle, parallel line, and tangent condition.",
        },
      },
      {
        choice: "C",
        why: {
          "zh-HK": "停在橋樑角 $\\angle TCE=62^{\\circ}$，直接當成所求角。",
          en: "Stops halfway at $\\angle TCE = 62^{\\circ}$.",
        },
        check: {
          "zh-HK": "$62^{\\circ}$ 是 $\\angle BAC$ 與 $\\angle ABC$，還要在 $\\triangle ABC$ 用 $180^{\\circ}-2\\times 62^{\\circ}$。",
          en: "$62^{\\circ}$ is each base angle of $\\triangle ABC$, not the apex angle $\\angle ACB$.",
        },
      },
      {
        choice: "D",
        why: {
          "zh-HK": "把鄰角 $\\angle CET=95^{\\circ}$ 直接減 $23^{\\circ}$ 得到 $72^{\\circ}$。",
          en: "Subtracts $23^{\\circ}$ from $\\angle CET=95^{\\circ}$ to get $72^{\\circ}$.",
        },
        check: {
          "zh-HK": "$95^{\\circ}$ 與 $23^{\\circ}$ 同是 $\\triangle CET$ 的內角，應該一起從 $180^{\\circ}$ 減掉。",
          en: "$95^{\\circ}$ and $23^{\\circ}$ are two angles of $\\triangle CET$; subtract both from $180^{\\circ}$.",
        },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: {
          "zh-HK": "所求目標：$\\angle ADE$（在 $\\triangle ADE$ 中只有 $\\angle AED=85^{\\circ}$，需轉移目標）",
          en: "Target: $\\angle ADE$ (only $\\angle AED=85^{\\circ}$ is known in $\\triangle ADE$; transfer needed)",
        },
        segments: [
          { a: "A", b: "D", tone: "target" },
          { a: "D", b: "E", tone: "target" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 24, label: "∠ADE = ?", labelOffset: [26, -24] },
        ],
      },
      "h-circle": {
        id: "h-circle",
        caption: {
          "zh-HK": "圓周上 $A,B,C,D$ 共圓：同對弧 $AB$，連 $BC$ 後可把 $\\angle ADE$ 搬到 $\\angle ACB$",
          en: "Cyclic $A,B,C,D$: drawing $BC$ moves $\\angle ADE$ to equal inscribed angle $\\angle ACB$ on arc $AB$",
        },
        circleArcs: [{ centerId: "O", from: "A", to: "B", tone: "secondary", label: "弧 AB" }],
        segments: [
          { a: "B", b: "C", tone: "auxiliary", dashed: true, label: "連 BC", labelOffset: [10, 17] },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 24, label: "∠ADE", labelOffset: [20, -24] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 28, label: "∠ACB" },
        ],
        points: [
          { id: "A", tone: "derived" },
          { id: "B", tone: "derived" },
          { id: "C", tone: "derived" },
          { id: "D", tone: "target" },
        ],
      },
      "h-tangent": {
        id: "h-tangent",
        caption: {
          "zh-HK": "切線 $TC$ 於 $C$ 點接出弦 $AC$，連 $BC$ 即見交錯弓形的圓周角 $\\angle TCE = \\angle ABC$",
          en: "Tangent $TC$ at $C$ with chord $AC$; drawing $BC$ shows $\\angle TCE = \\angle ABC$",
        },
        segments: [
          { a: "C", b: "T", tone: "derived", label: "切線 TC" },
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true, label: "連 BC", labelOffset: [10, 17] },
          { a: "A", b: "B", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "T", arm2: "E", tone: "derived", radius: 28, label: "∠TCE" },
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "∠ABC", labelOffset: [8, 0] },
        ],
        points: [{ id: "C", tone: "derived" }],
      },
      "h-given-parallel": {
        id: "h-given-parallel",
        caption: {
          "zh-HK": "題幹直接資料：平行線 $AB \\parallel TC$（單箭號同向）",
          en: "Direct stem data: parallel lines $AB \\parallel TC$",
        },
        segments: [
          { a: "B", b: "A", tone: "primary", parallelCount: 1, label: "AB", labelOffset: [-14, -14] },
          { a: "C", b: "T", tone: "primary", parallelCount: 1, label: "CT", labelOffset: [16, 16] },
        ],
      },
      "h-parallel": {
        id: "h-parallel",
        caption: {
          "zh-HK": "平行線 $AB \\parallel TC$ 出兩組相等內錯角：$\\angle BAC = \\angle TCE$（雙弧）與 $\\angle ABD = \\angle CTE = 23^{\\circ}$（單弧）",
          en: "$AB \\parallel TC$ gives two alternate-angle pairs: $\\angle BAC = \\angle TCE$ (double arc) and $\\angle ABD = \\angle CTE = 23^{\\circ}$ (single arc)",
        },
        segments: [
          { a: "B", b: "A", tone: "derived", parallelCount: 1, label: "AB", labelOffset: [-14, -14] },
          { a: "C", b: "T", tone: "derived", parallelCount: 1, label: "CT", labelOffset: [16, 16] },
          { a: "A", b: "C", tone: "secondary", dashed: true },
          { a: "B", b: "T", tone: "derived", dashed: true },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 26, doubleArc: true, label: "∠BAC" },
          { vertex: "C", arm1: "T", arm2: "E", tone: "secondary", radius: 28, doubleArc: true, label: "∠TCE" },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 38, label: "23°", labelOffset: [10, -4] },
          { vertex: "T", arm1: "C", arm2: "E", tone: "derived", radius: 46, label: "23°" },
        ],
      },
      "h-given-aed": {
        id: "h-given-aed",
        caption: {
          "zh-HK": "題幹直接資料：$\\angle AED = 85^{\\circ}$",
          en: "Direct stem data: $\\angle AED = 85^{\\circ}$",
        },
        segments: [
          { a: "A", b: "E", tone: "primary" },
          { a: "E", b: "D", tone: "primary" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 24, label: "85°", labelOffset: [-8, -6] },
        ],
      },
      "h-given-cte": {
        id: "h-given-cte",
        caption: {
          "zh-HK": "題幹直接資料：$\\angle CTE = 23^{\\circ}$",
          en: "Direct stem data: $\\angle CTE = 23^{\\circ}$",
        },
        segments: [
          { a: "C", b: "T", tone: "primary" },
          { a: "E", b: "T", tone: "primary" },
        ],
        angles: [
          { vertex: "T", arm1: "C", arm2: "E", tone: "primary", radius: 46, label: "23°" },
        ],
      },
      "h-given-angles": {
        id: "h-given-angles",
        caption: {
          "zh-HK": "直線 $AEC$ 得鄰補角 $\\angle CET = 180^{\\circ} - 85^{\\circ} = 95^{\\circ}$，連同 $\\angle CTE = 23^{\\circ}$ 湊齊 $\\triangle CET$ 兩角",
          en: "Straight line $AEC$ gives $\\angle CET = 95^{\\circ}$, filling two angles of $\\triangle CET$ alongside $23^{\\circ}$",
        },
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "E", b: "T", tone: "secondary" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", radius: 24, label: "85°", labelOffset: [-8, -6] },
          { vertex: "E", arm1: "C", arm2: "T", tone: "derived", radius: 26, label: "95°" },
          { vertex: "T", arm1: "C", arm2: "E", tone: "secondary", radius: 46, label: "23°" },
        ],
      },
      "h-same-segment": {
        id: "h-same-segment",
        caption: {
          "zh-HK": "關鍵輔助線 $BC$：同弧 $AB$ 上的圓周角 $\\angle ADE = \\angle ACB$",
          en: "Auxiliary chord $BC$: angles in the same segment (arc $AB$) give $\\angle ADE = \\angle ACB$",
        },
        circleArcs: [{ centerId: "O", from: "A", to: "B", tone: "secondary", label: "同弧 AB" }],
        segments: [
          { a: "B", b: "C", tone: "auxiliary", dashed: true, label: "連 BC", labelOffset: [10, 17] },
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "D", tone: "target" },
          { a: "D", b: "B", tone: "target" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 24, label: "∠ADE", labelOffset: [20, -24] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 28, label: "∠ACB" },
        ],
      },
      "h-tri-abc": {
        id: "h-tri-abc",
        caption: {
          "zh-HK": "鎖定 $\\triangle ABC$：只需知道 $\\angle BAC$ 與 $\\angle ABC$，即得 $\\angle ACB$",
          en: "Focus on $\\triangle ABC$: finding $\\angle BAC$ and $\\angle ABC$ unlocks $\\angle ACB$",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [{ a: "B", b: "C", tone: "auxiliary", dashed: true }],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 28, label: "∠ACB" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 24, label: "∠BAC" },
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 24, label: "∠ABC" },
        ],
      },
      "h-alt-angles-ac": {
        id: "h-alt-angles-ac",
        caption: {
          "zh-HK": "平行線內錯角（Z 形）：$AB \\parallel TC$ 且截線為 $AC$ $\\implies \\angle BAC = \\angle TCE$",
          en: "Alternate angles (Z-shape): $AB \\parallel TC$ cut by $AC \\implies \\angle BAC = \\angle TCE$",
        },
        segments: [
          { a: "B", b: "A", tone: "derived", parallelCount: 1 },
          { a: "A", b: "C", tone: "derived" },
          { a: "C", b: "T", tone: "derived", parallelCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 26, doubleArc: true, label: "∠BAC" },
          { vertex: "C", arm1: "T", arm2: "E", tone: "secondary", radius: 28, doubleArc: true, label: "∠TCE" },
        ],
      },
      "h-alt-segment": {
        id: "h-alt-segment",
        caption: {
          "zh-HK": "交錯弓形的圓周角：$TC$ 切圓於 $C$，弦 $AC$ 對圓周角 $\\angle ABC = \\angle TCE$",
          en: "Alternate segment theorem: tangent $TC$ and chord $AC$ give $\\angle ABC = \\angle TCE$",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        segments: [
          { a: "C", b: "T", tone: "derived", label: "切線" },
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 26, label: "∠ABC" },
          { vertex: "C", arm1: "T", arm2: "E", tone: "derived", radius: 28, label: "∠TCE" },
        ],
      },
      "h-adj-line": {
        id: "h-adj-line",
        caption: {
          "zh-HK": "直線上的鄰角：$A,E,C$ 共線 $\\implies \\angle CET = 180^{\\circ} - 85^{\\circ} = 95^{\\circ}$",
          en: "Adjacent angles on straight line $AEC \\implies \\angle CET = 180^{\\circ} - 85^{\\circ} = 95^{\\circ}$",
        },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "E", b: "D", tone: "secondary" },
          { a: "E", b: "T", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", radius: 24, label: "85°", labelOffset: [-8, -6] },
          { vertex: "E", arm1: "C", arm2: "T", tone: "derived", radius: 26, label: "95°" },
        ],
      },
      "h-tri-cet": {
        id: "h-tri-cet",
        caption: {
          "zh-HK": "$\\triangle CET$ 內角和：$\\angle TCE = 180^{\\circ} - 95^{\\circ} - 23^{\\circ} = 62^{\\circ}$",
          en: "Angle sum of $\\triangle CET$: $\\angle TCE = 180^{\\circ} - 95^{\\circ} - 23^{\\circ} = 62^{\\circ}$",
        },
        polygons: [{ points: ["C", "E", "T"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "C", arm2: "T", tone: "secondary", radius: 26, label: "95°" },
          { vertex: "T", arm1: "C", arm2: "E", tone: "secondary", radius: 46, label: "23°" },
          { vertex: "C", arm1: "T", arm2: "E", tone: "derived", radius: 28, label: "62°" },
        ],
      },
      "h-fwd-q38-adj": {
        id: "h-fwd-q38-adj",
        caption: {
          "zh-HK": "直線上的鄰角：$A,E,C$ 共線 $\\implies \\angle CET = 180^{\\circ} - 85^{\\circ} = 95^{\\circ}$",
          en: "Adjacent angles on straight line $AEC \\implies \\angle CET = 180^{\\circ} - 85^{\\circ} = 95^{\\circ}$",
        },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "E", b: "D", tone: "secondary" },
          { a: "E", b: "T", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", radius: 24, label: "85°", labelOffset: [-8, -6] },
          { vertex: "E", arm1: "C", arm2: "T", tone: "derived", radius: 26, label: "95°" },
        ],
      },
      "h-fwd-q38-cet": {
        id: "h-fwd-q38-cet",
        caption: {
          "zh-HK": "$\\triangle CET$ 內角和：$180^{\\circ} - 95^{\\circ} - 23^{\\circ} = 62^{\\circ}$",
          en: "Angle sum of $\\triangle CET$: $180^{\\circ} - 95^{\\circ} - 23^{\\circ} = 62^{\\circ}$",
        },
        polygons: [{ points: ["C", "E", "T"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "C", arm2: "T", tone: "secondary", radius: 26, label: "95°" },
          { vertex: "T", arm1: "C", arm2: "E", tone: "secondary", radius: 46, label: "23°" },
          { vertex: "C", arm1: "T", arm2: "E", tone: "derived", radius: 28, label: "62°" },
        ],
      },
      "h-fwd-q38-alt": {
        id: "h-fwd-q38-alt",
        caption: {
          "zh-HK": "平行線內錯角：$AB \\parallel TC$ 且截線 $AC \\implies \\angle BAC = 62^{\\circ}$",
          en: "Alternate angles ($AB \\parallel TC$, transversal $AC$): $\\angle BAC = 62^{\\circ}$",
        },
        segments: [
          { a: "B", b: "A", tone: "derived", parallelCount: 1 },
          { a: "A", b: "C", tone: "derived" },
          { a: "C", b: "T", tone: "derived", parallelCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 26, doubleArc: true, label: "62°" },
          { vertex: "C", arm1: "T", arm2: "E", tone: "secondary", radius: 28, doubleArc: true, label: "62°" },
        ],
      },
      "h-fwd-q38-seg": {
        id: "h-fwd-q38-seg",
        caption: {
          "zh-HK": "交錯弓形的圓周角：切線 $TC$ 與弦 $AC \\implies \\angle ABC = 62^{\\circ}$",
          en: "Alternate segment theorem (tangent $TC$, chord $AC$): $\\angle ABC = 62^{\\circ}$",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        segments: [
          { a: "C", b: "T", tone: "derived", label: "切線" },
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 26, label: "62°" },
          { vertex: "C", arm1: "T", arm2: "E", tone: "secondary", radius: 28, label: "62°" },
        ],
      },
      "h-fwd-q38-base": {
        id: "h-fwd-q38-base",
        caption: {
          "zh-HK": "平行線內錯角與交錯弓形的圓周角齊把 $62^{\\circ}$ 送進 $\\triangle ABC$：$\\angle BAC = \\angle ABC = 62^{\\circ}$",
          en: "Alternate angles & alternate segment transfer $62^{\\circ}$ into $\\triangle ABC$: $\\angle BAC = \\angle ABC = 62^{\\circ}$",
        },
        segments: [
          { a: "B", b: "A", tone: "derived", parallelCount: 1 },
          { a: "C", b: "T", tone: "derived", parallelCount: 1, label: "切線" },
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "T", arm2: "E", tone: "secondary", radius: 28, doubleArc: true, label: "62°" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 26, doubleArc: true, label: "62°" },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 26, label: "62°" },
        ],
      },
      "h-fwd-q38-abc": {
        id: "h-fwd-q38-abc",
        caption: {
          "zh-HK": "$\\triangle ABC$ 內角和：$180^{\\circ} - 62^{\\circ} - 62^{\\circ} = 56^{\\circ}$",
          en: "Angle sum of $\\triangle ABC$: $180^{\\circ} - 62^{\\circ} - 62^{\\circ} = 56^{\\circ}$",
        },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [{ a: "B", b: "C", tone: "auxiliary", dashed: true }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 26, label: "62°" },
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 26, label: "62°" },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 28, label: "56°" },
        ],
      },
      "h-fwd-q38-same-seg": {
        id: "h-fwd-q38-same-seg",
        caption: {
          "zh-HK": "同弧 $AB$ 上的圓周角相等：所求角 $= 56^{\\circ}$",
          en: "Angles in the same segment (arc $AB$): target angle $= 56^{\\circ}$",
        },
        circleArcs: [{ centerId: "O", from: "A", to: "B", tone: "secondary", label: "同弧 AB" }],
        segments: [
          { a: "B", b: "C", tone: "auxiliary", dashed: true },
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "D", tone: "target" },
          { a: "D", b: "B", tone: "target" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 28, label: "56°" },
          { vertex: "D", arm1: "A", arm2: "E", tone: "target", radius: 22, label: "56°", labelOffset: [10, 2] },
        ],
      },
    },
  },
  {
    id: "dse-2026-p2-q18",
    questionId: "dse-2026-p2-q18",
    wave: 1,
    topicIds: ["jr-19", "jr-23"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 1 · 梯形連對角線拆面積 ＋ 雙平行相似求邊比（Section A）",
      en: "Wave 1 · Split Trapezium + Twin-Parallel Similarity (Section A)",
    },
    title: {
      "zh-HK": "2026 P2 Q18 · 連 $EC$ 拆開梯形：設 $AB=15k, CD=25k$ 用相似求 $EF=6k$ 再算面積",
      en: "2026 P2 Q18 · Draw EC to Split CDEF: Set AB=15k, CD=25k & Find EF=6k by Similarity",
    },
    topicTag: {
      "zh-HK": "jr-19 全等與相似 / jr-23 同高面積比",
      en: "jr-19 Congruence & Similarity / jr-23 Area Ratios",
    },
    summary: {
      "zh-HK":
        "題目沒有高也沒有具體長度，只給比例與一個面積錨點 $\\mathrm{Area}(\\triangle ABD)=225\\text{ cm}^2$。先趁兩組平行線證出 $\\triangle EBF \\sim \\triangle BDA$（AAA），統一三條平行邊連比 $EF : AB : CD = 6k : 15k : 25k$（零分數！）；再連對角線 $EC$ 逐塊面積傳遞：$\\mathrm{Area}(\\triangle BCD)=375$、$\\mathrm{Area}(\\triangle EDC)=225$、$\\mathrm{Area}(\\triangle EFC)=54$，相加即得 $279\\text{ cm}^2$。",
      en: "No heights or lengths are given—only ratios and $\\mathrm{Area}(\\triangle ABD)=225\\text{ cm}^2$. First prove $\\triangle EBF \\sim \\triangle BDA$ (AAA) and unify the parallel base scale $EF : AB : CD = 6k : 15k : 25k$; then draw diagonal $EC$ and propagate block by block: $\\mathrm{Area}(\\triangle BCD)=375$, $\\mathrm{Area}(\\triangle EDC)=225$, $\\mathrm{Area}(\\triangle EFC)=54$, summing to $279\\text{ cm}^2$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$ABCD$ 是一個梯形，其中 ", en: "In the figure, $ABCD$ is a trapezium with " } },
      {
        text: { "zh-HK": "$AB \\parallel DC$ 及 $AB:CD=3:5$", en: "$AB\\parallel DC$ and $AB:CD=3:5$" },
        translationId: "t-trap",
      },
      { text: { "zh-HK": "。設 ", en: ". Let $E$ be a point lying on $BD$ such that " } },
      {
        text: { "zh-HK": "$E$ 為位於 $BD$ 上的一點使得 $BE:ED=2:3$", en: "$BE:ED=2:3$" },
        translationId: "t-bd-ratio",
      },
      { text: { "zh-HK": "。已知 ", en: ". It is given that " } },
      {
        text: { "zh-HK": "$AB \\parallel EF$ 及 $AD \\parallel BF$", en: "$AB\\parallel EF$ and $AD\\parallel BF$" },
        translationId: "t-parallels",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\triangle ABD$ 的面積為 $225\\text{ cm}^2$", en: "the area of $\\triangle ABD$ is $225\\text{ cm}^2$" },
        translationId: "t-area",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "梯形 $CDEF$ 的面積為", en: "the area of the trapezium $CDEF$ is" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q18-trap",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行與底邊比", en: "Parallel & base ratio" },
        stemFact: { "zh-HK": "$AB \\parallel DC$ 且 $AB:CD = 3:5$", en: "$AB \\parallel DC$ and $AB:CD = 3:5$" },
        markNote: {
          "zh-HK": "在 $AB, DC$ 標上藍色單箭號（//），並分別標註比例 $3$ 與 $5$",
          en: "Mark blue single parallel arrows on $AB, DC$ and label ratio $3 : 5$",
        },
        highlightId: "h-given-trap",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", parallelCount: 1, strokeHidden: true, label: "3", labelOffset: [0, -18] },
            { a: "D", b: "C", tone: "primary", parallelCount: 1, strokeHidden: true, label: "5", labelOffset: [0, 18] },
          ],
        },
      },
      {
        id: "dm-q18-bd",
        kind: "ratio",
        kindLabel: { "zh-HK": "對角線分段比", en: "Diagonal ratio" },
        stemFact: { "zh-HK": "$BE:ED = 2:3$", en: "$BE:ED = 2:3$" },
        markNote: {
          "zh-HK": "沿斜線 $BD$ 分段標出藍色份數 $2$（$BE$）與 $3$（$ED$）",
          en: "Label blue parts $2$ along $BE$ and $3$ along $ED$",
        },
        highlightId: "h-given-bd",
        persistentOverlay: {
          segments: [
            { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "2", labelOffset: [-16, -12] },
            { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "3", labelOffset: [-16, -12] },
          ],
        },
      },
      {
        id: "dm-q18-parallels",
        kind: "parallel",
        kindLabel: { "zh-HK": "雙組平行線", en: "Parallel pairs" },
        stemFact: { "zh-HK": "$AB \\parallel EF$ 且 $AD \\parallel BF$", en: "$AB \\parallel EF$ and $AD \\parallel BF$" },
        markNote: {
          "zh-HK": "在 $EF$ 補藍色單箭號（與 $AB, DC$ 同組），並在 $AD, BF$ 標藍色雙箭號",
          en: "Add single blue arrow on $EF$ and double blue arrows on $AD, BF$",
        },
        highlightId: "h-given-parallels",
        persistentOverlay: {
          segments: [
            { a: "E", b: "F", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "A", b: "D", tone: "primary", parallelCount: 2, strokeHidden: true },
            { a: "B", b: "F", tone: "primary", parallelCount: 2, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q18-area",
        kind: "area",
        kindLabel: { "zh-HK": "唯一面積錨點", en: "Given area" },
        stemFact: {
          "zh-HK": "$\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
          en: "$\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
        },
        markNote: {
          "zh-HK": "在左側 $\\triangle ABD$ 區域中央標上藍色 $225\\text{ cm}^2$",
          en: "Mark blue $225\\text{ cm}^2$ inside $\\triangle ABD$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "D"], tone: "primary", strokeHidden: true, fillHidden: true, label: "225 cm²" },
          ],
        },
      },
      {
        id: "dm-q18-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target area" },
        stemFact: { "zh-HK": "求梯形 $CDEF$ 面積", en: "Find $\\mathrm{Area}(\\text{trapezium } CDEF)$" },
        markNote: {
          "zh-HK": "在下方梯形 $CDEF$ 中標出紅色問號「?」鎖定目標",
          en: "Mark red '?' inside trapezium $CDEF$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "F", b: "C", tone: "target", dashed: true },
          ],
          polygons: [
            { points: ["C", "D", "E", "F"], tone: "target", strokeHidden: true, fillHidden: true, label: "?", labelOffset: [38, 14] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-trap",
        cue: {
          "zh-HK": "$AB \\parallel DC$ 且 $AB:CD=3:5$",
          en: "$AB \\parallel DC$ and $AB:CD=3:5$",
        },
        translation: {
          "zh-HK": "夾在兩條平行線 $AB$ 與 $DC$ 之間的 $\\triangle ABD$ 與 $\\triangle BCD$ 垂直高度完全相同！因此面積比直接等於底邊比 $AB : CD = 3 : 5$，由已知 $\\mathrm{Area}(\\triangle ABD)$ 即可連到 $\\mathrm{Area}(\\triangle BCD)$。",
          en: "$\\triangle ABD$ and $\\triangle BCD$ sit between parallel lines $AB$ and $DC$, sharing the same height—so $\\mathrm{Area}(\\triangle ABD):\\mathrm{Area}(\\triangle BCD) = AB:CD = 3:5$, linking $\\mathrm{Area}(\\triangle ABD)$ directly to $\\mathrm{Area}(\\triangle BCD)$.",
        },
        figureAction: {
          "zh-HK": "對比夾在平行邊之間的 $\\triangle ABD$（已知 $225$）與 $\\triangle BCD$（底邊佔 $5$ 份）",
          en: "Compare equal-height $\\triangle ABD$ ($225$) and $\\triangle BCD$ between parallel bases",
        },
        highlightId: "h-t-trap",
        calloutOffset: [10, -23],
        reasonChips: [
          {
            id: "rc-q18-t1",
            label: { "zh-HK": "平行線間同高面積比 (3:5)", en: "Equal height between // lines (3:5)" },
            highlightId: "h-t-trap",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        id: "t-bd-ratio",
        cue: {
          "zh-HK": "$E$ 為位於 $BD$ 上的一點使得 $BE:ED=2:3$",
          en: "$BE:ED=2:3$",
        },
        translation: {
          "zh-HK": "沿對角線 $BD$，點 $E$ 把 $BD$ 分成 $BE : ED = 2 : 3$，因此整段 $BD = BE + ED$ 同時提供兩組比例：① 在 $\\triangle BCD$ 中，共頂點 $C$ 且底邊在 $BD$ 上，給出 $\\mathrm{Area}(\\triangle EDC) : \\mathrm{Area}(\\triangle BCD) = ED : BD$；② 在相似三角形中，提供對應邊比 $BE : BD$。",
          en: "Since $E$ divides diagonal $BD$ in ratio $BE:ED = 2:3$, the whole segment $BD = BE + ED$ powers two ratios at once: ① sharing vertex $C$ along $BD$ gives $\\mathrm{Area}(\\triangle EDC):\\mathrm{Area}(\\triangle BCD) = ED:BD$; ② in similarity, $BE:BD$ gives the linear scale factor.",
        },
        figureAction: {
          "zh-HK": "沿對角線 $BD$ 對應分段 $BE : ED = 2 : 3$ 與整段 $BD$，並對照共頂點 $C$ 的 $\\triangle EDC$",
          en: "Read $BE:ED = 2:3$ against whole diagonal $BD$, highlighting $\\triangle EDC$ sharing vertex $C$",
        },
        highlightId: "h-t-bd-ratio",
        reasonChips: [
          {
            id: "rc-q18-t2",
            label: { "zh-HK": "共頂點 C 同高面積比 (ED : BD)", en: "Shared vertex C: Area(EDC):Area(BCD) = ED:BD" },
            highlightId: "h-t-bd-ratio",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        id: "t-parallels",
        cue: {
          "zh-HK": "$AB \\parallel EF$ 及 $AD \\parallel BF$",
          en: "$AB\\parallel EF$ and $AD\\parallel BF$",
        },
        translation: {
          "zh-HK": "兩組平行線都剛好以對角線 $BD$ 為截線！畫出兩組 Z 字形：第 1 組 $AB \\parallel EF$ 送出 $\\angle BEF = \\angle ABD$；第 2 組 $AD \\parallel BF$ 送出 $\\angle EBF = \\angle ADB$。兩對角相等即證得 $\\triangle EBF \\sim \\triangle BDA$（AAA），把未知的 $EF$ 與上底 $AB$ 透過對應邊比 $BE : BD$ 扣在一起！",
          en: "Both parallel pairs use diagonal $BD$ as their transversal: $AB \\parallel EF$ gives alternate angles $\\angle BEF = \\angle ABD$, and $AD \\parallel BF$ gives alternate angles $\\angle EBF = \\angle ADB$. By AAA, $\\triangle EBF \\sim \\triangle BDA$, linking $EF$ to $AB$ via ratio $BE:BD$!",
        },
        figureAction: {
          "zh-HK": "分別懸停下方兩個理由膠囊，逐一單獨看清兩組 Z 字形內錯角如何對準頂點順序 $\\triangle EBF \\sim \\triangle BDA$",
          en: "Hover the two chips below to isolate each Z-shape alternate angle pair cleanly",
        },
        highlightId: "h-t-sim-overview",
        reasonChips: [
          {
            id: "rc-q18-t3a",
            label: { "zh-HK": "第 1 組內錯角 (AB // EF)", en: "alt. ∠s, AB // EF (∠BEF = ∠ABD)" },
            highlightId: "h-t-alt-ab-ef",
          },
          {
            id: "rc-q18-t3b",
            label: { "zh-HK": "第 2 組內錯角 (AD // BF)", en: "alt. ∠s, AD // BF (∠EBF = ∠ADB)" },
            highlightId: "h-t-alt-ad-bf",
          },
        ],
        proofReasons: [
          { id: "alt-angles", zh: "平行線內錯角", en: "alt. ∠s, // lines" },
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
        ],
      },
      {
        id: "t-area",
        cue: {
          "zh-HK": "$\\triangle ABD$ 的面積為 $225\\text{ cm}^2$",
          en: "the area of $\\triangle ABD$ is $225\\text{ cm}^2$",
        },
        translation: {
          "zh-HK": "這是全題唯一具體面積數值。為了讓梯形 $CDEF$ 順利換算成 $\\text{cm}^2$，連起輔助對角線 $EC$，把它拆成兩塊共用 $EF \\parallel DC$ 高度的三角形 $\\triangle EDC + \\triangle EFC$，兩塊都能連回 $225\\text{ cm}^2$！",
          en: "This is the sole concrete area value. Drawing diagonal $EC$ splits trapezium $CDEF$ into $\\triangle EDC + \\triangle EFC$ sharing equal height between $EF \\parallel DC$, allowing both triangles to trace back to $225\\text{ cm}^2$!",
        },
        figureAction: {
          "zh-HK": "看左圖以 $EC$ 劈開梯形 $CDEF$ 成兩塊三角形的示意圖",
          en: "See how $EC$ splits $CDEF$ into $\\triangle EDC$ and $\\triangle EFC$",
        },
        highlightId: "h-t-area-split",
        reasonChips: [
          {
            id: "rc-q18-t4",
            label: { "zh-HK": "連 EC 拆開梯形 CDEF", en: "Draw EC to split trapezium CDEF" },
            highlightId: "h-t-area-split",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q18-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：求梯形 $CDEF$ 的面積",
          en: "Goal: find Area(trapezium $CDEF$)",
        },
        questionPrompt: {
          "zh-HK": "題目完全沒有給垂直高，也沒有給任何具體邊長，無法直接套 $\\frac{1}{2}(\\text{上底}+\\text{下底})\\times h$。",
          en: "No height or side length is given, so $\\frac{1}{2}(a+b)h$ cannot be evaluated directly.",
        },
        move: {
          "zh-HK": "遇到「無高梯形求面積」，最乾淨的一刀是連對角線 $EC$，把四邊形梯形拆成兩個三角形！",
          en: "To find a trapezium's area from ratios alone, draw diagonal $EC$ to split it into two triangles!",
        },
        needsLabel: {
          "zh-HK": "先連輔助線 $EC$，拆出 $\\triangle EDC + \\triangle EFC$",
          en: "Draw $EC$ to split $CDEF$ into $\\triangle EDC + \\triangle EFC$",
        },
        reasoning: {
          from: { "zh-HK": "無垂直高與具體邊長的梯形 CDEF", en: "Trapezium CDEF with no height given" },
          theorem: { "zh-HK": "連對角線 EC 拆成兩個三角形", en: "Draw diagonal EC to split into 2 △s" },
          to: { "zh-HK": "Area(CDEF) = Area(△EDC) + Area(△EFC)", en: "Area(CDEF) = Area(△EDC) + Area(△EFC)" },
        },
        highlightId: "h-target",
        calloutOffset: [-8, -43],
        reasonChips: [
          {
            id: "rc-q18-l0",
            label: { "zh-HK": "目標區域：梯形 CDEF", en: "Target trapezium CDEF" },
            highlightId: "h-target",
          },
        ],
      },
      {
        id: "q18-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "連 $EC$ 拆成 $\\mathrm{Area}(\\triangle EDC) + \\mathrm{Area}(\\triangle EFC)$",
          en: "Draw $EC$: $\\mathrm{Area}(CDEF) = \\mathrm{Area}(\\triangle EDC) + \\mathrm{Area}(\\triangle EFC)$",
        },
        questionPrompt: {
          "zh-HK": "已知 $EF \\parallel AB \\parallel DC$，所以 $EF$ 與 $DC$ 平行！兩塊三角形夾在平行線之間垂直高相同。",
          en: "Since $EF \\parallel AB \\parallel DC$, $\\triangle EFC$ and $\\triangle EDC$ lie between parallel lines $EF \\parallel DC$ and share the exact same height.",
        },
        move: {
          "zh-HK": "利用平行線間同高面積比，兩塊的關係直接簡化成 $\\mathrm{Area}(\\triangle EFC) = \\frac{EF}{DC}\\cdot\\mathrm{Area}(\\triangle EDC)$。",
          en: "With equal height, $\\mathrm{Area}(\\triangle EFC) = \\frac{EF}{DC}\\cdot\\mathrm{Area}(\\triangle EDC)$. Now split the work cleanly!",
        },
        needsLabel: {
          "zh-HK": "分兩條支線倒推：支線 A 算 $\\mathrm{Area}(\\triangle EDC)$；支線 B 求底邊比 $EF : CD$",
          en: "Split into Branch A: $\\mathrm{Area}(\\triangle EDC)$ and Branch B: ratio $EF : CD$",
        },
        reasoning: {
          from: { "zh-HK": "EF // AB // DC，△EFC 與 △EDC 同高", en: "EF // DC gives equal height for △EFC & △EDC" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, area ratio = base ratio)", en: "equal heights, area ratio = base ratio" },
          to: { "zh-HK": "Area(△EFC) : Area(△EDC) = EF : DC", en: "Area(△EFC) : Area(△EDC) = EF : DC" },
        },
        highlightId: "h-split-trap",
        calloutOffset: [-55, 2],
        reasonChips: [
          {
            id: "rc-q18-l1a",
            label: { "zh-HK": "在圖中連對角線 EC", en: "Join diagonal EC" },
            highlightId: "h-split-trap",
          },
          {
            id: "rc-q18-l1b",
            label: { "zh-HK": "EF // DC 同高面積比 = EF : DC", en: "EF // DC → Area(EFC):Area(EDC) = EF:DC" },
            highlightId: "h-same-height-efc-edc",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "E", b: "C", role: "solution", solutionStep: 2 },
        ],
      },
      {
        id: "q18-l2a",
        layer: 2,
        branch: "A",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 A：求 $\\mathrm{Area}(\\triangle EDC)$",
          en: "Branch A: find $\\mathrm{Area}(\\triangle EDC)$",
        },
        questionPrompt: {
          "zh-HK": "已知 $E$ 點把 $BD$ 分成 $BE:ED = 2:3$，試看 $\\triangle EDC$ 在整塊 $\\triangle BCD$ 內佔了多少份！",
          en: "$E$ splits $BD$ in ratio $BE:ED = 2:3$. How does $\\triangle EDC$ sit inside $\\triangle BCD$?",
        },
        move: {
          "zh-HK": "$\\triangle EDC$ 與 $\\triangle BCD$ 共用頂點 $C$ 且底邊同在直線 $BD$ 上（高相同），因此 $\\mathrm{Area}(\\triangle EDC) : \\mathrm{Area}(\\triangle BCD) = ED : BD$（由 $BE:ED = 2:3$ 決定）。",
          en: "$\\triangle EDC$ and $\\triangle BCD$ share vertex $C$ along $BD$ (equal height), so $\\mathrm{Area}(\\triangle EDC) : \\mathrm{Area}(\\triangle BCD) = ED : BD$ (determined by $BE:ED = 2:3$).",
        },
        needsLabel: {
          "zh-HK": "只要接通 $\\mathrm{Area}(\\triangle BCD)$，支線 A 就完結",
          en: "Find $\\mathrm{Area}(\\triangle BCD)$ to close Branch A",
        },
        reasoning: {
          from: { "zh-HK": "共頂點 C，底邊沿 BD 分成 BE : ED = 2 : 3", en: "Shared vertex C with BE : ED = 2 : 3 on BD" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, area ratio = base ratio)", en: "equal heights, area ratio = base ratio" },
          to: { "zh-HK": "Area(△EDC) = (ED / BD) × Area(△BCD)", en: "Area(△EDC) = (ED / BD) × Area(△BCD)" },
        },
        highlightId: "h-same-height-edc-bcd",
        reasonChips: [
          {
            id: "rc-q18-l2a",
            label: { "zh-HK": "共頂點 C 同高面積比 (ED : BD)", en: "Shared vertex C → ED : BD of △BCD" },
            highlightId: "h-same-height-edc-bcd",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        id: "q18-l2b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B：求底邊比例 $EF : CD$",
          en: "Branch B: find base ratio $EF : CD$",
        },
        questionPrompt: {
          "zh-HK": "題目已給 $AB:CD = 3:5$；若能再求 $EF$ 佔 $AB$ 的幾分之幾，兩者相乘就出 $EF:CD$！",
          en: "We have $AB:CD = 3:5$. If we express $EF$ in terms of $AB$, we immediately get $EF:CD$!",
        },
        move: {
          "zh-HK": "先由兩組平行線內錯角證 $\\triangle EBF \\sim \\triangle BDA$（AAA），對應邊比例得 $\\frac{EF}{AB} = \\frac{BE}{BD}$；再與已知 $AB : CD = 3 : 5$ 合併（順推時設整數份 $k$ 可避免分數），即可鎖定底邊比 $EF : CD$！",
          en: "From two pairs of alternate angles, $\\triangle EBF \\sim \\triangle BDA$ (AAA), so $\\frac{EF}{AB} = \\frac{BE}{BD}$. Combining this with $AB : CD = 3 : 5$ (using a common integer multiple of $k$ in Stage 4) directly determines $EF : CD$!",
        },
        reasoning: {
          from: { "zh-HK": "AB // EF、AD // BF、BE : ED = 2 : 3 與 AB : CD = 3 : 5", en: "AB // EF, AD // BF, BE : ED = 2 : 3 & AB : CD = 3 : 5" },
          theorem: { "zh-HK": "平行線內錯角 + 相似三角形對應邊 (AAA + corr. sides, ∼ △s)", en: "alt. ∠s + AAA + corr. sides, ∼ △s" },
          to: { "zh-HK": "由 EF / AB = BE / BD 串連得出 EF : CD", en: "Link EF / AB = BE / BD to get EF : CD" },
        },
        highlightId: "h-b-sim-scale",
        calloutOffset: [10, 5],
        reasonChips: [
          {
            id: "rc-q18-l2b1",
            label: { "zh-HK": "證明相似 △EBF ~ △BDA (AAA)", en: "Prove △EBF ~ △BDA (AAA)" },
            highlightId: "h-similar-ebf-bda",
          },
          {
            id: "rc-q18-l2b2",
            label: { "zh-HK": "對應邊比例 EF/AB = BE/BD 串連 AB:CD", en: "Corr. sides EF/AB = BE/BD linked to AB:CD" },
            highlightId: "h-b-sim-scale",
          },
        ],
        proofReasons: [
          { id: "alt-angles", zh: "平行線內錯角", en: "alt. ∠s, // lines" },
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
      },
      {
        id: "q18-l3a",
        layer: 3,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 閉合：由 $\\triangle ABD$ 推出 $\\mathrm{Area}(\\triangle BCD)$",
          en: "Branch A closes: link $\\mathrm{Area}(\\triangle BCD)$ to $\\triangle ABD$",
        },
        questionPrompt: {
          "zh-HK": "怎麼把未知的 $\\triangle BCD$ 直接連回題目給的錨點 $\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$？",
          en: "How does $\\triangle BCD$ link directly to the given anchor $\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$?",
        },
        move: {
          "zh-HK": "$\\triangle BCD$ 與 $\\triangle ABD$ 夾在平行線 $AB \\parallel DC$ 之間，高完全相等！所以面積比等於底邊比 $CD : AB = 5 : 3$，直接接回已知 $\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$。",
          en: "$\\triangle BCD$ and $\\triangle ABD$ sit between parallel lines $AB \\parallel DC$, sharing the same height! Thus $\\mathrm{Area}(\\triangle BCD) : \\mathrm{Area}(\\triangle ABD) = CD : AB = 5 : 3$, tying directly to the given $225\\text{ cm}^2$.",
        },
        reasoning: {
          from: { "zh-HK": "AB // DC、AB : CD = 3 : 5 與 Area(△ABD) = 225 cm²", en: "AB // DC, AB : CD = 3 : 5 & Area(△ABD) = 225 cm²" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, area ratio = base ratio)", en: "equal heights, area ratio = base ratio" },
          to: { "zh-HK": "鎖定 Area(△BCD)（支線 A 閉合）", en: "Determine Area(△BCD) (Branch A closes)" },
        },
        highlightId: "h-same-height-bcd-abd",
        reasonChips: [
          {
            id: "rc-q18-l3a",
            label: { "zh-HK": "平行線間同高面積比 (CD : AB = 5 : 3)", en: "Equal height ratio CD : AB = 5 : 3" },
            highlightId: "h-same-height-bcd-abd",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-26q18-1",
        title: {
          "zh-HK": "AAA 相似求 EF : AB",
          en: "Similar △s (AAA) for EF : AB",
        },
        formula: {
          "zh-HK": "AB // EF, AD // BF ⟹ △EBF ∼ △BDA (AAA) ⟹ EF : AB = BE : BD = 2 : 5",
          en: "AB // EF, AD // BF ⟹ △EBF ∼ △BDA (AAA) ⟹ EF : AB = BE : BD = 2 : 5",
        },
        detail: {
          "zh-HK":
            "以對角線 $BD$ 為截線：$AB // EF$ 得內錯角 $\\angle BEF = \\angle ABD$，$AD // BF$ 得內錯角 $\\angle EBF = \\angle ADB$，故 $\\triangle EBF \\sim \\triangle BDA$（AAA）。對應邊成比例給出 $EF : AB = BE : BD = 2 : (2+3) = 2 : 5$。",
          en: "With transversal $BD$: $AB // EF$ gives alt. $\\angle BEF = \\angle ABD$ and $AD // BF$ gives alt. $\\angle EBF = \\angle ADB$, proving $\\triangle EBF \\sim \\triangle BDA$ (AAA). Corresponding sides yield $EF : AB = BE : BD = 2 : (2+3) = 2 : 5$.",
        },
        figureAction: {
          "zh-HK": "對照相似三角形 $\\triangle EBF$ 與 $\\triangle BDA$，沿 $BD$ 讀出 $BE = 2$、$ED = 3$ 及 $AB // EF$",
          en: "Compare similar $\\triangle EBF$ and $\\triangle BDA$ with $BE = 2$, $ED = 3$, and $AB // EF$",
        },
        scaleOverlay: {
          segments: [
            { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "2", labelOffset: [-16, -12] },
            { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "3", labelOffset: [-16, -12] },
          ],
        },
        highlightId: "h-rs-26q18-1",
        calloutOffset: [5, 1],
        calloutLabel: {
          "zh-HK": "AAA 相似・2:5",
          en: "Similar (AAA), 2:5",
        },
        reasonChips: [
          {
            id: "rc-rs-26q18-1",
            label: {
              "zh-HK": "內錯角 + AAA 相似 (EF : AB = 2 : 5)",
              en: "alt. ∠s + AAA (EF : AB = 2 : 5)",
            },
            highlightId: "h-rs-26q18-1",
          },
        ],
        proofReasons: [
          { id: "alt-angles", zh: "平行線內錯角", en: "alt. ∠s, // lines" },
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
        ],
      },
      {
        id: "rs-26q18-2",
        title: {
          "zh-HK": "統一三條平行邊連比",
          en: "Unify Ratio Scale of Parallel Bases",
        },
        formula: {
          "zh-HK": "AB : CD = 3 : 5 與 EF : AB = 2 : 5 ⟹ EF : AB : CD = 6 : 15 : 25（設 6k, 15k, 25k）",
          en: "AB : CD = 3 : 5 & EF : AB = 2 : 5 ⟹ EF : AB : CD = 6 : 15 : 25 (let 6k, 15k, 25k)",
        },
        detail: {
          "zh-HK":
            "題幹給出 $AB : CD = 3 : 5$，上一步得出 $EF : AB = 2 : 5$。將公共邊 $AB$ 統一設為 $15k$，即時得三條平行底邊的整數連比 $EF = 6k$、$AB = 15k$、$CD = 25k$，全程免分數！",
          en: "Unifying common base $AB = 15k$ across $AB : CD = 3 : 5$ and $EF : AB = 2 : 5$ gives integer scale $EF = 6k$, $AB = 15k$, and $CD = 25k$ with zero fractions!",
        },
        figureAction: {
          "zh-HK": "在三條平行底邊上標記統一連比：$EF = 6k$、$AB = 15k$、$CD = 25k$",
          en: "Mark the unified scale on the three parallel bases: $EF = 6k$, $AB = 15k$, $CD = 25k$",
        },
        scaleOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "15k", labelOffset: [0, -18] },
            { a: "E", b: "F", tone: "auxiliary", strokeHidden: true, label: "6k", labelOffset: [11, -21] },
            { a: "C", b: "D", tone: "secondary", strokeHidden: true, label: "25k", labelOffset: [0, 18] },
          ],
        },
        highlightId: "h-rs-26q18-2",
        calloutOffset: [10, 5],
        calloutLabel: {
          "zh-HK": "統一連比 6:15:25",
          en: "Unify ratio 6:15:25",
        },
        reasonChips: [
          {
            id: "rc-rs-26q18-2",
            label: {
              "zh-HK": "設三底邊為 6k : 15k : 25k",
              en: "Set parallel bases 6k : 15k : 25k",
            },
            highlightId: "h-rs-26q18-2",
          },
        ],
        proofReasons: [
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: {
          "zh-HK": "由 $AB // DC$ 同高算出 $\\mathrm{Area}(\\triangle BCD) = 375\\text{ cm}^2$",
          en: "Use $AB // DC$ equal heights to find $\\mathrm{Area}(\\triangle BCD) = 375\\text{ cm}^2$",
        },
        latex: [
          "\\because AB // DC \\implies \\triangle BCD \\text{ 與 } \\triangle ABD \\text{ 同高（底比 } AB : CD = 3 : 5\\text{）}",
          "\\mathrm{Area}(\\triangle BCD) = 225 \\times \\dfrac{5}{3} = 375\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "$\\triangle BCD$ 與已知的 $\\triangle ABD$（$225\\text{ cm}^2$）夾在平行線 $AB // DC$ 之間，垂直高相等，故面積比等於底邊比 $CD : AB = 5 : 3$，傳遞得 $\\mathrm{Area}(\\triangle BCD) = 375\\text{ cm}^2$。",
          en: "Between parallel lines $AB // DC$, $\\triangle BCD$ and $\\triangle ABD$ ($225\\text{ cm}^2$) share equal heights, so $\\mathrm{Area}(\\triangle BCD) = 225 \\times \\frac{5}{3} = 375\\text{ cm}^2$.",
        },
        highlightId: "h-same-height-bcd-abd",
        calloutOffset: [85, -51],
        calloutLabel: {
          "zh-HK": "同高・底比 3:5",
          en: "equal heights, 3:5",
        },
        reasonChips: [
          {
            id: "rc-q18-f1",
            label: { "zh-HK": "標出 △BCD = 375 cm²", en: "Mark △BCD = 375 cm²" },
            highlightId: "h-same-height-bcd-abd",
            derivedOverlay: {
              polygons: [
                {
                  points: ["B", "C", "D"],
                  tone: "derived",
                  strokeHidden: true,
                  label: "375 cm²",
                  labelOffset: [98, -60],
                },
              ],
            },
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        step: 2,
        title: {
          "zh-HK": "連輔助線 $EC$，同高算出 $\\mathrm{Area}(\\triangle EDC) = 225\\text{ cm}^2$",
          en: "Draw $EC$; equal heights give $\\mathrm{Area}(\\triangle EDC) = 225\\text{ cm}^2$",
        },
        latex: [
          "\\text{連接輔助線 } EC\\text{（}\\triangle EDC \\text{ 與 } \\triangle BCD \\text{ 共頂點 } C \\text{ 同高，底比 } BD : ED = 5 : 3\\text{）}",
          "\\mathrm{Area}(\\triangle EDC) = 375 \\times \\dfrac{3}{5} = 225\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "連接輔助對角線 $EC$ 後，$\\triangle EDC$ 與整塊 $\\triangle BCD$ 共用頂點 $C$ 且底邊同在直線 $BD$ 上（高相同），按底比 $BD : ED = 5 : 3$ 傳遞得 $\\mathrm{Area}(\\triangle EDC) = 375 \\times \\frac{3}{5} = 225\\text{ cm}^2$。",
          en: "Drawing auxiliary line $EC$, $\\triangle EDC$ and $\\triangle BCD$ share vertex $C$ along $BD$ (equal heights), so $BD : ED = 5 : 3$ gives $\\mathrm{Area}(\\triangle EDC) = 375 \\times \\frac{3}{5} = 225\\text{ cm}^2$.",
        },
        highlightId: "h-same-height-edc-bcd",
        calloutOffset: [179, -58],
        calloutLabel: {
          "zh-HK": "同高・底比 5:3",
          en: "equal heights, 5:3",
        },
        reasonChips: [
          {
            id: "rc-q18-f2",
            label: { "zh-HK": "標出 △EDC = 225 cm²", en: "Mark △EDC = 225 cm²" },
            highlightId: "h-same-height-edc-bcd",
            derivedOverlay: {
              polygons: [
                {
                  points: ["E", "D", "C"],
                  tone: "derived",
                  strokeHidden: true,
                  label: "225 cm²",
                  labelOffset: [-40, 18],
                },
              ],
            },
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        step: 3,
        title: {
          "zh-HK": "由比例尺 $CD : EF = 25 : 6$ 同高算出 $\\mathrm{Area}(\\triangle EFC) = 54\\text{ cm}^2$",
          en: "Use scale $CD : EF = 25 : 6$ equal heights for $\\mathrm{Area}(\\triangle EFC) = 54\\text{ cm}^2$",
        },
        latex: [
          "\\because EF // DC \\implies \\triangle EFC \\text{ 與 } \\triangle EDC \\text{ 同高（底比 } CD : EF = 25k : 6k = 25 : 6\\text{）}",
          "\\mathrm{Area}(\\triangle EFC) = 225 \\times \\dfrac{6}{25} = 54\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "調用步驟①建立的統一比例尺 $EF : CD = 6k : 25k = 6 : 25$。因 $EF // DC$ 令 $\\triangle EFC$ 與 $\\triangle EDC$ 同高，面積比直接等於底邊比，算得 $\\mathrm{Area}(\\triangle EFC) = 225 \\times \\frac{6}{25} = 54\\text{ cm}^2$。",
          en: "Using the unified scale $EF : CD = 6k : 25k = 6 : 25$ from Tab 1, equal heights between $EF // DC$ yield $\\mathrm{Area}(\\triangle EFC) = 225 \\times \\frac{6}{25} = 54\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-q18-efc",
        calloutOffset: [187, -106],
        calloutLabel: {
          "zh-HK": "同高・底比 25:6",
          en: "equal heights, 25:6",
        },
        reasonChips: [
          {
            id: "rc-q18-f3",
            label: { "zh-HK": "標出 △EFC = 54 cm²", en: "Mark △EFC = 54 cm²" },
            highlightId: "h-fwd-q18-efc",
            derivedOverlay: {
              polygons: [
                {
                  points: ["E", "F", "C"],
                  tone: "derived",
                  strokeHidden: true,
                  label: "54 cm²",
                  labelOffset: [-20, -17],
                },
              ],
            },
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        step: 4,
        title: {
          "zh-HK": "合併面積得目標梯形 $CDEF = 279\\text{ cm}^2$",
          en: "Sum areas: trapezium $CDEF = 279\\text{ cm}^2$",
        },
        latex: [
          "\\mathrm{Area}(CDEF) = \\mathrm{Area}(\\triangle EDC) + \\mathrm{Area}(\\triangle EFC)",
          "\\mathrm{Area}(CDEF) = 225 + 54 = 279\\text{ cm}^2\\quad (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "將第 2 步的 $\\mathrm{Area}(\\triangle EDC) = 225\\text{ cm}^2$ 與第 3 步的 $\\mathrm{Area}(\\triangle EFC) = 54\\text{ cm}^2$ 相加，得目標梯形 $CDEF$ 的面積為 $279\\text{ cm}^2$（選 C）。",
          en: "Adding $\\mathrm{Area}(\\triangle EDC) = 225$ and $\\mathrm{Area}(\\triangle EFC) = 54$ yields $279\\text{ cm}^2$ (Option C).",
        },
        highlightId: "h-fwd-q18-total",
        calloutOffset: [16, -6],
        calloutLabel: {
          "zh-HK": "合併面積",
          en: "Sum of areas",
        },
        reasonChips: [
          {
            id: "rc-q18-f4",
            label: { "zh-HK": "目標梯形面積 = 279 cm²", en: "Total trapezium CDEF = 279 cm²" },
            highlightId: "h-fwd-q18-total",
            derivedOverlay: {
              polygons: [
                {
                  points: ["C", "D", "E", "F"],
                  tone: "target",
                  strokeHidden: true,
                  label: "279 cm²",
                  labelOffset: [38, 14],
                },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK":
        "遇到沒有給高的梯形面積題，先連一條對角線（本題為 $EC$）把它劈成兩個同高三角形，立刻分解為「一塊面積」與「上下底比例」；當還要對邊再取分數比例（如 $AB$ 的 $\\frac{2}{5}$）時，不妨把 $AB:CD = 3:5$ 預先放大成整數 $15k$ 與 $25k$，算出 $EF = 6k$ 全程無分數、不易計錯！",
      en: "For height-free trapezium area questions, draw diagonal $EC$ to split into two equal-height triangles; pre-scaling $AB:CD = 3:5$ to $15k:25k$ gives integer $EF = 6k$ with zero fractions.",
    },
    commonTrap: {
      "zh-HK":
        "兩大常見失分位：① 誤用 $BE:ED=2:3$ 直接寫成 $\\frac{EF}{AB}=\\frac{2}{3}$（分母必須是整段 $BD = 2+3=5$）；② 寫相似三角形頂點時沒有跟內錯角對齊（應是 $\\triangle EBF \\sim \\triangle BDA$，而非 $\\triangle EBF \\sim \\triangle ABD$）。",
      en: "Two classic pitfalls: (1) writing $\\frac{EF}{AB} = \\frac{2}{3}$ instead of $\\frac{BE}{BD} = \\frac{2}{5}$; (2) misaligning vertices as $\\triangle EBF \\sim \\triangle ABD$ instead of $\\triangle EBF \\sim \\triangle BDA$.",
    },
    distractors: [
      {
        choice: "A",
        why: {
          "zh-HK": "誤以為答案等於單塊 $\\triangle EDC$ 附近或套錯比例得 $222\\text{ cm}^2$。",
          en: "Underestimates near $222\\text{ cm}^2$ by dropping $\\triangle EFC$ or misscaling.",
        },
        check: {
          "zh-HK": "單單下方 $\\triangle EDC$ 已經等於 $225\\text{ cm}^2$，整個梯形 $CDEF$ 必大於 $225$！",
          en: "$\\mathrm{Area}(\\triangle EDC)$ alone is $225\\text{ cm}^2$, so $CDEF$ must exceed $225$!",
        },
      },
      {
        choice: "B",
        why: {
          "zh-HK": "混淆 $\\frac{EF}{AB}$ 與 $\\frac{EF}{CD}$，算出偏小的 $260\\text{ cm}^2$。",
          en: "Confuses $\\frac{EF}{AB}$ with $\\frac{EF}{CD}$ to land near $260\\text{ cm}^2$.",
        },
        check: {
          "zh-HK": "$EF = 6k$ 而 $CD = 25k$，故 $\\triangle EFC = \\frac{6}{25}\\times 225 = 54$，$225+54=279$。",
          en: "$EF = 6k, CD = 25k \\implies \\mathrm{Area}(\\triangle EFC) = 54$, total $279\\text{ cm}^2$.",
        },
      },
      {
        choice: "C",
        why: {
          "zh-HK": "正確答案：$225 + 54 = 279\\text{ cm}^2$。",
          en: "Correct: $225 + 54 = 279\\text{ cm}^2$.",
        },
        check: {
          "zh-HK": "同高得 $\\triangle BCD = 375$、$\\triangle EDC = 225$，再由 $EF:CD = 6:25$ 得 $\\triangle EFC = 54$，合計 $279$。",
          en: "$\\mathrm{Area}(\\triangle BCD)=375$, $\\mathrm{Area}(\\triangle EDC)=225$, and $\\mathrm{Area}(\\triangle EFC)=54 \\implies 279$.",
        },
      },
      {
        choice: "D",
        why: {
          "zh-HK": "把 $EF:AB$ 錯算成 $\\frac{2}{3}$ 令 $\\triangle EFC$ 過大，或把梯形上底高配錯得 $285\\text{ cm}^2$。",
          en: "Uses $\\frac{2}{3}$ instead of $\\frac{2}{5}$ or misestimates $EF$, yielding $285\\text{ cm}^2$.",
        },
        check: {
          "zh-HK": "$BE:BD = 2:(2+3) = 2:5$，精確算得 $225\\times(1 + \\frac{6}{25}) = 279\\text{ cm}^2$。",
          en: "Exact calculation: $225\\times(1 + \\frac{6}{25}) = 279\\text{ cm}^2$.",
        },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: {
          "zh-HK": "所求目標：梯形 $CDEF$ 的面積（連 $EC$ 後拆成 $\\triangle EDC + \\triangle EFC$）",
          en: "Target: Area(trapezium $CDEF$)",
        },
        polygons: [{ points: ["C", "D", "E", "F"], tone: "target", label: "?", labelOffset: [38, 14] }],
        segments: [
          { a: "F", b: "C", tone: "target", dashed: true },
        ],
      },
      "h-given-trap": {
        id: "h-given-trap",
        caption: {
          "zh-HK": "題幹直接資料：$AB \\parallel DC$ 且 $AB:CD = 3:5$",
          en: "Direct stem data: $AB \\parallel DC$ and $AB:CD = 3:5$",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1, label: "3", labelOffset: [0, -18] },
          { a: "D", b: "C", tone: "primary", parallelCount: 1, label: "5", labelOffset: [0, 18] },
        ],
      },
      "h-given-bd": {
        id: "h-given-bd",
        caption: {
          "zh-HK": "題幹直接資料：$E$ 在 $BD$ 上且 $BE:ED = 2:3$",
          en: "Direct stem data: $BE:ED = 2:3$",
        },
        segments: [
          { a: "B", b: "E", tone: "primary", label: "2", labelOffset: [-16, -12] },
          { a: "E", b: "D", tone: "primary", label: "3", labelOffset: [-16, -12] },
        ],
        points: [{ id: "E", tone: "primary" }],
      },
      "h-given-parallels": {
        id: "h-given-parallels",
        caption: {
          "zh-HK": "題幹直接資料：平行線 $AB \\parallel EF$（單箭號）與 $AD \\parallel BF$（雙箭號）",
          en: "Direct stem data: $AB \\parallel EF$ and $AD \\parallel BF$",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary", parallelCount: 1 },
          { a: "A", b: "D", tone: "primary", parallelCount: 2 },
          { a: "B", b: "F", tone: "primary", parallelCount: 2 },
        ],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: {
          "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
          en: "Direct stem data: $\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
        },
        polygons: [{ points: ["A", "B", "D"], tone: "primary", label: "225 cm²" }],
      },
      "h-t-trap": {
        id: "h-t-trap",
        caption: {
          "zh-HK": "$AB \\parallel DC \\implies \\triangle ABD$ 與 $\\triangle BCD$ 同高，面積比 $= 3:5$（立得 $375$）",
          en: "$AB \\parallel DC \\implies \\triangle ABD$ and $\\triangle BCD$ have equal height (ratio $3:5$)",
        },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary", label: "225" },
          { points: ["B", "C", "D"], tone: "derived", label: "375", labelOffset: [98, -60] },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary", parallelCount: 1, label: "15k", labelOffset: [0, -18] },
          { a: "D", b: "C", tone: "derived", parallelCount: 1, label: "25k", labelOffset: [0, 18] },
        ],
      },
      "h-t-bd-ratio": {
        id: "h-t-bd-ratio",
        caption: {
          "zh-HK": "$BD = 2 + 3 = 5$ 份；沿 $BD$ 共頂點 $C$ 得 $\\triangle EDC = \\frac{3}{5}\\triangle BCD$",
          en: "$BD$ has $5$ parts: shared vertex $C$ gives $\\triangle EDC = \\frac{3}{5}\\triangle BCD$",
        },
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", label: "3/5 △BCD", labelOffset: [-40, 18] },
        ],
        segments: [
          { a: "B", b: "E", tone: "secondary", label: "2 份", labelOffset: [-16, -12] },
          { a: "E", b: "D", tone: "derived", label: "3 份", labelOffset: [-16, -12] },
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
        points: [{ id: "E", tone: "target" }],
      },
      "h-t-sim-overview": {
        id: "h-t-sim-overview",
        caption: {
          "zh-HK": "兩組平行線截 $BD$ 證出相似：$\\triangle EBF \\sim \\triangle BDA$（AAA）",
          en: "Two parallel pairs along $BD$ prove $\\triangle EBF \\sim \\triangle BDA$ (AAA)",
        },
        polygons: [
          { points: ["E", "B", "F"], tone: "derived", label: "△EBF" },
          { points: ["B", "D", "A"], tone: "secondary", dashed: true, label: "△BDA" },
        ],
      },
      "h-t-alt-ab-ef": {
        id: "h-t-alt-ab-ef",
        caption: {
          "zh-HK": "單箭號 $AB \\parallel EF$（截線 $BD$）$\\implies$ 內錯角 $\\angle BEF = \\angle ABD$",
          en: "Alternate angles ($AB \\parallel EF$): $\\angle BEF = \\angle ABD$",
        },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "E", b: "F", tone: "derived", parallelCount: 1 },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "F", tone: "derived", radius: 22 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "derived", radius: 26 },
        ],
      },
      "h-t-alt-ad-bf": {
        id: "h-t-alt-ad-bf",
        caption: {
          "zh-HK": "雙箭號 $AD \\parallel BF$（截線 $BD$）$\\implies$ 內錯角 $\\angle EBF = \\angle ADB$",
          en: "Alternate angles ($AD \\parallel BF$): $\\angle EBF = \\angle ADB$",
        },
        segments: [
          { a: "A", b: "D", tone: "secondary", parallelCount: 2 },
          { a: "B", b: "F", tone: "secondary", parallelCount: 2 },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", radius: 28, doubleArc: true },
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 30, doubleArc: true },
        ],
      },
      "h-t-area-split": {
        id: "h-t-area-split",
        caption: {
          "zh-HK": "連對角線 $EC$，把梯形 $CDEF$ 劈成兩個可回溯至 $225\\text{ cm}^2$ 的同高三角形",
          en: "Draw $EC$ to split $CDEF$ into $\\triangle EDC + \\triangle EFC$",
        },
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", label: "△EDC", labelOffset: [-40, 18] },
          { points: ["E", "F", "C"], tone: "secondary", label: "△EFC", labelOffset: [-20, -17] },
        ],
        segments: [{ a: "E", b: "C", tone: "auxiliary", dashed: true, label: "連 EC" }],
      },
      "h-split-trap": {
        id: "h-split-trap",
        caption: {
          "zh-HK": "連輔助線 $EC$，拆出 $\\triangle EDC$（紫）＋ $\\triangle EFC$（琥珀）",
          en: "Join $EC$ to split $CDEF$ into $\\triangle EDC$ and $\\triangle EFC$",
        },
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", label: "△EDC", labelOffset: [-40, 18] },
          { points: ["E", "F", "C"], tone: "secondary", label: "△EFC", labelOffset: [-20, -17] },
        ],
        segments: [{ a: "E", b: "C", tone: "auxiliary", dashed: true, label: "連 EC" }],
      },
      "h-same-height-efc-edc": {
        id: "h-same-height-efc-edc",
        caption: {
          "zh-HK": "$EF \\parallel DC \\implies \\triangle EFC$ 與 $\\triangle EDC$ 同高，面積比 $= EF : DC$",
          en: "$EF \\parallel DC \\implies$ equal height, area ratio $= EF : DC$",
        },
        polygons: [
          { points: ["E", "F", "C"], tone: "secondary", label: "△EFC", labelOffset: [-20, -17] },
          { points: ["E", "D", "C"], tone: "derived", label: "△EDC", labelOffset: [-40, 18] },
        ],
        segments: [
          { a: "E", b: "F", tone: "secondary", parallelCount: 1, label: "上底 EF", labelOffset: [12, -21] },
          { a: "D", b: "C", tone: "derived", parallelCount: 1, label: "下底 DC", labelOffset: [0, 18] },
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
      "h-same-height-edc-bcd": {
        id: "h-same-height-edc-bcd",
        caption: {
          "zh-HK": "共頂點 $C$ 沿 $BD$ 分割：$\\mathrm{Area}(\\triangle EDC) = \\frac{3}{5}\\times 375 = 225\\text{ cm}^2$",
          en: "Shared vertex $C$ along $BD$: $\\mathrm{Area}(\\triangle EDC) = \\frac{3}{5}(375) = 225\\text{ cm}^2$",
        },
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", label: "225 cm²", labelOffset: [-40, 18] },
          { points: ["B", "E", "C"], tone: "secondary", dashed: true, label: "150", labelOffset: [-6, -12] },
        ],
        segments: [
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
          { a: "B", b: "E", tone: "secondary", label: "2", labelOffset: [-16, -12] },
          { a: "E", b: "D", tone: "derived", label: "3", labelOffset: [-16, -12] },
        ],
        points: [{ id: "C", tone: "derived" }],
      },
      "h-same-height-bcd-abd": {
        id: "h-same-height-bcd-abd",
        caption: {
          "zh-HK": "$AB \\parallel DC \\implies \\triangle BCD$ 與 $\\triangle ABD$ 同高，算得 $\\triangle BCD = 375\\text{ cm}^2$",
          en: "$AB \\parallel DC \\implies \\mathrm{Area}(\\triangle BCD) = \\frac{5}{3}(225) = 375\\text{ cm}^2$",
        },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary", label: "225" },
          { points: ["B", "C", "D"], tone: "derived", label: "375 cm²", labelOffset: [98, -60] },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary", parallelCount: 1 },
          { a: "D", b: "C", tone: "derived", parallelCount: 1 },
        ],
      },
      "h-b-sim-scale": {
        id: "h-b-sim-scale",
        caption: {
          "zh-HK": "預先設 $AB=15k,\\ CD=25k$，由相似比 $\\frac{2}{5}$ 直接算出 $EF = 6k$",
          en: "Set $AB=15k, CD=25k \\implies EF = \\frac{2}{5}(15k) = 6k$",
        },
        polygons: [
          { points: ["E", "B", "F"], tone: "derived" },
          { points: ["B", "D", "A"], tone: "secondary", dashed: true },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary", label: "15k", labelOffset: [0, -18] },
          { a: "D", b: "C", tone: "derived", label: "25k", labelOffset: [0, 18] },
          { a: "E", b: "F", tone: "derived", label: "6k", labelOffset: [11, -21] },
        ],
      },
      "h-similar-ebf-bda": {
        id: "h-similar-ebf-bda",
        caption: {
          "zh-HK": "兩對內錯角相等 $\\implies \\triangle EBF \\sim \\triangle BDA$（AAA）",
          en: "Equal alternate angles $\\implies \\triangle EBF \\sim \\triangle BDA$ (AAA)",
        },
        polygons: [
          { points: ["E", "B", "F"], tone: "derived", label: "△EBF" },
          { points: ["B", "D", "A"], tone: "secondary", dashed: true, label: "△BDA" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "F", tone: "derived", radius: 20 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "derived", radius: 24 },
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", radius: 28, doubleArc: true },
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 30, doubleArc: true },
        ],
      },
      "h-fwd-q18-scale": {
        id: "h-fwd-q18-scale",
        caption: {
          "zh-HK": "對應邊比例 $\\frac{EF}{AB}=\\frac{2}{5}$，$15k$ 與 $25k$ 直接推出 $EF = 6k$",
          en: "$AB=15k, CD=25k$ and $\\frac{EF}{AB}=\\frac{2}{5} \\implies EF=6k$",
        },
        segments: [
          { a: "A", b: "B", tone: "secondary", label: "15k", labelOffset: [0, -18] },
          { a: "D", b: "C", tone: "derived", label: "25k", labelOffset: [0, 18] },
          { a: "E", b: "F", tone: "derived", label: "6k", labelOffset: [11, -21] },
        ],
      },
      "h-fwd-q18-efc": {
        id: "h-fwd-q18-efc",
        caption: {
          "zh-HK": "$EF:DC = 6k:25k = 6:25 \\implies \\mathrm{Area}(\\triangle EFC) = \\frac{6}{25}\\times 225 = 54\\text{ cm}^2$",
          en: "$EF:DC = 6:25 \\implies \\mathrm{Area}(\\triangle EFC) = 54\\text{ cm}^2$",
        },
        polygons: [
          { points: ["E", "F", "C"], tone: "derived", label: "54 cm²", labelOffset: [-20, -17] },
          { points: ["E", "D", "C"], tone: "secondary", label: "225 cm²", labelOffset: [-40, 18] },
        ],
        segments: [
          { a: "E", b: "F", tone: "derived", parallelCount: 1 },
          { a: "D", b: "C", tone: "secondary", parallelCount: 1 },
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
      "h-fwd-q18-total": {
        id: "h-fwd-q18-total",
        caption: {
          "zh-HK": "相加兩塊得梯形 $CDEF = 225 + 54 = 279\\text{ cm}^2$",
          en: "Combine triangles: trapezium $CDEF = 225 + 54 = 279\\text{ cm}^2$",
        },
        polygons: [
          { points: ["C", "D", "E", "F"], tone: "target", label: "279 cm²", labelOffset: [38, 14] },
        ],
      },
      "h-rs-26q18-1": {
        id: "h-rs-26q18-1",
        caption: {
          "zh-HK": "雙組平行線截 $BD$ 證出 $\\triangle EBF \\sim \\triangle BDA$（AAA），$EF : AB = BE : BD = 2 : 5$",
          en: "Two parallel pairs prove $\\triangle EBF \\sim \\triangle BDA$ (AAA), giving $EF : AB = BE : BD = 2 : 5$",
        },
        polygons: [
          { points: ["E", "B", "F"], tone: "secondary", label: "△EBF" },
          { points: ["B", "D", "A"], tone: "primary", dashed: true, label: "△BDA" },
        ],
        segments: [
          { a: "B", b: "E", tone: "secondary", label: "2", labelOffset: [-16, -12] },
          { a: "E", b: "D", tone: "primary", label: "3", labelOffset: [-16, -12] },
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "secondary", parallelCount: 1 },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "F", tone: "secondary", radius: 20 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", radius: 24 },
        ],
      },
      "h-rs-26q18-2": {
        id: "h-rs-26q18-2",
        caption: {
          "zh-HK": "統一三條平行邊連比：$EF : AB : CD = 6k : 15k : 25k$",
          en: "Unified ratio scale of parallel bases: $EF : AB : CD = 6k : 15k : 25k$",
        },
        segments: [
          { a: "E", b: "F", tone: "auxiliary", parallelCount: 1, label: "6k", labelOffset: [11, -21] },
          { a: "A", b: "B", tone: "primary", parallelCount: 1, label: "15k", labelOffset: [0, -18] },
          { a: "D", b: "C", tone: "secondary", parallelCount: 1, label: "25k", labelOffset: [0, 18] },
        ],
      },
    },
  },
  {
    id: "dse-2026-p2-q25",
    questionId: "dse-2026-p2-q25",
    wave: 1,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 1 · 圓心角與等腰半徑（Section A）",
      en: "Wave 1 · Radii & Inscribed Angles (Section A)",
    },
    title: {
      "zh-HK": "2026 P2 Q25 · 連弦 $PQ$ 出等腰半徑：把 $\\angle QSR$ 搬進 $\\triangle OPQ$",
      en: "2026 P2 Q25 · Draw Chord PQ: Move ∠QSR Into Isosceles Triangle OPQ",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 半徑等腰與同弓形圓周角",
      en: "cp-11 Basic Properties of Circles · Radii & Same Segment",
    },
    summary: {
      "zh-HK":
        "所求 $\\angle QSR$ 孤立在左側，而兩個已知角 $82^{\\circ}, 104^{\\circ}$ 都在右側的 $\\triangle OPT$ 附近。只要連弦 $PQ$，就能用同弓形圓周角把目標搬成 $\\angle QPR = \\angle OPQ - \\angle OPT$！",
      en: "Target $\\angle QSR$ sits on the left while both given angles ($82^{\\circ}, 104^{\\circ}$) cluster around $\\triangle OPT$. Drawing chord $PQ$ moves $\\angle QSR$ to $\\angle QPR = \\angle OPQ - \\angle OPT$!",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$O$ 是圓 $PQRS$ 的圓心", en: "$O$ is the centre of the circle $PQRS$" },
        translationId: "t-centre",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$PR$ 與 $OQ$ 相交於點 $T$", en: "$PR$ and $OQ$ intersect at the point $T$" },
        translationId: "t-inter",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: {
          "zh-HK": "$\\angle POT=82^{\\circ}$ 及 $\\angle PTQ=104^{\\circ}$",
          en: "$\\angle POT=82^{\\circ}$ and $\\angle PTQ=104^{\\circ}$",
        },
        translationId: "t-angles",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\angle QSR=$", en: "$\\angle QSR=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q25-radii",
        kind: "equal",
        kindLabel: { "zh-HK": "圓心等半徑", en: "Equal radii" },
        stemFact: { "zh-HK": "$O$ 為圓心 $\\implies OP = OQ$", en: "$O$ is centre $\\implies OP = OQ$" },
        markNote: {
          "zh-HK": "在半徑 $OP$ 與 $OQ$ 上標藍色等邊記號（|），記住等腰條件",
          en: "Mark equal blue ticks on radii $OP$ and $OQ$",
        },
        highlightId: "h-given-radii",
        persistentOverlay: {
          segments: [
            { a: "O", b: "P", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "O", b: "Q", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
          points: [{ id: "O", tone: "primary" }],
        },
      },
      {
        id: "dm-q25-pot",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle POT = 82^{\\circ}$", en: "$\\angle POT = 82^{\\circ}$" },
        markNote: {
          "zh-HK": "在圓心 $O$ 標出藍色角扇與 $82^{\\circ}$",
          en: "Mark blue angle wedge and $82^{\\circ}$ at $O$",
        },
        highlightId: "h-given-pot",
        persistentOverlay: {
          angles: [
            { vertex: "O", arm1: "P", arm2: "T", tone: "primary", radius: 24, label: "82°", labelOffset: [2, -10] },
          ],
        },
      },
      {
        id: "dm-q25-ptq",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle PTQ = 104^{\\circ}$", en: "$\\angle PTQ = 104^{\\circ}$" },
        markNote: {
          "zh-HK": "在交點 $T$ 標出藍色角扇與 $104^{\\circ}$",
          en: "Mark blue angle wedge and $104^{\\circ}$ at $T$",
        },
        highlightId: "h-given-ptq",
        persistentOverlay: {
          angles: [
            { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 22, label: "104°", labelOffset: [6, -6] },
          ],
        },
      },
      {
        id: "dm-q25-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle QSR$", en: "Find $\\angle QSR$" },
        markNote: {
          "zh-HK": "在頂點 $S$ 標出紅色角扇與「?」，一眼鎖定目標",
          en: "Mark target angle wedge and '?' at vertex $S$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 28, label: "?", labelOffset: [8, 2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-centre",
        cue: {
          "zh-HK": "$O$ 是圓 $PQRS$ 的圓心",
          en: "$O$ is the centre of the circle $PQRS$",
        },
        translation: {
          "zh-HK": "題目給了圓心 $O$，立刻找從 $O$ 出發的半徑：$OP = OQ$，只要連弦 $PQ$ 就出現等腰 $\\triangle OPQ$！",
          en: "Centre $O$ means equal radii $OP = OQ$. Joining $PQ$ creates isosceles $\\triangle OPQ$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $PQ$，將 $\\angle POQ = 82^{\\circ}$ 變成等腰 $\\triangle OPQ$ 的頂角",
          en: "Draw chord $PQ$ to complete isosceles $\\triangle OPQ$ with apex $\\angle POQ = 82^{\\circ}$",
        },
        highlightId: "h-s2-iso-opq",
        reasonChips: [
          {
            id: "rc-q25-t1",
            label: { "zh-HK": "圓的半徑相等 (OP = OQ)", en: "Equal radii (OP = OQ)" },
            highlightId: "h-s2-iso-opq",
          },
        ],
      },
      {
        id: "t-inter",
        cue: {
          "zh-HK": "$PR$ 與 $OQ$ 相交於點 $T$（且 $O,T,Q$ 共線）",
          en: "$PR$ and $OQ$ intersect at $T$ ($O,T,Q$ collinear)",
        },
        translation: {
          "zh-HK": "因為 $O,T,Q$ 共線，$\\angle POT$ 就是等腰 $\\triangle OPQ$ 的頂角 $\\angle POQ$；同時把 $OT$ 延長成直線，看見 $\\angle PTQ = 104^{\\circ}$ 是 $\\triangle OPT$ 的外角！",
          en: "Collinear $O,T,Q$ makes $\\angle POT = \\angle POQ$ inside isosceles $\\triangle OPQ$, and makes $\\angle PTQ = 104^{\\circ}$ an exterior angle of $\\triangle OPT$!",
        },
        figureAction: {
          "zh-HK": "同時掃出 $\\triangle OPT$ 及其外角 $104^{\\circ}$，立得 $\\angle OPT$",
          en: "Spot $\\triangle OPT$ and its exterior angle $104^{\\circ}$ to get $\\angle OPT$",
        },
        highlightId: "h-s2-ext-opt",
        calloutOffset: [-31, -14],
        reasonChips: [
          {
            id: "rc-q25-t2",
            label: { "zh-HK": "△OPT 外角 / ext. ∠ of △OPT", en: "ext. ∠ of △OPT" },
            highlightId: "h-s2-ext-opt",
          },
        ],
      },
      {
        id: "t-angles",
        cue: {
          "zh-HK": "$\\angle POT=82^{\\circ}$ 與 $\\angle PTQ=104^{\\circ}$（同弓形搬目標）",
          en: "$\\angle POT=82^{\\circ}$ & $\\angle PTQ=104^{\\circ}$ (same-segment shift)",
        },
        translation: {
          "zh-HK": "目標 $\\angle QSR$ 對著弧 $QR$，只要連弦 $PQ$ 就等於同弓形內的圓周角 $\\angle QPR$；而在頂點 $P$ 剛好夾出 $\\angle QPR = \\angle OPQ - \\angle OPT$！",
          en: "Target $\\angle QSR$ subtends arc $QR$; drawing $PQ$ shifts it to $\\angle QPR = \\angle OPQ - \\angle OPT$ right at vertex $P$!",
        },
        figureAction: {
          "zh-HK": "看頂點 $P$：大角 $\\angle OPQ$ 減去小角 $\\angle OPT$ 即為所求 $\\angle QPR$",
          en: "At vertex $P$: subtract smaller angle $\\angle OPT$ from $\\angle OPQ$ to get $\\angle QPR$",
        },
        highlightId: "h-s2-same-seg",
        reasonChips: [
          {
            id: "rc-q25-t3",
            label: { "zh-HK": "補連 PQ 與同弓形內的圓周角", en: "Chord PQ & angles in the same segment" },
            highlightId: "h-s2-same-seg",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q25-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle QSR$", en: "Goal: find $\\angle QSR$" },
        questionPrompt: {
          "zh-HK": "$\\angle QSR$ 所在的 $\\triangle QSR$ 沒有任何已知角度；能否把對着弧 $QR$ 的圓周角搬到已知區？",
          en: "No angle in $\\triangle QSR$ is given; can we move this inscribed angle on arc $QR$ into the given region?",
        },
        move: {
          "zh-HK": "連輔助弦 $PQ$！同弓形內的圓周角給出 $\\angle QSR = \\angle QPR$，頂點 $P$ 剛好同時連著 $O$ 與 $T$。",
          en: "Draw auxiliary chord $PQ$! Angles in the same segment give $\\angle QSR = \\angle QPR$, right at vertex $P$!",
        },
        needsLabel: {
          "zh-HK": "轉求頂點 $P$ 處的 $\\angle QPR$",
          en: "Shifted goal: find $\\angle QPR$ at vertex $P$",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 PQ；∠QSR 與 ∠QPR 同對弧 QR", en: "Draw chord PQ; ∠QSR & ∠QPR on arc QR" },
          theorem: { "zh-HK": "同弓形內的圓周角 (∠s in the same segment)", en: "∠s in the same segment" },
          to: { "zh-HK": "轉化目標：∠QSR = ∠QPR", en: "Shifted goal: ∠QSR = ∠QPR" },
        },
        highlightId: "h-s2-same-seg",
        reasonChips: [
          {
            id: "rc-q25-l0",
            label: { "zh-HK": "連弦 PQ 與同弓形內的圓周角", en: "Chord PQ & ∠s in the same segment" },
            highlightId: "h-s2-same-seg",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "P", b: "Q", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "q25-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "在頂點 $P$ 拆角：$\\angle QPR = \\angle OPQ - \\angle OPT$",
          en: "Split at $P$: $\\angle QPR = \\angle OPQ - \\angle OPT$",
        },
        questionPrompt: {
          "zh-HK": "射線 $PR$（即 $PT$）剛好落在 $PO$ 與 $PQ$ 之間，所以我們只差這一大一小兩個角！",
          en: "Ray $PR$ ($PT$) lies cleanly between $PO$ and $PQ$, so we just need $\\angle OPQ$ and $\\angle OPT$!",
        },
        move: {
          "zh-HK": "拆成兩條支線：支線 A 找大角 $\\angle OPQ$；支線 B 找小角 $\\angle OPT$。",
          en: "Split into two branches: Branch A finds $\\angle OPQ$; Branch B finds $\\angle OPT$.",
        },
        needsLabel: {
          "zh-HK": "分別對接 $\\triangle OPQ$ 與 $\\triangle OPT$",
          en: "Connect to $\\triangle OPQ$ and $\\triangle OPT$",
        },
        reasoning: {
          from: { "zh-HK": "射線 PR (PT) 位於 PO 與 PQ 之間", en: "Ray PR (PT) lies between PO and PQ" },
          theorem: { "zh-HK": "角的拆分關係", en: "Angle subtraction at vertex P" },
          to: { "zh-HK": "∠QPR = ∠OPQ − ∠OPT", en: "∠QPR = ∠OPQ − ∠OPT" },
        },
        highlightId: "h-s3-split-p",
        calloutOffset: [-30, 7],
        reasonChips: [
          {
            id: "rc-q25-l1",
            label: { "zh-HK": "拆角 ∠QPR = ∠OPQ − ∠OPT", en: "Split angle at vertex P" },
            highlightId: "h-s3-split-p",
          },
        ],
      },
      {
        id: "q25-l2a",
        layer: 2,
        branch: "A",
        kind: "given",
        targetExpr: { "zh-HK": "支線 A：求等腰底角 $\\angle OPQ$", en: "Branch A: find $\\angle OPQ$" },
        questionPrompt: {
          "zh-HK": "$O$ 是圓心，且 $O,T,Q$ 共線，所以 $\\triangle OPQ$ 裡有什麼對稱條件？",
          en: "$O$ is the centre and $O,T,Q$ is straight, so what symmetry does $\\triangle OPQ$ have?",
        },
        move: {
          "zh-HK": "$OP = OQ$（半徑），加上共線得頂角 $\\angle POQ = 82^{\\circ}$，由等腰三角形底角相等與內角和 $180^{\\circ}$ 即可直接鎖定 $\\angle OPQ = \\frac{180^{\\circ} - \\angle POQ}{2}$！",
          en: "$OP = OQ$ (radii) with apex $\\angle POQ = 82^{\\circ}$, so equal base angles and angle sum $180^{\\circ}$ directly determine $\\angle OPQ = \\frac{180^{\\circ} - \\angle POQ}{2}$!",
        },
        reasoning: {
          from: { "zh-HK": "OP = OQ（半徑）且頂角 ∠POQ = 82°", en: "Radii OP = OQ & apex ∠POQ = 82°" },
          theorem: { "zh-HK": "等腰三角形底角 + 三角形內角和 (base ∠s, isos. △)", en: "base ∠s, isos. △ + ∠ sum of △" },
          to: { "zh-HK": "鎖定等腰底角 ∠OPQ", en: "Determine base angle ∠OPQ" },
        },
        highlightId: "h-iso-opq",
        reasonChips: [
          {
            id: "rc-q25-l2a",
            label: { "zh-HK": "等腰 △OPQ 底角 / base ∠s, isos. △OPQ", en: "base ∠s, isos. △OPQ" },
            highlightId: "h-iso-opq",
          },
        ],
      },
      {
        id: "q25-l2b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: { "zh-HK": "支線 B：在 $\\triangle OPT$ 求 $\\angle OPT$", en: "Branch B: find $\\angle OPT$ in $\\triangle OPT$" },
        questionPrompt: {
          "zh-HK": "看直線 $OTQ$ 上的 $\\angle PTQ = 104^{\\circ}$，它跟 $\\triangle OPT$ 的內角 $\\angle POT = 82^{\\circ}$ 與 $\\angle OPT$ 有什麼關係？",
          en: "How does $\\angle PTQ = 104^{\\circ}$ on straight line $OTQ$ relate to $\\angle POT = 82^{\\circ}$ and $\\angle OPT$?",
        },
        move: {
          "zh-HK": "利用 $\\triangle OPT$ 的外角性質：$\\angle OPT + \\angle POT = \\angle PTQ$，已知 $82^{\\circ}$ 與 $104^{\\circ}$ 即可直接求得 $\\angle OPT$！",
          en: "Using exterior angle of $\\triangle OPT$: $\\angle OPT + \\angle POT = \\angle PTQ$, so given $82^{\\circ}$ and $104^{\\circ}$ directly determine $\\angle OPT$!",
        },
        reasoning: {
          from: { "zh-HK": "O, T, Q 共線；∠POT = 82° 與外角 ∠PTQ = 104°", en: "Collinear O, T, Q; ∠POT = 82° & ext. ∠PTQ = 104°" },
          theorem: { "zh-HK": "三角形外角 (ext. ∠ of △OPT)", en: "ext. ∠ of △OPT" },
          to: { "zh-HK": "鎖定 ∠OPT = ∠PTQ − ∠POT", en: "Determine ∠OPT = ∠PTQ − ∠POT" },
        },
        highlightId: "h-tri-opt",
        reasonChips: [
          {
            id: "rc-q25-l2b",
            label: { "zh-HK": "△OPT 外角 = 兩內對角之和", en: "ext. ∠ of △OPT = 104°" },
            highlightId: "h-tri-opt",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "利用等腰 $\\triangle OPQ$ 求 $\\angle OPQ$", en: "Find $\\angle OPQ$ in isosceles $\\triangle OPQ$" },
        latex: [
          "OP = OQ \\quad (\\text{半徑 / radii})",
          "\\angle OPQ = \\dfrac{180^{\\circ} - 82^{\\circ}}{2} = 49^{\\circ}",
        ],
        explanation: {
          "zh-HK": "連 $PQ$ 後 $OP = OQ$，由 $O,T,Q$ 共線知頂角 $\\angle POQ = 82^{\\circ}$，求得底角 $49^{\\circ}$。",
          en: "Joining $PQ$ with $OP = OQ$ and apex $\\angle POQ = 82^{\\circ}$ gives base angle $49^{\\circ}$.",
        },
        highlightId: "h-iso-opq",
        reasonChips: [
          {
            id: "rc-q25-f1",
            label: { "zh-HK": "等腰三角形底角 / base ∠s, isos. △", en: "base ∠s, isos. △OPQ" },
            highlightId: "h-iso-opq",
            derivedOverlay: {
              angles: [
                { vertex: "P", arm1: "O", arm2: "Q", tone: "derived", radius: 16, label: "49°", labelOffset: [-7, 3] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "用 $\\triangle OPT$ 外角求 $\\angle OPT$", en: "Find $\\angle OPT$ via ext. ∠ of $\\triangle OPT$" },
        latex: "\\angle OPT = 104^{\\circ} - 82^{\\circ} = 22^{\\circ}",
        explanation: {
          "zh-HK": "$O,T,Q$ 成直線，$\\angle PTQ = 104^{\\circ}$ 是 $\\triangle OPT$ 的外角，減去 $\\angle POT = 82^{\\circ}$ 即得 $\\angle OPT = 22^{\\circ}$。",
          en: "Since $O,T,Q$ is straight, $\\angle PTQ = 104^{\\circ}$ is the exterior angle of $\\triangle OPT$, so $\\angle OPT = 22^{\\circ}$.",
        },
        highlightId: "h-tri-opt",
        reasonChips: [
          {
            id: "rc-q25-f2",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △OPT", en: "ext. ∠ of △OPT" },
            highlightId: "h-tri-opt",
            derivedOverlay: {
              angles: [
                { vertex: "P", arm1: "O", arm2: "T", tone: "derived", radius: 48, label: "22°", labelOffset: [-18, 21] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在頂點 $P$ 相減得 $\\angle QPR$", en: "Subtract at $P$ to get $\\angle QPR$" },
        latex: "\\angle QPR = 49^{\\circ} - 22^{\\circ} = 27^{\\circ}",
        explanation: {
          "zh-HK": "$T$ 在 $PR$ 上，所以 $\\angle OPR = \\angle OPT = 22^{\\circ}$，差即為 $\\angle QPR = 27^{\\circ}$。",
          en: "Since $T$ lies on $PR$, $\\angle QPR = \\angle OPQ - \\angle OPT = 27^{\\circ}$.",
        },
        highlightId: "h-split-p",
        reasonChips: [
          {
            id: "rc-q25-f3",
            label: { "zh-HK": "角度相減 / ∠QPR = 49° − 22°", en: "∠QPR = 49° − 22°" },
            highlightId: "h-split-p",
            derivedOverlay: {
              angles: [
                { vertex: "P", arm1: "T", arm2: "Q", tone: "derived", radius: 56, label: "27°", labelOffset: [10, 0] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "同弓形圓周角得出所求 $\\angle QSR$", en: "Conclude $\\angle QSR$ in the same segment" },
        latex: "\\angle QSR = \\angle QPR = 27^{\\circ}\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "$\\angle QSR$ 與 $\\angle QPR$ 同對着弧 $QR$，故 $\\angle QSR = 27^{\\circ}$。",
          en: "$\\angle QSR$ and $\\angle QPR$ subtend the same arc $QR$, so $\\angle QSR = 27^{\\circ}$ (Option B).",
        },
        highlightId: "h-same-seg",
        reasonChips: [
          {
            id: "rc-q25-f4",
            label: { "zh-HK": "同弓形內的圓周角 / ∠s in same segment", en: "∠s in the same segment" },
            highlightId: "h-same-seg",
            derivedOverlay: {
              angles: [
                { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 28, label: "27°", labelOffset: [8, 2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "題幹只要出現「圓心 $O$ ＋ 圓周幾點」，就常需多連一條弦（如 $PQ$）同時製造「等腰半徑三角形」與「同弓形搬角」。",
      en: "Whenever a circle problem mixes centre $O$ with inscribed angles, joining an extra chord like $PQ$ creates both equal-radius isosceles symmetry and a same-segment bridge.",
    },
    commonTrap: {
      "zh-HK": "把前一步的 $\\angle OPT = 22^{\\circ}$ 直接當成 $\\angle QSR$（誤選 A），或者把等腰底角 $49^{\\circ}$ 直接當成答案（誤選 D）。",
      en: "Picking A ($22^{\\circ} = \\angle OPT$) or stopping at base angle D ($49^{\\circ} = \\angle OPQ$) without subtracting $49^{\\circ} - 22^{\\circ} = 27^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算對 $\\angle OPT = 22^{\\circ}$ 後停步，誤以為就是所求。", en: "Stops at $\\angle OPT = 22^{\\circ}$." },
        check: { "zh-HK": "$22^{\\circ}$ 是 $\\angle OPR$，還要從 $\\angle OPQ = 49^{\\circ}$ 中減掉它才得到 $\\angle QPR$。", en: "$22^{\\circ}$ is $\\angle OPR$; subtract it from $49^{\\circ}$ to get $\\angle QPR$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$\\angle QSR = 49^{\\circ} - 22^{\\circ} = 27^{\\circ}$。", en: "Correct: $49^{\\circ} - 22^{\\circ} = 27^{\\circ}$." },
        check: { "zh-HK": "等腰底角 $49^{\\circ}$ 減外角求出的 $22^{\\circ}$ 等於 $27^{\\circ}$。", en: "Isosceles base $49^{\\circ}$ minus $22^{\\circ}$ equals $27^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "將 $104^{\\circ}-82^{\\circ}$ 或同角配錯成接近的 $30^{\\circ}$。", en: "Misestimates the difference as $30^{\\circ}$." },
        check: { "zh-HK": "$\\frac{180^{\\circ}-82^{\\circ}}{2} - (104^{\\circ}-82^{\\circ}) = 49^{\\circ} - 22^{\\circ} = 27^{\\circ}$。", en: "$\\frac{180^{\\circ}-82^{\\circ}}{2} - (104^{\\circ}-82^{\\circ}) = 27^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "停在等腰 $\\triangle OPQ$ 的底角 $49^{\\circ}$。", en: "Stops at base angle $\\angle OPQ = 49^{\\circ}$." },
        check: { "zh-HK": "$49^{\\circ}$ 是整隻 $\\angle OPQ$，目標只佔下面的 $\\angle QPR$。", en: "$49^{\\circ}$ is the full $\\angle OPQ$, not just $\\angle QPR$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle QSR$（對弧 $QR$）", en: "Target: $\\angle QSR$ (on arc $QR$)" },
        segments: [
          { a: "S", b: "Q", tone: "target" },
          { a: "S", b: "R", tone: "target" },
        ],
        angles: [{ vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 28, label: "∠QSR = ?", labelOffset: [22, 0] }],
      },
      "h-given-radii": {
        id: "h-given-radii",
        caption: { "zh-HK": "題幹直接資料：$O$ 為圓心 $\\implies OP = OQ$（半徑相等）", en: "Direct stem data: centre $O \\implies OP = OQ$" },
        segments: [
          { a: "O", b: "P", tone: "primary", tickCount: 1 },
          { a: "O", b: "Q", tone: "primary", tickCount: 1 },
        ],
        points: [{ id: "O", tone: "primary" }],
      },
      "h-given-pot": {
        id: "h-given-pot",
        caption: { "zh-HK": "題幹直接資料：$\\angle POT = 82^{\\circ}$", en: "Direct stem data: $\\angle POT = 82^{\\circ}$" },
        segments: [
          { a: "O", b: "P", tone: "primary" },
          { a: "O", b: "T", tone: "primary" },
        ],
        angles: [{ vertex: "O", arm1: "P", arm2: "T", tone: "primary", radius: 24, label: "82°", labelOffset: [2, -10] }],
      },
      "h-given-ptq": {
        id: "h-given-ptq",
        caption: { "zh-HK": "題幹直接資料：$\\angle PTQ = 104^{\\circ}$", en: "Direct stem data: $\\angle PTQ = 104^{\\circ}$" },
        segments: [
          { a: "P", b: "T", tone: "primary" },
          { a: "T", b: "Q", tone: "primary" },
        ],
        angles: [{ vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 22, label: "104°", labelOffset: [6, -6] }],
      },
      "h-s2-iso-opq": {
        id: "h-s2-iso-opq",
        caption: {
          "zh-HK": "連弦 $PQ$：$OP=OQ$（半徑）夾等腰 $\\triangle OPQ$，頂角 $82^{\\circ}$",
          en: "Join $PQ$: equal radii $OP=OQ$ form isosceles $\\triangle OPQ$ with apex $82^{\\circ}$",
        },
        polygons: [{ points: ["O", "P", "Q"], tone: "derived" }],
        segments: [
          { a: "O", b: "P", tone: "derived", tickCount: 1 },
          { a: "O", b: "Q", tone: "derived", tickCount: 1 },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true, label: "連 PQ", labelOffset: [42, 8] },
        ],
        angles: [
          { vertex: "O", arm1: "P", arm2: "T", tone: "secondary", radius: 24, label: "82°", labelOffset: [2, -10] },
          { vertex: "P", arm1: "O", arm2: "Q", tone: "derived", radius: 16, doubleArc: true },
          { vertex: "Q", arm1: "O", arm2: "P", tone: "derived", radius: 20, doubleArc: true },
        ],
      },
      "h-s2-ext-opt": {
        id: "h-s2-ext-opt",
        caption: {
          "zh-HK": "在 $\\triangle OPT$ 中，$O,T,Q$ 共線使 $\\angle PTQ = 104^{\\circ}$ 成為外角",
          en: "In $\\triangle OPT$, collinear $O,T,Q$ makes $\\angle PTQ = 104^{\\circ}$ an exterior angle",
        },
        polygons: [{ points: ["O", "P", "T"], tone: "derived" }],
        segments: [{ a: "T", b: "Q", tone: "secondary", dashed: true }],
        angles: [
          { vertex: "O", arm1: "P", arm2: "T", tone: "secondary", radius: 24, label: "82°", labelOffset: [2, -10] },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "secondary", radius: 22, label: "104°", labelOffset: [6, -6] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "derived", radius: 48, label: "∠OPT", labelOffset: [-24, 16] },
        ],
      },
      "h-s2-same-seg": {
        id: "h-s2-same-seg",
        caption: {
          "zh-HK": "連弦 $PQ$：對同弧 $QR$ 的圓周角 $\\angle QSR = \\angle QPR$",
          en: "Join $PQ$: inscribed angles on arc $QR$ satisfy $\\angle QSR = \\angle QPR$",
        },
        circleArcs: [{ centerId: "O", from: "R", to: "Q", tone: "secondary", label: "同弧 QR" }],
        segments: [
          { a: "P", b: "Q", tone: "auxiliary", dashed: true, label: "連 PQ", labelOffset: [42, 8] },
          { a: "S", b: "Q", tone: "target" },
          { a: "S", b: "R", tone: "target" },
          { a: "P", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 28, label: "?", labelOffset: [8, 2] },
          { vertex: "P", arm1: "T", arm2: "Q", tone: "derived", radius: 56, label: "?", labelOffset: [10, 0] },
        ],
      },
      "h-s3-split-p": {
        id: "h-s3-split-p",
        caption: {
          "zh-HK": "在頂點 $P$ 拆角：$\\angle QPR = \\angle OPQ - \\angle OPT$",
          en: "At vertex $P$: $\\angle QPR = \\angle OPQ - \\angle OPT$",
        },
        segments: [
          { a: "P", b: "O", tone: "secondary" },
          { a: "P", b: "R", tone: "derived" },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "P", arm1: "O", arm2: "Q", tone: "secondary", radius: 16, doubleArc: true },
          { vertex: "P", arm1: "O", arm2: "T", tone: "secondary", radius: 48 },
          { vertex: "P", arm1: "T", arm2: "Q", tone: "target", radius: 56, label: "?", labelOffset: [10, 0] },
        ],
      },
      "h-iso-opq": {
        id: "h-iso-opq",
        caption: {
          "zh-HK": "連弦 $PQ$：$OP=OQ$（半徑）且頂角 $82^{\\circ} \\implies$ 底角 $\\angle OPQ = 49^{\\circ}$",
          en: "Draw $PQ$: $OP=OQ$ with apex $82^{\\circ} \\implies \\angle OPQ = 49^{\\circ}$",
        },
        polygons: [{ points: ["O", "P", "Q"], tone: "derived" }],
        segments: [
          { a: "O", b: "P", tone: "derived", tickCount: 1 },
          { a: "O", b: "Q", tone: "derived", tickCount: 1 },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true, label: "連 PQ", labelOffset: [42, 8] },
        ],
        angles: [
          { vertex: "O", arm1: "P", arm2: "T", tone: "secondary", radius: 24, label: "82°", labelOffset: [2, -10] },
          { vertex: "P", arm1: "O", arm2: "Q", tone: "derived", radius: 16, label: "49°", labelOffset: [-7, 3] },
        ],
      },
      "h-tri-opt": {
        id: "h-tri-opt",
        caption: {
          "zh-HK": "在 $\\triangle OPT$ 中，外角 $\\angle PTQ = 104^{\\circ} = 82^{\\circ} + \\angle OPT \\implies \\angle OPT = 22^{\\circ}$",
          en: "In $\\triangle OPT$, exterior angle $104^{\\circ} = 82^{\\circ} + \\angle OPT \\implies \\angle OPT = 22^{\\circ}$",
        },
        polygons: [{ points: ["O", "P", "T"], tone: "derived" }],
        segments: [{ a: "T", b: "Q", tone: "secondary", dashed: true }],
        angles: [
          { vertex: "O", arm1: "P", arm2: "T", tone: "secondary", radius: 24, label: "82°", labelOffset: [2, -10] },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "secondary", radius: 22, label: "104°", labelOffset: [6, -6] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "derived", radius: 48, label: "22°", labelOffset: [-18, 21] },
        ],
      },
      "h-same-seg": {
        id: "h-same-seg",
        caption: {
          "zh-HK": "連弦 $PQ$：對同弧 $QR$ 的圓周角 $\\angle QSR = \\angle QPR = 27^{\\circ}$",
          en: "Join $PQ$: inscribed angles on arc $QR$ satisfy $\\angle QSR = \\angle QPR = 27^{\\circ}$",
        },
        circleArcs: [{ centerId: "O", from: "R", to: "Q", tone: "secondary", label: "同弧 QR" }],
        segments: [
          { a: "P", b: "Q", tone: "auxiliary", dashed: true, label: "連 PQ", labelOffset: [42, 8] },
          { a: "S", b: "Q", tone: "target" },
          { a: "S", b: "R", tone: "target" },
          { a: "P", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "S", arm1: "Q", arm2: "R", tone: "target", radius: 28, label: "27°", labelOffset: [8, 2] },
          { vertex: "P", arm1: "T", arm2: "Q", tone: "derived", radius: 56, label: "27°", labelOffset: [10, 0] },
        ],
      },
      "h-split-p": {
        id: "h-split-p",
        caption: {
          "zh-HK": "在頂點 $P$：$\\angle QPR = \\angle OPQ - \\angle OPT = 49^{\\circ} - 22^{\\circ} = 27^{\\circ}$",
          en: "At vertex $P$: $\\angle QPR = 49^{\\circ} - 22^{\\circ} = 27^{\\circ}$",
        },
        segments: [
          { a: "P", b: "O", tone: "secondary" },
          { a: "P", b: "R", tone: "derived" },
          { a: "P", b: "Q", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "P", arm1: "O", arm2: "Q", tone: "secondary", radius: 16, label: "49°", labelOffset: [-7, 3] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "secondary", radius: 48, label: "22°", labelOffset: [-18, 21] },
          { vertex: "P", arm1: "T", arm2: "Q", tone: "derived", radius: 56, label: "27°", labelOffset: [10, 0] },
        ],
      },
    },
  },
  {
    id: "dse-2026-p2-q20",
    questionId: "dse-2026-p2-q20",
    wave: 1,
    topicIds: ["jr-23", "jr-19"],
    badge: {
      "zh-HK": "Wave 1 · 長方形、沙漏相似與畢氏（Section A）",
      en: "Wave 1 · Rectangle, Hourglass Similarity & Pythagoras (Section A)",
    },
    title: {
      "zh-HK": "2026 P2 Q20 · 延長線遇上長方形：畢氏算 $DE$ ＋ 沙漏放大 $3$ 倍出 $EF$",
      en: "2026 P2 Q20 · Rectangle & Extension: Pythagoras for DE + 3x Hourglass Scaling for EF",
    },
    topicTag: {
      "zh-HK": "jr-23 平面圖形求積 / 畢氏定理與相似三角形",
      en: "jr-23 Mensuration / Pythagoras & Similar Triangles",
    },
    summary: {
      "zh-HK":
        "長方形把直角和平行送進圖裡：$\\triangle DCE$ 的直角邊剛好是經典勾股數 $3,4$（斜邊 $DE=5$），而對邊平行立刻構成沙漏相似 $\\triangle FBE \\sim \\triangle DCE$（比為 $12:4 = 3:1$），不用設未知數就一口氣算出 $EF=15$。",
      en: "The rectangle brings right angles and parallel lines: $\\triangle DCE$ has $3\\text{-}4\\text{-}5$ legs, and $CD \\parallel BF$ forms hourglass $\\triangle FBE \\sim \\triangle DCE$ in ratio $12:4 = 3:1$, yielding $EF = 15$ without setting up equations.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是一個長方形", en: "$ABCD$ is a rectangle" },
        translationId: "t-rect",
      },
      { text: { "zh-HK": "。設 $E$ 為位於 $BC$ 上的一點。", en: ". Let $E$ be a point lying on $BC$. " } },
      {
        text: { "zh-HK": "$AB$ 的延線與 $DE$ 的延線相交於點 $F$", en: "$AB$ produced and $DE$ produced meet at the point $F$" },
        translationId: "t-hourglass",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: {
          "zh-HK": "$AB=3\\text{ cm}$、$BE=12\\text{ cm}$ 及 $CE=4\\text{ cm}$",
          en: "$AB=3\\text{ cm}$, $BE=12\\text{ cm}$ and $CE=4\\text{ cm}$",
        },
        translationId: "t-dims",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$EF=$", en: "$EF=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-rect",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "長方形性質", en: "Rectangle" },
        stemFact: { "zh-HK": "$ABCD$ 為長方形", en: "$ABCD$ is a rectangle" },
        markNote: {
          "zh-HK": "標出長方形直角 $\\angle DCE = \\angle EBF = 90^{\\circ}$ 與平行符號 $DC \\parallel AF$",
          en: "Mark right angles at $C, B$ and parallel arrows on $DC \\parallel BF$",
        },
        highlightId: "h-given-rect",
        persistentOverlay: {
          segments: [
            { a: "D", b: "C", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "B", b: "F", tone: "primary", parallelCount: 1, strokeHidden: true },
          ],
          angles: [
            { vertex: "C", arm1: "D", arm2: "E", tone: "primary", rightAngle: true, radius: 13 },
            { vertex: "B", arm1: "E", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
          ],
        },
      },
      {
        id: "dm-q20-ab",
        kind: "equal",
        kindLabel: { "zh-HK": "線段長度", en: "Length AB" },
        stemFact: { "zh-HK": "$AB = 3\\text{ cm}$", en: "$AB = 3\\text{ cm}$" },
        markNote: {
          "zh-HK": "在 $AB$ 旁邊標藍色數值 $3$",
          en: "Label blue $3$ beside $AB$",
        },
        highlightId: "h-given-ab",
        persistentOverlay: {
          segments: [{ a: "A", b: "B", tone: "primary", strokeHidden: true, label: "3", labelOffset: [16, 0] }],
        },
      },
      {
        id: "dm-q20-bc",
        kind: "equal",
        kindLabel: { "zh-HK": "分段長度", en: "CE & BE" },
        stemFact: { "zh-HK": "$CE = 4\\text{ cm},\\ BE = 12\\text{ cm}$", en: "$CE = 4\\text{ cm},\\ BE = 12\\text{ cm}$" },
        markNote: {
          "zh-HK": "在 $CE$ 與 $BE$ 標上藍色長度 $4$ 與 $12$",
          en: "Label blue lengths $4$ on $CE$ and $12$ on $BE$",
        },
        highlightId: "h-given-bc",
        persistentOverlay: {
          segments: [
            { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "4", labelOffset: [0, -16] },
            { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "12", labelOffset: [0, -16] },
          ],
        },
      },
      {
        id: "dm-q20-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $EF$", en: "Find $EF$" },
        markNote: {
          "zh-HK": "在斜邊 $EF$ 標出紅色目標記號「?」",
          en: "Mark target '?' along $EF$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "E", b: "F", tone: "target", strokeHidden: true, label: "EF = ?", labelOffset: [-34, -14] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-rect",
        cue: { "zh-HK": "$ABCD$ 是一個長方形", en: "$ABCD$ is a rectangle" },
        translation: {
          "zh-HK": "長方形對邊相等兼互相平行：$CD = AB = 3$、$\\angle DCE = 90^{\\circ}$、且 $DC \\parallel BF$！",
          en: "Opposite sides of a rectangle are equal and parallel: $CD = AB = 3$, $\\angle DCE = 90^{\\circ}$, and $DC \\parallel BF$!",
        },
        figureAction: {
          "zh-HK": "將對邊的 $3$ 搬到 $CD$，立刻湊齊直角 $\\triangle DCE$ 的兩直角邊",
          en: "Copy $3$ to $CD$, completing both legs of right $\\triangle DCE$",
        },
        highlightId: "h-s2-rect",
        reasonChips: [
          {
            id: "rc-q20-t1",
            label: { "zh-HK": "長方形對邊相等 (CD = AB = 3)", en: "opp. sides of rect. (CD = 3)" },
            highlightId: "h-s2-rect",
          },
        ],
      },
      {
        id: "t-hourglass",
        cue: {
          "zh-HK": "$AB$ 延線與 $DE$ 延線相交於點 $F$",
          en: "$AB$ produced meets $DE$ produced at $F$",
        },
        translation: {
          "zh-HK": "兩組共線段在 $E$ 交叉、又夾在平行線 $DC \\parallel BF$ 之間，形成典型的「沙漏相似」$\\triangle FBE \\sim \\triangle DCE$（AAA）！",
          en: "Crossing lines at $E$ between $DC \\parallel BF$ create hourglass similarity $\\triangle FBE \\sim \\triangle DCE$ (AAA)!",
        },
        figureAction: {
          "zh-HK": "對比紫色 $\\triangle FBE$ 與琥珀 $\\triangle DCE$，相似比由對應底邊 $BE : CE$（$12 : 4$）決定",
          en: "Compare $\\triangle FBE$ and $\\triangle DCE$: scale factor comes from corresponding sides $BE : CE$ ($12 : 4$)",
        },
        highlightId: "h-hourglass",
        reasonChips: [
          {
            id: "rc-q20-t2",
            label: { "zh-HK": "沙漏相似 △FBE ~ △DCE (AAA)", en: "Hourglass △FBE ~ △DCE (AAA)" },
            highlightId: "h-hourglass",
          },
        ],
      },
      {
        id: "t-dims",
        cue: {
          "zh-HK": "$AB=3,\\ BE=12,\\ CE=4$",
          en: "$AB=3,\\ BE=12,\\ CE=4$",
        },
        translation: {
          "zh-HK": "直角 $\\triangle DCE$ 已有兩直角邊 $CD = 3$ 與 $CE = 4$，可用畢氏定理先鎖定斜邊 $DE$；再按對應底邊比 $BE : CE$（$12 : 4$）等比例放大至 $EF$！",
          en: "Legs $CD = 3$ and $CE = 4$ of right $\\triangle DCE$ unlock hypotenuse $DE$ by Pythagoras, then corresponding base ratio $BE : CE$ ($12 : 4$) scales $DE$ to $EF$!",
        },
        figureAction: {
          "zh-HK": "先在直角 $\\triangle DCE$ 用畢氏定理鎖定 $DE$，再按 $BE : CE$ 相似比換算 $EF$",
          en: "Lock in $DE$ in right $\\triangle DCE$ via Pythagoras, then scale by $BE : CE$ for $EF$",
        },
        highlightId: "h-tri-dce",
        reasonChips: [
          {
            id: "rc-q20-t3",
            label: { "zh-HK": "畢氏定理求 DE ＋ 相似比 BE : CE", en: "Pyth. theorem for DE & ratio BE : CE" },
            highlightId: "h-tri-dce",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $EF$", en: "Goal: find $EF$" },
        questionPrompt: {
          "zh-HK": "$EF$ 是大直角 $\\triangle FBE$ 的斜邊，只知道底邊 $BE=12$，高 $BF$ 未知。",
          en: "$EF$ is the hypotenuse of right $\\triangle FBE$; we know $BE=12$ but not $BF$.",
        },
        move: {
          "zh-HK": "有哪個跟 $\\triangle FBE$ 形狀完全一樣（相似）而且邊長全在手上的三角形？",
          en: "Which triangle is similar to $\\triangle FBE$ and has known sides?",
        },
        needsLabel: {
          "zh-HK": "利用沙漏相似 $\\triangle FBE \\sim \\triangle DCE$ 轉化為求 $DE$",
          en: "Convert to finding $DE$ via hourglass similarity",
        },
        reasoning: {
          from: { "zh-HK": "直角 △FBE 中斜邊 EF 未知，已知底邊 BE = 12", en: "Hypotenuse EF unknown in △FBE with BE = 12" },
          theorem: { "zh-HK": "尋找與 △FBE 相似且邊長已知的三角形", en: "Find a similar triangle with known sides" },
          to: { "zh-HK": "透過 △FBE ∼ △DCE 轉求對應斜邊 DE", en: "Redirect goal to corresponding side DE" },
        },
        highlightId: "h-target",
        reasonChips: [
          {
            id: "rc-q20-l0",
            label: { "zh-HK": "目標斜邊 EF", en: "Target segment EF" },
            highlightId: "h-target",
          },
        ],
      },
      {
        id: "q20-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "借相似比放大：求 $DE$", en: "Scale via similarity: find $DE$" },
        questionPrompt: {
          "zh-HK": "因為 $DC \\parallel BF$，沙漏 $\\triangle FBE \\sim \\triangle DCE$（AAA），而一對對應底邊 $BE = 12$ 與 $CE = 4$ 都已給出！",
          en: "Since $DC \\parallel BF$, hourglass $\\triangle FBE \\sim \\triangle DCE$ (AAA), and corresponding bases $BE = 12$ and $CE = 4$ are both given!",
        },
        move: {
          "zh-HK": "對應斜邊成同一比例：$\\frac{EF}{DE} = \\frac{BE}{CE}$。只要先求出左下小直角三角形的斜邊 $DE$ 就大功告成！",
          en: "Corresponding hypotenuses share the same ratio: $\\frac{EF}{DE} = \\frac{BE}{CE}$. Just find hypotenuse $DE$ of the smaller right triangle!",
        },
        needsLabel: {
          "zh-HK": "在 $\\triangle DCE$ 用畢氏定理求斜邊 $DE$",
          en: "Apply Pythagoras in $\\triangle DCE$ for $DE$",
        },
        reasoning: {
          from: { "zh-HK": "DC // BF、對頂角與直角；已知 BE = 12、CE = 4", en: "DC // BF, vert. opp. & right ∠s; BE = 12, CE = 4" },
          theorem: { "zh-HK": "沙漏相似 + 對應邊成比例 (AAA + corr. sides, ∼ △s)", en: "AAA + corr. sides, ∼ △s" },
          to: { "zh-HK": "EF / DE = BE / CE（轉求 DE）", en: "EF / DE = BE / CE (reduce to finding DE)" },
        },
        highlightId: "h-hourglass",
        calloutOffset: [125, 97],
        reasonChips: [
          {
            id: "rc-q20-l1",
            label: { "zh-HK": "相似三角形對應邊成比例 (BE : CE)", en: "corr. sides, similar △s (BE : CE)" },
            highlightId: "h-hourglass",
          },
        ],
      },
      {
        id: "q20-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "直角 $\\triangle DCE$ 已知兩邊：求 $DE$", en: "Right $\\triangle DCE$: find $DE$" },
        questionPrompt: {
          "zh-HK": "從長方形得出對邊 $CD = AB = 3$ 及 $\\angle DCE = 90^{\\circ}$，配上題目給的 $CE = 4$：",
          en: "Rectangle gives $CD = AB = 3$ and $\\angle DCE = 90^{\\circ}$, plus $CE = 4$:",
        },
        move: {
          "zh-HK": "在直角 $\\triangle DCE$ 直接套畢氏定理 $DE = \\sqrt{CD^2 + CE^2}$，即可回頂層按比例算出 $EF$，整條思路完全閉合！",
          en: "Apply Pythagoras' theorem $DE = \\sqrt{CD^2 + CE^2}$ in right $\\triangle DCE$ — every link back to $EF$ now closes!",
        },
        reasoning: {
          from: { "zh-HK": "長方形對邊 CD = AB = 3、CE = 4 且 ∠DCE = 90°", en: "Rectangle CD = AB = 3, CE = 4 & ∠DCE = 90°" },
          theorem: { "zh-HK": "長方形性質 + 畢氏定理 (prop. of rect. + Pyth. theorem)", en: "prop. of rect. + Pyth. theorem" },
          to: { "zh-HK": "鎖定斜邊 DE（閉合求解鏈）", en: "Determine hypotenuse DE (chain closes)" },
        },
        highlightId: "h-tri-dce",
        reasonChips: [
          {
            id: "rc-q20-l2",
            label: { "zh-HK": "畢氏定理 / Pyth. theorem", en: "Pythagoras' theorem" },
            highlightId: "h-tri-dce",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "求長方形對邊 $CD$ 與斜邊 $DE$", en: "Find $CD$ and $DE$ via Pythagoras" },
        latex: [
          "CD = AB = 3\\text{ cm},\\quad \\angle DCE = 90^{\\circ}",
          "DE = \\sqrt{3^{2} + 4^{2}} = 5\\text{ cm}",
        ],
        explanation: {
          "zh-HK": "由長方形對邊相等及內角為直角，直接於 $\\triangle DCE$ 用畢氏定理算出斜邊 $DE = 5$。",
          en: "Rectangle properties give $CD = 3$ and $\\angle DCE = 90^{\\circ}$, so Pythagoras gives $DE = 5$.",
        },
        highlightId: "h-tri-dce",
        reasonChips: [
          {
            id: "rc-q20-f1",
            label: { "zh-HK": "長方形性質與畢氏定理", en: "Rect. property & Pyth. theorem" },
            highlightId: "h-tri-dce",
            derivedOverlay: {
              segments: [
                { a: "C", b: "D", tone: "derived", strokeHidden: true, label: "3", labelOffset: [-16, 0] },
                { a: "D", b: "E", tone: "derived", strokeHidden: true, label: "5", labelOffset: [16, 14] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "證沙漏相似並求放大比例", en: "Show $\\triangle FBE \\sim \\triangle DCE$" },
        latex: [
          "\\triangle FBE \\sim \\triangle DCE \\quad (\\text{AAA})",
          "\\dfrac{EF}{DE} = \\dfrac{BE}{CE} = \\dfrac{12}{4} = 3",
        ],
        explanation: {
          "zh-HK": "因長方形內角及直線 $ABF$ 得 $\\angle FBE = \\angle DCE = 90^{\\circ}$、對頂角 $\\angle FEB = \\angle DEC$，且由 $DC \\parallel AF$ 得內錯角 $\\angle BFE = \\angle CDE$，故 $\\triangle FBE \\sim \\triangle DCE$（AAA），相似比 $3:1$。",
          en: "Rectangle corner & straight line $ABF$ give $\\angle FBE = \\angle DCE = 90^{\\circ}$, vertically opposite $\\angle FEB = \\angle DEC$, and $DC \\parallel AF$ gives alternate angles, so $\\triangle FBE \\sim \\triangle DCE$ (AAA) with scale factor $3:1$.",
        },
        highlightId: "h-hourglass",
        reasonChips: [
          {
            id: "rc-q20-f2",
            label: { "zh-HK": "相似三角形對應邊比例 3:1", en: "corr. sides, ~ △s (3:1)" },
            highlightId: "h-hourglass",
            derivedOverlay: {
              segments: [
                { a: "B", b: "F", tone: "derived", strokeHidden: true, label: "9", labelOffset: [22, -26] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "求出目標長度 $EF$", en: "Compute $EF$" },
        latex: "EF = 3 \\times 5 = 15\\text{ cm}\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "把放大率 $3$ 乘以 $DE = 5$，得 $EF = 15\\text{ cm}$（選 B）。",
          en: "Multiply $DE = 5$ by $3$ to get $EF = 15\\text{ cm}$ (Option B).",
        },
        highlightId: "h-fwd-q20-ef",
        calloutOffset: [-35, -12],
        reasonChips: [
          {
            id: "rc-q20-f3",
            label: { "zh-HK": "計算 EF = 15 cm", en: "EF = 15 cm" },
            highlightId: "h-fwd-q20-ef",
            derivedOverlay: {
              segments: [
                { a: "E", b: "F", tone: "target", strokeHidden: true, label: "15", labelOffset: [-18, -12] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "長方形加上延線交點（沙漏型）是 DSE 甲部高頻構圖：先在有兩個已知邊的小直角三角形出斜邊，再乘底邊比即可秒殺。",
      en: "Rectangle + extension intersection forms a classic hourglass: solve the small right triangle first via Pythagoras, then scale by the horizontal base ratio.",
    },
    commonTrap: {
      "zh-HK": "把 $BF = 9$ 與 $BE = 12$ 直接當成目標 $12$ 或 $16$（忘記求斜邊，誤選 C），或者把 $DF$ 整個長度 $5+15=20$ 當成 $EF$（誤選 D）。",
      en: "Picking C ($16 = BE + CE$ or $13$) or D ($20 = DF$, the entire segment $DE+EF$ instead of $EF$).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "用 $\\sqrt{12^2 + 5^2} = 13$（錯將 $DE$ 當高），誤選 A。", en: "Uses $\\sqrt{12^2 + 5^2} = 13$." },
        check: { "zh-HK": "直邊 $BF = 3 \\times 3 = 9$，所以斜邊 $EF = \\sqrt{9^2 + 12^2} = 15$。", en: "Vertical leg $BF = 9$, so $EF = \\sqrt{9^2+12^2} = 15$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$EF = 3 \\times 5 = 15\\text{ cm}$。", en: "Correct: $EF = 15\\text{ cm}$." },
        check: { "zh-HK": "小斜邊 $DE=5$，沙漏相似比 $12:4=3:1$，所以 $EF=15$。", en: "$DE=5$ scaled by $12/4=3$ gives $EF=15$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "把 $BC = 12+4 = 16$ 直接當成 $EF$。", en: "Confuses $BC = 16$ with $EF$." },
        check: { "zh-HK": "$BC = 16$ 是水平長邊，斜邊 $EF = \\sqrt{9^2+12^2} = 15$。", en: "$BC = 16$ is horizontal; $EF = \\sqrt{9^2+12^2} = 15$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "求出了全段 $DF = 5 + 15 = 20$，沒有減去 $DE$。", en: "Computes full length $DF = 20$ instead of $EF$." },
        check: { "zh-HK": "題目問的是 $EF$（只要從 $E$ 到 $F$ 的那段），不含 $DE=5$。", en: "The question asks for $EF$, not $DF = DE + EF$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：斜邊 $EF$", en: "Target segment: $EF$" },
        segments: [{ a: "E", b: "F", tone: "target", label: "EF = ?", labelOffset: [-28, -12] }],
      },
      "h-given-rect": {
        id: "h-given-rect",
        caption: { "zh-HK": "題幹直接資料：長方形直角與對邊平行 $DC \\parallel BF$", en: "Direct stem data: right angles at $C, B$ and $DC \\parallel BF$" },
        segments: [
          { a: "D", b: "C", tone: "primary", parallelCount: 1 },
          { a: "B", b: "F", tone: "primary", parallelCount: 1 },
        ],
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "B", arm1: "E", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
        ],
      },
      "h-given-ab": {
        id: "h-given-ab",
        caption: { "zh-HK": "題幹直接資料：$AB = 3\\text{ cm}$", en: "Direct stem data: $AB = 3\\text{ cm}$" },
        segments: [{ a: "A", b: "B", tone: "primary", label: "3 cm", labelOffset: [22, 0] }],
      },
      "h-given-bc": {
        id: "h-given-bc",
        caption: { "zh-HK": "題幹直接資料：$CE = 4\\text{ cm}$ 與 $BE = 12\\text{ cm}$", en: "Direct stem data: $CE = 4\\text{ cm}$, $BE = 12\\text{ cm}$" },
        segments: [
          { a: "C", b: "E", tone: "primary", label: "4 cm", labelOffset: [0, -18] },
          { a: "E", b: "B", tone: "primary", label: "12 cm", labelOffset: [0, -18] },
        ],
      },
      "h-s2-rect": {
        id: "h-s2-rect",
        caption: {
          "zh-HK": "長方形對邊相等 $CD = AB = 3$，且 $\\angle DCE = 90^{\\circ}$",
          en: "Opposite sides of rectangle: $CD = AB = 3$ and $\\angle DCE = 90^{\\circ}$",
        },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary", dashed: true }],
        angles: [{ vertex: "C", arm1: "D", arm2: "E", tone: "derived", rightAngle: true, radius: 13 }],
        segments: [
          { a: "A", b: "B", tone: "secondary", label: "3", labelOffset: [22, 0] },
          { a: "C", b: "D", tone: "derived", label: "3", labelOffset: [-16, 0] },
          { a: "C", b: "E", tone: "secondary", label: "4", labelOffset: [0, -16] },
        ],
      },
      "h-tri-dce": {
        id: "h-tri-dce",
        caption: { "zh-HK": "直角 $\\triangle DCE$：$CD=AB=3,\\ CE=4 \\implies DE = \\sqrt{3^2+4^2}=5$", en: "Right $\\triangle DCE$: $CD=3,\\ CE=4 \\implies DE=5$" },
        polygons: [{ points: ["D", "C", "E"], tone: "derived" }],
        angles: [{ vertex: "C", arm1: "D", arm2: "E", tone: "derived", rightAngle: true, radius: 13 }],
        segments: [
          { a: "C", b: "D", tone: "secondary", label: "3", labelOffset: [-16, 0] },
          { a: "C", b: "E", tone: "secondary", label: "4", labelOffset: [0, -16] },
          { a: "D", b: "E", tone: "derived", label: "5", labelOffset: [16, 14] },
        ],
      },
      "h-hourglass": {
        id: "h-hourglass",
        caption: { "zh-HK": "沙漏相似 $\\triangle FBE \\sim \\triangle DCE$（AAA）：放大率 $BE:CE = 12:4 = 3:1$", en: "Hourglass $\\triangle FBE \\sim \\triangle DCE$ (AAA), scale ratio $12:4 = 3:1$" },
        polygons: [
          { points: ["F", "B", "E"], tone: "derived", label: "×3" },
          { points: ["D", "C", "E"], tone: "secondary", label: "×1" },
        ],
        segments: [
          { a: "C", b: "E", tone: "secondary", label: "4", labelOffset: [0, -16] },
          { a: "E", b: "B", tone: "derived", label: "12", labelOffset: [0, -16] },
        ],
      },
      "h-fwd-q20-ef": {
        id: "h-fwd-q20-ef",
        caption: { "zh-HK": "$EF = 3 \\times 5 = 15\\text{ cm}$", en: "$EF = 3 \\times 5 = 15\\text{ cm}$" },
        polygons: [{ points: ["F", "B", "E"], tone: "derived" }],
        segments: [
          { a: "E", b: "F", tone: "target", label: "15", labelOffset: [-20, -12] },
        ],
      },
    },
  },
];
