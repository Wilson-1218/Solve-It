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
          "zh-HK": "因為 $A,E,C$ 成直線，$\\angle AED=85^{\\circ}$ 旁邊立刻有鄰補角 $\\angle CET=95^{\\circ}$，令 $\\triangle CET$ 已經湊齊兩個角！",
          en: "Because $A,E,C$ is a straight line, $\\angle AED=85^{\\circ}$ gives adjacent $\\angle CET=95^{\\circ}$, filling two angles of $\\triangle CET$!",
        },
        figureAction: {
          "zh-HK": "由直線 $AEC$ 直接補出鄰補角 $\\angle CET=95^{\\circ}$，連同 $23^{\\circ}$ 湊齊 $\\triangle CET$ 兩角",
          en: "Straight line $AEC$ immediately adds $\\angle CET=95^{\\circ}$ next to $85^{\\circ}$ inside $\\triangle CET$",
        },
        highlightId: "h-given-angles",
        reasonChips: [
          {
            id: "rc-t-angles",
            label: { "zh-HK": "補出鄰補角 ∠CET = 95°", en: "Adjacent ∠CET = 95° & 23°" },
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
        highlightId: "h-target",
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
        highlightId: "h-same-segment",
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
        highlightId: "h-tri-abc",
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
          "zh-HK": "先用共線 $A,E,C$ 得 $\\angle CET = 180^{\\circ}-85^{\\circ}=95^{\\circ}$，再用 $\\triangle CET$ 內角和直接算出 $\\angle TCE = 62^{\\circ}$！",
          en: "First use straight line $AEC$ to get $\\angle CET = 180^{\\circ}-85^{\\circ}=95^{\\circ}$, then $\\angle$ sum of $\\triangle CET$ gives $\\angle TCE = 62^{\\circ}$!",
        },
        highlightId: "h-tri-cet",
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
        title: { "zh-HK": "雙線送回 $\\triangle ABC$ 求 $\\angle ACB$", en: "Transfer both angles into $\\triangle ABC$" },
        latex: [
          "\\angle BAC = \\angle TCE = 62^{\\circ},\\quad \\angle ABC = \\angle TCE = 62^{\\circ}",
          "\\angle ACB = 180^{\\circ} - 62^{\\circ} - 62^{\\circ} = 56^{\\circ}",
        ],
        explanation: {
          "zh-HK": "平行線內錯角給出 $\\angle BAC=62^{\\circ}$，交錯弓形的圓周角給出 $\\angle ABC=62^{\\circ}$，所以 $\\triangle ABC$ 等腰。",
          en: "Alternate angles give $\\angle BAC=62^{\\circ}$ and alternate segment gives $\\angle ABC=62^{\\circ}$, making $\\triangle ABC$ isosceles.",
        },
        highlightId: "h-fwd-q38-abc",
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
          {
            id: "rc-q38-f3c",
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
        step: 4,
        title: { "zh-HK": "同弧搬回所求角 $\\angle ADE$", en: "Return to target $\\angle ADE$" },
        latex: "\\angle ADE = \\angle ACB = 56^{\\circ}\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "$\\angle ADE$ 與 $\\angle ACB$ 同對着弧 $AB$，大小相等，答案是 $56^{\\circ}$。",
          en: "$\\angle ADE$ and $\\angle ACB$ stand on the same arc $AB$, so $\\angle ADE = 56^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-q38-same-seg",
        reasonChips: [
          {
            id: "rc-q38-f4",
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
          { a: "B", b: "C", tone: "auxiliary", dashed: true, label: "連 BC" },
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
          { a: "B", b: "C", tone: "auxiliary", dashed: true, label: "連 BC" },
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
          { a: "B", b: "C", tone: "auxiliary", dashed: true, label: "連 BC" },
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
    badge: {
      "zh-HK": "Wave 1 · 相似三角形面積比（Section A）",
      en: "Wave 1 · Similar Triangles Area Ratio (Section A)",
    },
    title: {
      "zh-HK": "2026 P2 Q18 · 梯形缺高怎麼辦？連 $EC$ 拆成兩個同高三角形",
      en: "2026 P2 Q18 · Trapezium Without Height: Draw EC to Split into Equal-Height Triangles",
    },
    topicTag: {
      "zh-HK": "jr-19 全等與相似 / 平面圖形面積比",
      en: "jr-19 Congruence & Similarity / Area Ratios",
    },
    summary: {
      "zh-HK":
        "題目完全沒有給高或實際邊長，只給比例與一個面積錨點 $\\triangle ABD=225$。從梯形 $CDEF$ 倒推，連 $EC$ 把梯形劈開後，面積算不出的謎團立刻化簡為「$\\triangle EDC$ 面積」與「$EF:DC$ 邊比」兩條清晰支線。",
      en: "No heights or side lengths are given—only ratios and one anchor area $\\mathrm{Area}(\\triangle ABD)=225$. Working backwards from trapezium $CDEF$, drawing diagonal $EC$ splits the task into two clean branches: $\\mathrm{Area}(\\triangle EDC)$ and the base ratio $EF:DC$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，$ABCD$ 為一梯形，其中 ", en: "In the figure, $ABCD$ is a trapezium with " } },
      {
        text: { "zh-HK": "$AB \\parallel DC$ 及 $AB:CD=3:5$", en: "$AB\\parallel DC$ and $AB:CD=3:5$" },
        translationId: "t-trap",
      },
      { text: { "zh-HK": "。設 ", en: ". Let $E$ be a point lying on $BD$ such that " } },
      {
        text: { "zh-HK": "$E$ 為 $BD$ 上的一點使得 $BE:ED=2:3$", en: "$BE:ED=2:3$" },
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
      { text: { "zh-HK": "，則", en: ", then " } },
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
        kindLabel: { "zh-HK": "平行與底邊比", en: "Parallel & ratio" },
        stemFact: { "zh-HK": "$AB \\parallel DC$ 且 $AB:CD = 3:5$", en: "$AB \\parallel DC$ and $AB:CD = 3:5$" },
        markNote: {
          "zh-HK": "在 $AB, DC$ 標藍色單箭號（//），並分別標上比例 $3$ 與 $5$",
          en: "Mark blue parallel arrows (//) on $AB, DC$ and label ratio $3 : 5$",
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
        kindLabel: { "zh-HK": "線段比例", en: "Segment ratio" },
        stemFact: { "zh-HK": "$BE:ED = 2:3$", en: "$BE:ED = 2:3$" },
        markNote: {
          "zh-HK": "沿對角線 $BD$ 分段標上藍色比例 $2$ 與 $3$",
          en: "Label blue ratios $2$ and $3$ along segments $BE$ and $ED$",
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
        kindLabel: { "zh-HK": "兩組平行線", en: "Parallel pairs" },
        stemFact: { "zh-HK": "$AB \\parallel EF$ 且 $AD \\parallel BF$", en: "$AB \\parallel EF$ and $AD \\parallel BF$" },
        markNote: {
          "zh-HK": "在 $EF$ 標單箭號（與 $AB$ 同組），在 $AD, BF$ 標藍色雙箭號（// //）",
          en: "Mark single blue arrow on $EF$ and double blue arrows on $AD, BF$",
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
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: {
          "zh-HK": "$\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
          en: "$\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
        },
        markNote: {
          "zh-HK": "在 $\\triangle ABD$ 區域中央標上藍色數值 $225\\text{ cm}^2$",
          en: "Label blue $225\\text{ cm}^2$ inside $\\triangle ABD$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "D"], tone: "primary", strokeHidden: true, fillHidden: true, label: "225 cm²" },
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
          "zh-HK": "夾在兩條平行線 $AB$ 與 $DC$ 之間的 $\\triangle ABD$ 與 $\\triangle BCD$ 等高，所以面積比直接等於底邊比 $3:5$！",
          en: "$\\triangle ABD$ and $\\triangle BCD$ sit between parallel lines $AB$ and $DC$, so they share the same height and their areas are in the base ratio $3:5$.",
        },
        figureAction: {
          "zh-HK": "對照左圖上 $3$ 與 $5$ 的平行邊，立刻拉出等高面積比",
          en: "Compare parallel bases $3$ and $5$ on the figure for equal-height area ratio",
        },
        highlightId: "h-trapezium-ratio",
        reasonChips: [
          {
            id: "rc-q18-t1",
            label: { "zh-HK": "平行線間同高面積比 ($3:5$)", en: "Equal-height area ratio ($3:5$)" },
            highlightId: "h-trapezium-ratio",
          },
        ],
      },
      {
        id: "t-bd-ratio",
        cue: {
          "zh-HK": "$E$ 在 $BD$ 上且 $BE:ED=2:3$",
          en: "$E$ lies on $BD$ with $BE:ED=2:3$",
        },
        translation: {
          "zh-HK": "整段 $BD$ 共 $2+3=5$ 份！即 $BE:BD=2:5$（用來做相似比），而 $ED:BD=3:5$（用來按共頂點拆面積）。",
          en: "The whole diagonal $BD$ has $2+3=5$ parts: $BE:BD=2:5$ for similar triangles, and $ED:BD=3:5$ for splitting areas from a shared vertex.",
        },
        figureAction: {
          "zh-HK": "把左圖對角線上的 $2$ 與 $3$ 合看成總份數 $5$",
          en: "Combine $2$ and $3$ along $BD$ into $5$ total parts",
        },
        highlightId: "h-bd-ratio",
        reasonChips: [
          {
            id: "rc-q18-t2",
            label: { "zh-HK": "斜邊分段比 $BE:ED=2:3$", en: "Diagonal ratio $BE:ED=2:3$" },
            highlightId: "h-bd-ratio",
          },
        ],
      },
      {
        id: "t-parallels",
        cue: {
          "zh-HK": "$AB \\parallel EF$ 且 $AD \\parallel BF$",
          en: "$AB \\parallel EF$ and $AD \\parallel BF$",
        },
        translation: {
          "zh-HK": "兩組平行線配上截線 $BD$，截出兩對相等內錯角，立刻證出 $\\triangle EBF \\sim \\triangle BDA$（AAA）！",
          en: "Two pairs of parallel sides cut by $BD$ yield two pairs of equal alternate angles, giving $\\triangle EBF \\sim \\triangle BDA$ (AAA).",
        },
        figureAction: {
          "zh-HK": "順着左圖單／雙箭號，對出相似三角形的對應頂點",
          en: "Follow the single/double arrows to match vertices of $\\triangle EBF \\sim \\triangle BDA$",
        },
        highlightId: "h-two-parallels",
        reasonChips: [
          {
            id: "rc-q18-t3",
            label: { "zh-HK": "兩組平行截出相似 (AAA)", en: "Two parallel pairs → AAA similarity" },
            highlightId: "h-two-parallels",
          },
        ],
      },
      {
        id: "t-area",
        cue: {
          "zh-HK": "$\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
          en: "$\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
        },
        translation: {
          "zh-HK": "這是全題唯一的真實面積數值；其他所有部分只要能表達成 $\\triangle ABD$ 的倍數，就能立刻換算成 $\\text{cm}^2$。",
          en: "This is the only concrete area in the whole problem—every other piece will convert to $\\text{cm}^2$ once linked back here.",
        },
        figureAction: {
          "zh-HK": "記住左圖這塊已知的 $225$ 是全題換算基準",
          en: "Keep the marked $225$ as the conversion anchor",
        },
        highlightId: "h-area-abd",
        reasonChips: [
          {
            id: "rc-q18-t4",
            label: { "zh-HK": "已知錨點 $\\triangle ABD = 225$", en: "Anchor $\\mathrm{Area}(\\triangle ABD)=225$" },
            highlightId: "h-area-abd",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q18-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：求梯形 $CDEF$ 面積",
          en: "Goal: find Area(trapezium $CDEF$)",
        },
        questionPrompt: {
          "zh-HK": "題目沒有給梯形的高，也沒有給任何實際邊長，$\\frac{1}{2}(\\text{上底}+\\text{下底})\\times h$ 不能直接代數字。",
          en: "We have neither the height nor any side length, so plugging numbers directly into $\\frac{1}{2}(a+b)h$ isn't possible.",
        },
        move: {
          "zh-HK": "怎麼用「面積比」算出一個梯形？試試把它劈成兩個有直接比例關係的三角形！",
          en: "How do we get a trapezium's area from ratios? Split it into two triangles sharing the same height!",
        },
        needsLabel: {
          "zh-HK": "找一條對角線把梯形 $CDEF$ 拆成兩個已知比例的塊",
          en: "Draw a diagonal to split trapezium $CDEF$ into two ratio-friendly triangles",
        },
        highlightId: "h-target",
        reasonChips: [
          {
            id: "rc-q18-l0",
            label: { "zh-HK": "目標梯形 $CDEF$", en: "Target trapezium $CDEF$" },
            highlightId: "h-target",
          },
        ],
      },
      {
        id: "q18-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "連 $EC$ 拆成 $\\triangle EDC + \\triangle EFC$",
          en: "Draw $EC$: split into $\\triangle EDC + \\triangle EFC$",
        },
        questionPrompt: {
          "zh-HK": "因為 $EF \\parallel DC$，對角線 $EC$ 把梯形分成同高的 $\\triangle EDC$ 與 $\\triangle EFC$！",
          en: "Because $EF \\parallel DC$, diagonal $EC$ splits $CDEF$ into two triangles with the exact same height: $\\triangle EDC$ and $\\triangle EFC$.",
        },
        move: {
          "zh-HK": "梯形面積 $= \\mathrm{Area}(\\triangle EDC) + \\frac{EF}{DC}\\cdot\\mathrm{Area}(\\triangle EDC)$。我們只需要這兩項！",
          en: "$\\mathrm{Area}(CDEF) = \\mathrm{Area}(\\triangle EDC) + \\frac{EF}{DC}\\cdot\\mathrm{Area}(\\triangle EDC)$. Just find those two pieces!",
        },
        needsLabel: {
          "zh-HK": "分兩路倒推：支線 A 找 $\\mathrm{Area}(\\triangle EDC)$；支線 B 找 $EF:DC$",
          en: "Split into two branches: Branch A finds $\\mathrm{Area}(\\triangle EDC)$; Branch B finds $EF:DC$",
        },
        highlightId: "h-split-trap",
        reasonChips: [
          {
            id: "rc-q18-l1a",
            label: { "zh-HK": "連對角線 EC 拆梯形", en: "Draw diagonal EC" },
            highlightId: "h-split-trap",
          },
          {
            id: "rc-q18-l1b",
            label: { "zh-HK": "同高三角形面積比 = 底邊比", en: "Same height → Area(EFC):Area(EDC) = EF:DC" },
            highlightId: "h-same-height-efc-edc",
          },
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
          "zh-HK": "$E$ 點把 $BD$ 分成 $BE:ED = 2:3$，把 $\\triangle EDC$ 放回整個 $\\triangle BCD$ 裡看！",
          en: "$E$ splits $BD$ in ratio $2:3$. Compare $\\triangle EDC$ inside the larger $\\triangle BCD$!",
        },
        move: {
          "zh-HK": "$\\triangle EDC$ 與 $\\triangle BCD$ 共頂點 $C$ 且底在同一直線 $BD$ 上（同高），故 $\\mathrm{Area}(\\triangle EDC) = \\frac{3}{5}\\mathrm{Area}(\\triangle BCD)$。",
          en: "$\\triangle EDC$ and $\\triangle BCD$ share vertex $C$ with collinear bases on $BD$, so $\\mathrm{Area}(\\triangle EDC) = \\frac{3}{5}\\mathrm{Area}(\\triangle BCD)$.",
        },
        needsLabel: {
          "zh-HK": "支線 A 只需再求 $\\mathrm{Area}(\\triangle BCD)$",
          en: "Branch A now only needs $\\mathrm{Area}(\\triangle BCD)$",
        },
        highlightId: "h-same-height-edc-bcd",
        reasonChips: [
          {
            id: "rc-q18-l2a",
            label: { "zh-HK": "共頂點同高面積比 (3:5)", en: "Shared vertex C → Area ratio 3:5" },
            highlightId: "h-same-height-edc-bcd",
          },
        ],
      },
      {
        id: "q18-l2b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B：求邊長比 $EF:DC$",
          en: "Branch B: find ratio $EF:DC$",
        },
        questionPrompt: {
          "zh-HK": "已知 $AB:CD=3:5$，只要知道 $EF$ 佔 $AB$ 的幾分之幾就行！哪兩個三角形連接 $EF$ 與 $AB$？",
          en: "We already know $AB:CD=3:5$, so we just need $EF:AB$. Which two triangles connect $EF$ and $AB$?",
        },
        move: {
          "zh-HK": "由 $AB\\parallel EF$ 及 $AD\\parallel BF$ 得 $\\triangle EBF \\sim \\triangle BDA$（AAA），所以 $\\frac{EF}{AB}=\\frac{BE}{BD}=\\frac{2}{5}$，接通已知得 $EF=\\frac{6}{25}CD$！",
          en: "From $AB\\parallel EF$ and $AD\\parallel BF$, $\\triangle EBF \\sim \\triangle BDA$ (AAA), so $\\frac{EF}{AB}=\\frac{BE}{BD}=\\frac{2}{5}$, giving $EF=\\frac{6}{25}CD$!",
        },
        highlightId: "h-similar-ebf-bda",
        reasonChips: [
          {
            id: "rc-q18-l2b1",
            label: { "zh-HK": "相似三角形 △EBF ~ △BDA (AAA)", en: "△EBF ~ △BDA (AAA)" },
            highlightId: "h-similar-ebf-bda",
          },
          {
            id: "rc-q18-l2b2",
            label: { "zh-HK": "相似三角形對應邊成比例", en: "corr. sides, similar △s (EF/AB = 2/5)" },
            highlightId: "h-corr-sides",
          },
        ],
      },
      {
        id: "q18-l3a",
        layer: 3,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 閉合：求 $\\mathrm{Area}(\\triangle BCD)$",
          en: "Branch A closes: find $\\mathrm{Area}(\\triangle BCD)$",
        },
        questionPrompt: {
          "zh-HK": "怎麼把 $\\triangle BCD$ 連回題目給的錨點 $\\mathrm{Area}(\\triangle ABD)=225$？",
          en: "How does $\\triangle BCD$ link straight to the given anchor $\\mathrm{Area}(\\triangle ABD)=225$?",
        },
        move: {
          "zh-HK": "因為 $AB\\parallel DC$，兩三角形夾在平行線之間同高！面積比 $=$ 底邊比 $CD:AB = 5:3$，立刻得 $\\mathrm{Area}(\\triangle BCD)=\\frac{5}{3}\\times 225=375$。",
          en: "Since $AB\\parallel DC$, both sit between parallel lines (same height), so $\\mathrm{Area}(\\triangle BCD)=\\frac{5}{3}\\times 225=375$.",
        },
        highlightId: "h-same-height-bcd-abd",
        reasonChips: [
          {
            id: "rc-q18-l3a",
            label: { "zh-HK": "平行線間同高面積比 (5:3)", en: "Parallel lines → equal height (5:3)" },
            highlightId: "h-same-height-bcd-abd",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "平行線同高算出 $\\triangle BCD$", en: "Find $\\mathrm{Area}(\\triangle BCD)$" },
        latex: "\\mathrm{Area}(\\triangle BCD) = \\dfrac{5}{3} \\times 225 = 375\\text{ cm}^2",
        explanation: {
          "zh-HK": "$AB \\parallel DC$ 使 $\\triangle BCD$ 與 $\\triangle ABD$ 同高，面積比等於底邊比 $5:3$。",
          en: "$AB \\parallel DC$ gives equal heights between $\\triangle BCD$ and $\\triangle ABD$, so areas scale as $5:3$.",
        },
        highlightId: "h-same-height-bcd-abd",
        reasonChips: [
          {
            id: "rc-q18-f1",
            label: { "zh-HK": "平行線間同高面積比", en: "Equal-height area ratio (AB // DC)" },
            highlightId: "h-same-height-bcd-abd",
            derivedOverlay: {
              polygons: [
                { points: ["B", "C", "D"], tone: "derived", strokeHidden: true, fillHidden: true, label: "△BCD = 375", labelOffset: [106, -78] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "共頂點 $C$ 拆出 $\\triangle EDC$", en: "Find $\\mathrm{Area}(\\triangle EDC)$ via $BD$ ratio" },
        latex: "\\mathrm{Area}(\\triangle EDC) = \\dfrac{3}{2+3} \\times 375 = 225\\text{ cm}^2",
        explanation: {
          "zh-HK": "$\\triangle EDC$ 與 $\\triangle BCD$ 共頂點 $C$、底邊比 $ED:BD = 3:5$。",
          en: "$\\triangle EDC$ and $\\triangle BCD$ share vertex $C$ with base ratio $ED:BD=3:5$.",
        },
        highlightId: "h-same-height-edc-bcd",
        reasonChips: [
          {
            id: "rc-q18-f2",
            label: { "zh-HK": "共頂點同高面積比 (3:5)", en: "Shared vertex C (3:5)" },
            highlightId: "h-same-height-edc-bcd",
            derivedOverlay: {
              polygons: [
                { points: ["E", "D", "C"], tone: "derived", strokeHidden: true, fillHidden: true, label: "225 cm²", labelOffset: [-10, 12] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "相似三角形求出底邊比 $EF:CD$", en: "Find $EF:CD$ via similar triangles" },
        latex: [
          "\\triangle EBF \\sim \\triangle BDA \\implies \\dfrac{EF}{AB} = \\dfrac{BE}{BD} = \\dfrac{2}{5}",
          "EF = \\dfrac{2}{5} AB = \\dfrac{2}{5} \\cdot \\dfrac{3}{5} CD = \\dfrac{6}{25} CD",
        ],
        explanation: {
          "zh-HK": "由 $AB\\parallel EF$ 與 $AD\\parallel BF$ 得內錯角兩組相等，對應邊比注意頂點順序 $\\triangle EBF \\sim \\triangle BDA$。",
          en: "Two parallel pairs give equal alternate angles; match vertices carefully: $\\triangle EBF \\sim \\triangle BDA$.",
        },
        highlightId: "h-similar-ebf-bda",
        reasonChips: [
          {
            id: "rc-q18-f3a",
            label: { "zh-HK": "相似三角形 △EBF ~ △BDA", en: "△EBF ~ △BDA (AAA)" },
            highlightId: "h-similar-ebf-bda",
            derivedOverlay: {
              segments: [
                { a: "E", b: "F", tone: "derived", strokeHidden: true, label: "2/5 AB", labelOffset: [0, -16] },
              ],
            },
          },
          {
            id: "rc-q18-f3b",
            label: { "zh-HK": "對應邊比例 EF/AB = BE/BD", en: "corr. sides ratio 2/5" },
            highlightId: "h-corr-sides",
            derivedOverlay: {
              segments: [
                { a: "E", b: "F", tone: "derived", strokeHidden: true, label: "6/25 CD", labelOffset: [0, -16] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "算出 $\\triangle EFC$ 並相加得梯形 $CDEF$", en: "Find $\\mathrm{Area}(\\triangle EFC)$ and sum" },
        latex: [
          "\\mathrm{Area}(\\triangle EFC) = \\dfrac{6}{25} \\times 225 = 54\\text{ cm}^2",
          "\\mathrm{Area}(CDEF) = 225 + 54 = 279\\text{ cm}^2\\quad (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "$\\triangle EFC$ 與 $\\triangle EDC$ 在 $EF \\parallel DC$ 之間同高，面積比等於 $EF:DC = 6:25$。",
          en: "$\\triangle EFC$ and $\\triangle EDC$ lie between $EF \\parallel DC$ (equal height), so their areas are in ratio $6:25$.",
        },
        highlightId: "h-fwd-q18-efc",
        reasonChips: [
          {
            id: "rc-q18-f4a",
            label: { "zh-HK": "同高面積比 △EFC : △EDC", en: "Area(EFC) : Area(EDC) = 6:25" },
            highlightId: "h-fwd-q18-efc",
            derivedOverlay: {
              polygons: [
                { points: ["E", "F", "C"], tone: "derived", strokeHidden: true, fillHidden: true, label: "54 cm²", labelOffset: [8, 2] },
              ],
            },
          },
          {
            id: "rc-q18-f4b",
            label: { "zh-HK": "目標梯形面積 = 279", en: "Total trapezium CDEF = 279" },
            highlightId: "h-fwd-q18-total",
            derivedOverlay: {
              polygons: [
                { points: ["C", "D", "E", "F"], tone: "target", strokeHidden: true, fillHidden: true, label: "279 cm²", labelOffset: [42, 10] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK":
        "碰到不給高的梯形面積題，先用對角線（這裡是 $EC$）把它劈成兩個同高三角形，立刻就能看清需要「一塊面積」和「一組底邊比」。",
      en: "Whenever a trapezium problem gives no height, split it along a diagonal ($EC$) into two equal-height triangles—the goal immediately decomposes into one triangle area and one base ratio.",
    },
    commonTrap: {
      "zh-HK":
        "直接把 $BE:ED=2:3$ 當成 $EF:AB=\\frac{2}{3}$（忘了分母是全段 $BD=2+3=5$），或者把頂點對錯成 $\\triangle EBF \\sim \\triangle ABD$。",
      en: "Using $BE:ED=2:3$ as $\\frac{2}{3}$ instead of $BE:BD=\\frac{2}{5}$, or misordering the vertices as $\\triangle EBF \\sim \\triangle ABD$.",
    },
    distractors: [
      {
        choice: "A",
        why: {
          "zh-HK": "只算了一塊 $\\triangle EDC = 225$ 左右或比例套錯得 $222$。",
          en: "Obtains $222$ by misscaling $\\frac{3}{5}\\times 375$ or dropping $\\triangle EFC$.",
        },
        check: {
          "zh-HK": "單是 $\\triangle EDC$ 已經等於 $225$，整個梯形 $CDEF$ 一定大於 $225$！",
          en: "$\\mathrm{Area}(\\triangle EDC)$ alone is already $225\\text{ cm}^2$, so $CDEF$ must exceed $225$!",
        },
      },
      {
        choice: "B",
        why: {
          "zh-HK": "漏乘 $\\frac{3}{5}$ 或誤把 $EF$ 當作 $\\frac{2}{5}CD$ 而偏離至 $260$。",
          en: "Forgets the $3:5$ conversion or mixes up base ratios near $260$.",
        },
        check: {
          "zh-HK": "$EF$ 是 $\\frac{2}{5}AB = \\frac{2}{5}\\cdot\\frac{3}{5}CD = \\frac{6}{25}CD$，不是 $\\frac{2}{5}CD$。",
          en: "$EF = \\frac{2}{5}AB = \\frac{6}{25}CD$, not $\\frac{2}{5}CD$.",
        },
      },
      {
        choice: "C",
        why: {
          "zh-HK": "正確答案：$225 + 54 = 279\\text{ cm}^2$。",
          en: "Correct: $225 + 54 = 279\\text{ cm}^2$.",
        },
        check: {
          "zh-HK": "$\\triangle EDC=225$，加上 $\\frac{6}{25}\\times 225=54$，剛好等於 $279$。",
          en: "$\\mathrm{Area}(\\triangle EDC)=225$ plus $\\frac{6}{25}\\times 225=54$ equals $279$.",
        },
      },
      {
        choice: "D",
        why: {
          "zh-HK": "誤用 $\\triangle EBF \\sim \\triangle BDA$ 的分母比，算出比 $279$ 略大的 $285$。",
          en: "Overestimates the upper base $EF$, yielding $285$.",
        },
        check: {
          "zh-HK": "$225\\times\\left(1+\\frac{6}{25}\\right)=225\\times\\frac{31}{25}=9\\times 31=279$。",
          en: "$225\\times\\left(1+\\frac{6}{25}\\right)=9\\times 31=279$.",
        },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: {
          "zh-HK": "所求目標：梯形 $CDEF$（沒有直接給高，需要拆成兩個三角形）",
          en: "Target: trapezium $CDEF$ (no height given; split into triangles)",
        },
        polygons: [{ points: ["C", "D", "E", "F"], tone: "target", label: "CDEF = ?" }],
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
          en: "Direct stem data: $E$ on $BD$ with $BE:ED = 2:3$",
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
          en: "Direct stem data: parallel pairs $AB \\parallel EF$ and $AD \\parallel BF$",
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
      "h-trapezium-ratio": {
        id: "h-trapezium-ratio",
        caption: {
          "zh-HK": "$AB \\parallel DC$ 且 $AB:CD=3:5 \\implies \\triangle ABD$ 與 $\\triangle BCD$ 同高，面積比 $= 3:5$",
          en: "$AB \\parallel DC$, $AB:CD=3:5 \\implies \\triangle ABD$ and $\\triangle BCD$ share equal height (area ratio $3:5$)",
        },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary", label: "3 份" },
          { points: ["B", "C", "D"], tone: "derived", label: "5 份" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary", parallelCount: 1, label: "3", labelOffset: [0, -18] },
          { a: "D", b: "C", tone: "derived", parallelCount: 1, label: "5", labelOffset: [0, 18] },
        ],
      },
      "h-bd-ratio": {
        id: "h-bd-ratio",
        caption: {
          "zh-HK": "$BE:ED = 2:3 \\implies$ 全段 $BD$ 佔 $5$ 份（$BE:BD = 2:5$，$ED:BD = 3:5$）",
          en: "$BE:ED = 2:3 \\implies BD$ has $5$ parts ($BE:BD = 2:5$, $ED:BD = 3:5$)",
        },
        segments: [
          { a: "B", b: "E", tone: "secondary", label: "2 份", labelOffset: [-18, -14] },
          { a: "E", b: "D", tone: "derived", label: "3 份", labelOffset: [-18, -14] },
        ],
        points: [{ id: "E", tone: "target" }],
      },
      "h-two-parallels": {
        id: "h-two-parallels",
        caption: {
          "zh-HK": "兩組平行線：$AB \\parallel EF$（單箭號）與 $AD \\parallel BF$（雙箭號），沿截線 $BD$ 出兩對相等內錯角",
          en: "Two parallel pairs $AB \\parallel EF$ and $AD \\parallel BF$ along transversal $BD$ yield two pairs of equal alternate angles",
        },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "E", b: "F", tone: "derived", parallelCount: 1 },
          { a: "A", b: "D", tone: "secondary", parallelCount: 2 },
          { a: "B", b: "F", tone: "secondary", parallelCount: 2 },
          { a: "B", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "F", tone: "derived", radius: 18 },
          { vertex: "B", arm1: "D", arm2: "A", tone: "derived", radius: 22 },
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", radius: 24, doubleArc: true },
          { vertex: "D", arm1: "B", arm2: "A", tone: "secondary", radius: 24, doubleArc: true },
        ],
      },
      "h-area-abd": {
        id: "h-area-abd",
        caption: {
          "zh-HK": "唯一真實面積錨點：$\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
          en: "Unique anchor area: $\\mathrm{Area}(\\triangle ABD) = 225\\text{ cm}^2$",
        },
        polygons: [{ points: ["A", "B", "D"], tone: "derived", label: "225 cm²" }],
      },
      "h-split-trap": {
        id: "h-split-trap",
        caption: {
          "zh-HK": "連輔助線 $EC$，把梯形 $CDEF$ 拆為 $\\triangle EDC$（紫）與 $\\triangle EFC$（琥珀）",
          en: "Draw diagonal $EC$ to split trapezium $CDEF$ into $\\triangle EDC$ and $\\triangle EFC$",
        },
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", label: "△EDC" },
          { points: ["E", "F", "C"], tone: "secondary", label: "△EFC" },
        ],
        segments: [{ a: "E", b: "C", tone: "auxiliary", dashed: true, label: "連 EC" }],
      },
      "h-same-height-efc-edc": {
        id: "h-same-height-efc-edc",
        caption: {
          "zh-HK": "$EF \\parallel DC \\implies \\triangle EFC$ 與 $\\triangle EDC$ 同高，面積比 $= EF:DC$",
          en: "$EF \\parallel DC \\implies \\triangle EFC$ and $\\triangle EDC$ share height; area ratio $= EF:DC$",
        },
        polygons: [
          { points: ["E", "F", "C"], tone: "secondary", label: "△EFC" },
          { points: ["E", "D", "C"], tone: "derived", label: "△EDC" },
        ],
        segments: [
          { a: "E", b: "F", tone: "secondary", parallelCount: 1, label: "上底 EF" },
          { a: "D", b: "C", tone: "derived", parallelCount: 1, label: "下底 DC" },
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
        ],
      },
      "h-same-height-edc-bcd": {
        id: "h-same-height-edc-bcd",
        caption: {
          "zh-HK": "共頂點 $C$ 且底在 $BD$ 上：$\\mathrm{Area}(\\triangle EDC) : \\mathrm{Area}(\\triangle BCD) = ED:BD = 3:5$",
          en: "Shared vertex $C$ on base $BD$: $\\mathrm{Area}(\\triangle EDC) : \\mathrm{Area}(\\triangle BCD) = 3:5$",
        },
        polygons: [
          { points: ["E", "D", "C"], tone: "derived", label: "3/5 △BCD" },
          { points: ["B", "E", "C"], tone: "secondary", dashed: true, label: "2/5" },
        ],
        segments: [
          { a: "E", b: "C", tone: "auxiliary", dashed: true },
          { a: "B", b: "E", tone: "secondary", label: "2", labelOffset: [-14, -12] },
          { a: "E", b: "D", tone: "derived", label: "3", labelOffset: [-14, -12] },
        ],
        points: [{ id: "C", tone: "derived" }],
      },
      "h-same-height-bcd-abd": {
        id: "h-same-height-bcd-abd",
        caption: {
          "zh-HK": "$AB \\parallel DC \\implies \\triangle BCD$ 與 $\\triangle ABD$ 同高，面積比 $= 5:3 \\implies 375\\text{ cm}^2$",
          en: "$AB \\parallel DC \\implies \\mathrm{Area}(\\triangle BCD) : \\mathrm{Area}(\\triangle ABD) = 5:3 \\implies 375\\text{ cm}^2$",
        },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary", label: "225" },
          { points: ["B", "C", "D"], tone: "derived", label: "375" },
        ],
        segments: [
          { a: "A", b: "B", tone: "secondary", parallelCount: 1 },
          { a: "D", b: "C", tone: "derived", parallelCount: 1 },
        ],
      },
      "h-similar-ebf-bda": {
        id: "h-similar-ebf-bda",
        caption: {
          "zh-HK": "相似三角形 $\\triangle EBF \\sim \\triangle BDA$（AAA）：$E\\leftrightarrow B,\\ B\\leftrightarrow D,\\ F\\leftrightarrow A$",
          en: "Similar triangles $\\triangle EBF \\sim \\triangle BDA$ (AAA): $E\\leftrightarrow B, B\\leftrightarrow D, F\\leftrightarrow A$",
        },
        polygons: [
          { points: ["E", "B", "F"], tone: "derived", label: "△EBF" },
          { points: ["B", "D", "A"], tone: "secondary", dashed: true, label: "△BDA" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "F", tone: "derived", radius: 18 },
          { vertex: "B", arm1: "D", arm2: "A", tone: "derived", radius: 22 },
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", radius: 24, doubleArc: true },
          { vertex: "D", arm1: "B", arm2: "A", tone: "secondary", radius: 24, doubleArc: true },
        ],
      },
      "h-corr-sides": {
        id: "h-corr-sides",
        caption: {
          "zh-HK": "對應邊比例：$\\triangle EBF \\sim \\triangle BDA \\implies \\frac{EF}{AB} = \\frac{BE}{BD} = \\frac{2}{5}$",
          en: "Corresponding sides: $\\frac{EF}{AB} = \\frac{BE}{BD} = \\frac{2}{5}$",
        },
        polygons: [
          { points: ["E", "B", "F"], tone: "derived" },
          { points: ["B", "D", "A"], tone: "secondary", dashed: true },
        ],
        segments: [
          { a: "E", b: "F", tone: "derived", label: "EF" },
          { a: "A", b: "B", tone: "secondary", label: "AB" },
          { a: "B", b: "E", tone: "derived", label: "BE (2)", labelOffset: [22, 10] },
          { a: "B", b: "D", tone: "secondary", dashed: true },
        ],
      },
      "h-fwd-q18-efc": {
        id: "h-fwd-q18-efc",
        caption: {
          "zh-HK": "$EF:DC = 6:25 \\implies \\mathrm{Area}(\\triangle EFC) = \\frac{6}{25} \\times 225 = 54\\text{ cm}^2$",
          en: "$EF:DC = 6:25 \\implies \\mathrm{Area}(\\triangle EFC) = 54\\text{ cm}^2$",
        },
        polygons: [
          { points: ["E", "F", "C"], tone: "derived", label: "54 cm²", labelOffset: [8, 2] },
          { points: ["E", "D", "C"], tone: "secondary", label: "225 cm²", labelOffset: [-10, 12] },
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
          "zh-HK": "合併得梯形 $CDEF = 225 + 54 = 279\\text{ cm}^2$",
          en: "Combine areas: trapezium $CDEF = 225 + 54 = 279\\text{ cm}^2$",
        },
        polygons: [
          { points: ["C", "D", "E", "F"], tone: "target", label: "279 cm²", labelOffset: [42, 10] },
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
            { vertex: "O", arm1: "P", arm2: "T", tone: "primary", radius: 24, label: "82°" },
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
            { vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 22, label: "104°", labelOffset: [4, 2] },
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
          "zh-HK": "目標 $\\angle QSR$ 對著弧 $QR$，只要連弦 $PQ$ 就等於同弓形的圓周角 $\\angle QPR$；而在頂點 $P$ 剛好夾出 $\\angle QPR = \\angle OPQ - \\angle OPT$！",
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
            label: { "zh-HK": "補連 PQ 與同弓形的圓周角", en: "Chord PQ & angles in the same segment" },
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
        highlightId: "h-s2-same-seg",
        reasonChips: [
          {
            id: "rc-q25-l0",
            label: { "zh-HK": "連弦 PQ 與同弓形的圓周角", en: "Chord PQ & ∠s in the same segment" },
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
          "zh-HK": "拆成兩條支線：支線 A 找等腰底角 $\\angle OPQ$；支線 B 找小角 $\\angle OPT$。",
          en: "Split into two branches: Branch A finds base angle $\\angle OPQ$; Branch B finds $\\angle OPT$.",
        },
        needsLabel: {
          "zh-HK": "分別對接等腰 $\\triangle OPQ$ 與 $\\triangle OPT$",
          en: "Connect to isosceles $\\triangle OPQ$ and $\\triangle OPT$",
        },
        highlightId: "h-s3-split-p",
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
          "zh-HK": "$OP = OQ$（半徑），頂角 $\\angle POQ = 82^{\\circ}$，立刻得 $\\angle OPQ = \\frac{180^{\\circ}-82^{\\circ}}{2} = 49^{\\circ}$！",
          en: "$OP = OQ$ (radii) with apex $82^{\\circ}$, giving $\\angle OPQ = \\frac{180^{\\circ}-82^{\\circ}}{2} = 49^{\\circ}$!",
        },
        highlightId: "h-iso-opq",
        reasonChips: [
          {
            id: "rc-q25-l2a",
            label: { "zh-HK": "等腰 △OPQ 底角 = 49°", en: "base ∠s, isos. △OPQ = 49°" },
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
          "zh-HK": "利用 $\\triangle OPT$ 的外角：$\\angle OPT + 82^{\\circ} = 104^{\\circ} \\implies \\angle OPT = 22^{\\circ}$！",
          en: "Using exterior angle of $\\triangle OPT$: $\\angle OPT + 82^{\\circ} = 104^{\\circ} \\implies \\angle OPT = 22^{\\circ}$!",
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
                { vertex: "P", arm1: "O", arm2: "Q", tone: "derived", radius: 16, label: "49°", labelOffset: [-2, 0] },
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
                { vertex: "P", arm1: "O", arm2: "T", tone: "derived", radius: 48, label: "22°", labelOffset: [4, 0] },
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
        angles: [{ vertex: "O", arm1: "P", arm2: "T", tone: "primary", radius: 24, label: "82°" }],
      },
      "h-given-ptq": {
        id: "h-given-ptq",
        caption: { "zh-HK": "題幹直接資料：$\\angle PTQ = 104^{\\circ}$", en: "Direct stem data: $\\angle PTQ = 104^{\\circ}$" },
        segments: [
          { a: "P", b: "T", tone: "primary" },
          { a: "T", b: "Q", tone: "primary" },
        ],
        angles: [{ vertex: "T", arm1: "P", arm2: "Q", tone: "primary", radius: 22, label: "104°", labelOffset: [4, 2] }],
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
          { vertex: "O", arm1: "P", arm2: "T", tone: "secondary", radius: 24, label: "82°" },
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
          { vertex: "O", arm1: "P", arm2: "T", tone: "secondary", radius: 24, label: "82°" },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "secondary", radius: 22, label: "104°", labelOffset: [4, 2] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "derived", radius: 48, label: "∠OPT", labelOffset: [12, -2] },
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
          { vertex: "O", arm1: "P", arm2: "T", tone: "secondary", radius: 24, label: "82°" },
          { vertex: "P", arm1: "O", arm2: "Q", tone: "derived", radius: 16, label: "49°", labelOffset: [-2, 0] },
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
          { vertex: "O", arm1: "P", arm2: "T", tone: "secondary", radius: 24, label: "82°" },
          { vertex: "T", arm1: "P", arm2: "Q", tone: "secondary", radius: 22, label: "104°", labelOffset: [4, 2] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "derived", radius: 48, label: "22°", labelOffset: [4, 0] },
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
          { vertex: "P", arm1: "O", arm2: "Q", tone: "secondary", radius: 16, label: "49°", labelOffset: [-2, 0] },
          { vertex: "P", arm1: "O", arm2: "T", tone: "secondary", radius: 48, label: "22°", labelOffset: [4, 0] },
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
          "zh-HK": "對比紫色 $\\triangle FBE$ 與琥珀 $\\triangle DCE$，相似比 $= BE:CE = 12:4 = 3:1$",
          en: "Compare $\\triangle FBE$ and $\\triangle DCE$: scale factor $= BE:CE = 3:1$",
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
          "zh-HK": "$3$ 與 $4$ 配成經典勾股數 $3\\text{-}4\\text{-}5$（算出 $DE=5$）；$12:4=3:1$ 直接把相似三角形邊長放大 $3$ 倍！",
          en: "$3$ and $4$ form a $3\\text{-}4\\text{-}5$ right triangle ($DE=5$), and $12:4=3:1$ scales all sides by $3$!",
        },
        figureAction: {
          "zh-HK": "由直角 $\\triangle DCE$ 出 $DE=5$，乘上相似放大率 $3$ 即得 $EF$",
          en: "Find $DE=5$ in $\\triangle DCE$ then multiply by $3$",
        },
        highlightId: "h-tri-dce",
        reasonChips: [
          {
            id: "rc-q20-t3",
            label: { "zh-HK": "勾股數 3-4-5 與放大率 3", en: "3-4-5 right △ & scale factor 3" },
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
          "zh-HK": "因為 $DC \\parallel BF$，沙漏 $\\triangle FBE \\sim \\triangle DCE$（AAA），且對應底邊比 $BE:CE = 12:4 = 3:1$！",
          en: "Since $DC \\parallel BF$, hourglass $\\triangle FBE \\sim \\triangle DCE$ (AAA) with base ratio $BE:CE = 12:4 = 3:1$!",
        },
        move: {
          "zh-HK": "對應斜邊也要同比例放大：$EF = 3 \\times DE$。只要算出左下小三角形斜邊 $DE$ 就大功告成！",
          en: "Hypotenuses scale the same way: $EF = 3 \\times DE$. Just find $DE$!",
        },
        needsLabel: {
          "zh-HK": "在 $\\triangle DCE$ 用畢氏定理求斜邊 $DE$",
          en: "Apply Pythagoras in $\\triangle DCE$ for $DE$",
        },
        highlightId: "h-hourglass",
        reasonChips: [
          {
            id: "rc-q20-l1",
            label: { "zh-HK": "相似三角形對應邊成比例 (3:1)", en: "corr. sides, similar △s (3:1)" },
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
          "zh-HK": "直接套畢氏定理得 $DE = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$，馬上回到頂層出答案 $EF = 3 \\times 5 = 15$！",
          en: "By Pythagoras' theorem, $DE = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$, so $EF = 3 \\times 5 = 15$!",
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
          "zh-HK": "因 $DC \\parallel AF$，$\\angle FBE = \\angle DCE = 90^{\\circ}$ 且對頂角相等，得相似比 $3:1$。",
          en: "Since $DC \\parallel AF$, $\\triangle FBE \\sim \\triangle DCE$ (AAA) with scale factor $3:1$.",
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
