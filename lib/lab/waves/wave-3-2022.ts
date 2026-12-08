import type { LabPrototype } from "../types";

export const WAVE_3_2022: LabPrototype[] = [
  {
    id: "dse-2022-p2-q38",
    questionId: "dse-2022-p2-q38",
    wave: 3,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 3 · 雙切線與圓內接四邊形（Section B）",
      en: "Wave 3 · Double Tangents & Cyclic Quad (Section B)",
    },
    title: {
      "zh-HK": "2022 P2 Q38 · 連弦 $AC$ 劈開所求角：兩條切線各用一次交錯弓形的圓周角",
      en: "2022 P2 Q38 · Split ∠BCD via Chord AC: Pair Two Tangents with Cyclic Opp. Angles",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 交錯弓形的圓周角與圓內接四邊形",
      en: "cp-11 Basic Properties of Circles · Alternate Segment & Cyclic Quads",
    },
    summary: {
      "zh-HK":
        "兩條切線 $PA, QB$ 分別接在 $A, B$ 兩點，而所求 $\\angle BCD$ 在頂點 $C$。只要連輔助弦 $AC$ 把目標劈成 $\\angle ACD + \\angle ACB$：右切線 $PA$ 靠交錯弓形的圓周角直接送來 $\\angle ACD = 42^{\\circ}$；再連弦 $AB$ 圍出 $\\triangle ABC$，由圓內接四邊形對角互補得 $\\angle ABC = 101^{\\circ}$，左切線 $QB$ 送來 $\\angle BAC = 39^{\\circ}$，得出 $\\angle ACB = 40^{\\circ}$，相加即得 $82^{\\circ}$。",
      en: "With tangents $PA$ at $A$ and $QB$ at $B$, draw auxiliary chord $AC$ to split target $\\angle BCD = \\angle ACD + \\angle ACB$. Tangent $PA$ gives $\\angle ACD = 42^{\\circ}$ by angle in the alternate segment; drawing $AB$ closes $\\triangle ABC$ where cyclic opposite angles give $\\angle ABC = 101^{\\circ}$ and tangent $QB$ gives $\\angle BAC = 39^{\\circ}$, leaving $\\angle ACB = 40^{\\circ}$ and $\\angle BCD = 82^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$ABCD$ 是一個圓。", en: "In the figure, $ABCD$ is a circle. " } },
      {
        text: { "zh-HK": "$PA$ 及 $QB$ 分別是該圓在 $A$ 及 $B$ 的切線", en: "$PA$ and $QB$ are the tangents to the circle at $A$ and $B$ respectively" },
        translationId: "t-tangent-pa",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle ADC=79^{\\circ}$", en: "$\\angle ADC=79^{\\circ}$" },
        translationId: "t-cyclic-opp",
      },
      { text: { "zh-HK": "、", en: ", " } },
      {
        text: { "zh-HK": "$\\angle CBQ=39^{\\circ}$", en: "$\\angle CBQ=39^{\\circ}$" },
        translationId: "t-tangent-qb",
      },
      { text: { "zh-HK": " 及 $\\angle DAP=42^{\\circ}$，則 ", en: " and $\\angle DAP=42^{\\circ}$, then " } },
      {
        text: { "zh-HK": "$\\angle BCD=$", en: "$\\angle BCD=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q38-22-adc",
        kind: "angle",
        kindLabel: { "zh-HK": "圓內接角", en: "Inscribed angle" },
        stemFact: { "zh-HK": "$\\angle ADC = 79^{\\circ}$", en: "$\\angle ADC = 79^{\\circ}$" },
        markNote: {
          "zh-HK": "在右上角頂點 $D$ 標出藍色角扇與 $79^{\\circ}$",
          en: "Mark blue angle wedge and $79^{\\circ}$ at top-right vertex $D$",
        },
        highlightId: "h-given-adc",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 28, label: "79°", labelOffset: [-6, 2] },
          ],
        },
      },
      {
        id: "dm-q38-22-cbq",
        kind: "angle",
        kindLabel: { "zh-HK": "切線夾角", en: "Tangent angle" },
        stemFact: { "zh-HK": "$\\angle CBQ = 39^{\\circ}$", en: "$\\angle CBQ = 39^{\\circ}$" },
        markNote: {
          "zh-HK": "在左下切點 $B$ 外側（$BC$ 與切線 $BQ$ 之間）標出藍色角扇與 $39^{\\circ}$",
          en: "Mark blue angle wedge and $39^{\\circ}$ between chord $BC$ and tangent $BQ$",
        },
        highlightId: "h-given-cbq",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "C", arm2: "Q", tone: "primary", radius: 30, label: "39°", labelOffset: [-6, -2] },
          ],
        },
      },
      {
        id: "dm-q38-22-dap",
        kind: "angle",
        kindLabel: { "zh-HK": "切線夾角", en: "Tangent angle" },
        stemFact: { "zh-HK": "$\\angle DAP = 42^{\\circ}$", en: "$\\angle DAP = 42^{\\circ}$" },
        markNote: {
          "zh-HK": "在右下切點 $A$ 外側（$AD$ 與切線 $AP$ 之間）標出藍色角扇與 $42^{\\circ}$",
          en: "Mark blue angle wedge and $42^{\\circ}$ between chord $AD$ and tangent $AP$",
        },
        highlightId: "h-given-dap",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "D", arm2: "P", tone: "primary", radius: 30, label: "42°", labelOffset: [6, -2] },
          ],
        },
      },
      {
        id: "dm-q38-22-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle BCD$", en: "Find $\\angle BCD$" },
        markNote: {
          "zh-HK": "在左上角頂點 $C$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at top-left vertex $C$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 20, label: "?", labelOffset: [-6, -2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-tangent-pa",
        cue: {
          "zh-HK": "切線 $PA$ 在點 $A$ 夾出弦 $AD$（已知 $\\angle DAP = 42^{\\circ}$）",
          en: "Tangent $PA$ meets chord $AD$ at $A$ ($\\angle DAP = 42^{\\circ}$)",
        },
        translation: {
          "zh-HK": "切線 $PA$ 與弦 $AD$ 之間夾出劣弧 $AD$！只要把弦的兩端 $A$、$D$ 與圓周上的 $C$ 連起來（即連輔助弦 $AC$），由「交錯弓形的圓周角」立刻得 $\\angle ACD = \\angle DAP$——而 $\\angle ACD$ 正好就是所求 $\\angle BCD$ 的上半部分！",
          en: "Tangent $PA$ and chord $AD$ enclose minor arc $AD$! Drawing chord $AC$ lets「angle in the alternate segment」give $\\angle ACD = \\angle DAP$—which is already the upper half of target $\\angle BCD$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $AC$，對比橙弧 $AD$ 所對的交錯弓形圓周角：$\\angle ACD = \\angle DAP$",
          en: "Draw $AC$ and pair alternate segment angles on arc $AD$: $\\angle ACD = \\angle DAP$",
        },
        highlightId: "h-t-alt-pa",
        reasonChips: [
          {
            id: "rc-22q38-t1",
            label: { "zh-HK": "連 AC + 交錯弓形的圓周角 (∠ACD = ∠DAP)", en: "Chord AC + alt. segment (∠ACD = ∠DAP)" },
            highlightId: "h-t-alt-pa",
          },
        ],
      },
      {
        id: "t-tangent-qb",
        cue: {
          "zh-HK": "切線 $QB$ 在點 $B$ 夾出弦 $BC$（已知 $\\angle CBQ = 39^{\\circ}$）",
          en: "Tangent $QB$ meets chord $BC$ at $B$ ($\\angle CBQ = 39^{\\circ}$)",
        },
        translation: {
          "zh-HK": "對稱地，左側切線 $QB$ 與弦 $BC$ 夾住劣弧 $BC$！我們再連輔助弦 $AB$，對着劣弧 $BC$ 的圓周角 $\\angle BAC$ 就等於 $\\angle CBQ$，同時把 $A, B, C$ 圍成完整三角形 $\\triangle ABC$！",
          en: "Symmetrically, tangent $QB$ and chord $BC$ enclose minor arc $BC$! Drawing chord $AB$ equates inscribed $\\angle BAC = \\angle CBQ$ while closing $\\triangle ABC$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $AB$，把已知 $\\angle CBQ$ 轉到 $\\triangle ABC$ 內的 $\\angle BAC$",
          en: "Draw $AB$ to equate $\\angle BAC = \\angle CBQ$ inside $\\triangle ABC$",
        },
        highlightId: "h-t-alt-qb",
        reasonChips: [
          {
            id: "rc-22q38-t2",
            label: { "zh-HK": "連 AB + 交錯弓形的圓周角 (∠BAC = ∠CBQ)", en: "Chord AB + alt. segment (∠BAC = ∠CBQ)" },
            highlightId: "h-t-alt-qb",
          },
        ],
      },
      {
        id: "t-cyclic-opp",
        cue: {
          "zh-HK": "圓內接四邊形 $ABCD$ 中，對角 $\\angle ADC = 79^{\\circ}$",
          en: "Opposite angle $\\angle ADC = 79^{\\circ}$ in cyclic quad $ABCD$",
        },
        translation: {
          "zh-HK": "四點 $A, B, C, D$ 共圓構成圓內接四邊形，連上弦 $AB$ 後便出現整個內角 $\\angle ABC$，與已知對角 $\\angle ADC$ 互補：$\\angle ABC = 180^{\\circ} - \\angle ADC$！如此 $\\triangle ABC$ 便集齊兩隻可求的內角！",
          en: "Since $ABCD$ is cyclic, drawing $AB$ reveals interior corner $\\angle ABC$ opposite to $\\angle ADC$: $\\angle ABC = 180^{\\circ} - \\angle ADC$—giving two known angles in $\\triangle ABC$!",
        },
        figureAction: {
          "zh-HK": "對比圓內接四邊形 $ABCD$ 對角互補，表出 $\\angle ABC = 180^{\\circ} - \\angle ADC$",
          en: "Use cyclic opposite angles to express $\\angle ABC = 180^{\\circ} - \\angle ADC$",
        },
        highlightId: "h-t-cyclic-abc",
        reasonChips: [
          {
            id: "rc-22q38-t3",
            label: { "zh-HK": "圓內接四邊形對角互補 (∠ABC + ∠ADC = 180°)", en: "opp. ∠s, cyclic quad (∠ABC + ∠ADC = 180°)" },
            highlightId: "h-t-cyclic-abc",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "22q38-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：連輔助弦 $AC$，將 $\\angle BCD$ 拆成 $\\angle ACD + \\angle ACB$", en: "Goal: draw $AC$ to split $\\angle BCD = \\angle ACD + \\angle ACB$" },
        questionPrompt: {
          "zh-HK": "直接盯著整個 $\\angle BCD$，沒有一條直線同時連接切點 $A$ 和 $B$。如果沿 $A$ 與 $C$ 連起對角線 $AC$，可以把目標角拆成哪兩部分？",
          en: "Target $\\angle BCD$ sits across from both tangents. If we connect diagonal $AC$, which two smaller angles compose $\\angle BCD$?",
        },
        move: {
          "zh-HK": "連輔助弦 $AC$！目標立刻拆成 $\\angle BCD = \\angle ACD + \\angle ACB$：上方 $\\angle ACD$ 直接面對切線 $PA$，下方 $\\angle ACB$ 準備配合弦 $AB$ 用 $\\triangle ABC$ 求解！",
          en: "Draw auxiliary chord $AC$! Target splits into $\\angle BCD = \\angle ACD + \\angle ACB$, letting us chase each half separately!",
        },
        needsLabel: {
          "zh-HK": "分兩支求出上半角 $\\angle ACD$ 與下半角 $\\angle ACB$",
          en: "Solve $\\angle ACD$ (Branch A) and $\\angle ACB$ (Branch B)",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 AC，在頂點 C 分成 ∠ACD 與 ∠ACB", en: "Auxiliary chord AC splitting vertex C into ∠ACD & ∠ACB" },
          theorem: { "zh-HK": "相鄰角相加 (adj. ∠s at C)", en: "Adjacent angle sum at C" },
          to: { "zh-HK": "∠BCD = ∠ACD + ∠ACB", en: "∠BCD = ∠ACD + ∠ACB" },
        },
        highlightId: "h-b-22q38-l0",
        reasonChips: [
          {
            id: "rc-22q38-l0",
            label: { "zh-HK": "連 AC 拆角 (∠BCD = ∠ACD + ∠ACB)", en: "Draw AC & split at C" },
            highlightId: "h-b-22q38-l0",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "22q38-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: { "zh-HK": "支線 A：由交錯弓形的圓周角直接鎖定 $\\angle ACD = \\angle DAP$", en: "Branch A: alternate segment gives $\\angle ACD = \\angle DAP$" },
        questionPrompt: {
          "zh-HK": "連了 $AC$ 後，切線 $PA$ 與弦 $AD$ 夾出的 $\\angle DAP = 42^{\\circ}$，與剛畫出的 $\\angle ACD$ 正好面對哪一段弧？",
          en: "Once $AC$ is drawn, $\\angle DAP = 42^{\\circ}$ and $\\angle ACD$ both subtend which arc?",
        },
        move: {
          "zh-HK": "兩者同對劣弧 $AD$！由「交錯弓形的圓周角」直接得出 $\\angle ACD = \\angle DAP$，目標的一半立刻接通題幹已知角！",
          en: "Both correspond to minor arc $AD$! Angle in the alternate segment directly gives $\\angle ACD = \\angle DAP$, linking half the target straight to a given angle!",
        },
        reasoning: {
          from: { "zh-HK": "切線 PA、弦 AD 與已知 ∠DAP = 42°", en: "Tangent PA, chord AD & given ∠DAP = 42°" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment)", en: "∠ in alt. segment" },
          to: { "zh-HK": "∠ACD = ∠DAP", en: "∠ACD = ∠DAP" },
        },
        highlightId: "h-t-alt-pa",
        reasonChips: [
          {
            id: "rc-22q38-l1a",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ACD = ∠DAP)", en: "∠ in alt. segment (∠ACD = ∠DAP)" },
            highlightId: "h-t-alt-pa",
          },
        ],
      },
      {
        id: "22q38-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: { "zh-HK": "支線 B：連輔助弦 $AB$ 構成 $\\triangle ABC$ 來求 $\\angle ACB$", en: "Branch B: draw chord $AB$ to solve $\\angle ACB$ in $\\triangle ABC$" },
        questionPrompt: {
          "zh-HK": "還剩下半角 $\\angle ACB$，目前只有邊 $AC$ 與 $BC$。把哪兩個切點連起來，就能同時圈出完整三角形、用盡 $\\angle ADC = 79^{\\circ}$ 與 $\\angle CBQ = 39^{\\circ}$？",
          en: "To find $\\angle ACB$, which missing chord closes $\\triangle ABC$ AND connects tangent angle $\\angle CBQ = 39^{\\circ}$ and cyclic angle $\\angle ADC = 79^{\\circ}$?",
        },
        move: {
          "zh-HK": "連輔助弦 $AB$！瞬間形成 $\\triangle ABC$，且令圓內接四邊形角 $\\angle ABC$ 與圓周角 $\\angle BAC$ 同時現身！",
          en: "Connect chord $AB$! It encloses $\\triangle ABC$ and reveals both $\\angle ABC$ and $\\angle BAC$!",
        },
        needsLabel: {
          "zh-HK": "只缺 $\\triangle ABC$ 的其餘兩角 $\\angle ABC$ 與 $\\angle BAC$",
          en: "Find the other two angles $\\angle ABC$ and $\\angle BAC$ of $\\triangle ABC$",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 AB 圍成 △ABC，集齊 ∠ABC 與 ∠BAC", en: "Auxiliary chord AB forming △ABC with ∠ABC & ∠BAC" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "∠ sum of △" },
          to: { "zh-HK": "∠ACB = 180° − ∠ABC − ∠BAC", en: "∠ACB = 180° − ∠ABC − ∠BAC" },
        },
        highlightId: "h-b-22q38-l1b",
        reasonChips: [
          {
            id: "rc-22q38-l1b",
            label: { "zh-HK": "連 AB 圍出 △ABC", en: "Draw AB for △ABC" },
            highlightId: "h-b-22q38-l1b",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "B", role: "solution", solutionStep: 2 },
        ],
      },
      {
        id: "22q38-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: { "zh-HK": "在 $\\triangle ABC$ 集齊 $\\angle ABC = 180^{\\circ} - \\angle ADC$ 與 $\\angle BAC = \\angle CBQ$ 收口", en: "Close $\\triangle ABC$ with $\\angle ABC = 180^{\\circ} - \\angle ADC$ and $\\angle BAC = \\angle CBQ$" },
        questionPrompt: {
          "zh-HK": "連了 $AB$ 後，怎麼用已知 $\\angle ADC = 79^{\\circ}$ 與 $\\angle CBQ = 39^{\\circ}$ 鎖定 $\\triangle ABC$ 的其餘兩角，接通整個推理鏈？",
          en: "With $AB$ drawn, how do given $\\angle ADC = 79^{\\circ}$ and $\\angle CBQ = 39^{\\circ}$ determine the other two angles of $\\triangle ABC$ to complete the chain?",
        },
        move: {
          "zh-HK": "由圓內接四邊形對角互補得 $\\angle ABC = 180^{\\circ} - \\angle ADC$，由交錯弓形的圓周角得 $\\angle BAC = \\angle CBQ$；於是 $\\triangle ABC$ 內角和立刻鎖定 $\\angle ACB$，與支線 A 的 $\\angle ACD$ 相加即可在下一步算出 $\\angle BCD$！",
          en: "Cyclic opposite angles give $\\angle ABC = 180^{\\circ} - \\angle ADC$ and alternate segment gives $\\angle BAC = \\angle CBQ$. Angle sum of $\\triangle ABC$ then locks $\\angle ACB$, which adds to $\\angle ACD$ from Branch A to yield $\\angle BCD$ in Stage 4!",
        },
        reasoning: {
          from: { "zh-HK": "圓內接四邊形 ∠ADC = 79°、切線夾角 ∠CBQ = 39°", en: "Cyclic ∠ADC = 79° & tangent angle ∠CBQ = 39°" },
          theorem: { "zh-HK": "圓內接四邊形對角 + 交錯弓形的圓周角 (opp. ∠s, cyclic quad + ∠ in alt. segment)", en: "opp. ∠s, cyclic quad + ∠ in alt. segment" },
          to: { "zh-HK": "∠ABC = 180° − ∠ADC 且 ∠BAC = ∠CBQ", en: "∠ABC = 180° − ∠ADC & ∠BAC = ∠CBQ" },
        },
        highlightId: "h-b-22q38-l2b",
        reasonChips: [
          {
            id: "rc-22q38-l2ba",
            label: { "zh-HK": "對角互補 (∠ABC = 180° − ∠ADC)", en: "opp. ∠s (∠ABC = 180° − ∠ADC)" },
            highlightId: "h-t-cyclic-abc",
          },
          {
            id: "rc-22q38-l2bb",
            label: { "zh-HK": "交錯弓形的圓周角 (∠BAC = ∠CBQ)", en: "alt. segment (∠BAC = ∠CBQ)" },
            highlightId: "h-t-alt-qb",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助弦 $AC$，由交錯弓形的圓周角求 $\\angle ACD$", en: "Draw $AC$ and find $\\angle ACD = 42^{\\circ}$" },
        latex: [
          "\\text{連輔助弦 } AC",
          "\\angle ACD = \\angle DAP = 42^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
        ],
        explanation: {
          "zh-HK": "連接 $A$ 與 $C$ 後，切線 $PA$ 與弦 $AD$ 夾出的 $\\angle DAP = 42^{\\circ}$ 對着劣弧 $AD$；另一側圓周角 $\\angle ACD$ 同對弧 $AD$，由交錯弓形的圓周角得 $\\angle ACD = 42^{\\circ}$。",
          en: "Connect chord $AC$. Tangent $PA$ and chord $AD$ enclose arc $AD$, so inscribed angle $\\angle ACD$ equals $\\angle DAP = 42^{\\circ}$ by angle in the alternate segment.",
        },
        highlightId: "h-fwd-22q38-1",
        reasonChips: [
          {
            id: "rc-22q38-f1",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ACD = 42°)", en: "∠ in alt. segment (42°)" },
            highlightId: "h-fwd-22q38-1",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 46, label: "42°", labelOffset: [10, -4] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連輔助弦 $AB$，由圓內接四邊形對角求 $\\angle ABC$", en: "Draw $AB$ and find opposite angle $\\angle ABC = 101^{\\circ}$" },
        latex: [
          "\\text{連輔助弦 } AB",
          "\\angle ABC + \\angle ADC = 180^{\\circ} \\quad (\\text{圓內接四邊形對角})",
          "\\angle ABC = 180^{\\circ} - 79^{\\circ} = 101^{\\circ}",
        ],
        explanation: {
          "zh-HK": "再連接 $A$ 與 $B$ 形成圓內接四邊形 $ABCD$ 的內角 $\\angle ABC$；因圓內接四邊形對角互補，從 $180^{\\circ}$ 減去對角 $\\angle ADC = 79^{\\circ}$ 得 $\\angle ABC = 101^{\\circ}$。",
          en: "Connect chord $AB$. In cyclic quadrilateral $ABCD$, opposite angles sum to $180^{\\circ}$, so $\\angle ABC = 180^{\\circ} - 79^{\\circ} = 101^{\\circ}$.",
        },
        highlightId: "h-fwd-22q38-2",
        reasonChips: [
          {
            id: "rc-22q38-f2",
            label: { "zh-HK": "圓內接四邊形對角 (∠ABC = 101°)", en: "opp. ∠s, cyclic quad (101°)" },
            highlightId: "h-fwd-22q38-2",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 28, label: "101°", labelOffset: [4, -4] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在切線 $QB$ 用交錯弓形的圓周角求 $\\angle BAC$", en: "Find $\\angle BAC = 39^{\\circ}$ from tangent $QB$" },
        latex: "\\angle BAC = \\angle CBQ = 39^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "切線 $QB$ 與弦 $BC$ 夾住劣弧 $BC$，另一側對着同一段弧 $BC$ 的圓周角正是 $\\triangle ABC$ 內的 $\\angle BAC$，故 $\\angle BAC = 39^{\\circ}$。",
          en: "Tangent $QB$ and chord $BC$ enclose minor arc $BC$, so inscribed angle $\\angle BAC$ on the alternate segment equals $\\angle CBQ = 39^{\\circ}$.",
        },
        highlightId: "h-fwd-22q38-3",
        reasonChips: [
          {
            id: "rc-22q38-f3",
            label: { "zh-HK": "交錯弓形的圓周角 (∠BAC = 39°)", en: "∠ in alt. segment (39°)" },
            highlightId: "h-fwd-22q38-3",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 30, label: "39°", labelOffset: [-6, -2] },
              ],
            },
          },
        ],
        proofReasons: [{ id: "alt-segment", zh: "交錯弓形的圓周角", en: "∠ in alt. segment" }],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle ABC$ 由三角形內角和求 $\\angle ACB$", en: "Solve $\\angle ACB = 40^{\\circ}$ in $\\triangle ABC$" },
        latex: [
          "\\angle ACB = 180^{\\circ} - \\angle ABC - \\angle BAC \\quad (\\triangle\\text{ 內角和})",
          "\\angle ACB = 180^{\\circ} - 101^{\\circ} - 39^{\\circ} = 40^{\\circ}",
        ],
        explanation: {
          "zh-HK": "在 $\\triangle ABC$ 中已齊集 $\\angle ABC = 101^{\\circ}$ 與 $\\angle BAC = 39^{\\circ}$，扣除兩角即得目標角下半部分的 $\\angle ACB = 40^{\\circ}$。",
          en: "With $\\angle ABC = 101^{\\circ}$ and $\\angle BAC = 39^{\\circ}$ inside $\\triangle ABC$, angle sum gives $\\angle ACB = 40^{\\circ}$.",
        },
        highlightId: "h-fwd-22q38-4",
        reasonChips: [
          {
            id: "rc-22q38-f4",
            label: { "zh-HK": "△ABC 內角和 (∠ACB = 40°)", en: "∠ sum of △ABC (40°)" },
            highlightId: "h-fwd-22q38-4",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 46, label: "40°", labelOffset: [-4, 10] },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "把兩半角相加求得 $\\angle BCD = 82^{\\circ}$", en: "Add both halves to conclude $\\angle BCD = 82^{\\circ}$" },
        latex: "\\angle BCD = \\angle ACD + \\angle ACB = 42^{\\circ} + 40^{\\circ} = 82^{\\circ} \\quad (\\text{選 D})",
        explanation: {
          "zh-HK": "回到頂點 $C$，把第 1 步求出的 $\\angle ACD = 42^{\\circ}$ 與第 4 步求出的 $\\angle ACB = 40^{\\circ}$ 相加，即得 $\\angle BCD = 82^{\\circ}$（選 D）。",
          en: "Combining both parts at vertex $C$ yields $\\angle BCD = 42^{\\circ} + 40^{\\circ} = 82^{\\circ}$ (Option D).",
        },
        highlightId: "h-fwd-22q38-5",
        reasonChips: [
          {
            id: "rc-22q38-f5",
            label: { "zh-HK": "合成所求角 (42° + 40° = 82°)", en: "Sum halves (42° + 40° = 82°)" },
            highlightId: "h-fwd-22q38-5",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 20, label: "82°", labelOffset: [-6, -2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "題目給了兩條不同切點（$A$、$B$）的切線卻要求頂點 $C$ 的整隻角，連輔助弦 $AC$ 一石二鳥：把目標角拆成 $\\angle ACD + \\angle ACB$，再連弦 $AB$ 便同時打開雙切線的交錯弓形圓周角與圓內接四邊形對角！",
      en: "When two tangents meet chords at $A$ and $B$ while asking for corner $C$, join $AC$ to split $\\angle BCD$ and join $AB$ to close $\\triangle ABC$: one alternate segment gives $42^{\\circ}$ directly, while the cyclic quad and second alternate segment finish $\\triangle ABC$.",
    },
    commonTrap: {
      "zh-HK": "錯把圓內接四邊形對角當成 $79^{\\circ}$ 本身，或把 $\\angle CBQ = 39^{\\circ}$ 直接誤配到 $\\angle BCD$ 而忘了先連弦 $AB$（得出 $39^{\\circ} + 42^{\\circ} = 81^{\\circ}$ 選 C）。",
      en: "Adding $39^{\\circ} + 42^{\\circ} = 81^{\\circ}$ (Option C) by assuming $\\angle ACB = \\angle CBQ$ without drawing $AB$ and using $\\triangle ABC$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤以為左右切角相等或對弧重複計而算出 $76^{\\circ}$。", en: "Confuses symmetric chords/angles ($76^{\\circ}$)." },
        check: { "zh-HK": "$\\angle ACD = 42^{\\circ}$，在 $\\triangle ABC$ 中算得 $\\angle ACB = 40^{\\circ}$，合計 $82^{\\circ}$。", en: "$42^{\\circ} + (180^{\\circ} - 101^{\\circ} - 39^{\\circ}) = 82^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "把對角 $\\angle ADC = 79^{\\circ}$ 誤當與 $\\angle BCD$ 相等。", en: "Confuses $\\angle BCD$ with $\\angle ADC = 79^{\\circ}$." },
        check: { "zh-HK": "圓內接四邊形對角只保證 $\\angle ABC + 79^{\\circ} = 180^{\\circ}$，並不代表對稱。", en: "Opposite angles sum to $180^{\\circ}$, giving $\\angle ABC = 101^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "經典錯法：誤把切弦角 $39^{\\circ}$ 與 $42^{\\circ}$ 直接相加得 $81^{\\circ}$。", en: "Trap: adds $39^{\\circ} + 42^{\\circ} = 81^{\\circ}$ directly." },
        check: { "zh-HK": "$\\angle CBQ = 39^{\\circ}$ 對弧 $BC$ 等於 $\\angle BAC$，並不是 $\\angle ACB$；計算後 $\\angle ACB = 40^{\\circ}$。", en: "$\\angle CBQ$ equals $\\angle BAC = 39^{\\circ}$, not $\\angle ACB = 40^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$42^{\\circ} + 40^{\\circ} = 82^{\\circ}$。", en: "Correct: $42^{\\circ} + 40^{\\circ} = 82^{\\circ}$." },
        check: { "zh-HK": "連 $AC, AB$ 後，$\\angle ACD=42^{\\circ},\\ \\angle ABC=101^{\\circ},\\ \\angle BAC=39^{\\circ} \\implies \\angle ACB=40^{\\circ} \\implies 82^{\\circ}$。", en: "Verified $\\angle ACD = 42^{\\circ}$ and $\\angle ACB = 40^{\\circ}$, summing to $82^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle BCD$", en: "Target: $\\angle BCD$" },
        segments: [
          { a: "C", b: "B", tone: "target" },
          { a: "C", b: "D", tone: "target" },
        ],
        angles: [{ vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 20, label: "?", labelOffset: [-6, -2] }],
      },
      "h-given-adc": {
        id: "h-given-adc",
        caption: { "zh-HK": "題幹直接資料：$\\angle ADC = 79^{\\circ}$", en: "Direct stem data: $\\angle ADC = 79^{\\circ}$" },
        segments: [
          { a: "D", b: "A", tone: "primary" },
          { a: "D", b: "C", tone: "primary" },
        ],
        angles: [{ vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 28, label: "79°", labelOffset: [-6, 2] }],
      },
      "h-given-cbq": {
        id: "h-given-cbq",
        caption: { "zh-HK": "題幹直接資料：$\\angle CBQ = 39^{\\circ}$", en: "Direct stem data: $\\angle CBQ = 39^{\\circ}$" },
        segments: [
          { a: "B", b: "C", tone: "primary" },
          { a: "B", b: "Q", tone: "primary" },
        ],
        angles: [{ vertex: "B", arm1: "C", arm2: "Q", tone: "primary", radius: 30, label: "39°", labelOffset: [-6, -2] }],
      },
      "h-given-dap": {
        id: "h-given-dap",
        caption: { "zh-HK": "題幹直接資料：$\\angle DAP = 42^{\\circ}$", en: "Direct stem data: $\\angle DAP = 42^{\\circ}$" },
        segments: [
          { a: "A", b: "D", tone: "primary" },
          { a: "A", b: "P", tone: "primary" },
        ],
        angles: [{ vertex: "A", arm1: "D", arm2: "P", tone: "primary", radius: 30, label: "42°", labelOffset: [6, -2] }],
      },
      "h-t-alt-pa": {
        id: "h-t-alt-pa",
        caption: { "zh-HK": "連弦 $AC$：切線 $PA$ 與弦 $AD$ 夾劣弧 $AD$，交錯弓形的圓周角得 $\\angle ACD = 42^{\\circ}$", en: "Draw $AC$: alternate segment on arc $AD$ gives $\\angle ACD = 42^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "A", to: "D", tone: "secondary" }],
        segments: [
          { a: "A", b: "P", tone: "secondary" },
          { a: "A", b: "D", tone: "secondary" },
          { a: "A", b: "C", tone: "auxiliary", dashed: true, label: "連 AC" },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "P", tone: "secondary", doubleArc: true, radius: 30, label: "42°", labelOffset: [6, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", doubleArc: true, radius: 46, label: "42°", labelOffset: [10, -4] },
        ],
      },
      "h-t-alt-qb": {
        id: "h-t-alt-qb",
        caption: { "zh-HK": "連弦 $AB$：切線 $QB$ 與弦 $BC$ 夾劣弧 $BC$，交錯弓形的圓周角得 $\\angle BAC = 39^{\\circ}$", en: "Draw $AB$: alternate segment on arc $BC$ gives $\\angle BAC = 39^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "B", to: "C", tone: "secondary" }],
        segments: [
          { a: "B", b: "Q", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
          { a: "A", b: "B", tone: "auxiliary", dashed: true, label: "連 AB" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "Q", tone: "secondary", doubleArc: true, radius: 30, label: "39°", labelOffset: [-6, -2] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", doubleArc: true, radius: 30, label: "39°", labelOffset: [-6, -2] },
        ],
      },
      "h-t-cyclic-abc": {
        id: "h-t-cyclic-abc",
        caption: { "zh-HK": "圓內接四邊形 $ABCD$ 對角互補：$\\angle ABC = 180^{\\circ} - 79^{\\circ} = 101^{\\circ}$", en: "Cyclic $ABCD$ opposite angles: $\\angle ABC = 180^{\\circ} - 79^{\\circ} = 101^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "79°", labelOffset: [-6, 2] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 28, label: "101°", labelOffset: [4, -4] },
        ],
      },
      "h-b-22q38-l0": {
        id: "h-b-22q38-l0",
        caption: { "zh-HK": "連輔助弦 $AC$，將 $\\angle BCD$ 分成 $\\angle ACD$ 與 $\\angle ACB$", en: "Draw $AC$ to split $\\angle BCD$ into $\\angle ACD$ and $\\angle ACB$" },
        segments: [
          { a: "A", b: "C", tone: "auxiliary", dashed: true, label: "連 AC" },
          { a: "C", b: "D", tone: "derived" },
          { a: "C", b: "B", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 20, label: "?", labelOffset: [-6, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 46, label: "∠ACD", labelOffset: [12, -4] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 46, label: "∠ACB", labelOffset: [-6, 12] },
        ],
      },
      "h-b-22q38-l1b": {
        id: "h-b-22q38-l1b",
        caption: { "zh-HK": "連弦 $AB$ 圍成 $\\triangle ABC$，在內求 $\\angle ACB$", en: "Draw $AB$ to enclose $\\triangle ABC$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "auxiliary", dashed: true, label: "連 AB" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 46, label: "∠ACB", labelOffset: [-4, 10] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "∠ABC", labelOffset: [4, -4] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 30, label: "∠BAC", labelOffset: [-8, -2] },
        ],
      },
      "h-b-22q38-l2b": {
        id: "h-b-22q38-l2b",
        caption: { "zh-HK": "$\\triangle ABC$ 齊集 $101^{\\circ}$ 與 $39^{\\circ}$，內角和算出 $\\angle ACB = 40^{\\circ}$", en: "Angles $101^{\\circ}$ and $39^{\\circ}$ close $\\angle ACB = 40^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "101°", labelOffset: [4, -4] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 30, label: "39°", labelOffset: [-6, -2] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 46, label: "40°", labelOffset: [-4, 10] },
        ],
      },
      "h-fwd-22q38-1": {
        id: "h-fwd-22q38-1",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle ACD = \\angle DAP = 42^{\\circ}$", en: "Alternate segment: $\\angle ACD = 42^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "A", to: "D", tone: "secondary" }],
        segments: [
          { a: "A", b: "P", tone: "secondary" },
          { a: "A", b: "D", tone: "secondary" },
          { a: "A", b: "C", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "P", tone: "secondary", radius: 30, label: "42°", labelOffset: [6, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 46, label: "42°", labelOffset: [10, -4] },
        ],
      },
      "h-fwd-22q38-2": {
        id: "h-fwd-22q38-2",
        caption: { "zh-HK": "圓內接四邊形 $ABCD$ 對角互補：$\\angle ABC = 101^{\\circ}$", en: "Cyclic quad opposite angles: $\\angle ABC = 101^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "79°", labelOffset: [-6, 2] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 28, label: "101°", labelOffset: [4, -4] },
        ],
      },
      "h-fwd-22q38-3": {
        id: "h-fwd-22q38-3",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle BAC = \\angle CBQ = 39^{\\circ}$", en: "Alternate segment: $\\angle BAC = 39^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "B", to: "C", tone: "secondary" }],
        segments: [
          { a: "B", b: "Q", tone: "secondary" },
          { a: "B", b: "C", tone: "secondary" },
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "C", arm2: "Q", tone: "secondary", radius: 30, label: "39°", labelOffset: [-6, -2] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 30, label: "39°", labelOffset: [-6, -2] },
        ],
      },
      "h-fwd-22q38-4": {
        id: "h-fwd-22q38-4",
        caption: { "zh-HK": "$\\triangle ABC$ 內角和：$180^{\\circ} - 101^{\\circ} - 39^{\\circ} = 40^{\\circ}$", en: "Angle sum in $\\triangle ABC$: $\\angle ACB = 40^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "101°", labelOffset: [4, -4] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 30, label: "39°", labelOffset: [-6, -2] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 46, label: "40°", labelOffset: [-4, 10] },
        ],
      },
      "h-fwd-22q38-5": {
        id: "h-fwd-22q38-5",
        caption: { "zh-HK": "$\\angle BCD = 42^{\\circ} + 40^{\\circ} = 82^{\\circ}$", en: "$\\angle BCD = 42^{\\circ} + 40^{\\circ} = 82^{\\circ}$" },
        segments: [
          { a: "C", b: "B", tone: "target" },
          { a: "C", b: "D", tone: "target" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 46, label: "42°", labelOffset: [10, -4] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 46, label: "40°", labelOffset: [-4, 10] },
          { vertex: "C", arm1: "B", arm2: "D", tone: "target", radius: 20, label: "82°", labelOffset: [-6, -2] },
        ],
      },
    },
  },
  {
    id: "dse-2022-p2-q21",
    questionId: "dse-2022-p2-q21",
    wave: 3,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 3 · 圓心角兩倍於圓周角與半徑等腰（Section A）",
      en: "Wave 3 · Centre Angle & Equal Radii (Section A)",
    },
    title: {
      "zh-HK": "2022 P2 Q21 · 連半徑 $OA$ 分出雙等腰：圓心角減已知底角一步算出 $\\angle ACO$",
      en: "2022 P2 Q21 · Join Radius OA: Split Inscribed Angle Between Two Isosceles △s",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 圓心角兩倍於圓周角與半徑相等",
      en: "cp-11 Basic Properties of Circles · Angle at Centre & Equal Radii",
    },
    summary: {
      "zh-HK":
        "看到圓心 $O$ 只連出 $OB$、$OC$ 卻沒連 $OA$，第一反應就是補畫半徑 $OA$：先由圓心角兩倍於圓周角得整隻頂角 $\\angle BAC = 164^{\\circ} \\div 2 = 82^{\\circ}$；再靠半徑 $OA = OB$ 把右半 $\\angle OAB = 36^{\\circ}$ 扣掉，餘下左半 $\\angle OAC = 46^{\\circ}$，最後由等腰 $\\triangle OAC$（$OA = OC$）直接得 $\\angle ACO = 46^{\\circ}$！",
      en: "Centre $O$ is joined to $B$ and $C$ but not $A$—draw radius $OA$! Angle at centre is twice angle at circumference ($\\angle BAC = 82^{\\circ}$), radii $OA = OB$ give right half $\\angle OAB = 36^{\\circ}$, leaving $\\angle OAC = 82^{\\circ} - 36^{\\circ} = 46^{\\circ}$, and $OA = OC$ yields $\\angle ACO = 46^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$O$ 是圓 $ABC$ 的圓心", en: "$O$ is the centre of the circle $ABC$" },
        translationId: "t-centre",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle ABO=36^{\\circ}$", en: "$\\angle ABO=36^{\\circ}$" },
        translationId: "t-radii",
      },
      { text: { "zh-HK": " 及 $\\angle BOC=164^{\\circ}$，則 ", en: " and $\\angle BOC=164^{\\circ}$, then " } },
      {
        text: { "zh-HK": "$\\angle ACO=$", en: "$\\angle ACO=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q21-22-abo",
        kind: "angle",
        kindLabel: { "zh-HK": "半徑夾角", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle ABO = 36^{\\circ}$", en: "$\\angle ABO = 36^{\\circ}$" },
        markNote: {
          "zh-HK": "在右下頂點 $B$（弦 $BA$ 與半徑 $BO$ 之間）標出藍色角扇與 $36^{\\circ}$",
          en: "Mark blue angle wedge and $36^{\\circ}$ between $BA$ and $BO$ at $B$",
        },
        highlightId: "h-given-abo",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "O", tone: "primary", radius: 32, label: "36°", labelOffset: [-6, -2] },
          ],
        },
      },
      {
        id: "dm-q21-22-boc",
        kind: "angle",
        kindLabel: { "zh-HK": "圓心角", en: "Angle at centre" },
        stemFact: { "zh-HK": "$\\angle BOC = 164^{\\circ}$", en: "$\\angle BOC = 164^{\\circ}$" },
        markNote: {
          "zh-HK": "在圓心 $O$ 下側標出藍色角扇與 $164^{\\circ}$",
          en: "Mark blue angle wedge and $164^{\\circ}$ at centre $O$",
        },
        highlightId: "h-given-boc",
        persistentOverlay: {
          angles: [
            { vertex: "O", arm1: "B", arm2: "C", tone: "primary", radius: 28, label: "164°", labelOffset: [0, 4] },
          ],
        },
      },
      {
        id: "dm-q21-22-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ACO$", en: "Find $\\angle ACO$" },
        markNote: {
          "zh-HK": "在左下頂點 $C$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at bottom-left $C$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "A", arm2: "O", tone: "target", radius: 32, label: "?", labelOffset: [6, -2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-centre",
        cue: {
          "zh-HK": "$O$ 是圓 $ABC$ 的圓心（配圓心角 $\\angle BOC = 164^{\\circ}$）",
          en: "$O$ is centre of circle $ABC$ with $\\angle BOC = 164^{\\circ}$",
        },
        translation: {
          "zh-HK": "已知圓心角 $\\angle BOC = 164^{\\circ}$ 對着下方劣弧 $BC$，而頂點 $A$ 的圓周角 $\\angle BAC$ 正好也對着同一段弧 $BC$！由「圓心角兩倍於圓周角」立刻得頂角總和 $\\angle BAC = \\frac{1}{2}\\angle BOC$！",
          en: "Central angle $\\angle BOC = 164^{\\circ}$ and inscribed angle $\\angle BAC$ stand on the same minor arc $BC$, so by「angle at centre twice angle at circumference」, $\\angle BAC = \\frac{1}{2}\\angle BOC$!",
        },
        figureAction: {
          "zh-HK": "對比底部橙弧 $BC$：頂點 $A$ 處圓周角 $\\angle BAC$ 等於圓心角 $\\angle BOC$ 的一半",
          en: "Match arc $BC$: inscribed $\\angle BAC$ is half of central angle $\\angle BOC$",
        },
        highlightId: "h-t-centre-twice",
        reasonChips: [
          {
            id: "rc-22q21-t1",
            label: { "zh-HK": "圓心角兩倍於圓周角 (∠BAC = ½∠BOC)", en: "∠ at centre twice ∠ at ○ (∠BAC = ½∠BOC)" },
            highlightId: "h-t-centre-twice",
          },
        ],
      },
      {
        id: "t-radii",
        cue: {
          "zh-HK": "補畫半徑 $OA$，配 $\\angle ABO = 36^{\\circ}$（半徑相等）",
          en: "Draw radius $OA$ with $\\angle ABO = 36^{\\circ}$ (equal radii)",
        },
        translation: {
          "zh-HK": "圓心 $O$ 到圓周任意點距離都是半徑！連輔助半徑 $OA$ 後，$OA = OB = OC$ 立刻把全圖拆成左右兩個等腰三角形：右側 $\\triangle OAB$ 送出 $\\angle OAB = \\angle ABO$，左側 $\\triangle OAC$ 令所求 $\\angle ACO = \\angle OAC$！",
          en: "Connecting radius $OA$ creates $OA = OB = OC$, splitting the figure into two isosceles triangles: right $\\triangle OAB$ gives $\\angle OAB = \\angle ABO$, and left $\\triangle OAC$ equates $\\angle ACO = \\angle OAC$!",
        },
        figureAction: {
          "zh-HK": "連半徑 $OA$，標記 $OA = OB = OC$ 產生左右兩隻等腰三角形",
          en: "Draw radius $OA$ and mark $OA = OB = OC$ for both isosceles triangles",
        },
        highlightId: "h-t-radii-split",
        reasonChips: [
          {
            id: "rc-22q21-t2",
            label: { "zh-HK": "連 OA + 半徑等腰雙底角", en: "Radius OA + equal radii" },
            highlightId: "h-t-radii-split",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "22q21-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：連半徑 $OA$ 構成等腰 $\\triangle OAC$，把求 $\\angle ACO$ 轉為求 $\\angle OAC$", en: "Goal: join radius $OA$ so target $\\angle ACO = \\angle OAC$" },
        questionPrompt: {
          "zh-HK": "目標角 $\\angle ACO$ 缺少 $A$ 與 $O$ 之間的連線——只要補畫哪一條線段，就能讓 $\\angle ACO$ 放進等腰三角形並同時用上上面的 $\\angle BAC$？",
          en: "Target $\\angle ACO$ sits between $CA$ and $CO$. Which single auxiliary radius closes an isosceles triangle with equal base angle at $A$?",
        },
        move: {
          "zh-HK": "連輔助半徑 $OA$！因為 $OA = OC$（半徑），$\\triangle OAC$ 是等腰三角形，故所求 $\\angle ACO$ 直接等於左上方半角 $\\angle OAC$！",
          en: "Draw radius $OA$! Since $OA = OC$ (radii), $\\triangle OAC$ is isosceles, turning $\\angle ACO$ directly into $\\angle OAC$!",
        },
        needsLabel: {
          "zh-HK": "只需要求出頂點 $A$ 左半邊的 $\\angle OAC$",
          en: "Find the left half $\\angle OAC$ at top vertex $A$",
        },
        reasoning: {
          from: { "zh-HK": "連半徑 OA，得 OA = OC（等腰 △OAC）", en: "Auxiliary radius OA giving OA = OC (isos. △OAC)" },
          theorem: { "zh-HK": "等腰三角形底角 (base ∠s, isos. △)", en: "base ∠s, isos. △" },
          to: { "zh-HK": "∠ACO = ∠OAC", en: "∠ACO = ∠OAC" },
        },
        highlightId: "h-b-22q21-l0",
        reasonChips: [
          {
            id: "rc-22q21-l0",
            label: { "zh-HK": "連半徑 OA + 等腰底角 (∠ACO = ∠OAC)", en: "Radius OA + base ∠s" },
            highlightId: "h-b-22q21-l0",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "O", b: "A", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "22q21-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "在頂點 $A$ 拆角：$\\angle OAC = \\angle BAC - \\angle OAB$", en: "Split at $A$: $\\angle OAC = \\angle BAC - \\angle OAB$" },
        questionPrompt: {
          "zh-HK": "補上 $OA$ 後，頂角 $\\angle BAC$ 被它分成左右兩半：右半是 $\\angle OAB$，左半是要找的 $\\angle OAC$。各自對應題幹哪個條件？",
          en: "Radius $OA$ splits top corner $\\angle BAC$ into $\\angle OAC$ and $\\angle OAB$. How does each piece come from the givens?",
        },
        move: {
          "zh-HK": "寫成 $\\angle OAC = \\angle BAC - \\angle OAB$！其中整隻角 $\\angle BAC$ 由圓心角 $164^{\\circ}$ 決定，右半角 $\\angle OAB$ 由右側等腰 $\\triangle OAB$ 決定！",
          en: "Express $\\angle OAC = \\angle BAC - \\angle OAB$: total $\\angle BAC$ comes from central $164^{\\circ}$, and $\\angle OAB$ comes from right isosceles $\\triangle OAB$!",
        },
        needsLabel: {
          "zh-HK": "分別鎖定總頂角 $\\angle BAC$ 與右半角 $\\angle OAB$",
          en: "Express total $\\angle BAC$ and right half $\\angle OAB$",
        },
        reasoning: {
          from: { "zh-HK": "頂點 A 處整個 ∠BAC 與右半角 ∠OAB", en: "Full corner ∠BAC and right half ∠OAB at vertex A" },
          theorem: { "zh-HK": "相鄰角相減 (angle splitting at A)", en: "Angle splitting at vertex A" },
          to: { "zh-HK": "∠OAC = ∠BAC − ∠OAB", en: "∠OAC = ∠BAC − ∠OAB" },
        },
        highlightId: "h-b-22q21-l1",
        reasonChips: [
          {
            id: "rc-22q21-l1",
            label: { "zh-HK": "頂角拆解 (∠OAC = ∠BAC − ∠OAB)", en: "Split at A" },
            highlightId: "h-b-22q21-l1",
          },
        ],
      },
      {
        id: "22q21-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "由 $\\angle BOC$ 與 $\\angle ABO$ 接通 $\\angle BAC$ 與 $\\angle OAB$ 收口", en: "Close chain: express $\\angle BAC$ and $\\angle OAB$ from givens" },
        questionPrompt: {
          "zh-HK": "從題幹已知的 $\\angle BOC = 164^{\\circ}$ 與 $\\angle ABO = 36^{\\circ}$，分別用哪兩條性質就能鎖定 $\\angle BAC$ 與 $\\angle OAB$？",
          en: "From given $\\angle BOC = 164^{\\circ}$ and $\\angle ABO = 36^{\\circ}$, which two properties fix $\\angle BAC$ and $\\angle OAB$?",
        },
        move: {
          "zh-HK": "由圓心角兩倍於圓周角得 $\\angle BAC = \\frac{1}{2}\\angle BOC$，再由半徑 $OA = OB$（等腰底角）得 $\\angle OAB = \\angle ABO$；兩者相減即可在下一步算出 $\\angle OAC = \\angle ACO$！",
          en: "Angle at centre gives $\\angle BAC = \\frac{1}{2}\\angle BOC$, and equal radii $OA = OB$ give $\\angle OAB = \\angle ABO$. Subtracting them determines $\\angle OAC = \\angle ACO$ in Stage 4!",
        },
        reasoning: {
          from: { "zh-HK": "圓心角 ∠BOC = 164°、底角 ∠ABO = 36° 及 OA = OB", en: "Central ∠BOC = 164°, given ∠ABO = 36° & OA = OB" },
          theorem: { "zh-HK": "圓心角兩倍於圓周角 + 等腰三角形底角 (∠ at centre twice ∠ at ○ + base ∠s, isos. △)", en: "∠ at centre twice ∠ at ○ + base ∠s, isos. △" },
          to: { "zh-HK": "∠BAC = ½∠BOC 且 ∠OAB = ∠ABO", en: "∠BAC = ½∠BOC & ∠OAB = ∠ABO" },
        },
        highlightId: "h-b-22q21-l2",
        reasonChips: [
          {
            id: "rc-22q21-l2a",
            label: { "zh-HK": "圓心角兩倍於圓周角 (∠BAC = ½∠BOC)", en: "∠ at centre (∠BAC = ½∠BOC)" },
            highlightId: "h-t-centre-twice",
          },
          {
            id: "rc-22q21-l2b",
            label: { "zh-HK": "半徑等腰底角 (∠OAB = ∠ABO)", en: "Equal radii (∠OAB = ∠ABO)" },
            highlightId: "h-b-22q21-l2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由圓心角兩倍於圓周角求總頂角 $\\angle BAC$", en: "Find inscribed $\\angle BAC = 82^{\\circ}$ from central $\\angle BOC$" },
        latex: "\\angle BAC = \\dfrac{1}{2}\\angle BOC = \\dfrac{164^{\\circ}}{2} = 82^{\\circ} \\quad (\\text{圓心角兩倍於圓周角})",
        explanation: {
          "zh-HK": "圓周角 $\\angle BAC$ 與圓心角 $\\angle BOC = 164^{\\circ}$ 同對下方劣弧 $BC$，故 $\\angle BAC$ 等於圓心角的一半，即 $82^{\\circ}$。",
          en: "Inscribed $\\angle BAC$ and central $\\angle BOC = 164^{\\circ}$ stand on the same minor arc $BC$, so $\\angle BAC = 164^{\\circ} \\div 2 = 82^{\\circ}$.",
        },
        highlightId: "h-fwd-22q21-1",
        reasonChips: [
          {
            id: "rc-22q21-f1",
            label: { "zh-HK": "圓心角兩倍於圓周角 (∠BAC = 82°)", en: "∠ at centre twice ∠ at ○ (82°)" },
            highlightId: "h-fwd-22q21-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 20, label: "82°", labelOffset: [0, -8] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連半徑 $OA$，由 $OA = OB$ 得 $\\angle OAB = 36^{\\circ}$", en: "Join radius $OA$; equal radii give $\\angle OAB = 36^{\\circ}$" },
        latex: [
          "\\text{連半徑 } OA",
          "OA = OB \\ (\\text{半徑}) \\implies \\angle OAB = \\angle ABO = 36^{\\circ} \\ (\\text{等腰 }\\triangle\\text{ 底角})",
        ],
        explanation: {
          "zh-HK": "連半徑 $OA$ 後，$OA = OB$ 使右側 $\\triangle OAB$ 為等腰三角形，故右上半角 $\\angle OAB = \\angle ABO = 36^{\\circ}$。",
          en: "Joining radius $OA$ gives equal radii $OA = OB$, making $\\triangle OAB$ isosceles with $\\angle OAB = \\angle ABO = 36^{\\circ}$.",
        },
        highlightId: "h-fwd-22q21-2",
        reasonChips: [
          {
            id: "rc-22q21-f2",
            label: { "zh-HK": "半徑等腰 (OA = OB → 36°)", en: "Equal radii (OA = OB → 36°)" },
            highlightId: "h-fwd-22q21-2",
            derivedOverlay: {
              segments: [
                { a: "O", b: "A", tone: "derived", tickCount: 1, strokeHidden: true },
                { a: "O", b: "B", tone: "derived", tickCount: 1, strokeHidden: true },
              ],
              angles: [
                { vertex: "A", arm1: "O", arm2: "B", tone: "derived", radius: 52, label: "36°", labelOffset: [12, 8] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在頂點 $A$ 相減算出 $\\angle OAC = 46^{\\circ}$", en: "Subtract at $A$ to get $\\angle OAC = 46^{\\circ}$" },
        latex: "\\angle OAC = \\angle BAC - \\angle OAB = 82^{\\circ} - 36^{\\circ} = 46^{\\circ}",
        explanation: {
          "zh-HK": "從第 1 步求出的總角 $\\angle BAC = 82^{\\circ}$ 減去第 2 步求出的右半角 $\\angle OAB = 36^{\\circ}$，得到左半角 $\\angle OAC = 46^{\\circ}$。",
          en: "Subtracting $\\angle OAB = 36^{\\circ}$ from $\\angle BAC = 82^{\\circ}$ leaves $\\angle OAC = 46^{\\circ}$.",
        },
        highlightId: "h-fwd-22q21-3",
        reasonChips: [
          {
            id: "rc-22q21-f3",
            label: { "zh-HK": "減出左半角 (∠OAC = 46°)", en: "Subtract (∠OAC = 46°)" },
            highlightId: "h-fwd-22q21-3",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "C", arm2: "O", tone: "derived", radius: 52, label: "46°", labelOffset: [-12, 8] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由半徑 $OA = OC$ 求得目標角 $\\angle ACO = 46^{\\circ}$", en: "Equal radii $OA = OC$ give $\\angle ACO = 46^{\\circ}$" },
        latex: "OA = OC \\ (\\text{半徑}) \\implies \\angle ACO = \\angle OAC = 46^{\\circ} \\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "同樣地，$OA$ 與 $OC$ 都是圓的半徑，$\\triangle OAC$ 為等腰三角形，故目標底角 $\\angle ACO = \\angle OAC = 46^{\\circ}$（選 B）。",
          en: "Since $OA = OC$ are radii of the circle, isosceles $\\triangle OAC$ gives $\\angle ACO = \\angle OAC = 46^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-22q21-4",
        reasonChips: [
          {
            id: "rc-22q21-f4",
            label: { "zh-HK": "半徑等腰底角 (∠ACO = 46°)", en: "Base ∠s, OA=OC (46°)" },
            highlightId: "h-fwd-22q21-4",
            derivedOverlay: {
              segments: [
                { a: "O", b: "C", tone: "derived", tickCount: 1, strokeHidden: true },
              ],
              angles: [
                { vertex: "C", arm1: "A", arm2: "O", tone: "target", radius: 32, label: "46°", labelOffset: [6, -2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "圓內見到圓心 $O$ 只連了兩條半徑卻遺漏圓周上的第三點 $A$，立刻補畫半徑 $OA$（口訣：見圓心補半徑），全圖就會自動拆成雙等腰三角形！另外這題也可用四邊形 $ABOC$ 內角和直接解出同樣答案。",
      en: "Whenever centre $O$ is joined to two circumference points while a third point $A$ floats unlinked, draw radius $OA$: it unlocks two isosceles triangles sharing vertex $A$!",
    },
    commonTrap: {
      "zh-HK": "沒有先將 $164^{\\circ}$ 除以 $2$ 就減 $36^{\\circ}$，或者誤將 $\\angle BAC = 82^{\\circ}$ 平分為 $41^{\\circ}$ 選了 A（忘記 $OB$ 與 $OC$ 在圖中並非對稱平分 $\\angle BAC$）。",
      en: "Blindly halving $\\angle BAC = 82^{\\circ}$ into $41^{\\circ}$ (Option A), ignoring that $\\angle OAB = 36^{\\circ} \\ne 41^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤以為 $OA$ 平分 $\\angle BAC = 82^{\\circ}$，錯算出 $82^{\\circ} \\div 2 = 41^{\\circ}$。", en: "Assumes $OA$ bisects $\\angle BAC = 82^{\\circ}$ ($41^{\\circ}$)." },
        check: { "zh-HK": "右半角已由 $\\triangle OAB$ 定死為 $36^{\\circ}$，故左半角必為 $82^{\\circ} - 36^{\\circ} = 46^{\\circ}$。", en: "Right half is fixed at $36^{\\circ}$, so left half must be $46^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$\\frac{164^{\\circ}}{2} - 36^{\\circ} = 46^{\\circ}$。", en: "Correct: $\\frac{164^{\\circ}}{2} - 36^{\\circ} = 46^{\\circ}$." },
        check: { "zh-HK": "驗證圓心點周角：$108^{\\circ} + 164^{\\circ} + 88^{\\circ} = 360^{\\circ}$，全部一致。", en: "Central angles check: $108^{\\circ} + 164^{\\circ} + 88^{\\circ} = 360^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "將 $164^{\\circ}$ 誤減 $60^{\\circ}$ 再除以 $2$ 得 $52^{\\circ}$。", en: "Miscomputes central angle supplement ($52^{\\circ}$)." },
        check: { "zh-HK": "$\\angle AOB = 180^{\\circ} - 2(36^{\\circ}) = 108^{\\circ}$，故 $\\angle AOC = 360^{\\circ}-108^{\\circ}-164^{\\circ} = 88^{\\circ}$，底角為 $46^{\\circ}$。", en: "$\\angle AOB = 108^{\\circ}$ leaves $\\angle AOC = 88^{\\circ}$, giving base angles $46^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "只算了 $180^{\\circ} - 164^{\\circ}$ 補角倍數而得出 $64^{\\circ}$。", en: "Misapplies supplement of $164^{\\circ}$ ($64^{\\circ}$)." },
        check: { "zh-HK": "用四邊形 $ABOC$ 內角和驗算：優角 $O = 360^{\\circ}-164^{\\circ}=196^{\\circ}$，扣除 $82^{\\circ}+36^{\\circ}+196^{\\circ} = 314^{\\circ}$ 得 $46^{\\circ}$。", en: "Quad $ABOC$ sum: $360^{\\circ} - (82^{\\circ} + 36^{\\circ} + 196^{\\circ}) = 46^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ACO$", en: "Target: $\\angle ACO$" },
        segments: [
          { a: "C", b: "A", tone: "target" },
          { a: "C", b: "O", tone: "target" },
        ],
        angles: [{ vertex: "C", arm1: "A", arm2: "O", tone: "target", radius: 32, label: "?", labelOffset: [6, -2] }],
      },
      "h-given-abo": {
        id: "h-given-abo",
        caption: { "zh-HK": "題幹直接資料：$\\angle ABO = 36^{\\circ}$", en: "Direct stem data: $\\angle ABO = 36^{\\circ}$" },
        segments: [
          { a: "B", b: "A", tone: "primary" },
          { a: "B", b: "O", tone: "primary" },
        ],
        angles: [{ vertex: "B", arm1: "A", arm2: "O", tone: "primary", radius: 32, label: "36°", labelOffset: [-6, -2] }],
      },
      "h-given-boc": {
        id: "h-given-boc",
        caption: { "zh-HK": "題幹直接資料：$\\angle BOC = 164^{\\circ}$", en: "Direct stem data: $\\angle BOC = 164^{\\circ}$" },
        segments: [
          { a: "O", b: "B", tone: "primary" },
          { a: "O", b: "C", tone: "primary" },
        ],
        angles: [{ vertex: "O", arm1: "B", arm2: "C", tone: "primary", radius: 28, label: "164°", labelOffset: [0, 4] }],
      },
      "h-t-centre-twice": {
        id: "h-t-centre-twice",
        caption: { "zh-HK": "同對劣弧 $BC$：圓心角 $\\angle BOC = 164^{\\circ}$ 是圓周角 $\\angle BAC$ 的兩倍", en: "Same minor arc $BC$: central $164^{\\circ} = 2 \\angle BAC$" },
        circleArcs: [{ centerId: "O", from: "B", to: "C", tone: "secondary" }],
        segments: [
          { a: "O", b: "B", tone: "secondary" },
          { a: "O", b: "C", tone: "secondary" },
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "O", arm1: "B", arm2: "C", tone: "secondary", radius: 28, label: "164°", labelOffset: [0, 4] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 20, label: "82°", labelOffset: [0, -8] },
        ],
      },
      "h-t-radii-split": {
        id: "h-t-radii-split",
        caption: { "zh-HK": "連半徑 $OA$ 後，$OA = OB = OC$ 產生左右兩個等腰三角形", en: "Radius $OA$ creates equal radii $OA = OB = OC$ and two isosceles triangles" },
        segments: [
          { a: "O", b: "A", tone: "auxiliary", dashed: true, tickCount: 1, label: "連 OA", labelOffset: [0, 26] },
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
          { a: "O", b: "C", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "O", tone: "secondary", radius: 32, label: "36°", labelOffset: [-6, -2] },
          { vertex: "A", arm1: "O", arm2: "B", tone: "derived", radius: 52, label: "36°", labelOffset: [12, 8] },
          { vertex: "A", arm1: "C", arm2: "O", tone: "derived", doubleArc: true, radius: 52, label: "∠OAC", labelOffset: [-14, 8] },
          { vertex: "C", arm1: "A", arm2: "O", tone: "target", doubleArc: true, radius: 32, label: "?", labelOffset: [6, -2] },
        ],
      },
      "h-b-22q21-l0": {
        id: "h-b-22q21-l0",
        caption: { "zh-HK": "連半徑 $OA$，在等腰 $\\triangle OAC$ 中 $\\angle ACO = \\angle OAC$", en: "Draw radius $OA$: isosceles $\\triangle OAC$ equates $\\angle ACO = \\angle OAC$" },
        polygons: [{ points: ["O", "A", "C"], tone: "derived" }],
        segments: [
          { a: "O", b: "A", tone: "auxiliary", dashed: true, tickCount: 1, label: "連 OA", labelOffset: [0, 26] },
          { a: "O", b: "C", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "O", tone: "target", doubleArc: true, radius: 32, label: "?", labelOffset: [6, -2] },
          { vertex: "A", arm1: "C", arm2: "O", tone: "derived", doubleArc: true, radius: 52, label: "∠OAC", labelOffset: [-14, 8] },
        ],
      },
      "h-b-22q21-l1": {
        id: "h-b-22q21-l1",
        caption: { "zh-HK": "頂點 $A$ 拆角：左半 $\\angle OAC = \\angle BAC - \\angle OAB$", en: "Split top angle: $\\angle OAC = \\angle BAC - \\angle OAB$" },
        segments: [
          { a: "A", b: "O", tone: "derived" },
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 20, label: "∠BAC", labelOffset: [0, -10] },
          { vertex: "A", arm1: "O", arm2: "B", tone: "secondary", radius: 52, label: "∠OAB", labelOffset: [16, 10] },
          { vertex: "A", arm1: "C", arm2: "O", tone: "derived", radius: 52, label: "∠OAC", labelOffset: [-16, 10] },
        ],
      },
      "h-b-22q21-l2": {
        id: "h-b-22q21-l2",
        caption: { "zh-HK": "$\\angle BAC = 82^{\\circ}$ 減右半角 $36^{\\circ}$，得出 $\\angle OAC = \\angle ACO = 46^{\\circ}$", en: "$82^{\\circ} - 36^{\\circ} = 46^{\\circ}$ completes $\\angle ACO$" },
        polygons: [{ points: ["O", "A", "C"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 20, label: "82°", labelOffset: [0, -8] },
          { vertex: "A", arm1: "O", arm2: "B", tone: "secondary", radius: 52, label: "36°", labelOffset: [12, 8] },
          { vertex: "A", arm1: "C", arm2: "O", tone: "derived", radius: 52, label: "46°", labelOffset: [-12, 8] },
          { vertex: "C", arm1: "A", arm2: "O", tone: "target", radius: 32, label: "46°", labelOffset: [6, -2] },
        ],
      },
      "h-fwd-22q21-1": {
        id: "h-fwd-22q21-1",
        caption: { "zh-HK": "圓心角兩倍於圓周角：$\\angle BAC = 164^{\\circ} \\div 2 = 82^{\\circ}$", en: "$\\angle BAC = 164^{\\circ} \\div 2 = 82^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "B", to: "C", tone: "secondary" }],
        segments: [
          { a: "A", b: "B", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "O", arm1: "B", arm2: "C", tone: "secondary", radius: 28, label: "164°", labelOffset: [0, 4] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 20, label: "82°", labelOffset: [0, -8] },
        ],
      },
      "h-fwd-22q21-2": {
        id: "h-fwd-22q21-2",
        caption: { "zh-HK": "半徑 $OA = OB$：$\\angle OAB = \\angle ABO = 36^{\\circ}$", en: "Equal radii $OA = OB$: $\\angle OAB = 36^{\\circ}$" },
        polygons: [{ points: ["O", "A", "B"], tone: "derived" }],
        segments: [
          { a: "O", b: "A", tone: "derived", tickCount: 1 },
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "O", tone: "secondary", radius: 32, label: "36°", labelOffset: [-6, -2] },
          { vertex: "A", arm1: "O", arm2: "B", tone: "derived", radius: 52, label: "36°", labelOffset: [12, 8] },
        ],
      },
      "h-fwd-22q21-3": {
        id: "h-fwd-22q21-3",
        caption: { "zh-HK": "$\\angle OAC = 82^{\\circ} - 36^{\\circ} = 46^{\\circ}$", en: "$\\angle OAC = 82^{\\circ} - 36^{\\circ} = 46^{\\circ}$" },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "A", b: "O", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 20, label: "82°", labelOffset: [0, -8] },
          { vertex: "A", arm1: "O", arm2: "B", tone: "secondary", radius: 52, label: "36°", labelOffset: [12, 8] },
          { vertex: "A", arm1: "C", arm2: "O", tone: "derived", radius: 52, label: "46°", labelOffset: [-12, 8] },
        ],
      },
      "h-fwd-22q21-4": {
        id: "h-fwd-22q21-4",
        caption: { "zh-HK": "半徑 $OA = OC$：$\\angle ACO = \\angle OAC = 46^{\\circ}$", en: "Equal radii $OA = OC$: $\\angle ACO = 46^{\\circ}$" },
        polygons: [{ points: ["O", "A", "C"], tone: "derived" }],
        segments: [
          { a: "O", b: "A", tone: "secondary", tickCount: 1 },
          { a: "O", b: "C", tone: "secondary", tickCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "O", tone: "secondary", radius: 52, label: "46°", labelOffset: [-12, 8] },
          { vertex: "C", arm1: "A", arm2: "O", tone: "target", radius: 32, label: "46°", labelOffset: [6, -2] },
        ],
      },
    },
  },
  {
    id: "dse-2022-p2-q17",
    questionId: "dse-2022-p2-q17",
    wave: 3,
    topicIds: ["jr-22"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 3 · 共頂點同高面積比與分份法（Section A）",
      en: "Wave 3 · Equal-Height Area Ratios (Section A)",
    },
    title: {
      "zh-HK": "2022 P2 Q17 · 連對角線 $PN$ 分割四邊形：設份數 $18m$、$15m$、$44m$ 一步算面積",
      en: "2022 P2 Q17 · Draw PN to Split MNRP: Scale Ratios Into 18m, 15m & 44m Parts",
    },
    topicTag: {
      "zh-HK": "jr-22 面積與相似三角形 · 等高三角形面積比等於底邊比",
      en: "jr-22 Mensuration & Ratios · Triangles with Equal Height",
    },
    summary: {
      "zh-HK":
        "四邊形 $MNRP$ 並非規則多邊形，沒法直接套比例。只要連接輔助線 $PN$，立刻用「同高三角形面積比 $=$ 底邊比」接通全部三塊：先設 $\\triangle MNQ = 18m$，由 $MQ:PM = 6:5$ 得 $\\triangle MNP = 15m$（共合 $\\triangle PNQ = 33m$）；再由 $QN:NR = 3:4$ 得 $\\triangle PNR = 44m$。於是四邊形 $MNRP = 15m + 44m = 59m = 59\\text{ cm}^2$，直接得 $m = 1$、目標面積 $18\\text{ cm}^2$！",
      en: "Quadrilateral $MNRP$ cannot take triangle ratios directly—draw segment $PN$! Using equal-height area ratios twice: let $\\triangle MNQ = 18m$; along $PQ$ ($6:5$), $\\triangle MNP = 15m$ so $\\triangle PNQ = 33m$; along $QR$ ($3:4$), $\\triangle PNR = 44m$. Thus $MNRP = 15m + 44m = 59m = 59\\text{ cm}^2 \\implies m = 1$ and $\\triangle MNQ = 18\\text{ cm}^2$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$M$ 及 $N$ 分別是位於 $PQ$ 及 $QR$ 上的點，使得 ", en: "In the figure, $M$ and $N$ are points lying on $PQ$ and $QR$ respectively such that " } },
      {
        text: { "zh-HK": "$PM:MQ=5:6$", en: "$PM:MQ=5:6$" },
        translationId: "t-pm-mq",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$QN:NR=3:4$", en: "$QN:NR=3:4$" },
        translationId: "t-qn-nr",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "四邊形 $MNRP$ 的面積是 $59\\,\\text{cm}^2$", en: "the area of the quadrilateral $MNRP$ is $59\\,\\text{cm}^2$" },
        translationId: "t-split-pn",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\triangle MNQ$ 的面積是", en: "the area of $\\triangle MNQ$ is" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q17-22-pmmq",
        kind: "ratio",
        kindLabel: { "zh-HK": "邊長比例", en: "Side ratio" },
        stemFact: { "zh-HK": "$PM : MQ = 5 : 6$", en: "$PM : MQ = 5 : 6$" },
        markNote: {
          "zh-HK": "在左斜邊上標出藍色比例 $5$（$PM$）與 $6$（$MQ$）",
          en: "Label ratio $5$ on $PM$ and $6$ on $MQ$",
        },
        highlightId: "h-given-pmmq",
        persistentOverlay: {
          segments: [
            { a: "P", b: "M", tone: "primary", strokeHidden: true, label: "5", labelOffset: [-14, 0] },
            { a: "M", b: "Q", tone: "primary", strokeHidden: true, label: "6", labelOffset: [-14, 2] },
          ],
        },
      },
      {
        id: "dm-q17-22-qnnr",
        kind: "ratio",
        kindLabel: { "zh-HK": "底邊比例", en: "Base ratio" },
        stemFact: { "zh-HK": "$QN : NR = 3 : 4$", en: "$QN : NR = 3 : 4$" },
        markNote: {
          "zh-HK": "在底邊上標出藍色比例 $3$（$QN$）與 $4$（$NR$）",
          en: "Label ratio $3$ on $QN$ and $4$ on $NR$",
        },
        highlightId: "h-given-qnnr",
        persistentOverlay: {
          segments: [
            { a: "Q", b: "N", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, 16] },
            { a: "N", b: "R", tone: "primary", strokeHidden: true, label: "4", labelOffset: [0, 16] },
          ],
        },
      },
      {
        id: "dm-q17-22-mnrp",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(MNRP) = 59\\text{ cm}^2$", en: "$\\mathrm{Area}(MNRP) = 59\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在右側四邊形 $MNRP$ 內標上藍色 $59\\text{ cm}^2$",
          en: "Label blue $59\\text{ cm}^2$ inside quadrilateral $MNRP$",
        },
        highlightId: "h-given-mnrp",
        persistentOverlay: {
          polygons: [
            { points: ["M", "N", "R", "P"], tone: "primary", strokeHidden: true, fillHidden: true, label: "59 cm²", labelOffset: [8, -22] },
          ],
        },
      },
      {
        id: "dm-q17-22-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(\\triangle MNQ)$", en: "Find $\\mathrm{Area}(\\triangle MNQ)$" },
        markNote: {
          "zh-HK": "在左下 $\\triangle MNQ$ 內標上紅色「?」",
          en: "Mark target '?' inside $\\triangle MNQ$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "M", b: "N", tone: "target", dashed: true },
            { a: "M", b: "Q", tone: "target", dashed: true },
            { a: "N", b: "Q", tone: "target", dashed: true },
          ],
          polygons: [
            { points: ["M", "N", "Q"], tone: "target", strokeHidden: true, fillHidden: true, label: "?" },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-split-pn",
        cue: {
          "zh-HK": "四邊形 $MNRP$ 的面積 $= 59\\text{ cm}^2$ 配上分點 $P, N$",
          en: "Quadrilateral $MNRP$ has area $59\\text{ cm}^2$",
        },
        translation: {
          "zh-HK": "四邊形本身無法用等高三角形面積比！但只要連對角線 $PN$（也可連 $MR$，但連 $PN$ 可讓兩組比例整潔對接），四邊形立刻拆成 $\\triangle MNP$ 與 $\\triangle PNR$ 兩個三角形！",
          en: "A quadrilateral cannot directly enter a triangle-height ratio—drawing diagonal $PN$ splits $MNRP$ cleanly into $\\triangle MNP + \\triangle PNR$!",
        },
        figureAction: {
          "zh-HK": "連輔助線 $PN$，將四邊形 $MNRP$ 分割成左上 $\\triangle MNP$ 與右下 $\\triangle PNR$",
          en: "Draw $PN$ to split $MNRP$ into $\\triangle MNP$ and $\\triangle PNR$",
        },
        highlightId: "h-t-split-pn",
        reasonChips: [
          {
            id: "rc-22q17-t1",
            label: { "zh-HK": "連 PN 分割四邊形", en: "Draw PN to split quad" },
            highlightId: "h-t-split-pn",
          },
        ],
      },
      {
        id: "t-pm-mq",
        cue: {
          "zh-HK": "$PM : MQ = 5 : 6$（連 $PN$ 後共頂點 $N$ 同高）",
          en: "$PM : MQ = 5 : 6$ (equal height from vertex $N$)",
        },
        translation: {
          "zh-HK": "沿左斜邊 $PQ$ 看：$\\triangle MNP$ 與 $\\triangle MNQ$ 共用頂點 $N$，因此兩者垂直高完全相等，面積比就是底邊比 $PM : MQ = 5 : 6$（合起來正是 $\\triangle PNQ$）！",
          en: "Sharing vertex $N$ along side $PQ$, $\\triangle MNP$ and $\\triangle MNQ$ have equal height, so their areas are in the base ratio $PM : MQ = 5 : 6$ (and together they form $\\triangle PNQ$)!",
        },
        figureAction: {
          "zh-HK": "對比共頂點 $N$ 的 $\\triangle MNP$ 與 $\\triangle MNQ$（面積比 $5 : 6$）",
          en: "Compare $\\triangle MNP$ and $\\triangle MNQ$ along $PQ$ (area ratio $5:6$)",
        },
        highlightId: "h-t-ratio-pq",
        reasonChips: [
          {
            id: "rc-22q17-t2",
            label: { "zh-HK": "共頂點 N 同高面積比 (5 : 6)", en: "Same height from N (5 : 6)" },
            highlightId: "h-t-ratio-pq",
          },
        ],
      },
      {
        id: "t-qn-nr",
        cue: {
          "zh-HK": "$QN : NR = 3 : 4$（沿底邊 $QR$ 共頂點 $P$ 同高）",
          en: "$QN : NR = 3 : 4$ (equal height from vertex $P$)",
        },
        translation: {
          "zh-HK": "沿底邊 $QR$ 看：左半 $\\triangle PNQ$ 與右半 $\\triangle PNR$ 共用頂點 $P$ 同高，因此面積比等於底邊比 $QN : NR = 3 : 4$！只要把兩組面積比對齊至同一公倍單位 $m$，就能把 $\\triangle MNQ$、$\\triangle MNP$、$\\triangle PNR$ 三塊面積通通寫成 $m$ 的整數倍！",
          en: "Sharing vertex $P$ along $QR$, $\\mathrm{Area}(\\triangle PNQ) : \\mathrm{Area}(\\triangle PNR) = QN : NR = 3 : 4$! Unifying both area ratios with a common integer unit $m$ expresses all three regions ($\\triangle MNQ$, $\\triangle MNP$, $\\triangle PNR$) cleanly in terms of $m$!",
        },
        figureAction: {
          "zh-HK": "沿 $QR$ 對比共頂點 $P$ 的 $\\triangle PNQ$ 與 $\\triangle PNR$（面積比 $3 : 4$），把三塊面積通分至同一單位 $m$",
          en: "Compare $\\triangle PNQ$ and $\\triangle PNR$ along $QR$ ($3:4$) and unify all three regions with a common unit $m$",
        },
        highlightId: "h-t-ratio-qr",
        reasonChips: [
          {
            id: "rc-22q17-t3",
            label: { "zh-HK": "共頂點 P 同高面積比 (3 : 4) + 統一單位 m", en: "Same height from P (3 : 4) + unify unit m" },
            highlightId: "h-t-ratio-qr",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "22q17-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連輔助線 $PN$，以同一單位 $m$ 表出 $\\triangle MNQ$、$\\triangle MNP$、$\\triangle PNR$，由 $\\mathrm{Area}(MNRP) = 59$ 解 $m$",
          en: "Goal: draw $PN$, express $\\triangle MNQ, \\triangle MNP, \\triangle PNR$ in a common unit $m$, and solve $m$ from $\\mathrm{Area}(MNRP) = 59$",
        },
        questionPrompt: {
          "zh-HK": "要求 $\\mathrm{Area}(\\triangle MNQ)$，卻只知四邊形 $\\mathrm{Area}(MNRP) = 59\\text{ cm}^2$ 與兩組邊比。連起哪條線段能把四邊形拆成兩隻三角形，好讓三塊面積統一寫成單位 $m$ 的倍數來解方程？",
          en: "To find $\\mathrm{Area}(\\triangle MNQ)$ from $\\mathrm{Area}(MNRP) = 59\\text{ cm}^2$ and two side ratios, which auxiliary segment splits $MNRP$ so all three triangles share one common unit $m$?",
        },
        move: {
          "zh-HK": "連輔助線 $PN$！將已知四邊形拆成 $\\mathrm{Area}(MNRP) = \\mathrm{Area}(\\triangle MNP) + \\mathrm{Area}(\\triangle PNR) = 59$；只要把 $\\triangle MNQ$、$\\triangle MNP$、$\\triangle PNR$ 三塊面積通分寫成同一單位 $m$ 的倍數，即可解出 $m$ 並得 $\\mathrm{Area}(\\triangle MNQ)$！",
          en: "Draw auxiliary segment $PN$! This splits $\\mathrm{Area}(MNRP) = \\mathrm{Area}(\\triangle MNP) + \\mathrm{Area}(\\triangle PNR) = 59$; expressing $\\triangle MNQ$, $\\triangle MNP$, and $\\triangle PNR$ in one common unit $m$ then solves $m$ and $\\mathrm{Area}(\\triangle MNQ)$!",
        },
        needsLabel: {
          "zh-HK": "分兩支由邊比取得兩組面積比：$\\triangle MNP : \\triangle MNQ$（支線 A）與 $\\triangle PNQ : \\triangle PNR$（支線 B）",
          en: "Obtain $\\triangle MNP : \\triangle MNQ$ (Branch A) and $\\triangle PNQ : \\triangle PNR$ (Branch B)",
        },
        reasoning: {
          from: { "zh-HK": "連輔助線 PN；以同一單位 m 表出 △MNQ、△MNP、△PNR 並代入 Area(MNRP) = 59", en: "Draw PN; express △MNQ, △MNP, △PNR in common unit m & equate Area(MNRP) = 59" },
          theorem: { "zh-HK": "面積分割 (area decomposition)", en: "Area decomposition" },
          to: { "zh-HK": "由 Area(△MNP) + Area(△PNR) = 59 解出 m 並求 Area(△MNQ)", en: "Solve m from Area(△MNP) + Area(△PNR) = 59 to get Area(△MNQ)" },
        },
        highlightId: "h-b-22q17-l0",
        reasonChips: [
          {
            id: "rc-22q17-l0",
            label: { "zh-HK": "連 PN 分拆並統一單位 m (△MNP + △PNR = 59)", en: "Draw PN & unify unit m (△MNP + △PNR = 59)" },
            highlightId: "h-b-22q17-l0",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "P", b: "N", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "22q17-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A：由題幹 $PM : MQ = 5 : 6$ 得 $\\mathrm{Area}(\\triangle MNP) : \\mathrm{Area}(\\triangle MNQ) = PM : MQ$",
          en: "Branch A: stem $PM : MQ = 5 : 6$ gives $\\mathrm{Area}(\\triangle MNP) : \\mathrm{Area}(\\triangle MNQ) = PM : MQ$",
        },
        questionPrompt: {
          "zh-HK": "沿左斜邊 $PQ$ 看，$\\triangle MNP$ 與 $\\triangle MNQ$ 共用哪一個頂點？由已知 $PM : MQ = 5 : 6$ 可得出什麼面積比？",
          en: "Along side $PQ$, which vertex do $\\triangle MNP$ and $\\triangle MNQ$ share, and what area ratio follows from $PM : MQ = 5 : 6$?",
        },
        move: {
          "zh-HK": "$\\triangle MNP$ 與 $\\triangle MNQ$ 共頂點 $N$ 同高，由「同高三角形面積比」直接得 $\\mathrm{Area}(\\triangle MNP) : \\mathrm{Area}(\\triangle MNQ) = PM : MQ = 5 : 6$，接通題幹已知比例！",
          en: "Sharing vertex $N$ (equal height), $\\mathrm{Area}(\\triangle MNP) : \\mathrm{Area}(\\triangle MNQ) = PM : MQ = 5 : 6$ directly from the given ratio!",
        },
        reasoning: {
          from: { "zh-HK": "題幹底邊比 PM : MQ = 5 : 6（共頂點 N 同高）", en: "Given base ratio PM : MQ = 5 : 6 (shared vertex N)" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, area ratio = base ratio)", en: "Equal heights, area ratio = base ratio" },
          to: { "zh-HK": "Area(△MNP) : Area(△MNQ) = PM : MQ", en: "Area(△MNP) : Area(△MNQ) = PM : MQ" },
        },
        highlightId: "h-t-ratio-pq",
        reasonChips: [
          {
            id: "rc-22q17-l1a",
            label: { "zh-HK": "沿 PQ 同高三角形面積比 (PM : MQ = 5 : 6)", en: "Equal height along PQ (PM : MQ = 5 : 6)" },
            highlightId: "h-t-ratio-pq",
          },
        ],
      },
      {
        id: "22q17-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B：由題幹 $QN : NR = 3 : 4$ 得 $\\mathrm{Area}(\\triangle PNQ) : \\mathrm{Area}(\\triangle PNR) = QN : NR$",
          en: "Branch B: stem $QN : NR = 3 : 4$ gives $\\mathrm{Area}(\\triangle PNQ) : \\mathrm{Area}(\\triangle PNR) = QN : NR$",
        },
        questionPrompt: {
          "zh-HK": "沿底邊 $QR$ 看，合體後的 $\\triangle PNQ$ 與右側 $\\triangle PNR$ 共用哪個頂點？怎樣由 $QN : NR = 3 : 4$ 得出它們的面積比？",
          en: "Along base $QR$, which vertex do combined $\\triangle PNQ$ and $\\triangle PNR$ share, and what area ratio follows from $QN : NR = 3 : 4$?",
        },
        move: {
          "zh-HK": "$\\triangle PNQ$ 與 $\\triangle PNR$ 共頂點 $P$ 同高，由「同高三角形面積比」直接得 $\\mathrm{Area}(\\triangle PNQ) : \\mathrm{Area}(\\triangle PNR) = QN : NR = 3 : 4$，接通題幹第二組已知比例，通分設單位 $m$ 即貫通全題！",
          en: "Sharing vertex $P$ (equal height), $\\mathrm{Area}(\\triangle PNQ) : \\mathrm{Area}(\\triangle PNR) = QN : NR = 3 : 4$ directly from the second given ratio, unifying all three regions in unit $m$!",
        },
        reasoning: {
          from: { "zh-HK": "題幹底邊比 QN : NR = 3 : 4（共頂點 P 同高）", en: "Given base ratio QN : NR = 3 : 4 (shared vertex P)" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, area ratio = base ratio)", en: "Equal heights, area ratio = base ratio" },
          to: { "zh-HK": "Area(△PNQ) : Area(△PNR) = QN : NR", en: "Area(△PNQ) : Area(△PNR) = QN : NR" },
        },
        highlightId: "h-t-ratio-qr",
        reasonChips: [
          {
            id: "rc-22q17-l1b",
            label: { "zh-HK": "沿 QR 同高三角形面積比 (QN : NR = 3 : 4)", en: "Equal height along QR (QN : NR = 3 : 4)" },
            highlightId: "h-t-ratio-qr",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-22q17-1",
        title: {
          "zh-HK": "連對角線 $PN$，沿 $PQ$ 建立同高面積比 $6 : 5$",
          en: "Draw diagonal $PN$ and set equal-height ratio $6 : 5$ along $PQ$",
        },
        formula: {
          "zh-HK": "連 PN；MQ : MP = 6 : 5 ⟹ Area(△MNQ) : Area(△MNP) = 6 : 5（△PQN = 11 份）",
          en: "Draw PN; MQ : MP = 6 : 5 ⟹ Area(△MNQ) : Area(△MNP) = 6 : 5 (△PQN = 11 parts)",
        },
        detail: {
          "zh-HK": "連接輔助對角線 $PN$，將四邊形 $MNRP$ 分割成 $\\triangle MNP$ 與 $\\triangle PNR$。沿邊 $PQ$ 看，$\\triangle MNQ$ 與 $\\triangle MNP$ 共頂點 $N$（同高），故面積比等於底邊比 $MQ : MP = 6 : 5$，合併 $\\triangle PQN$ 共佔 $11$ 份。",
          en: "Draw auxiliary diagonal $PN$ to split quadrilateral $MNRP$ into $\\triangle MNP$ and $\\triangle PNR$. Along $PQ$, $\\triangle MNQ$ and $\\triangle MNP$ share vertex $N$ (equal height), so $\\mathrm{Area}(\\triangle MNQ) : \\mathrm{Area}(\\triangle MNP) = MQ : MP = 6 : 5$, giving $\\triangle PQN = 11$ parts.",
        },
        figureAction: {
          "zh-HK": "連輔助線 $PN$，沿 $PQ$ 標出 $MQ = 6$、$MP = 5$ 及兩塊同高三角形",
          en: "Draw $PN$ and highlight $MQ = 6$, $MP = 5$ along $PQ$ with the two equal-height triangles",
        },
        highlightId: "h-rs-22q17-1",
        calloutLabel: { "zh-HK": "連 PN・同高底比 6:5", en: "Draw PN · equal heights 6:5" },
        reasonChips: [
          {
            id: "rc-22q17-rs1",
            label: { "zh-HK": "連 PN + 同高面積比 (6 : 5)", en: "Draw PN + equal heights (6 : 5)" },
            highlightId: "h-rs-22q17-1",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "P", b: "N", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "rs-22q17-2",
        title: {
          "zh-HK": "沿 $QR$ 通分統一三區比例尺 $18 : 15 : 44$",
          en: "Unify the 3-region ratio scale $18 : 15 : 44$ along $QR$",
        },
        formula: {
          "zh-HK": "QN : NR = 3 : 4（×3 令 △PQN = 33 份）⟹ Area(△MNQ) : Area(△MNP) : Area(△PNR) = 18 : 15 : 44；Area(MNRP) = Area(△MNP) + Area(△PNR)",
          en: "QN : NR = 3 : 4 (×3 so △PQN = 33 parts) ⟹ Area(△MNQ) : Area(△MNP) : Area(△PNR) = 18 : 15 : 44; Area(MNRP) = Area(△MNP) + Area(△PNR)",
        },
        detail: {
          "zh-HK": "沿底邊 $QR$，$\\triangle PQN$ 與 $\\triangle PNR$ 共頂點 $P$（同高），面積比為 $QN : NR = 3 : 4$。將 $6 : 5$ 放大 $3$ 倍使 $\\triangle PQN = 33$ 份可被 $3$ 整除，即時統一無量綱面積比例尺 $\\mathrm{Area}(\\triangle MNQ) : \\mathrm{Area}(\\triangle MNP) : \\mathrm{Area}(\\triangle PNR) = 18 : 15 : 44$，且 $\\mathrm{Area}(MNRP) = \\mathrm{Area}(\\triangle MNP) + \\mathrm{Area}(\\triangle PNR)$。",
          en: "Along base $QR$, $\\triangle PQN$ and $\\triangle PNR$ share vertex $P$ (equal height), so their area ratio is $QN : NR = 3 : 4$. Scaling $6 : 5$ by $3$ makes $\\triangle PQN = 33$ parts (divisible by $3$), yielding the unified ratio scale $\\mathrm{Area}(\\triangle MNQ) : \\mathrm{Area}(\\triangle MNP) : \\mathrm{Area}(\\triangle PNR) = 18 : 15 : 44$, with $\\mathrm{Area}(MNRP) = \\mathrm{Area}(\\triangle MNP) + \\mathrm{Area}(\\triangle PNR)$.",
        },
        figureAction: {
          "zh-HK": "沿 $QR$ 對比 $3 : 4$，標出三塊三角形的份數比例 $18$ 份、$15$ 份、$44$ 份",
          en: "Compare $3 : 4$ along $QR$ and mark dimensionless ratio parts $18$, $15$, and $44$ on the three triangles",
        },
        highlightId: "h-rs-22q17-2",
        calloutLabel: { "zh-HK": "同高通分・3:4", en: "Equal heights · 3:4" },
        reasonChips: [
          {
            id: "rc-22q17-rs2",
            label: { "zh-HK": "沿 QR 同高通分 (18 : 15 : 44)", en: "Equal heights along QR (18 : 15 : 44)" },
            highlightId: "h-rs-22q17-2",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助線 $PN$，按比例 $6:5$ 設 $\\triangle MNQ = 18m$、$\\triangle MNP = 15m$", en: "Draw $PN$; mark $\\triangle MNQ = 18m$ & $\\triangle MNP = 15m$" },
        latex: [
          "\\text{連 } PN \\text{，設 } \\mathrm{Area}(\\triangle MNQ) = 18m\\text{ cm}^2",
          "\\dfrac{\\mathrm{Area}(\\triangle MNP)}{\\mathrm{Area}(\\triangle MNQ)} = \\dfrac{PM}{MQ} = \\dfrac{5}{6} \\implies \\mathrm{Area}(\\triangle MNP) = 15m\\text{ cm}^2",
          "\\therefore \\mathrm{Area}(\\triangle PNQ) = 18m + 15m = 33m\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "沿已建立的比例尺，設 $\\triangle MNQ = 18m$；因 $\\triangle MNP$ 與 $\\triangle MNQ$ 共頂點 $N$ 同高（底比 $6:5$），故 $\\triangle MNP = 15m$，合計 $\\triangle PNQ = 33m$。",
          en: "Using the ratio scale, let $\\mathrm{Area}(\\triangle MNQ) = 18m$; sharing vertex $N$ ($6:5$) gives $\\mathrm{Area}(\\triangle MNP) = 15m$ and $\\mathrm{Area}(\\triangle PNQ) = 33m$.",
        },
        highlightId: "h-fwd-22q17-1",
        calloutLabel: { "zh-HK": "同高・底比 6:5", en: "Equal heights · 6:5" },
        reasonChips: [
          {
            id: "rc-22q17-f1",
            label: { "zh-HK": "標出 18m 與 15m（共高同頂點 N）", en: "Mark 18m & 15m (height N)" },
            highlightId: "h-fwd-22q17-1",
            derivedOverlay: {
              polygons: [
                { points: ["M", "N", "Q"], tone: "derived", strokeHidden: true, label: "18m" },
                { points: ["M", "N", "P"], tone: "secondary", strokeHidden: true, label: "15m", labelOffset: [-8, 12] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "沿底邊 $QR$ 用同高比求 $\\triangle PNR = 44m$", en: "Find $\\mathrm{Area}(\\triangle PNR) = 44m$ via $QN:NR = 3:4$" },
        latex: [
          "\\dfrac{\\mathrm{Area}(\\triangle PNQ)}{\\mathrm{Area}(\\triangle PNR)} = \\dfrac{QN}{NR} = \\dfrac{3}{4}",
          "\\mathrm{Area}(\\triangle PNR) = 33m \\times \\dfrac{4}{3} = 44m\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "$\\triangle PNQ$ 與 $\\triangle PNR$ 共頂點 $P$ 同高，面積比等於底邊比 $QN : NR = 3 : 4$，由 $\\triangle PNQ = 33m$ 直接算得右側 $\\triangle PNR = 44m$。",
          en: "$\\triangle PNQ$ and $\\triangle PNR$ share vertex $P$, so $\\mathrm{Area}(\\triangle PNR) = 33m \\times \\frac{4}{3} = 44m\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-22q17-2",
        calloutLabel: { "zh-HK": "同高・底比 3:4", en: "Equal heights · 3:4" },
        reasonChips: [
          {
            id: "rc-22q17-f2",
            label: { "zh-HK": "沿 QR 標出 △PNR = 44m", en: "Mark △PNR = 44m" },
            highlightId: "h-fwd-22q17-2",
            derivedOverlay: {
              polygons: [
                { points: ["P", "N", "R"], tone: "derived", strokeHidden: true, label: "44m", labelOffset: [22, 46] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "合併 $15m + 44m = 59$ 解出單位量 $m = 1$", en: "Combine $15m + 44m = 59$ to solve $m = 1$" },
        latex: [
          "\\mathrm{Area}(MNRP) = \\mathrm{Area}(\\triangle MNP) + \\mathrm{Area}(\\triangle PNR)",
          "15m + 44m = 59 \\implies 59m = 59 \\implies m = 1",
        ],
        explanation: {
          "zh-HK": "把四邊形 $MNRP$ 內兩塊面積 $15m$ 與 $44m$ 合併，得 $59m = 59$，立即解出單位量 $m = 1$。",
          en: "Combining the two parts inside $MNRP$ gives $15m + 44m = 59m = 59$, yielding $m = 1$.",
        },
        highlightId: "h-fwd-22q17-3",
        calloutLabel: { "zh-HK": "合併求單位量", en: "Combine to solve unit" },
        reasonChips: [
          {
            id: "rc-22q17-f3",
            label: { "zh-HK": "解出 m = 1", en: "Solve m = 1" },
            highlightId: "h-fwd-22q17-3",
            derivedOverlay: {
              polygons: [
                { points: ["M", "N", "R", "P"], tone: "derived", strokeHidden: true, label: "59m = 59", labelOffset: [8, -22] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "代回算出目標 $\\mathrm{Area}(\\triangle MNQ) = 18\\text{ cm}^2$", en: "Substitute to conclude $\\mathrm{Area}(\\triangle MNQ) = 18\\text{ cm}^2$" },
        latex: "\\mathrm{Area}(\\triangle MNQ) = 18m = 18 \\times 1 = 18\\text{ cm}^2 \\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "把 $m = 1$ 代入第 1 步設好的 $18m$，即得目標面積 $\\mathrm{Area}(\\triangle MNQ) = 18\\text{ cm}^2$（選 B）。",
          en: "Substituting $m = 1$ into $18m$ gives $\\mathrm{Area}(\\triangle MNQ) = 18\\text{ cm}^2$ (Option B).",
        },
        highlightId: "h-fwd-22q17-4",
        calloutLabel: { "zh-HK": "代入求目標面積", en: "Substitute for target area" },
        reasonChips: [
          {
            id: "rc-22q17-f4",
            label: { "zh-HK": "代入 18m 得 18 cm²", en: "18m = 18 cm²" },
            highlightId: "h-fwd-22q17-4",
            derivedOverlay: {
              polygons: [
                { points: ["M", "N", "Q"], tone: "target", strokeHidden: true, label: "18 cm²" },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "雙邊分點比例面積題有兩種超快思考法：(1) 分割設整數份法：連 $PN$ 令目標與相鄰區變 $18m, 15m, 44m$，零分數心算得出 $59m=59$；(2) 共角夾邊法（進階驗算）：$\\frac{\\triangle MNQ}{\\triangle PQR} = \\frac{6}{11} \\times \\frac{3}{7} = \\frac{18}{77}$，餘下 $59$ 份等於 $59\\text{ cm}^2$！",
      en: "Two clean ways to check area splitting: (1) draw $PN$ and scale ratios to integers $18m, 15m, 44m$; (2) quick ratio check $\\frac{\\triangle MNQ}{\\triangle PQR} = \\frac{6}{11}\\cdot\\frac{3}{7} = \\frac{18}{77}$, leaving $77 - 18 = 59$ parts for $59\\text{ cm}^2$!",
    },
    commonTrap: {
      "zh-HK": "誤以為 $MN \\parallel PR$ 而直接拿邊比平方當成面積比（如拿 $(6/11)^2$），卻沒檢查 $\\frac{6}{11} \\neq \\frac{3}{7}$ 兩邊根本不成平行！",
      en: "Assuming $MN \\parallel PR$ and squaring lengths—check ratios first: $\\frac{6}{11} \\neq \\frac{3}{7}$, so $MN$ is NOT parallel to $PR$!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "粗心把 $3 \\times 6$ 算錯成 $17$ 或對分數約簡出錯。", en: "Arithmetic slip near $18$ ($17\\text{ cm}^2$)." },
        check: { "zh-HK": "整除配比 $6 \\times 3 = 18$ 份，總和 $18+59=77$，答案是 $18\\text{ cm}^2$。", en: "Check $6 \\times 3 = 18$ parts, $77 - 18 = 59$, giving $18\\text{ cm}^2$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$18\\text{ cm}^2$。", en: "Correct: $18\\text{ cm}^2$." },
        check: { "zh-HK": "$\\triangle MNQ=18,\\ \\triangle MNP=15 \\implies 15:18=5:6$；$\\triangle PNQ=33,\\ \\triangle PNR=44 \\implies 33:44=3:4$，且 $15+44=59$。", en: "Ratios $15:18=5:6$, $33:44=3:4$, and $15+44=59$ all check out." },
      },
      {
        choice: "C",
        why: { "zh-HK": "計算全圖面積比時分母加錯得 $19\\text{ cm}^2$。", en: "Miscomputes combined fraction ($19\\text{ cm}^2$)." },
        check: { "zh-HK": "驗算共頂點比：$15m + 44m = 59m = 59 \\implies 18m = 18\\text{ cm}^2$。", en: "Since $15m + 44m = 59m = 59$, $18m = 18\\text{ cm}^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "只抓約數或錯把 $5:6$ 取整為 $20\\text{ cm}^2$。", en: "Rounds ratio inaccurately ($20\\text{ cm}^2$)." },
        check: { "zh-HK": "若 $\\triangle MNQ=20$ 則全圖比例會不符 $3:4$ 條件，精確值為 $18\\text{ cm}^2$。", en: "Exact value is $18\\text{ cm}^2$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\mathrm{Area}(\\triangle MNQ)$", en: "Target: $\\mathrm{Area}(\\triangle MNQ)$" },
        polygons: [{ points: ["M", "N", "Q"], tone: "target", label: "?" }],
      },
      "h-given-pmmq": {
        id: "h-given-pmmq",
        caption: { "zh-HK": "題幹直接資料：$PM : MQ = 5 : 6$", en: "Direct stem data: $PM : MQ = 5 : 6$" },
        segments: [
          { a: "P", b: "M", tone: "primary", label: "5", labelOffset: [-14, 0] },
          { a: "M", b: "Q", tone: "primary", label: "6", labelOffset: [-14, 2] },
        ],
      },
      "h-given-qnnr": {
        id: "h-given-qnnr",
        caption: { "zh-HK": "題幹直接資料：$QN : NR = 3 : 4$", en: "Direct stem data: $QN : NR = 3 : 4$" },
        segments: [
          { a: "Q", b: "N", tone: "primary", label: "3", labelOffset: [0, 16] },
          { a: "N", b: "R", tone: "primary", label: "4", labelOffset: [0, 16] },
        ],
      },
      "h-given-mnrp": {
        id: "h-given-mnrp",
        caption: { "zh-HK": "題幹直接資料：四邊形 $MNRP = 59\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(MNRP) = 59\\text{ cm}^2$" },
        polygons: [{ points: ["M", "N", "R", "P"], tone: "primary", label: "59 cm²", labelOffset: [8, -22] }],
      },
      "h-t-split-pn": {
        id: "h-t-split-pn",
        caption: { "zh-HK": "連輔助線 $PN$，將四邊形拆成 $\\triangle MNP$ 與 $\\triangle PNR$", en: "Draw $PN$ to split $MNRP$ into $\\triangle MNP$ and $\\triangle PNR$" },
        polygons: [
          { points: ["M", "N", "P"], tone: "derived" },
          { points: ["P", "N", "R"], tone: "secondary", dashed: true },
        ],
        segments: [{ a: "P", b: "N", tone: "auxiliary", dashed: true, label: "連 PN" }],
      },
      "h-t-ratio-pq": {
        id: "h-t-ratio-pq",
        caption: { "zh-HK": "共頂點 $N$ 同高：$\\triangle MNP : \\triangle MNQ = 5 : 6$", en: "Equal height from $N$: $\\triangle MNP : \\triangle MNQ = 5 : 6$" },
        polygons: [
          { points: ["M", "N", "P"], tone: "secondary", label: "5 份", labelOffset: [-8, 12] },
          { points: ["M", "N", "Q"], tone: "derived", label: "6 份" },
        ],
        segments: [
          { a: "P", b: "M", tone: "secondary", label: "5", labelOffset: [-14, 0] },
          { a: "M", b: "Q", tone: "derived", label: "6", labelOffset: [-14, 2] },
        ],
      },
      "h-t-ratio-qr": {
        id: "h-t-ratio-qr",
        caption: { "zh-HK": "共頂點 $P$ 同高按 $3:4$ 通分標份：$18m, 15m, 44m$", en: "Common units along $QR$ ($3:4$): mark $18m, 15m, 44m$" },
        polygons: [
          { points: ["M", "N", "Q"], tone: "derived", label: "18m" },
          { points: ["M", "N", "P"], tone: "secondary", label: "15m", labelOffset: [-8, 12] },
          { points: ["P", "N", "R"], tone: "derived", label: "44m", labelOffset: [22, 46] },
        ],
        segments: [
          { a: "Q", b: "N", tone: "secondary", label: "3", labelOffset: [0, 16] },
          { a: "N", b: "R", tone: "derived", label: "4", labelOffset: [0, 16] },
        ],
      },
      "h-b-22q17-l0": {
        id: "h-b-22q17-l0",
        caption: { "zh-HK": "連 $PN$ 後，$MNRP = \\triangle MNP + \\triangle PNR = 59\\text{ cm}^2$", en: "Draw $PN$: $MNRP = \\triangle MNP + \\triangle PNR = 59\\text{ cm}^2$" },
        polygons: [
          { points: ["M", "N", "P"], tone: "derived" },
          { points: ["P", "N", "R"], tone: "derived", dashed: true },
          { points: ["M", "N", "Q"], tone: "target", fillHidden: true, label: "?" },
        ],
        segments: [{ a: "P", b: "N", tone: "auxiliary", dashed: true, label: "連 PN" }],
      },
      "h-b-22q17-l1": {
        id: "h-b-22q17-l1",
        caption: { "zh-HK": "放大 $3$ 倍通分：標記 $\\triangle MNQ = 18m$、$\\triangle MNP = 15m$", en: "Scale $6:5$ to integers: $18m$ and $15m$" },
        polygons: [
          { points: ["M", "N", "Q"], tone: "derived", label: "18m" },
          { points: ["M", "N", "P"], tone: "secondary", label: "15m", labelOffset: [-8, 12] },
        ],
      },
      "h-rs-22q17-1": {
        id: "h-rs-22q17-1",
        caption: {
          "zh-HK": "連對角線 $PN$：沿 $PQ$ 得 $MQ : MP = 6 : 5$，$\\triangle MNQ : \\triangle MNP = 6 : 5$",
          en: "Draw $PN$: along $PQ$, $MQ : MP = 6 : 5$ gives $\\triangle MNQ : \\triangle MNP = 6 : 5$",
        },
        polygons: [
          { points: ["M", "N", "Q"], tone: "primary", label: "6 份" },
          { points: ["M", "N", "P"], tone: "secondary", label: "5 份", labelOffset: [-8, 12] },
        ],
        segments: [
          { a: "P", b: "N", tone: "auxiliary", dashed: true, label: "連 PN" },
          { a: "M", b: "Q", tone: "primary", label: "6", labelOffset: [-14, 2] },
          { a: "P", b: "M", tone: "secondary", label: "5", labelOffset: [-14, 0] },
        ],
      },
      "h-rs-22q17-2": {
        id: "h-rs-22q17-2",
        caption: {
          "zh-HK": "沿 $QR$（$3 : 4$）通分統一三區比例尺：$18 : 15 : 44$",
          en: "Unify the 3-region ratio scale along $QR$ ($3 : 4$): $18 : 15 : 44$",
        },
        polygons: [
          { points: ["M", "N", "Q"], tone: "primary", label: "18 份" },
          { points: ["M", "N", "P"], tone: "secondary", label: "15 份", labelOffset: [-8, 12] },
          { points: ["P", "N", "R"], tone: "secondary", dashed: true, label: "44 份", labelOffset: [22, 46] },
        ],
        segments: [
          { a: "P", b: "N", tone: "auxiliary", dashed: true },
          { a: "Q", b: "N", tone: "primary", label: "3", labelOffset: [0, 16] },
          { a: "N", b: "R", tone: "secondary", label: "4", labelOffset: [0, 16] },
        ],
      },
      "h-fwd-22q17-1": {
        id: "h-fwd-22q17-1",
        caption: { "zh-HK": "連 $PN$，由同高比 $6:5$ 標出 $18m$ 與 $15m$（共 $33m$）", en: "Draw $PN$: mark $18m$ and $15m$ ($33m$ total)" },
        polygons: [
          { points: ["M", "N", "Q"], tone: "derived", label: "18m" },
          { points: ["M", "N", "P"], tone: "secondary", label: "15m", labelOffset: [-8, 12] },
        ],
      },
      "h-fwd-22q17-2": {
        id: "h-fwd-22q17-2",
        caption: { "zh-HK": "沿 $QR$ 同高比 $3:4$ 得 $\\triangle PNR = 44m$", en: "Equal height along $QR$: $\\triangle PNR = 44m$" },
        polygons: [
          { points: ["P", "N", "Q"], tone: "secondary", dashed: true },
          { points: ["P", "N", "R"], tone: "derived", label: "44m", labelOffset: [22, 46] },
        ],
      },
      "h-fwd-22q17-3": {
        id: "h-fwd-22q17-3",
        caption: { "zh-HK": "四邊形 $15m + 44m = 59m = 59 \\implies m = 1$", en: "$15m + 44m = 59m = 59 \\implies m = 1$" },
        polygons: [
          { points: ["M", "N", "R", "P"], tone: "derived", label: "59m = 59", labelOffset: [8, -22] },
        ],
      },
      "h-fwd-22q17-4": {
        id: "h-fwd-22q17-4",
        caption: { "zh-HK": "$\\mathrm{Area}(\\triangle MNQ) = 18m = 18\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle MNQ) = 18\\text{ cm}^2$" },
        polygons: [
          { points: ["M", "N", "Q"], tone: "target", label: "18 cm²" },
        ],
      },
    },
  },
  {
    id: "dse-2022-p2-q19",
    questionId: "dse-2022-p2-q19",
    wave: 3,
    topicIds: ["jr-19"],
    badge: {
      "zh-HK": "Wave 3 · 等邊三角形與 SAS 全等搬角（Section A）",
      en: "Wave 3 · Equilateral △ & SAS Congruence (Section A)",
    },
    title: {
      "zh-HK": "2022 P2 Q19 · 不用畫線直接全等：$\\triangle ABD \\cong \\triangle CAE$ (SAS) 搬來 $22^{\\circ}$ 再用外角",
      en: "2022 P2 Q19 · No Extra Lines Needed: △ABD ≅ △CAE (SAS) + Exterior Angle",
    },
    topicTag: {
      "zh-HK": "jr-19 全等三角形 · 等邊三角形性質與三角形外角",
      en: "jr-19 Triangles & Congruence · Equilateral △ & SAS",
    },
    summary: {
      "zh-HK":
        "不必添任何輔助線！先從等邊 $\\triangle ABC$ 每隻內角 $60^{\\circ}$ 得出 $\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$。接著在題幹「$AD = CE$」與等邊「$AB = CA$」、夾角「$\\angle BAD = \\angle ACE = 60^{\\circ}$」湊齊 SAS 條件證出 $\\triangle ABD \\cong \\triangle CAE$，將 $22^{\\circ}$ 搬到 $\\angle CAE$，最後由 $\\triangle ACE$ 外角 $60^{\\circ} + 22^{\\circ} = 82^{\\circ}$ 完題。",
      en: "No construction lines needed! Equilateral $\\triangle ABC$ gives $60^{\\circ}$ corners, so $\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$. Using $AB = CA$, $\\angle BAD = \\angle ACE = 60^{\\circ}$, and $AD = CE$ proves $\\triangle ABD \\cong \\triangle CAE$ (SAS), moving $22^{\\circ}$ to $\\angle CAE$. Finally exterior angle of $\\triangle ACE$ gives $\\angle AEB = 60^{\\circ} + 22^{\\circ} = 82^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABC$ 是一個等邊三角形", en: "$ABC$ is an equilateral triangle" },
        translationId: "t-equilateral",
      },
      { text: { "zh-HK": "。令 $D$ 及 $E$ 分別是位於 $AC$ 及 $BC$ 上的點，使得 ", en: ". Let $D$ and $E$ be points lying on $AC$ and $BC$ respectively such that " } },
      {
        text: { "zh-HK": "$AD=CE$", en: "$AD=CE$" },
        translationId: "t-sas",
      },
      { text: { "zh-HK": "。若 $\\angle CBD=38^{\\circ}$，則 ", en: ". If $\\angle CBD=38^{\\circ}$, then " } },
      {
        text: { "zh-HK": "$\\angle AEB=$", en: "$\\angle AEB=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q19-22-equil",
        kind: "equal",
        kindLabel: { "zh-HK": "等邊性質", en: "Equilateral" },
        stemFact: { "zh-HK": "$\\triangle ABC$ 為等邊三角形", en: "$\\triangle ABC$ is equilateral" },
        markNote: {
          "zh-HK": "在三條大邊 $AB, BC, CA$ 標出藍色雙短線記號（三邊相等、三內角 $60^{\\circ}$）",
          en: "Mark double ticks on sides $AB, BC, CA$",
        },
        highlightId: "h-given-equil",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", tickCount: 2, strokeHidden: true },
            { a: "B", b: "C", tone: "primary", tickCount: 2, strokeHidden: true },
            { a: "C", b: "A", tone: "primary", tickCount: 2, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q19-22-adce",
        kind: "equal",
        kindLabel: { "zh-HK": "等邊記號", en: "Equal segments" },
        stemFact: { "zh-HK": "$AD = CE$", en: "$AD = CE$" },
        markNote: {
          "zh-HK": "在線段 $AD$ 與 $CE$ 上標藍色單短線（等長）",
          en: "Mark equal single ticks on $AD$ and $CE$",
        },
        highlightId: "h-given-adce",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "C", b: "E", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q19-22-cbd",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle CBD = 38^{\\circ}$", en: "$\\angle CBD = 38^{\\circ}$" },
        markNote: {
          "zh-HK": "在左下頂點 $B$（$BC$ 與 $BD$ 之間）標出藍色角扇與 $38^{\\circ}$",
          en: "Mark blue angle wedge and $38^{\\circ}$ at $B$",
        },
        highlightId: "h-given-cbd",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "C", arm2: "D", tone: "primary", radius: 36, label: "38°", labelOffset: [8, 2] },
          ],
        },
      },
      {
        id: "dm-q19-22-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle AEB$", en: "Find $\\angle AEB$" },
        markNote: {
          "zh-HK": "在底邊分點 $E$ 左側標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at point $E$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "A", arm2: "B", tone: "target", radius: 28, label: "?", labelOffset: [-6, -2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-equilateral",
        cue: {
          "zh-HK": "$\\triangle ABC$ 是等邊三角形（配 $\\angle CBD = 38^{\\circ}$）",
          en: "$\\triangle ABC$ is equilateral (with $\\angle CBD = 38^{\\circ}$)",
        },
        translation: {
          "zh-HK": "「等邊三角形」一次附贈兩個關鍵條件：第一，三條大邊 $AB = BC = CA$ 全部相等；第二，三隻大角同為 $60^{\\circ}$！所以頂點 $B$ 上方的另一隻角立刻可表出：$\\angle ABD = 60^{\\circ} - \\angle CBD$！",
          en: "「Equilateral」unlocks two huge facts: all three sides $AB = BC = CA$ are equal, and every corner is $60^{\\circ}$! So immediately $\\angle ABD = 60^{\\circ} - \\angle CBD$!",
        },
        figureAction: {
          "zh-HK": "用等邊內角 $60^{\\circ}$ 減去已知 $\\angle CBD$，鎖定上方角 $\\angle ABD$",
          en: "Subtract given $\\angle CBD$ from equilateral $60^{\\circ}$ to express $\\angle ABD$",
        },
        highlightId: "h-t-equil-22",
        reasonChips: [
          {
            id: "rc-22q19-t1",
            label: { "zh-HK": "等邊 △ 性質 (∠ABD = 60° − ∠CBD)", en: "Equilateral △ (∠ABD = 60° − ∠CBD)" },
            highlightId: "h-t-equil-22",
          },
        ],
      },
      {
        id: "t-sas",
        cue: {
          "zh-HK": "$AD = CE$（放進雙重疊三角形 $\\triangle ABD$ 與 $\\triangle CAE$）",
          en: "$AD = CE$ (pairing overlapping triangles $\\triangle ABD$ and $\\triangle CAE$)",
        },
        translation: {
          "zh-HK": "「等邊＋兩截等長邊 $AD = CE$」幾乎固定要考全等三角形！仔細比對 $\\triangle ABD$ 與 $\\triangle CAE$：$AB = CA$（S）、夾角 $\\angle BAD = \\angle ACE = 60^{\\circ}$（A）、$AD = CE$（S），完美滿足 SAS 全等！全等後就把對應角 $\\angle ABD$ 送到 $\\angle CAE$！",
          en: "Equilateral side + $AD = CE$ screams SAS congruence! Comparing $\\triangle ABD$ and $\\triangle CAE$: $AB = CA$ (S), $\\angle BAD = \\angle ACE = 60^{\\circ}$ (A), and $AD = CE$ (S) give $\\triangle ABD \\cong \\triangle CAE$, equating $\\angle CAE = \\angle ABD$!",
        },
        figureAction: {
          "zh-HK": "比對疊在一起的兩隻全等三角形 $\\triangle ABD \\cong \\triangle CAE$（SAS），再看外角搬家",
          en: "Compare $\\triangle ABD \\cong \\triangle CAE$ (SAS) and track $\\angle CAE = \\angle ABD$",
        },
        highlightId: "h-t-sas-cong",
        reasonChips: [
          {
            id: "rc-22q19-t2a",
            label: { "zh-HK": "△ABD ≅ △CAE (SAS)", en: "△ABD ≅ △CAE (SAS)" },
            highlightId: "h-t-sas-cong",
          },
          {
            id: "rc-22q19-t2b",
            label: { "zh-HK": "△ACE 外角 (∠AEB = ∠ACE + ∠CAE)", en: "ext. ∠ of △ACE (∠AEB = ∠ACE + ∠CAE)" },
            highlightId: "h-t-ext-ace",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "22q19-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：在 $\\triangle ACE$ 中用外角關係表出 $\\angle AEB$", en: "Goal: express $\\angle AEB$ as exterior angle of $\\triangle ACE$" },
        questionPrompt: {
          "zh-HK": "所求角 $\\angle AEB$ 夾在底邊 $BC$ 與線段 $AE$ 之間——沿直線 $B-E-C$ 看右邊的 $\\triangle ACE$，已知底角 $\\angle ACE = 60^{\\circ}$，只要再找到哪一隻角就能一加即成？",
          en: "Along straight line $B-E-C$, target $\\angle AEB$ is the exterior angle of $\\triangle ACE$, where $\\angle ACE = 60^{\\circ}$ is already known. Which angle at $A$ completes it?",
        },
        move: {
          "zh-HK": "由 $\\triangle ACE$ 的外角得 $\\angle AEB = \\angle ACE + \\angle CAE = 60^{\\circ} + \\angle CAE$！所以目標立刻簡化成「在頂點 $A$ 右側求 $\\angle CAE$」！",
          en: "Exterior angle of $\\triangle ACE$ gives $\\angle AEB = 60^{\\circ} + \\angle CAE$, turning our goal into finding $\\angle CAE$!",
        },
        needsLabel: {
          "zh-HK": "只需要找一隻與 $\\triangle CAE$ 全等的三角形，把另一邊的角度搬給 $\\angle CAE$",
          en: "Pair $\\triangle CAE$ with a congruent triangle to find $\\angle CAE$",
        },
        reasoning: {
          from: { "zh-HK": "△ACE 中 ∠ACE = 60° 及對應角 ∠CAE", en: "In △ACE: ∠ACE = 60° and interior angle ∠CAE" },
          theorem: { "zh-HK": "三角形外角 (ext. ∠ of △)", en: "ext. ∠ of △" },
          to: { "zh-HK": "∠AEB = 60° + ∠CAE", en: "∠AEB = 60° + ∠CAE" },
        },
        highlightId: "h-t-ext-ace",
        reasonChips: [
          {
            id: "rc-22q19-l0",
            label: { "zh-HK": "△ACE 外角 (∠AEB = 60° + ∠CAE)", en: "ext. ∠ of △ACE" },
            highlightId: "h-t-ext-ace",
          },
        ],
      },
      {
        id: "22q19-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "全等配對：由 $\\triangle ABD \\cong \\triangle CAE$（SAS）搬來 $\\angle CAE = \\angle ABD$", en: "Pair $\\triangle ABD \\cong \\triangle CAE$ (SAS): get $\\angle CAE = \\angle ABD$" },
        questionPrompt: {
          "zh-HK": "圖中哪一個三角形既有 $60^{\\circ}$ 內角，又同時帶着等邊邊長與題幹給的 $AD$（等於 $CE$）？",
          en: "Which other triangle in the diagram shares an equilateral side, a $60^{\\circ}$ corner, and segment $AD$ ($= CE$)?",
        },
        move: {
          "zh-HK": "正是左半邊的 $\\triangle ABD$！因為 $AB = CA$、$\\angle BAD = \\angle ACE = 60^{\\circ}$、$AD = CE$，由 SAS 必有 $\\triangle ABD \\cong \\triangle CAE$，對應角直接得 $\\angle CAE = \\angle ABD$！",
          en: "Look at $\\triangle ABD$: $AB = CA$, $\\angle BAD = \\angle ACE = 60^{\\circ}$, and $AD = CE$ prove $\\triangle ABD \\cong \\triangle CAE$ (SAS), giving corresponding angles $\\angle CAE = \\angle ABD$!",
        },
        needsLabel: {
          "zh-HK": "回到頂點 $B$ 鎖定 $\\angle ABD$ 即大功告成",
          en: "Now express $\\angle ABD$ at bottom-left corner $B$",
        },
        reasoning: {
          from: { "zh-HK": "AB = CA、∠BAD = ∠ACE = 60° 及已知 AD = CE", en: "AB = CA, ∠BAD = ∠ACE = 60° & given AD = CE" },
          theorem: { "zh-HK": "全等三角形 (SAS) 及對應角 (corr. ∠s, ≅ △s)", en: "Congruent △s (SAS) & corr. ∠s, ≅ △s" },
          to: { "zh-HK": "△ABD ≅ △CAE ⇒ ∠CAE = ∠ABD", en: "△ABD ≅ △CAE ⇒ ∠CAE = ∠ABD" },
        },
        highlightId: "h-t-sas-cong",
        reasonChips: [
          {
            id: "rc-22q19-l1",
            label: { "zh-HK": "SAS 全等 (∠CAE = ∠ABD)", en: "SAS congruence (∠CAE = ∠ABD)" },
            highlightId: "h-t-sas-cong",
          },
        ],
      },
      {
        id: "22q19-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "等邊扣減：由 $\\angle ABC = 60^{\\circ}$ 與 $\\angle CBD = 38^{\\circ}$ 鎖定 $\\angle ABD$ 收口", en: "Close chain: express $\\angle ABD = 60^{\\circ} - \\angle CBD$ from givens" },
        questionPrompt: {
          "zh-HK": "已知 $\\triangle ABC$ 是等邊三角形且 $\\angle CBD = 38^{\\circ}$，怎樣表出 $\\angle ABD$ 並接通全題推理鏈？",
          en: "Given equilateral $\\triangle ABC$ and $\\angle CBD = 38^{\\circ}$, how do we express $\\angle ABD$ to close the reasoning chain?",
        },
        move: {
          "zh-HK": "由等邊三角形內角 $\\angle ABC = 60^{\\circ}$ 減去已知 $\\angle CBD$，直接表出 $\\angle ABD = 60^{\\circ} - \\angle CBD$，接通全題起點！",
          en: "Equilateral corner $\\angle ABC = 60^{\\circ}$ minus given $\\angle CBD$ directly expresses $\\angle ABD = 60^{\\circ} - \\angle CBD$, closing the chain at the givens!",
        },
        reasoning: {
          from: { "zh-HK": "等邊 △ABC 內角 ∠ABC = 60° 與已知 ∠CBD = 38°", en: "Equilateral corner ∠ABC = 60° & given ∠CBD = 38°" },
          theorem: { "zh-HK": "等邊三角形性質 + 相鄰角相減 (prop. of equil. △)", en: "Prop. of equil. △ + angle splitting at B" },
          to: { "zh-HK": "∠ABD = 60° − ∠CBD", en: "∠ABD = 60° − ∠CBD" },
        },
        highlightId: "h-t-equil-22",
        reasonChips: [
          {
            id: "rc-22q19-l2",
            label: { "zh-HK": "等邊內角 (∠ABD = 60° − ∠CBD)", en: "Equilateral corner (∠ABD = 60° − ∠CBD)" },
            highlightId: "h-t-equil-22",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由等邊 $\\triangle ABC$ 性質求 $\\angle ABD$", en: "Find $\\angle ABD = 22^{\\circ}$ from equilateral $\\triangle ABC$" },
        latex: [
          "\\angle ABC = \\angle BAD = \\angle ACE = 60^{\\circ} \\quad (\\text{等邊 }\\triangle\\text{ 性質})",
          "\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}",
        ],
        explanation: {
          "zh-HK": "因為 $\\triangle ABC$ 是等邊三角形，三個內角皆為 $60^{\\circ}$ 且 $AB = BC = CA$。把 $\\angle ABC = 60^{\\circ}$ 減去已知 $\\angle CBD = 38^{\\circ}$，立刻得 $\\angle ABD = 22^{\\circ}$。",
          en: "Since $\\triangle ABC$ is equilateral, all angles equal $60^{\\circ}$. Subtracting $\\angle CBD = 38^{\\circ}$ leaves $\\angle ABD = 22^{\\circ}$.",
        },
        highlightId: "h-fwd-22q19-1",
        reasonChips: [
          {
            id: "rc-22q19-f1",
            label: { "zh-HK": "等邊性質 (∠ABD = 22°)", en: "Equilateral (∠ABD = 22°)" },
            highlightId: "h-fwd-22q19-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 54, label: "22°", labelOffset: [4, -14] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由 SAS 證明 $\\triangle ABD \\cong \\triangle CAE$", en: "Prove $\\triangle ABD \\cong \\triangle CAE$ (SAS)" },
        latex: [
          "\\text{在 } \\triangle ABD \\text{ 及 } \\triangle CAE \\text{ 中：}",
          "AB = CA \\ (\\text{等邊 }\\triangle\\text{ 邊}),\\quad \\angle BAD = \\angle ACE = 60^{\\circ},\\quad AD = CE \\ (\\text{已知})",
          "\\therefore \\triangle ABD \\cong \\triangle CAE \\quad (\\text{SAS})",
        ],
        explanation: {
          "zh-HK": "兩組三角形各自具備等邊三角形的一條邊（$AB = CA$）、一隻 $60^{\\circ}$ 夾角與題設等長邊 $AD = CE$，滿足「兩邊及其夾角」（SAS）全等判定。",
          en: "$\\triangle ABD$ and $\\triangle CAE$ share $AB = CA$, included $60^{\\circ}$ angles, and $AD = CE$, satisfying SAS congruence.",
        },
        highlightId: "h-fwd-22q19-2",
        reasonChips: [
          {
            id: "rc-22q19-f2",
            label: { "zh-HK": "SAS 全等標記 (60° 夾角)", en: "SAS congruence (60°)" },
            highlightId: "h-fwd-22q19-2",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 22, label: "60°", labelOffset: [-14, 4] },
                { vertex: "C", arm1: "A", arm2: "E", tone: "derived", radius: 28, label: "60°", labelOffset: [-6, -2] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由全等三角形對應角得 $\\angle CAE = 22^{\\circ}$", en: "Transfer $\\angle CAE = \\angle ABD = 22^{\\circ}$" },
        latex: "\\angle CAE = \\angle ABD = 22^{\\circ} \\quad (\\text{全等 }\\triangle\\text{ 的對應角})",
        explanation: {
          "zh-HK": "由第 2 步的全等關係直接讀出對應位置相等：頂點 $A$ 右邊的 $\\angle CAE$ 正好等於左邊求出的 $\\angle ABD = 22^{\\circ}$。",
          en: "By corresponding angles of congruent triangles $\\triangle ABD \\cong \\triangle CAE$, $\\angle CAE = \\angle ABD = 22^{\\circ}$.",
        },
        highlightId: "h-fwd-22q19-3",
        reasonChips: [
          {
            id: "rc-22q19-f3",
            label: { "zh-HK": "全等對應角 (∠CAE = 22°)", en: "corr. ∠s (∠CAE = 22°)" },
            highlightId: "h-fwd-22q19-3",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "C", arm2: "E", tone: "derived", radius: 54, label: "22°", labelOffset: [12, 16] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle ACE$ 用三角形外角求出 $\\angle AEB = 82^{\\circ}$", en: "Exterior angle of $\\triangle ACE$ gives $\\angle AEB = 82^{\\circ}$" },
        latex: "\\angle AEB = \\angle ACE + \\angle CAE = 60^{\\circ} + 22^{\\circ} = 82^{\\circ} \\quad (\\text{選 D})",
        explanation: {
          "zh-HK": "在 $\\triangle ACE$ 中，沿直線 $B-E-C$ 的外角 $\\angle AEB$ 等於兩內對角 $\\angle ACE = 60^{\\circ}$ 與 $\\angle CAE = 22^{\\circ}$ 之和，得出 $82^{\\circ}$（選 D）。",
          en: "Along straight base $BEC$, exterior angle $\\angle AEB$ of $\\triangle ACE$ equals $\\angle ACE + \\angle CAE = 60^{\\circ} + 22^{\\circ} = 82^{\\circ}$ (Option D).",
        },
        highlightId: "h-fwd-22q19-4",
        reasonChips: [
          {
            id: "rc-22q19-f4",
            label: { "zh-HK": "△ACE 外角 (60° + 22° = 82°)", en: "ext. ∠ of △ACE (82°)" },
            highlightId: "h-fwd-22q19-4",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "A", arm2: "B", tone: "target", radius: 28, label: "82°", labelOffset: [-6, -2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "在等邊（或正方形）題型中，看到兩條在不同邊上截取「等長線段」的條件（如 $AD = CE$），立刻把兩組相應三角形框出來檢查 SAS 全等，對應角與交點夾角通常只差 $60^{\\circ}$（或 $90^{\\circ}$）！",
      en: "In equilateral triangles or squares with equal cut-off segments ($AD = CE$), immediately test the overlapping triangles for SAS congruence—the target intersection angle almost always comes straight from a $60^{\\circ}$ or $90^{\\circ}$ exterior-angle sum!",
    },
    commonTrap: {
      "zh-HK": "算錯 $\\angle AEB$ 與 $\\angle AEC = 98^{\\circ}$ 互補，或者全等後把 $\\angle CAE$ 配錯到補角 $180^{\\circ} - 60^{\\circ} - 38^{\\circ}$ 以外的角而誤選 C ($78^{\\circ}$)。",
      en: "Confusing $\\angle AEB$ ($82^{\\circ}$) with $60^{\\circ} + 18^{\\circ} = 78^{\\circ}$ (Option C) or mis-pairing the congruent vertices.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤用 $180^{\\circ} - 60^{\\circ} - 47^{\\circ}$ 等錯角運算得 $73^{\\circ}$。", en: "Incorrectly tracks angle at $E$ ($73^{\\circ}$)." },
        check: { "zh-HK": "由 SAS 全等得 $\\angle CAE = 22^{\\circ}$，再用 $\\triangle ACE$ 外角必得 $60^{\\circ}+22^{\\circ}=82^{\\circ}$。", en: "$\\angle CAE = 22^{\\circ} \\implies \\angle AEB = 60^{\\circ}+22^{\\circ} = 82^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "粗心算錯減法得 $75^{\\circ}$。", en: "Arithmetic slip ($75^{\\circ}$)." },
        check: { "zh-HK": "核對 $\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$，再加 $60^{\\circ}$ 為 $82^{\\circ}$。", en: "Check $60^{\\circ} - 38^{\\circ} = 22^{\\circ}$ and $60^{\\circ} + 22^{\\circ} = 82^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "錯看對角把 $38^{\\circ} + 40^{\\circ}$ 算成 $78^{\\circ}$。", en: "Miscomputes exterior angle ($78^{\\circ}$)." },
        check: { "zh-HK": "留意 $\\angle BDC = 180^{\\circ}-60^{\\circ}-38^{\\circ} = 82^{\\circ}$，而 $\\triangle ABD \\cong \\triangle CAE$ 直接令 $\\angle AEB = \\angle BDC = 82^{\\circ}$！", en: "Notice $\\triangle ABD \\cong \\triangle CAE$ implies $\\angle AEB = \\angle ADB$ supplement $= \\angle BDC = 82^{\\circ}$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$60^{\\circ} + 22^{\\circ} = 82^{\\circ}$。", en: "Correct: $60^{\\circ} + 22^{\\circ} = 82^{\\circ}$." },
        check: { "zh-HK": "兩隻全等三角形對應角皆給出 $\\angle BDC = \\angle AEB = 82^{\\circ}$。", en: "Both congruence and exterior angle confirm $82^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle AEB$", en: "Target: $\\angle AEB$" },
        segments: [
          { a: "E", b: "A", tone: "target" },
          { a: "E", b: "B", tone: "target" },
        ],
        angles: [{ vertex: "E", arm1: "A", arm2: "B", tone: "target", radius: 28, label: "?", labelOffset: [-6, -2] }],
      },
      "h-given-equil": {
        id: "h-given-equil",
        caption: { "zh-HK": "題幹直接資料：等邊 $\\triangle ABC$（$AB = BC = CA$，內角 $60^{\\circ}$）", en: "Direct stem data: equilateral $\\triangle ABC$" },
        polygons: [{ points: ["A", "B", "C"], tone: "primary" }],
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 2 },
          { a: "B", b: "C", tone: "primary", tickCount: 2 },
          { a: "C", b: "A", tone: "primary", tickCount: 2 },
        ],
      },
      "h-given-adce": {
        id: "h-given-adce",
        caption: { "zh-HK": "題幹直接資料：$AD = CE$", en: "Direct stem data: $AD = CE$" },
        segments: [
          { a: "A", b: "D", tone: "primary", tickCount: 1 },
          { a: "C", b: "E", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-cbd": {
        id: "h-given-cbd",
        caption: { "zh-HK": "題幹直接資料：$\\angle CBD = 38^{\\circ}$", en: "Direct stem data: $\\angle CBD = 38^{\\circ}$" },
        segments: [
          { a: "B", b: "C", tone: "primary" },
          { a: "B", b: "D", tone: "primary" },
        ],
        angles: [{ vertex: "B", arm1: "C", arm2: "D", tone: "primary", radius: 36, label: "38°", labelOffset: [8, 2] }],
      },
      "h-t-equil-22": {
        id: "h-t-equil-22",
        caption: { "zh-HK": "等邊角 $\\angle ABC = 60^{\\circ} \\implies \\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$", en: "$\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        angles: [
          { vertex: "B", arm1: "C", arm2: "D", tone: "secondary", radius: 36, label: "38°", labelOffset: [8, 2] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 54, label: "22°", labelOffset: [4, -14] },
        ],
      },
      "h-t-sas-cong": {
        id: "h-t-sas-cong",
        caption: { "zh-HK": "$\\triangle ABD \\cong \\triangle CAE$（SAS），故對應角 $\\angle CAE = \\angle ABD = 22^{\\circ}$", en: "$\\triangle ABD \\cong \\triangle CAE$ (SAS): $\\angle CAE = 22^{\\circ}$" },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary", dashed: true },
          { points: ["C", "A", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "D", tone: "derived", tickCount: 1 },
          { a: "C", b: "E", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 22, label: "60°", labelOffset: [-14, 4] },
          { vertex: "C", arm1: "A", arm2: "E", tone: "secondary", radius: 28, label: "60°", labelOffset: [-6, -2] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 54, label: "22°", labelOffset: [4, -14] },
          { vertex: "A", arm1: "C", arm2: "E", tone: "derived", radius: 54, label: "22°", labelOffset: [12, 16] },
        ],
      },
      "h-t-ext-ace": {
        id: "h-t-ext-ace",
        caption: { "zh-HK": "在 $\\triangle ACE$ 沿直線 $BEC$ 看外角：$\\angle AEB = 60^{\\circ} + \\angle CAE$", en: "In $\\triangle ACE$: exterior $\\angle AEB = 60^{\\circ} + \\angle CAE$" },
        polygons: [{ points: ["A", "C", "E"], tone: "derived" }],
        segments: [{ a: "E", b: "B", tone: "target" }],
        angles: [
          { vertex: "C", arm1: "A", arm2: "E", tone: "secondary", radius: 28, label: "60°", labelOffset: [-6, -2] },
          { vertex: "A", arm1: "C", arm2: "E", tone: "secondary", radius: 36, label: "∠CAE", labelOffset: [-6, 12] },
          { vertex: "E", arm1: "A", arm2: "B", tone: "target", radius: 28, label: "?", labelOffset: [-6, -2] },
        ],
      },
      "h-fwd-22q19-1": {
        id: "h-fwd-22q19-1",
        caption: { "zh-HK": "$\\angle ABD = 60^{\\circ} - 38^{\\circ} = 22^{\\circ}$", en: "$\\angle ABD = 22^{\\circ}$" },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary", dashed: true }],
        angles: [
          { vertex: "B", arm1: "C", arm2: "D", tone: "secondary", radius: 36, label: "38°", labelOffset: [8, 2] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 54, label: "22°", labelOffset: [4, -14] },
        ],
      },
      "h-fwd-22q19-2": {
        id: "h-fwd-22q19-2",
        caption: { "zh-HK": "$\\triangle ABD \\cong \\triangle CAE$（SAS，$60^{\\circ}$ 夾角與 $AD = CE$）", en: "$\\triangle ABD \\cong \\triangle CAE$ (SAS)" },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary" },
          { points: ["C", "A", "E"], tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 22, label: "60°", labelOffset: [-14, 4] },
          { vertex: "C", arm1: "A", arm2: "E", tone: "derived", radius: 28, label: "60°", labelOffset: [-6, -2] },
        ],
      },
      "h-fwd-22q19-3": {
        id: "h-fwd-22q19-3",
        caption: { "zh-HK": "全等對應角：$\\angle CAE = \\angle ABD = 22^{\\circ}$", en: "Corresponding angles: $\\angle CAE = 22^{\\circ}$" },
        polygons: [{ points: ["C", "A", "E"], tone: "derived" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 54, label: "22°", labelOffset: [4, -14] },
          { vertex: "A", arm1: "C", arm2: "E", tone: "derived", radius: 54, label: "22°", labelOffset: [12, 16] },
        ],
      },
      "h-fwd-22q19-4": {
        id: "h-fwd-22q19-4",
        caption: { "zh-HK": "$\\triangle ACE$ 外角：$60^{\\circ} + 22^{\\circ} = 82^{\\circ}$", en: "Exterior angle of $\\triangle ACE$: $82^{\\circ}$" },
        polygons: [{ points: ["A", "C", "E"], tone: "derived" }],
        segments: [{ a: "E", b: "B", tone: "target" }],
        angles: [
          { vertex: "C", arm1: "A", arm2: "E", tone: "secondary", radius: 28, label: "60°", labelOffset: [-6, -2] },
          { vertex: "A", arm1: "C", arm2: "E", tone: "secondary", radius: 54, label: "22°", labelOffset: [12, 16] },
          { vertex: "E", arm1: "A", arm2: "B", tone: "target", radius: 28, label: "82°", labelOffset: [-6, -2] },
        ],
      },
    },
  },
];
