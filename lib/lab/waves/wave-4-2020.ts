import type { LabPrototype } from "../types";

export const WAVE_4_2020: LabPrototype[] = [
  {
    id: "dse-2020-p2-q39",
    questionId: "dse-2020-p2-q39",
    wave: 4,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 4 · 雙圓公切線與雙次交錯弓形（Section B）",
      en: "Wave 4 · Common Tangent & Twin Circles (Section B)",
    },
    title: {
      "zh-HK": "2020 P2 Q39 · 連輔助弦 $CE$ 串起兩圓：連用兩次「交錯弓形的圓周角」",
      en: "2020 P2 Q39 · Join Chord CE to Bridge Two Circles via Twin Alternate Segment Angles",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 切線與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · Tangents & Alternate Segment Angles",
    },
    summary: {
      "zh-HK":
        "兩圓內切／公切於 $C$，$ADC$ 為直線，先由直線上的鄰角求得圓內接角 $\\angle CDE = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$。接著在小圓 $CDE$ 連起輔助弦 $CE$：下方公切線 $PQ$ 與上方切線 $AB$ 各用一次「交錯弓形的圓周角」，立刻同時送來 $\\angle ECQ = 80^{\\circ}$ 與 $\\angle BEC = 80^{\\circ}$。先在 $C$ 點相減得 $\\angle ECB = 80^{\\circ} - 35^{\\circ} = 45^{\\circ}$，再於 $\\triangle BCE$ 內角和求得 $\\angle ABC = 55^{\\circ}$。",
      en: "Line $ADC$ gives $\\angle CDE = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$. Draw chord $CE$ in the smaller circle $CDE$: applying「angle in the alternate segment」at common tangent $PQ$ ($C$) and tangent $AB$ ($E$) delivers both $\\angle ECQ = 80^{\\circ}$ and $\\angle BEC = 80^{\\circ}$. Subtracting at $C$ leaves $\\angle ECB = 80^{\\circ} - 35^{\\circ} = 45^{\\circ}$, so in $\\triangle BCE$, $\\angle ABC = 180^{\\circ} - 80^{\\circ} - 45^{\\circ} = 55^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$ABC$ 及 $CDE$ 是兩個圓，且 ", en: "In the figure, $ABC$ and $CDE$ are circles such that " } },
      {
        text: { "zh-HK": "$ADC$ 是一條直線", en: "$ADC$ is a straight line" },
        translationId: "t-line-adc",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$PQ$ 是該兩圓在 $C$ 的公切線", en: "$PQ$ is the common tangent to the two circles at $C$" },
        translationId: "t-tan-pq",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$AB$ 是圓 $CDE$ 在 $E$ 的切線", en: "$AB$ is the tangent to the circle $CDE$ at $E$" },
        translationId: "t-tan-ab",
      },
      {
        text: {
          "zh-HK": "。若 $\\angle ADE = 100^{\\circ}$ 及 $\\angle BCQ = 35^{\\circ}$，則 ",
          en: ". If $\\angle ADE = 100^{\\circ}$ and $\\angle BCQ = 35^{\\circ}$, then ",
        },
      },
      {
        text: { "zh-HK": "$\\angle ABC =$", en: "$\\angle ABC =$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q39-20-ade",
        kind: "angle",
        kindLabel: { "zh-HK": "外鄰角", en: "Exterior angle" },
        stemFact: { "zh-HK": "$\\angle ADE = 100^{\\circ}$", en: "$\\angle ADE = 100^{\\circ}$" },
        markNote: {
          "zh-HK": "在交點 $D$ 上方標出藍色角扇與 $100^{\\circ}$",
          en: "Mark blue angle wedge and $100^{\\circ}$ above $D$",
        },
        highlightId: "h-given-ade",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "A", arm2: "E", tone: "primary", radius: 28, label: "100°", labelOffset: [4, -6] },
          ],
        },
      },
      {
        id: "dm-q39-20-bcq",
        kind: "angle",
        kindLabel: { "zh-HK": "切線夾角", en: "Tangent angle" },
        stemFact: { "zh-HK": "$\\angle BCQ = 35^{\\circ}$", en: "$\\angle BCQ = 35^{\\circ}$" },
        markNote: {
          "zh-HK": "在切點 $C$ 右側標出藍色角扇與 $35^{\\circ}$",
          en: "Mark blue angle wedge and $35^{\\circ}$ at $C$",
        },
        highlightId: "h-given-bcq",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "B", arm2: "Q", tone: "primary", radius: 34, label: "35°", labelOffset: [8, 2] },
          ],
        },
      },
      {
        id: "dm-q39-20-tangents",
        kind: "equal",
        kindLabel: { "zh-HK": "兩處切點", en: "Tangent points" },
        stemFact: { "zh-HK": "$PQ$ 切於 $C$，$AB$ 切於 $E$", en: "$PQ$ tangent at $C$, $AB$ tangent at $E$" },
        markNote: {
          "zh-HK": "點亮切點 $C$（公切線）與切點 $E$（切線 $AB$），提示切線夾角位置",
          en: "Highlight tangent points $C$ and $E$ along $PQ$ and $AB$",
        },
        highlightId: "h-given-tangents",
        persistentOverlay: {
          points: [
            { id: "C", tone: "primary" },
            { id: "E", tone: "primary" },
          ],
          segments: [
            { a: "C", b: "Q", tone: "primary", strokeHidden: true },
            { a: "E", b: "B", tone: "primary", strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q39-20-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ABC$", en: "Find $\\angle ABC$" },
        markNote: {
          "zh-HK": "在右上角頂點 $B$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at vertex $B$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 36, label: "?", labelOffset: [-10, 4] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-line-adc",
        cue: {
          "zh-HK": "$ADC$ 是直線且 $\\angle ADE = 100^{\\circ}$",
          en: "$ADC$ is a straight line with $\\angle ADE = 100^{\\circ}$",
        },
        translation: {
          "zh-HK": "雖然大圓上的弧看似還沒用到，但題目強調「$ADC$ 是直線」，正是為了讓你馬上由「直線上的鄰角」補出小圓內角 $\\angle CDE = 180^{\\circ} - \\angle ADE$！",
          en: "Stating '$ADC$ is a straight line' unlocks the interior inscribed angle $\\angle CDE = 180^{\\circ} - \\angle ADE$ of circle $CDE$ by adjacent angles on a straight line!",
        },
        figureAction: {
          "zh-HK": "沿直線 $ADC$ 在交點 $D$ 下側鎖定鄰補角 $\\angle CDE$",
          en: "Identify supplementary angle $\\angle CDE$ along straight line $ADC$",
        },
        highlightId: "h-t-line-adc",
        reasonChips: [
          {
            id: "rc-20q39-t1",
            label: { "zh-HK": "直線上的鄰角 (求 ∠CDE)", en: "adj. ∠s on st. line (find ∠CDE)" },
            highlightId: "h-t-line-adc",
          },
        ],
      },
      {
        id: "t-tan-pq",
        cue: {
          "zh-HK": "$PQ$ 是兩圓在 $C$ 的公切線（與 $\\angle BCQ = 35^{\\circ}$ 共線夾）",
          en: "$PQ$ is the common tangent at $C$ (beside $\\angle BCQ = 35^{\\circ}$)",
        },
        translation: {
          "zh-HK": "小圓只有弦 $DE$ 還缺另兩條弦圍出圓內接三角形！連起輔助弦 $CE$，切線 $CQ$ 與弦 $CE$ 夾出的 $\\angle ECQ$ 立刻由「交錯弓形的圓周角」等於 $\\angle CDE$，進而減去已知的 $\\angle BCQ = 35^{\\circ}$ 即可得出 $\\angle ECB$！",
          en: "Join chord $CE$ in circle $CDE$: tangent $CQ$ and chord $CE$ enclose $\\angle ECQ = \\angle CDE$ by angle in the alternate segment, so subtracting given $\\angle BCQ = 35^{\\circ}$ determines $\\angle ECB$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $CE$，用交錯弓形的圓周角建立 $\\angle ECQ = \\angle CDE$，再減 $\\angle BCQ$ 得 $\\angle ECB$",
          en: "Draw $CE$ to equate $\\angle ECQ = \\angle CDE$, then subtract $\\angle BCQ$ for $\\angle ECB$",
        },
        highlightId: "h-t-tan-pq",
        reasonChips: [
          {
            id: "rc-20q39-t2",
            label: { "zh-HK": "連 CE + 交錯弓形的圓周角 (∠ECQ = ∠CDE)", en: "Chord CE + ∠ in alt. segment" },
            highlightId: "h-t-tan-pq",
          },
        ],
      },
      {
        id: "t-tan-ab",
        cue: {
          "zh-HK": "$AB$ 是圓 $CDE$ 在點 $E$ 的切線",
          en: "$AB$ is tangent to circle $CDE$ at $E$",
        },
        translation: {
          "zh-HK": "這句最關鍵！$AB$ 在 $E$ 切著小圓 $CDE$，又連好了弦 $CE$，所以切線 $BE$ 與弦 $EC$ 夾出的 $\\angle BEC$ 再用一次「交錯弓形的圓周角」等於圓周角 $\\angle CDE$！目標 $\\angle ABC$ 所在的 $\\triangle BCE$ 立刻集齊另兩隻角！",
          en: "Because $AB$ touches circle $CDE$ at $E$, tangent $BE$ and chord $EC$ give $\\angle BEC = \\angle CDE$ by angle in the alternate segment—completing the other two angles inside $\\triangle BCE$!",
        },
        figureAction: {
          "zh-HK": "鎖定小圓內弦 $CE$ 與切線 $EB$：交錯弓形的圓周角得 $\\angle BEC = \\angle CDE$",
          en: "Pair chord $CE$ with tangent $EB$: $\\angle BEC = \\angle CDE$",
        },
        highlightId: "h-t-tan-ab",
        reasonChips: [
          {
            id: "rc-20q39-t3",
            label: { "zh-HK": "交錯弓形的圓周角 (∠BEC = ∠CDE)", en: "∠ in alt. segment (∠BEC = ∠CDE)" },
            highlightId: "h-t-tan-ab",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "20q39-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連輔助弦 $CE$ 圍出 $\\triangle BCE$，把 $\\angle ABC$ 換成 $\\angle EBC$",
          en: "Goal: draw $CE$ to lock target $\\angle ABC$ inside $\\triangle BCE$",
        },
        questionPrompt: {
          "zh-HK": "所求 $\\angle ABC$ 在右上角頂點 $B$。小圓上現在只有端點 $D$、$E$、$C$ 中的弦 $DE$；連起哪一條弦能把 $B$ 關進一個有兩條切線助陣的三角形？",
          en: "Target $\\angle ABC$ sits at $B$. Which chord on smaller circle $CDE$ closes a triangle with $B$ and connects both tangents $PQ$ and $AB$?",
        },
        move: {
          "zh-HK": "連輔助弦 $CE$！所求角就是 $\\triangle BCE$ 的頂角 $\\angle EBC$，且同時打通切線 $PQ$ 與切線 $AB$ 的兩座橋樑！",
          en: "Draw auxiliary chord $CE$! Target $\\angle ABC$ becomes angle $\\angle EBC$ inside $\\triangle BCE$, unlocking both tangents at once!",
        },
        needsLabel: {
          "zh-HK": "需要 $\\triangle BCE$ 內的另外兩角 $\\angle ECB$（支線 A）與 $\\angle BEC$（支線 B）",
          en: "Need $\\angle ECB$ (Branch A) and $\\angle BEC$ (Branch B) in $\\triangle BCE$",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 CE；∠ECB 與 ∠BEC", en: "Draw chord CE; ∠ECB & ∠BEC" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "Angle sum of △BCE (∠ sum of △)" },
          to: { "zh-HK": "∠ABC (= ∠EBC)", en: "∠ABC (= ∠EBC)" },
        },
        highlightId: "h-b-20q39-l0",
        reasonChips: [
          {
            id: "rc-20q39-l0",
            label: { "zh-HK": "連 CE 鎖定 △BCE", en: "Draw CE → isolate △BCE" },
            highlightId: "h-b-20q39-l0",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "C", b: "E", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "20q39-l1-a",
        layer: 1,
        branch: "A",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 A：透過公切線 $PQ$ 在 $C$ 求 $\\angle ECB = \\angle ECQ - 35^{\\circ}$",
          en: "Branch A: find $\\angle ECQ$ via tangent $PQ$ so $\\angle ECB = \\angle ECQ - 35^{\\circ}$",
        },
        questionPrompt: {
          "zh-HK": "在頂點 $C$ 已知 $\\angle BCQ = 35^{\\circ}$。切線 $CQ$ 與弦 $CE$ 夾出的整個 $\\angle ECQ$ 等於小圓上的哪一個圓周角？",
          en: "At $C$, $\\angle BCQ = 35^{\\circ}$. Which inscribed angle in circle $CDE$ equals tangent-chord angle $\\angle ECQ$?",
        },
        move: {
          "zh-HK": "由「交錯弓形的圓周角」得 $\\angle ECQ = \\angle CDE$，先求 $\\angle CDE$ 就能在 $C$ 點相減算出 $\\angle ECB$！",
          en: "By angle in the alternate segment, $\\angle ECQ = \\angle CDE$, so finding $\\angle CDE$ yields $\\angle ECB$!",
        },
        needsLabel: {
          "zh-HK": "轉化為求圓內角 $\\angle CDE$",
          en: "Need inscribed angle $\\angle CDE$",
        },
        reasoning: {
          from: { "zh-HK": "公切線 PQ、弦 CE、∠CDE 及 ∠BCQ = 35°", en: "Tangent PQ, chord CE, ∠CDE & ∠BCQ = 35°" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment) + 鄰角相減", en: "∠ in alt. segment + angle subtraction" },
          to: { "zh-HK": "∠ECQ = ∠CDE → ∠ECB", en: "∠ECQ = ∠CDE → ∠ECB" },
        },
        highlightId: "h-t-tan-pq",
        reasonChips: [
          {
            id: "rc-20q39-l1a",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ECQ = ∠CDE)", en: "∠ in alt. segment (∠ECQ)" },
            highlightId: "h-t-tan-pq",
          },
        ],
      },
      {
        id: "20q39-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 B：透過切線 $AB$ 在 $E$ 求 $\\angle BEC = \\angle CDE$",
          en: "Branch B: find $\\angle BEC = \\angle CDE$ via tangent $AB$ at $E$",
        },
        questionPrompt: {
          "zh-HK": "$AB$ 在點 $E$ 切於小圓 $CDE$，弦 $EC$ 與切線 $EB$ 夾出的 $\\angle BEC$ 同樣對著圓內的哪一個圓周角？",
          en: "Tangent $AB$ touches circle $CDE$ at $E$. What inscribed angle equals tangent-chord angle $\\angle BEC$?",
        },
        move: {
          "zh-HK": "再次對準弦 $CE$ 所對的圓周角 $\\angle CDE$！由「交錯弓形的圓周角」直接得出 $\\angle BEC = \\angle CDE$！",
          en: "Again equal to $\\angle CDE$ by angle in the alternate segment!",
        },
        needsLabel: {
          "zh-HK": "同樣歸結到單一關鍵角 $\\angle CDE$",
          en: "Also reduces to $\\angle CDE$",
        },
        reasoning: {
          from: { "zh-HK": "切線 AB、弦 CE 與圓周角 ∠CDE", en: "Tangent AB, chord CE & inscribed ∠CDE" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment)", en: "Angle in the alternate segment (∠ in alt. segment)" },
          to: { "zh-HK": "∠BEC = ∠CDE", en: "∠BEC = ∠CDE" },
        },
        highlightId: "h-t-tan-ab",
        reasonChips: [
          {
            id: "rc-20q39-l1b",
            label: { "zh-HK": "交錯弓形的圓周角 (∠BEC = ∠CDE)", en: "∠ in alt. segment (∠BEC)" },
            highlightId: "h-t-tan-ab",
          },
        ],
      },
      {
        id: "20q39-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "合流已知：直線 $ADC$ 得 $\\angle CDE = 180^{\\circ} - \\angle ADE$",
          en: "Converged: straight line $ADC$ gives $\\angle CDE = 180^{\\circ} - \\angle ADE$",
        },
        questionPrompt: {
          "zh-HK": "最後一塊拼圖 $\\angle CDE$ 怎樣直接從直線 $ADC$ 與 $\\angle ADE = 100^{\\circ}$ 讀出？",
          en: "How do we read $\\angle CDE$ directly from straight line $ADC$ and $\\angle ADE = 100^{\\circ}$?",
        },
        move: {
          "zh-HK": "由「直線上的鄰角」得出 $\\angle CDE = 180^{\\circ} - \\angle ADE$，瞬間同時送給 $\\angle ECQ$、$\\angle ECB$ 與 $\\angle BEC$，整條推理鏈貫通！",
          en: "Adjacent angles on a straight line give $\\angle CDE = 180^{\\circ} - \\angle ADE$, unlocking $\\angle ECQ$, $\\angle ECB$, and $\\angle BEC$ together!",
        },
        reasoning: {
          from: { "zh-HK": "直線 ADC 與 ∠ADE = 100°", en: "Straight line ADC & ∠ADE = 100°" },
          theorem: { "zh-HK": "直線上的鄰角 (adj. ∠s on st. line)", en: "Adjacent angles on a straight line (adj. ∠s on st. line)" },
          to: { "zh-HK": "∠CDE (= 180° − ∠ADE)", en: "∠CDE (= 180° − ∠ADE)" },
        },
        highlightId: "h-t-line-adc",
        reasonChips: [
          {
            id: "rc-20q39-l2",
            label: { "zh-HK": "直線上的鄰角 (求 ∠CDE) 貫通全題", en: "adj. ∠s on st. line → ∠CDE" },
            highlightId: "h-t-line-adc",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由直線上的鄰角求 $\\angle CDE = 80^{\\circ}$", en: "Find $\\angle CDE = 80^{\\circ}$ on straight line $ADC$" },
        latex: "\\angle CDE = 180^{\\circ} - 100^{\\circ} = 80^{\\circ} \\quad (\\text{直線上的鄰角})",
        explanation: {
          "zh-HK": "因為 $ADC$ 是一條直線，與已知外角 $\\angle ADE = 100^{\\circ}$ 互補，即得小圓內角 $\\angle CDE = 80^{\\circ}$。",
          en: "Since $ADC$ is a straight line, adjacent angles on a straight line give $\\angle CDE = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$.",
        },
        highlightId: "h-fwd-20q39-1",
        reasonChips: [
          {
            id: "rc-20q39-f1",
            label: { "zh-HK": "直線上的鄰角 (∠CDE = 80°)", en: "adj. ∠s on st. line (80°)" },
            highlightId: "h-fwd-20q39-1",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "C", arm2: "E", tone: "derived", radius: 30, label: "80°", labelOffset: [8, 2] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: {
          "zh-HK": "連 $CE$，由交錯弓形的圓周角得 $\\angle ECQ = 80^{\\circ}$ 及 $\\angle ECB = 45^{\\circ}$",
          en: "Draw $CE$; alternate segment gives $\\angle ECQ = 80^{\\circ}$ so $\\angle ECB = 45^{\\circ}$",
        },
        latex: [
          "\\text{連 } CE \\text{。在圓 } CDE \\text{ 中，}\\angle ECQ = \\angle CDE = 80^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
          "\\therefore \\angle ECB = \\angle ECQ - \\angle BCQ = 80^{\\circ} - 35^{\\circ} = 45^{\\circ}",
        ],
        explanation: {
          "zh-HK": "連起 $CE$ 後，公切線 $PQ$ 與弦 $CE$ 夾角等於圓周角 $\\angle CDE = 80^{\\circ}$；扣去已知 $\\angle BCQ = 35^{\\circ}$，得 $\\triangle BCE$ 內底角 $\\angle ECB = 45^{\\circ}$。",
          en: "With chord $CE$ drawn, common tangent $PQ$ gives $\\angle ECQ = \\angle CDE = 80^{\\circ}$ (∠ in alt. segment); subtracting $\\angle BCQ = 35^{\\circ}$ leaves $\\angle ECB = 45^{\\circ}$.",
        },
        highlightId: "h-fwd-20q39-2",
        reasonChips: [
          {
            id: "rc-20q39-f2",
            label: { "zh-HK": "交錯弓形的圓周角 → ∠ECB = 45°", en: "∠ in alt. segment → ∠ECB = 45°" },
            highlightId: "h-fwd-20q39-2",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "E", arm2: "Q", tone: "secondary", radius: 74, label: "80°", labelOffset: [6, -10] },
                { vertex: "C", arm1: "E", arm2: "B", tone: "derived", radius: 52, label: "45°", labelOffset: [-4, -10] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "再用切線 $AB$ 得 $\\angle BEC = 80^{\\circ}$", en: "Use tangent $AB$ for $\\angle BEC = 80^{\\circ}$" },
        latex: "\\angle BEC = \\angle CDE = 80^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "在切點 $E$ 處，切線 $AB$ 與弦 $EC$ 的夾角 $\\angle BEC$ 同樣對著圓周角 $\\angle CDE$，所以 $\\angle BEC = 80^{\\circ}$。",
          en: "At tangent point $E$, tangent $AB$ and chord $EC$ satisfy $\\angle BEC = \\angle CDE = 80^{\\circ}$ by angle in the alternate segment.",
        },
        highlightId: "h-fwd-20q39-3",
        reasonChips: [
          {
            id: "rc-20q39-f3",
            label: { "zh-HK": "交錯弓形的圓周角 (∠BEC = 80°)", en: "∠ in alt. segment (∠BEC = 80°)" },
            highlightId: "h-fwd-20q39-3",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "C", arm2: "B", tone: "derived", radius: 34, label: "80°", labelOffset: [8, 6] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle BCE$ 內角和解出 $\\angle ABC = 55^{\\circ}$", en: "Conclude $\\angle ABC = 55^{\\circ}$ by angle sum of $\\triangle BCE$" },
        latex: [
          "\\angle ABC = \\angle EBC = 180^{\\circ} - 80^{\\circ} - 45^{\\circ} = 55^{\\circ} \\quad (\\triangle \\text{內角和，選 A})",
        ],
        explanation: {
          "zh-HK": "因為 $A, E, B$ 共線，$\\angle ABC = \\angle EBC$；利用 $\\triangle BCE$ 內角和算得 $180^{\\circ} - 80^{\\circ} - 45^{\\circ} = 55^{\\circ}$（選 A）。",
          en: "Since $AEB$ is straight, $\\angle ABC = \\angle EBC = 180^{\\circ} - 80^{\\circ} - 45^{\\circ} = 55^{\\circ}$ by angle sum of $\\triangle BCE$ (Option A).",
        },
        highlightId: "h-fwd-20q39-4",
        reasonChips: [
          {
            id: "rc-20q39-f4",
            label: { "zh-HK": "三角形內角和得 55°", en: "∠ sum of △ → 55°" },
            highlightId: "h-fwd-20q39-4",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 36, label: "55°", labelOffset: [-12, 4] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "雙圓相切於 $C$ 又有兩條切線時，優先找「誰是公用弦」：一畫 $CE$，兩條切線各用一次「交錯弓形的圓周角」立刻匯聚於同一個角 $\\angle CDE$，幾乎零代數便可秒殺！",
      en: "When two circles meet with dual tangents, draw the chord ($CE$) linking the tangent points—both tangents immediately tap the exact same inscribed angle $\\angle CDE$!",
    },
    commonTrap: {
      "zh-HK": "忘記 $ADC$ 是一條直線而直接拿外角 $100^{\\circ}$ 當 $\\angle CDE$（導致算成 $100^{\\circ} - 35^{\\circ} = 65^{\\circ}$ 誤選 B），或者停在 $\\angle BEC = 80^{\\circ}$ 誤選 D。",
      en: "Using exterior angle $100^{\\circ}$ directly instead of supplementary $80^{\\circ}$ yields $100^{\\circ} - 35^{\\circ} = 65^{\\circ}$ (Option B), or stopping at $80^{\\circ}$ picks Option D.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "正確答案：$55^{\\circ}$。", en: "Correct: $55^{\\circ}$." },
        check: {
          "zh-HK": "驗證：$\\angle CDE = 80^{\\circ} \\implies \\angle ECQ = \\angle BEC = 80^{\\circ}$，$\\angle ECB = 80^{\\circ} - 35^{\\circ} = 45^{\\circ}$，$80^{\\circ} + 45^{\\circ} + 55^{\\circ} = 180^{\\circ}$。",
          en: "Check: $\\angle CDE = 80^{\\circ} \\implies \\angle ECB = 45^{\\circ}, \\angle BEC = 80^{\\circ}$, sum $= 180^{\\circ}$.",
        },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤把外角 $100^{\\circ}$ 直接當成圓內接角使用，或漏算 $\\triangle BCE$ 內角和，算出 $100^{\\circ} - 35^{\\circ} = 65^{\\circ}$。", en: "Subtracted $35^{\\circ}$ directly from $100^{\\circ}$ ($65^{\\circ}$)." },
        check: {
          "zh-HK": "$\\angle ADE = 100^{\\circ}$ 在圓外，先補出直線鄰角 $80^{\\circ}$，再代入 $\\triangle BCE$ 才是 $55^{\\circ}$。",
          en: "First take the supplement $\\angle CDE = 80^{\\circ}$ along straight line $ADC$.",
        },
      },
      {
        choice: "C",
        why: { "zh-HK": "錯將 $\\angle BCQ = 35^{\\circ}$ 翻倍當成 $70^{\\circ}$，或誤認等腰三角形得出 $70^{\\circ}$。", en: "Doubled $35^{\\circ}$ or misread isosceles base angles ($70^{\\circ}$)." },
        check: {
          "zh-HK": "$AB \\neq BC$，$\\triangle BCE$ 兩已知角為 $80^{\\circ}$ 與 $45^{\\circ}$，頂角為 $55^{\\circ}$。",
          en: "$\\triangle BCE$ has $80^{\\circ}$ and $45^{\\circ}$, leaving $55^{\\circ}$.",
        },
      },
      {
        choice: "D",
        why: { "zh-HK": "算出了 $\\angle CDE = \\angle BEC = 80^{\\circ}$ 就直接選了答案。", en: "Stopped after finding $\\angle BEC = 80^{\\circ}$." },
        check: {
          "zh-HK": "題目求的是右側的 $\\angle ABC$（$55^{\\circ}$），還要減去 $\\angle BEC = 80^{\\circ}$ 與 $\\angle ECB = 45^{\\circ}$。",
          en: "Still need $\\triangle BCE$ angle sum: $180^{\\circ} - 80^{\\circ} - 45^{\\circ} = 55^{\\circ}$.",
        },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ABC$", en: "Target: $\\angle ABC$" },
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 36, label: "?", labelOffset: [-10, 4] }],
      },
      "h-given-ade": {
        id: "h-given-ade",
        caption: { "zh-HK": "題幹直接資料：$\\angle ADE = 100^{\\circ}$", en: "Direct stem data: $\\angle ADE = 100^{\\circ}$" },
        angles: [{ vertex: "D", arm1: "A", arm2: "E", tone: "primary", radius: 28, label: "100°", labelOffset: [4, -6] }],
      },
      "h-given-bcq": {
        id: "h-given-bcq",
        caption: { "zh-HK": "題幹直接資料：$\\angle BCQ = 35^{\\circ}$", en: "Direct stem data: $\\angle BCQ = 35^{\\circ}$" },
        angles: [{ vertex: "C", arm1: "B", arm2: "Q", tone: "primary", radius: 34, label: "35°", labelOffset: [8, 2] }],
      },
      "h-given-tangents": {
        id: "h-given-tangents",
        caption: { "zh-HK": "兩圓在 $C$ 共切線 $PQ$，切線 $AB$ 切小圓於 $E$", en: "Common tangent $PQ$ at $C$, tangent $AB$ at $E$" },
        points: [
          { id: "C", tone: "primary" },
          { id: "E", tone: "primary" },
        ],
        segments: [
          { a: "P", b: "Q", tone: "primary" },
          { a: "A", b: "B", tone: "primary" },
        ],
      },
      "h-t-line-adc": {
        id: "h-t-line-adc",
        caption: { "zh-HK": "直線 $ADC$ 上的鄰角：$\\angle CDE = 180^{\\circ} - 100^{\\circ} = 80^{\\circ}$", en: "Adjacent angles on line $ADC$: $\\angle CDE = 80^{\\circ}$" },
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 28, label: "100°", labelOffset: [4, -6] },
          { vertex: "D", arm1: "C", arm2: "E", tone: "derived", radius: 30, label: "80°", labelOffset: [8, 2] },
        ],
      },
      "h-t-tan-pq": {
        id: "h-t-tan-pq",
        caption: { "zh-HK": "連 $CE$：由 $PQ$ 切小圓得 $\\angle ECQ = 80^{\\circ}$，故 $\\angle ECB = 45^{\\circ}$", en: "Chord $CE$ + tangent $PQ$ gives $\\angle ECQ = 80^{\\circ}$ and $\\angle ECB = 45^{\\circ}$" },
        segments: [
          { a: "C", b: "E", tone: "auxiliary", dashed: true },
          { a: "C", b: "Q", tone: "secondary" },
          { a: "D", b: "E", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "E", tone: "secondary", radius: 30, label: "80°", labelOffset: [8, 2] },
          { vertex: "C", arm1: "E", arm2: "Q", tone: "secondary", radius: 74, label: "80°", labelOffset: [6, -10] },
          { vertex: "C", arm1: "E", arm2: "B", tone: "derived", radius: 52, label: "45°", labelOffset: [-4, -10] },
        ],
      },
      "h-t-tan-ab": {
        id: "h-t-tan-ab",
        caption: { "zh-HK": "切線 $AB$ 與弦 $CE$ 得交錯弓形的圓周角 $\\angle BEC = 80^{\\circ}$", en: "Tangent $AB$ and chord $CE$ give $\\angle BEC = 80^{\\circ}$" },
        segments: [
          { a: "C", b: "E", tone: "auxiliary", dashed: true },
          { a: "E", b: "B", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "E", tone: "secondary", radius: 30, label: "80°", labelOffset: [8, 2] },
          { vertex: "E", arm1: "C", arm2: "B", tone: "derived", radius: 34, label: "80°", labelOffset: [8, 6] },
        ],
      },
      "h-b-20q39-l0": {
        id: "h-b-20q39-l0",
        caption: { "zh-HK": "連輔助弦 $CE$ 圍出 $\\triangle BCE$，目標即 $\\angle EBC$", en: "Draw $CE$ to frame $\\triangle BCE$ around target $\\angle EBC$" },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [{ a: "C", b: "E", tone: "auxiliary", dashed: true, label: "連 CE" }],
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 36, label: "?", labelOffset: [-10, 4] }],
      },
      "h-fwd-20q39-1": {
        id: "h-fwd-20q39-1",
        caption: { "zh-HK": "直線上的鄰角得 $\\angle CDE = 80^{\\circ}$", en: "$\\angle CDE = 80^{\\circ}$ on straight line $ADC$" },
        segments: [
          { a: "D", b: "C", tone: "derived" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [{ vertex: "D", arm1: "C", arm2: "E", tone: "derived", radius: 30, label: "80°", labelOffset: [8, 2] }],
      },
      "h-fwd-20q39-2": {
        id: "h-fwd-20q39-2",
        caption: { "zh-HK": "連 $CE$ 得 $\\angle ECQ = 80^{\\circ}$，相減得 $\\angle ECB = 45^{\\circ}$", en: "$\\angle ECQ = 80^{\\circ} \\implies \\angle ECB = 45^{\\circ}$" },
        segments: [
          { a: "C", b: "E", tone: "derived" },
          { a: "C", b: "Q", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "E", arm2: "Q", tone: "secondary", radius: 74, label: "80°", labelOffset: [6, -10] },
          { vertex: "C", arm1: "E", arm2: "B", tone: "derived", radius: 52, label: "45°", labelOffset: [-4, -10] },
        ],
      },
      "h-fwd-20q39-3": {
        id: "h-fwd-20q39-3",
        caption: { "zh-HK": "切線 $AB$ 得交錯弓形的圓周角 $\\angle BEC = 80^{\\circ}$", en: "Tangent $AB$ gives $\\angle BEC = 80^{\\circ}$" },
        segments: [
          { a: "C", b: "D", tone: "secondary" },
          { a: "D", b: "E", tone: "secondary" },
          { a: "E", b: "C", tone: "derived" },
          { a: "E", b: "B", tone: "secondary" },
        ],
        angles: [{ vertex: "E", arm1: "C", arm2: "B", tone: "derived", radius: 34, label: "80°", labelOffset: [8, 6] }],
      },
      "h-fwd-20q39-4": {
        id: "h-fwd-20q39-4",
        caption: { "zh-HK": "$\\triangle BCE$ 內角和解出 $\\angle ABC = 55^{\\circ}$", en: "$\\angle ABC = 55^{\\circ}$ in $\\triangle BCE$" },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "C", arm2: "B", tone: "secondary", radius: 34, label: "80°", labelOffset: [8, 6] },
          { vertex: "C", arm1: "E", arm2: "B", tone: "secondary", radius: 52, label: "45°", labelOffset: [-4, -10] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", radius: 36, label: "55°", labelOffset: [-12, 4] },
        ],
      },
    },
  },
  {
    id: "dse-2020-p2-q22",
    questionId: "dse-2020-p2-q22",
    wave: 4,
    topicIds: ["cp-11", "jr-25"],
    badge: {
      "zh-HK": "Wave 4 · 圓周角直角逆用直徑與三角求邊（Section A）",
      en: "Wave 4 · Diameter Converse & Right Triangle Trig (Section A)",
    },
    title: {
      "zh-HK": "2020 P2 Q22 · 先連 $AC$ 造直徑 $\\sqrt{125}$：再用半圓直角與同弧搬來 $40^{\\circ}$",
      en: "2020 P2 Q22 · Draw Diameter AC = √125, Semi-Circle Right Angle & 40° in ΔACD",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 半圓上的圓周角逆定理與直角三角比",
      en: "cp-11 Basic Properties of Circles · Converse of Semi-Circle & Trigonometry",
    },
    summary: {
      "zh-HK":
        "看到 $\\angle ABC = 90^{\\circ}$ 且知兩直角邊 $AB = 10$、$BC = 5$，立刻連弦 $AC$：一方面由畢氏定理算得斜邊 $AC = \\sqrt{125}\\text{ cm}$，另一方面由「半圓上的圓周角逆定理」反推 $AC$ 正好是直徑！再連 $AD$ 封閉出直角 $\\triangle ACD$（$\\angle ADC = 90^{\\circ}$），同弓形上的圓周角把 $\\angle CED = 40^{\\circ}$ 搬到 $\\angle CAD = 40^{\\circ}$，最後用 $CD = AC \\sin 40^{\\circ} \\approx 7\\text{ cm}$。",
      en: "Seeing $\\angle ABC = 90^{\\circ}$ with $AB = 10, BC = 5$, connect $AC$: Pythagoras gives $AC = \\sqrt{125}\\text{ cm}$, and by converse of angle in semi-circle, $AC$ is a diameter! Next draw $AD$ to form right-angled $\\triangle ACD$ ($\\angle ADC = 90^{\\circ}$), carry $\\angle CAD = \\angle CED = 40^{\\circ}$ on arc $CD$, and compute $CD = \\sqrt{125}\\sin 40^{\\circ} \\approx 7\\text{ cm}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$ABCDE$ 是一個圓。若 ", en: "In the figure, $ABCDE$ is a circle. If " } },
      {
        text: { "zh-HK": "$AB = 10\\,\\mathrm{cm}$，$BC = 5\\,\\mathrm{cm}$，$\\angle ABC = 90^{\\circ}$", en: "$AB = 10\\,\\mathrm{cm}$, $BC = 5\\,\\mathrm{cm}$, $\\angle ABC = 90^{\\circ}$" },
        translationId: "t-diameter-ac",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$\\angle CED = 40^{\\circ}$", en: "$\\angle CED = 40^{\\circ}$" },
        translationId: "t-same-seg-cd",
      },
      { text: { "zh-HK": "，求 ", en: ", find " } },
      { text: { "zh-HK": "$CD$", en: "$CD$" }, isTarget: true },
      { text: { "zh-HK": " 準確至最接近的 $\\mathrm{cm}$。", en: " correct to the nearest $\\mathrm{cm}$." } },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q22-20-sides",
        kind: "ratio",
        kindLabel: { "zh-HK": "邊長條件", en: "Lengths" },
        stemFact: { "zh-HK": "$AB = 10\\text{ cm}$，$BC = 5\\text{ cm}$", en: "$AB = 10\\text{ cm}$, $BC = 5\\text{ cm}$" },
        markNote: {
          "zh-HK": "在左弦 $AB$ 與上方弦 $BC$ 外側標出 $10\\text{ cm}$ 與 $5\\text{ cm}$",
          en: "Mark lengths $10\\text{ cm}$ along $AB$ and $5\\text{ cm}$ along $BC$",
        },
        highlightId: "h-given-sides",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "10 cm", labelOffset: [-26, -14] },
            { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "5 cm", labelOffset: [22, -16] },
          ],
        },
      },
      {
        id: "dm-q22-20-abc90",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "圓內直角", en: "Right angle" },
        stemFact: { "zh-HK": "$\\angle ABC = 90^{\\circ}$", en: "$\\angle ABC = 90^{\\circ}$" },
        markNote: {
          "zh-HK": "在左上角頂點 $B$ 標出藍色直角記號",
          en: "Mark blue right-angle square at $B$",
        },
        highlightId: "h-given-abc90",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
          ],
        },
      },
      {
        id: "dm-q22-20-ced",
        kind: "angle",
        kindLabel: { "zh-HK": "圓周角", en: "Inscribed angle" },
        stemFact: { "zh-HK": "$\\angle CED = 40^{\\circ}$", en: "$\\angle CED = 40^{\\circ}$" },
        markNote: {
          "zh-HK": "在左下角頂點 $E$ 標出藍色角扇與 $40^{\\circ}$",
          en: "Mark blue angle wedge and $40^{\\circ}$ at $E$",
        },
        highlightId: "h-given-ced",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "C", arm2: "D", tone: "primary", radius: 34, label: "40°", labelOffset: [10, -4] },
          ],
        },
      },
      {
        id: "dm-q22-20-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求弦長 $CD$", en: "Find $CD$" },
        markNote: {
          "zh-HK": "將右側弦 $CD$ 標為紅色虛線目標邊與「?」",
          en: "Highlight target chord $CD$ in red dashed with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "C", b: "D", tone: "target", dashed: true, label: "?", labelOffset: [22, 6] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-diameter-ac",
        cue: {
          "zh-HK": "$\\angle ABC = 90^{\\circ}$ 配上直角邊 $AB = 10$、$BC = 5$",
          en: "$\\angle ABC = 90^{\\circ}$ with legs $AB = 10$ and $BC = 5$",
        },
        translation: {
          "zh-HK": "圓周上出現 $90^{\\circ}$ 直角是最強的暗號！只要連輔助弦 $AC$，立刻觸發兩個結果：(1) 在直角 $\\triangle ABC$ 由畢氏定理可算斜邊長 $AC = \\sqrt{AB^2 + BC^2}$；(2) 由「半圓上的圓周角逆定理」得知 $AC$ 必是該圓的直徑！",
          en: "A $90^{\\circ}$ inscribed angle at $B$ unlocks two wins once chord $AC$ is drawn: (1) Pythagoras in $\\triangle ABC$ gives $AC = \\sqrt{AB^2 + BC^2}$; (2) by converse of angle in semi-circle, $AC$ must be a diameter!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $AC$，鎖定直徑 $AC$ 的長度來源，並準備在右下方再開一隻直角",
          en: "Draw diameter $AC$ via right $\\triangle ABC$",
        },
        highlightId: "h-t-diameter-ac",
        reasonChips: [
          {
            id: "rc-20q22-t1a",
            label: { "zh-HK": "連 AC + 畢氏定理 (求斜邊 AC)", en: "Chord AC + Pyth. theorem" },
            highlightId: "h-t-diameter-ac",
          },
          {
            id: "rc-20q22-t1b",
            label: { "zh-HK": "半圓上的圓周角逆定理", en: "converse of ∠ in semi-circle" },
            highlightId: "h-t-semi-adc",
          },
        ],
      },
      {
        id: "t-same-seg-cd",
        cue: {
          "zh-HK": "$\\angle CED = 40^{\\circ}$ 與目標邊 $CD$ 共對劣弧 $\\overset{\\frown}{CD}$",
          en: "$\\angle CED = 40^{\\circ}$ and target chord $CD$ share arc $CD$",
        },
        translation: {
          "zh-HK": "把直徑左端 $A$ 連到 $D$ 組成直角 $\\triangle ACD$（$\\angle ADC = 90^{\\circ}$）：這時新畫出來的 $\\angle CAD$ 和已知的 $\\angle CED$ 都對著同一段劣弧 $\\overset{\\frown}{CD}$！由「同弓形內的圓周角」馬上把 $40^{\\circ}$ 搬進直角 $\\triangle ACD$！",
          en: "Join $AD$ so diameter $AC$ gives $\\angle ADC = 90^{\\circ}$. Now $\\angle CAD$ stands on the exact same minor arc $CD$ as $\\angle CED = 40^{\\circ}$, transferring $40^{\\circ}$ into right-angled $\\triangle ACD$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $AD$，在弧 $CD$ 上搬動圓周角：$\\angle CAD = \\angle CED = 40^{\\circ}$",
          en: "Draw $AD$; carry $\\angle CAD = \\angle CED = 40^{\\circ}$ across arc $CD$",
        },
        highlightId: "h-t-same-seg",
        reasonChips: [
          {
            id: "rc-20q22-t2",
            label: { "zh-HK": "同弓形內的圓周角 (∠CAD = 40°)", en: "∠s in the same segment" },
            highlightId: "h-t-same-seg",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "20q22-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連輔助弦 $AC$、$AD$ 構成直角 $\\triangle ACD$，建立 $CD = AC \\sin \\angle CAD$",
          en: "Goal: draw $AC, AD$ to put $CD$ in right $\\triangle ACD$, giving $CD = AC \\sin \\angle CAD$",
        },
        questionPrompt: {
          "zh-HK": "要算右側弦長 $CD$，圖中還沒有包含 $CD$ 的直角三角形。連起哪兩條輔助弦能把 $CD$ 放進直角 $\\triangle ACD$，再用哪個三角比表出 $CD$？",
          en: "Target chord $CD$ is not yet inside a right triangle. Which two auxiliary chords frame $CD$ in right $\\triangle ACD$, and which trig ratio expresses $CD$?",
        },
        move: {
          "zh-HK": "連輔助弦 $AC$ 與 $AD$！只要證明 $AC$ 是直徑（令 $\\angle ADC = 90^{\\circ}$），目標 $CD$ 正對 $\\angle CAD$、斜邊為 $AC$，即可寫成 $CD = AC \\sin \\angle CAD$！",
          en: "Draw auxiliary chords $AC$ and $AD$! Once $AC$ is shown to be a diameter ($\\angle ADC = 90^{\\circ}$), sine ratio in right $\\triangle ACD$ gives $CD = AC \\sin \\angle CAD$!",
        },
        needsLabel: {
          "zh-HK": "分兩支找出 $\\angle CAD$（支線 A），以及證明 $AC$ 為直徑並表出長度 $AC$（支線 B）",
          en: "Find $\\angle CAD$ (Branch A) and prove diameter $AC$ with its length (Branch B)",
        },
        reasoning: {
          from: { "zh-HK": "連弦 AC、AD 構成直角 △ACD（∠ADC = 90°）、斜邊 AC 與對角 ∠CAD", en: "Auxiliary chords AC, AD giving right △ACD (∠ADC = 90°), hyp. AC & ∠CAD" },
          theorem: { "zh-HK": "直角三角形正弦比 (sin ratio = opp. / hyp.)", en: "Sine ratio in right △ACD (sin = opp. / hyp.)" },
          to: { "zh-HK": "CD = AC sin ∠CAD", en: "CD = AC sin ∠CAD" },
        },
        highlightId: "h-t-semi-adc",
        reasonChips: [
          {
            id: "rc-20q22-l0",
            label: { "zh-HK": "連 AC, AD 構直角 △ACD：CD = AC sin ∠CAD", en: "Draw AC, AD → CD = AC sin ∠CAD" },
            highlightId: "h-t-semi-adc",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 },
          { op: "addSegment", a: "A", b: "D", role: "solution", solutionStep: 2 },
        ],
      },
      {
        id: "20q22-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A：由同弓形內的圓周角直接鎖定 $\\angle CAD = \\angle CED$",
          en: "Branch A: angles in the same segment give $\\angle CAD = \\angle CED$",
        },
        questionPrompt: {
          "zh-HK": "在圓上，$\\angle CAD$ 與題幹已知的 $\\angle CED = 40^{\\circ}$ 共對哪一段弧？怎樣直接把 $40^{\\circ}$ 搬過來？",
          en: "Which arc do $\\angle CAD$ and given $\\angle CED = 40^{\\circ}$ both subtend, transferring $40^{\\circ}$ directly?",
        },
        move: {
          "zh-HK": "兩隻圓周角同對劣弧 $\\overset{\\frown}{CD}$！由「同弓形內的圓周角」直接得出 $\\angle CAD = \\angle CED$，接通題幹已知角！",
          en: "Both inscribed angles stand on minor arc $\\overset{\\frown}{CD}$, so angles in the same segment directly give $\\angle CAD = \\angle CED$!",
        },
        reasoning: {
          from: { "zh-HK": "同對劣弧 CD 的題幹圓周角 ∠CED = 40°", en: "Given inscribed ∠CED = 40° on minor arc CD" },
          theorem: { "zh-HK": "同弓形內的圓周角 (∠s in the same segment)", en: "∠s in the same segment" },
          to: { "zh-HK": "∠CAD = ∠CED", en: "∠CAD = ∠CED" },
        },
        highlightId: "h-t-same-seg",
        reasonChips: [
          {
            id: "rc-20q22-l1a",
            label: { "zh-HK": "同弓形內的圓周角 (∠CAD = ∠CED)", en: "∠s in the same segment (∠CAD = ∠CED)" },
            highlightId: "h-t-same-seg",
          },
        ],
      },
      {
        id: "20q22-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B：由 $\\angle ABC = 90^{\\circ}$ 證 $AC$ 為直徑（得 $\\angle ADC = 90^{\\circ}$）並用畢氏定理表出 $AC$",
          en: "Branch B: $\\angle ABC = 90^{\\circ}$ proves diameter $AC$ ($\\angle ADC = 90^{\\circ}$) & Pythagoras gives $AC$",
        },
        questionPrompt: {
          "zh-HK": "題幹給了 $\\angle ABC = 90^{\\circ}$ 及 $AB = 10\\text{ cm}, BC = 5\\text{ cm}$。怎樣同時證明 $AC$ 是直徑（保證 $\\angle ADC = 90^{\\circ}$）並表出 $AC$ 的長度？",
          en: "Given $\\angle ABC = 90^{\\circ}$, $AB = 10\\text{ cm}$, and $BC = 5\\text{ cm}$, how do we prove $AC$ is a diameter (giving $\\angle ADC = 90^{\\circ}$) and express $AC$?",
        },
        move: {
          "zh-HK": "由「半圓上的圓周角逆定理」從 $\\angle ABC = 90^{\\circ}$ 反推 $AC$ 是直徑（再由「半圓上的圓周角」保證 $\\angle ADC = 90^{\\circ}$）；同時在直角 $\\triangle ABC$ 由「畢氏定理」表出 $AC = \\sqrt{AB^2 + BC^2}$！",
          en: "By converse of angle in semi-circle, $\\angle ABC = 90^{\\circ}$ proves $AC$ is a diameter (hence $\\angle ADC = 90^{\\circ}$ by angle in semi-circle), while Pythagoras in $\\triangle ABC$ gives $AC = \\sqrt{AB^2 + BC^2}$!",
        },
        reasoning: {
          from: { "zh-HK": "已知 ∠ABC = 90°、AB = 10 cm、BC = 5 cm", en: "Given ∠ABC = 90°, AB = 10 cm, BC = 5 cm" },
          theorem: { "zh-HK": "半圓上的圓周角逆定理 + 半圓上的圓周角 + 畢氏定理", en: "converse of ∠ in semi-circle + ∠ in semi-circle + Pyth. theorem" },
          to: { "zh-HK": "AC 為直徑（∠ADC = 90°）且 AC = √(AB² + BC²)", en: "AC is diameter (∠ADC = 90°) & AC = √(AB² + BC²)" },
        },
        highlightId: "h-t-diameter-ac",
        reasonChips: [
          {
            id: "rc-20q22-l1b",
            label: { "zh-HK": "半圓上的圓周角逆定理 + 畢氏定理表出 AC", en: "converse semi-circle + Pyth. for AC" },
            highlightId: "h-t-diameter-ac",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連 $AC$，用畢氏定理求斜邊並反推直徑", en: "Draw $AC$, compute $\\sqrt{125}$ & identify diameter" },
        latex: [
          "\\text{連 } AC \\text{。在 } \\triangle ABC \\text{ 中，} \\angle ABC = 90^{\\circ}",
          "AC = \\sqrt{10^2 + 5^2} = \\sqrt{125}\\text{ cm} \\quad (\\text{畢氏定理})",
          "\\text{故 } AC \\text{ 為該圓的直徑} \\quad (\\text{半圓上的圓周角逆定理})",
        ],
        explanation: {
          "zh-HK": "連接 $A$ 與 $C$ 後，在直角 $\\triangle ABC$ 由畢氏定理算得斜邊 $AC = \\sqrt{125}\\text{ cm}$；同時因 $\\angle ABC = 90^{\\circ}$，$AC$ 必是直徑。",
          en: "Joining $AC$ gives $AC = \\sqrt{10^2 + 5^2} = \\sqrt{125}\\text{ cm}$ by Pythagoras, and converse of angle in semi-circle guarantees $AC$ is a diameter.",
        },
        highlightId: "h-fwd-20q22-1",
        reasonChips: [
          {
            id: "rc-20q22-f1",
            label: { "zh-HK": "畢氏定理＋半圓上的圓周角逆定理", en: "Pyth. + converse semi-circle" },
            highlightId: "h-fwd-20q22-1",
            derivedOverlay: {
              segments: [
                { a: "A", b: "C", tone: "derived", strokeHidden: true, label: "√125 cm", labelOffset: [-10, -14] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連 $AD$，利用直徑得出直角 $\\angle ADC = 90^{\\circ}$", en: "Draw $AD$ to get right angle $\\angle ADC = 90^{\\circ}$" },
        latex: [
          "\\text{連 } AD \\text{。因 } AC \\text{ 為直徑，}",
          "\\angle ADC = 90^{\\circ} \\quad (\\text{半圓上的圓周角})",
        ],
        explanation: {
          "zh-HK": "把直徑端點 $A$ 與 $D$ 相連，所對的圓周角 $\\angle ADC$ 必為直角 $90^{\\circ}$，於是 $\\triangle ACD$ 成為直角三角形。",
          en: "Joining $AD$ turns $\\triangle ACD$ into a right-angled triangle since $\\angle ADC = 90^{\\circ}$ (angle in semi-circle).",
        },
        highlightId: "h-fwd-20q22-2",
        reasonChips: [
          {
            id: "rc-20q22-f2",
            label: { "zh-HK": "半圓上的圓周角 (∠ADC = 90°)", en: "∠ in semi-circle (90°)" },
            highlightId: "h-fwd-20q22-2",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由同弓形內的圓周角搬入 $\\angle CAD = 40^{\\circ}$", en: "Transfer $\\angle CAD = \\angle CED = 40^{\\circ}$ on arc $CD$" },
        latex: "\\angle CAD = \\angle CED = 40^{\\circ} \\quad (\\text{同弓形內的圓周角})",
        explanation: {
          "zh-HK": "$\\angle CAD$ 與已知的 $\\angle CED$ 同對著劣弧 $\\overset{\\frown}{CD}$，所以 $\\angle CAD = 40^{\\circ}$。",
          en: "Both $\\angle CAD$ and $\\angle CED$ subtend minor arc $\\overset{\\frown}{CD}$, giving $\\angle CAD = 40^{\\circ}$.",
        },
        highlightId: "h-fwd-20q22-3",
        reasonChips: [
          {
            id: "rc-20q22-f3",
            label: { "zh-HK": "同弓形內的圓周角 (∠CAD = 40°)", en: "∠s in the same segment (40°)" },
            highlightId: "h-fwd-20q22-3",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 48, label: "40°", labelOffset: [16, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在直角 $\\triangle ACD$ 求得 $CD \\approx 7\\text{ cm}$", en: "Compute $CD = \\sqrt{125}\\sin 40^{\\circ} \\approx 7\\text{ cm}$" },
        latex: [
          "\\text{在 } \\triangle ACD \\text{ 中，}\\sin 40^{\\circ} = \\dfrac{CD}{AC}",
          "CD = \\sqrt{125}\\sin 40^{\\circ} \\approx 7.187\\text{ cm} \\approx 7\\text{ cm} \\quad (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "在直角 $\\triangle ACD$ 中，$CD$ 為 $40^{\\circ}$ 的對邊、$AC$ 為斜邊，故 $CD = \\sqrt{125} \\sin 40^{\\circ} \\approx 7.19 \\approx 7\\text{ cm}$（選 C）。",
          en: "In right-angled $\\triangle ACD$, $CD = \\sqrt{125}\\sin 40^{\\circ} \\approx 7.19\\text{ cm} \\approx 7\\text{ cm}$ (Option C).",
        },
        highlightId: "h-fwd-20q22-4",
        reasonChips: [
          {
            id: "rc-20q22-f4",
            label: { "zh-HK": "正弦三角比得 CD ≈ 7 cm", en: "CD = √125 sin 40° ≈ 7 cm" },
            highlightId: "h-fwd-20q22-4",
            derivedOverlay: {
              segments: [
                { a: "C", b: "D", tone: "target", strokeHidden: true, label: "≈ 7 cm", labelOffset: [24, 6] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "圓周上看見直角 $\\angle ABC = 90^{\\circ}$ 就是雙重發動機：先連對邊變斜邊並求直徑長，再朝目標邊補一條弦利用「半圓上的圓周角」開出第二個直角三角形！",
      en: "An inscribed $90^{\\circ}$ angle works in reverse: join its chord to compute the diameter length, then connect the diameter to your target chord to create a second right triangle!",
    },
    commonTrap: {
      "zh-HK": "誤用 $AB = 10$ 直接乘 $\\sin 40^{\\circ}$ 算成 $6.4 \\approx 6\\text{ cm}$（選 B），或誤把 $\\cos 40^{\\circ}$ 當對邊（$\\sqrt{125}\\cos 40^{\\circ} \\approx 8.56$ 或 $10\\cos 40^{\\circ} \\approx 7.66 \\approx 8\\text{ cm}$，選 D）。",
      en: "Using $AB=10$ instead of diameter $\\sqrt{125}$ gives $10\\sin 40^{\\circ} \\approx 6\\text{ cm}$ (B) or $10\\cos 40^{\\circ} \\approx 8\\text{ cm}$ (D).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤以為 $CD = BC = 5\\text{ cm}$。", en: "Assumed $CD = BC = 5\\text{ cm}$." },
        check: { "zh-HK": "題幹只給定 $BC = 5$，且弧 $BC$ 與弧 $CD$ 不相等，$CD = \\sqrt{125}\\sin 40^{\\circ} \\approx 7\\text{ cm}$。", en: "$BC$ and $CD$ subtend different angles; $CD \\approx 7.19\\text{ cm}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "拿直角邊 $AB = 10$ 當斜邊算 $10 \\sin 40^{\\circ} \\approx 6.43 \\approx 6\\text{ cm}$。", en: "Computed $10\\sin 40^{\\circ} \\approx 6.43 \\approx 6\\text{ cm}$ instead of using $\\sqrt{125}$." },
        check: { "zh-HK": "直角 $\\triangle ACD$ 的斜邊是直徑 $AC = \\sqrt{125} \\approx 11.18\\text{ cm}$，所以 $11.18 \\sin 40^{\\circ} \\approx 7.19 \\approx 7\\text{ cm}$。", en: "Hypotenuse is diameter $AC = \\sqrt{125} \\approx 11.18$, giving $7.19 \\approx 7\\text{ cm}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：約 $7\\text{ cm}$。", en: "Correct: $\\approx 7\\text{ cm}$." },
        check: { "zh-HK": "$\\sqrt{125}\\sin 40^{\\circ} \\approx 7.187\\text{ cm}$，準確至最接近整數為 $7\\text{ cm}$。", en: "$\\sqrt{125}\\sin 40^{\\circ} \\approx 7.187\\text{ cm}$ rounds to $7\\text{ cm}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "對角位置用錯 $\\cos 40^{\\circ}$（$10 \\cos 40^{\\circ} \\approx 7.66 \\approx 8\\text{ cm}$）。", en: "Used cosine instead of sine ($10\\cos 40^{\\circ} \\approx 7.66 \\approx 8\\text{ cm}$)." },
        check: { "zh-HK": "$CD$ 正對 $\\angle CAD = 40^{\\circ}$，應取對邊 $\\sin 40^{\\circ}$ 配合直徑 $\\sqrt{125}$。", en: "$CD$ is opposite $\\angle CAD = 40^{\\circ}$, so use $\\sin 40^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：弦長 $CD$", en: "Target: length $CD$" },
        segments: [{ a: "C", b: "D", tone: "target", dashed: true, label: "?", labelOffset: [22, 6] }],
      },
      "h-given-sides": {
        id: "h-given-sides",
        caption: { "zh-HK": "題幹直接資料：$AB = 10\\text{ cm}$，$BC = 5\\text{ cm}$", en: "Direct stem data: $AB=10$, $BC=5$" },
        segments: [
          { a: "A", b: "B", tone: "primary", label: "10 cm", labelOffset: [-26, -14] },
          { a: "B", b: "C", tone: "primary", label: "5 cm", labelOffset: [22, -16] },
        ],
      },
      "h-given-abc90": {
        id: "h-given-abc90",
        caption: { "zh-HK": "題幹直接資料：$\\angle ABC = 90^{\\circ}$", en: "Direct stem data: $\\angle ABC = 90^{\\circ}$" },
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 }],
      },
      "h-given-ced": {
        id: "h-given-ced",
        caption: { "zh-HK": "題幹直接資料：$\\angle CED = 40^{\\circ}$", en: "Direct stem data: $\\angle CED = 40^{\\circ}$" },
        angles: [{ vertex: "E", arm1: "C", arm2: "D", tone: "primary", radius: 34, label: "40°", labelOffset: [10, -4] }],
      },
      "h-t-diameter-ac": {
        id: "h-t-diameter-ac",
        caption: { "zh-HK": "連 $AC$：由畢氏定理求得直徑 $AC = \\sqrt{125}\\text{ cm}$", en: "Join $AC$: diameter $AC = \\sqrt{125}\\text{ cm}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [{ a: "A", b: "C", tone: "auxiliary", dashed: true, label: "√125", labelOffset: [-10, -14] }],
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 14 }],
      },
      "h-t-semi-adc": {
        id: "h-t-semi-adc",
        caption: { "zh-HK": "連 $AD$：由直徑 $AC$ 得半圓直角 $\\angle ADC = 90^{\\circ}$", en: "Join $AD$: diameter $AC$ gives $\\angle ADC = 90^{\\circ}$" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [{ vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 }],
      },
      "h-t-same-seg": {
        id: "h-t-same-seg",
        caption: { "zh-HK": "同弧 $\\overset{\\frown}{CD}$ 上的同弓形圓周角：$\\angle CAD = \\angle CED = 40^{\\circ}$", en: "Angles on arc $CD$: $\\angle CAD = \\angle CED = 40^{\\circ}$" },
        segments: [
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
          { a: "A", b: "C", tone: "secondary" },
        ],
        circleArcs: [{ centerId: "O", from: "C", to: "D", tone: "secondary" }],
        angles: [
          { vertex: "E", arm1: "C", arm2: "D", tone: "secondary", radius: 34, label: "40°", labelOffset: [10, -4] },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 48, label: "40°", labelOffset: [16, 4] },
        ],
      },
      "h-fwd-20q22-1": {
        id: "h-fwd-20q22-1",
        caption: { "zh-HK": "在 $\\triangle ABC$ 由畢氏定理算得直徑 $AC = \\sqrt{125}\\text{ cm}$", en: "Diameter $AC = \\sqrt{125}\\text{ cm}$ from $\\triangle ABC$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [{ a: "A", b: "C", tone: "derived", label: "√125 cm", labelOffset: [-10, -14] }],
      },
      "h-fwd-20q22-2": {
        id: "h-fwd-20q22-2",
        caption: { "zh-HK": "直徑對出的圓周角 $\\angle ADC = 90^{\\circ}$", en: "Inscribed angle $\\angle ADC = 90^{\\circ}$ on diameter $AC$" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        angles: [{ vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 }],
      },
      "h-fwd-20q22-3": {
        id: "h-fwd-20q22-3",
        caption: { "zh-HK": "對同一段劣弧 $\\overset{\\frown}{CD}$：$\\angle CAD = \\angle CED = 40^{\\circ}$", en: "Same arc $CD$: $\\angle CAD = \\angle CED = 40^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "C", to: "D", tone: "secondary" }],
        angles: [
          { vertex: "E", arm1: "C", arm2: "D", tone: "secondary", radius: 34, label: "40°", labelOffset: [10, -4] },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 48, label: "40°", labelOffset: [16, 4] },
        ],
      },
      "h-fwd-20q22-4": {
        id: "h-fwd-20q22-4",
        caption: { "zh-HK": "在直角 $\\triangle ACD$ 解出 $CD = \\sqrt{125}\\sin 40^{\\circ} \\approx 7\\text{ cm}$", en: "Right $\\triangle ACD$: $CD = \\sqrt{125}\\sin 40^{\\circ} \\approx 7\\text{ cm}$" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [{ a: "C", b: "D", tone: "target", label: "≈ 7 cm", labelOffset: [24, 6] }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 14 },
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 48, label: "40°", labelOffset: [16, 4] },
        ],
      },
    },
  },
  {
    id: "dse-2020-p2-q20",
    questionId: "dse-2020-p2-q20",
    wave: 4,
    topicIds: ["jr-19", "jr-21"],
    badge: {
      "zh-HK": "Wave 4 · 等邊遇上雙等腰：邊長連鎖搬出底角（Section A）",
      en: "Wave 4 · Equilateral + Twin Isosceles Chain & Angles at a Point (Section A)",
    },
    title: {
      "zh-HK": "2020 P2 Q20 · 先靠「等角對邊相等」連起 $BC = AC = CD = CE$：轉同頂角鎖出 $29^{\\circ}$",
      en: "2020 P2 Q20 · Chain Equal Sides BC = AC = CD = CE, then Angles at Point C",
    },
    topicTag: {
      "zh-HK": "jr-19 / jr-21 全等與角度 · 等邊、等腰性質與同頂角",
      en: "jr-19 / jr-21 Triangles & Polygons · Equilateral, Isosceles & Angles at a Point",
    },
    summary: {
      "zh-HK":
        "這題的隱藏轉折不在算角，而在「串等邊」：等邊 $\\triangle ABC$ 送來 $BC = AC$ 與 $\\angle ACB = 60^{\\circ}$；上方 $\\triangle ACD$ 給兩底角 $40^{\\circ}$ 相等，立刻由「等角對邊相等」得 $AC = CD$；再接上已知 $CD = CE$，四條邊連成一條鍊 $BC = AC = CD = CE$——從而證明所求角所在的 $\\triangle BCE$ 原來是等腰三角形（$BC = CE$）！再用頂點 $C$ 四角周角 $360^{\\circ}$ 算出頂角 $\\angle BCE = 122^{\\circ}$，底角 $\\angle CBE = 29^{\\circ}$。",
      en: "First chain the equal segments: equilateral $\\triangle ABC$ gives $BC = AC$ (and $\\angle ACB = 60^{\\circ}$), $\\angle ADC = \\angle CAD = 40^{\\circ}$ gives $AC = CD$ (sides opp. eq. angles), and given $CD = CE$ completes $BC = CE$—so $\\triangle BCE$ is isosceles! Next find $\\angle ACD = 100^{\\circ}$ in $\\triangle ACD$, use angles at point $C$ for $\\angle BCE = 360^{\\circ} - 60^{\\circ} - 100^{\\circ} - 78^{\\circ} = 122^{\\circ}$, and get $\\angle CBE = (180^{\\circ} - 122^{\\circ})/2 = 29^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABC$ 是一個等邊三角形", en: "$ABC$ is an equilateral triangle" },
        translationId: "t-equil-abc",
      },
      { text: { "zh-HK": "，而 ", en: " and " } },
      {
        text: { "zh-HK": "$CDE$ 是等腰三角形且 $CD = CE$", en: "$CDE$ is an isosceles triangle with $CD = CE$" },
        translationId: "t-isos-chain",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle DCE = 78^{\\circ}$ 及 $\\angle ADC = \\angle CAD = 40^{\\circ}$", en: "$\\angle DCE = 78^{\\circ}$ and $\\angle ADC = \\angle CAD = 40^{\\circ}$" },
        translationId: "t-acd-40",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle CBE =$", en: "$\\angle CBE =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-20-equil",
        kind: "equal",
        kindLabel: { "zh-HK": "等邊記號", en: "Equilateral" },
        stemFact: { "zh-HK": "$\\triangle ABC$ 為等邊三角形", en: "$\\triangle ABC$ is equilateral" },
        markNote: {
          "zh-HK": "在 $\\triangle ABC$ 三邊 $AB, BC, AC$ 標出藍色單短線",
          en: "Mark equal single ticks on all three sides $AB, BC, AC$",
        },
        highlightId: "h-given-equil",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "B", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "A", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q20-20-cdce",
        kind: "equal",
        kindLabel: { "zh-HK": "等腰記號", en: "Equal sides" },
        stemFact: { "zh-HK": "$CD = CE$", en: "$CD = CE$" },
        markNote: {
          "zh-HK": "先在 $CD$ 與 $CE$ 標出藍色雙短線（待會會和單短線連起來）",
          en: "Mark double ticks on $CD$ and $CE$",
        },
        highlightId: "h-given-cdce",
        persistentOverlay: {
          segments: [
            { a: "C", b: "D", tone: "primary", tickCount: 2, strokeHidden: true },
            { a: "C", b: "E", tone: "primary", tickCount: 2, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q20-20-angles",
        kind: "angle",
        kindLabel: { "zh-HK": "角度條件", en: "Given angles" },
        stemFact: { "zh-HK": "$\\angle DCE = 78^{\\circ}$，$\\angle ADC = \\angle CAD = 40^{\\circ}$", en: "$\\angle DCE=78^{\\circ}$, $\\angle ADC=\\angle CAD=40^{\\circ}$" },
        markNote: {
          "zh-HK": "在 $C$ 右側標 $78^{\\circ}$，並在上方 $A, D$ 標出兩隻 $40^{\\circ}$",
          en: "Mark $78^{\\circ}$ at $C$ and both $40^{\\circ}$ base angles in $\\triangle ACD$",
        },
        highlightId: "h-given-angles",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 26, label: "78°", labelOffset: [6, 0] },
            { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 34, label: "40°", labelOffset: [-6, 2] },
            { vertex: "A", arm1: "D", arm2: "C", tone: "primary", radius: 34, label: "40°", labelOffset: [6, 2] },
          ],
        },
      },
      {
        id: "dm-q20-20-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle CBE$", en: "Find $\\angle CBE$" },
        markNote: {
          "zh-HK": "在左下頂點 $B$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at $B$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 68, label: "?", labelOffset: [-4, 2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-equil-abc",
        cue: {
          "zh-HK": "$\\triangle ABC$ 是等邊三角形",
          en: "$\\triangle ABC$ is an equilateral triangle",
        },
        translation: {
          "zh-HK": "等邊三角形同時給出角度與邊長兩份禮物：內角 $\\angle ACB = 60^{\\circ}$，且 $BC = AC$，讓左側與中心點 $C$ 成功交棒！",
          en: "Equilateral $\\triangle ABC$ hands over both an angle and an equal side: $\\angle ACB = 60^{\\circ}$ and $BC = AC$!",
        },
        figureAction: {
          "zh-HK": "在 $\\triangle ABC$ 的點 $C$ 標出 $60^{\\circ}$，並記住 $BC = AC$",
          en: "Mark $\\angle ACB = 60^{\\circ}$ and note $BC = AC$",
        },
        highlightId: "h-t-equil-abc",
        reasonChips: [
          {
            id: "rc-20q20-t1",
            label: { "zh-HK": "等邊三角形性質 (∠ACB = 60°, BC = AC)", en: "prop. of equil. △" },
            highlightId: "h-t-equil-abc",
          },
        ],
      },
      {
        id: "t-acd-40",
        cue: {
          "zh-HK": "$\\angle ADC = \\angle CAD = 40^{\\circ}$（上三角形底角相等）",
          en: "$\\angle ADC = \\angle CAD = 40^{\\circ}$ in $\\triangle ACD$",
        },
        translation: {
          "zh-HK": "上方 $\\triangle ACD$ 的兩隻底角同為 $40^{\\circ}$，不僅可由三角形內角和求得頂角 $\\angle ACD$，更關鍵的是「等角對邊相等」送來 $AC = CD$，把左側的 $BC$ 與右側的 $CE$ 徹底接通！",
          en: "Two equal $40^{\\circ}$ base angles in $\\triangle ACD$ determine apex $\\angle ACD$ by angle sum of triangle and, crucially, yield $AC = CD$ by sides opposite equal angles—bridging $BC$ to $CE$!",
        },
        figureAction: {
          "zh-HK": "鎖定 $\\triangle ACD$ 頂角 $\\angle ACD$，並把 $AC = CD$ 串上相同單線記號",
          en: "Locate apex $\\angle ACD$ and mark $AC = CD$",
        },
        highlightId: "h-t-acd-40",
        reasonChips: [
          {
            id: "rc-20q20-t2",
            label: { "zh-HK": "等角對邊相等 + 三角形內角和 (求 ∠ACD)", en: "sides opp. eq. ∠s + ∠ sum of △" },
            highlightId: "h-t-acd-40",
          },
        ],
        proofReasons: [{ id: "sides-opp-eq-angles", zh: "等角對邊相等", en: "sides opp. eq. ∠s" }],
      },
      {
        id: "t-isos-chain",
        cue: {
          "zh-HK": "$CD = CE$ 串成 $BC = CE$，再合點 $C$ 四角包抄 $\\triangle BCE$",
          en: "$CD = CE$ completes $BC = CE$; wrap around point $C$",
        },
        translation: {
          "zh-HK": "既然 $BC = AC = CD = CE$，那麼底部的 $\\triangle BCE$ 就是等腰三角形！繞中心點 $C$ 一圈共有四隻角（$\\angle ACB$、$\\angle ACD$、$\\angle DCE$ 與 $\\angle BCE$），由「同頂角」總和 $360^{\\circ}$ 減出頂角 $\\angle BCE$，就能求出等腰底角！",
          en: "With $BC = AC = CD = CE$, $\\triangle BCE$ is isosceles! Around point $C$, angles at a point ($360^{\\circ}$) give apex $\\angle BCE = 360^{\\circ} - \\angle ACB - \\angle ACD - \\angle DCE$, locking base angle $\\angle CBE$!",
        },
        figureAction: {
          "zh-HK": "點亮 $BC = CE$ 等腰符號，圍繞中心點 $C$ 用同頂角鎖定頂角 $\\angle BCE$",
          en: "Highlight $BC = CE$ and target apex $\\angle BCE$ via angles at point $C$",
        },
        highlightId: "h-t-bce-chain",
        reasonChips: [
          {
            id: "rc-20q20-t3",
            label: { "zh-HK": "同頂角 + 等腰三角形底角", en: "∠s at a pt. + base ∠s, isos. △" },
            highlightId: "h-t-bce-chain",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "20q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把 $\\triangle BCE$ 證明成等腰（$BC = CE$），再用頂角 $\\angle BCE$ 求底角",
          en: "Goal: prove $BC = CE$ so $\\angle CBE$ follows from $\\angle BCE$ in isosceles $\\triangle BCE$",
        },
        questionPrompt: {
          "zh-HK": "要求底部 $\\triangle BCE$ 的左底角 $\\angle CBE$，只看這個三角形現在一個數字也沒有！哪兩樣條件能合起來破案？",
          en: "Triangle $\\triangle BCE$ appears empty at first glance! Which two facts unlock $\\angle CBE$?",
        },
        move: {
          "zh-HK": "在 $\\triangle BCE$ 只要證明 $BC = CE$（等腰三角形底角相等）並求得頂角 $\\angle BCE$，即可由三角形內角和表出 $\\angle CBE = \\frac{180^{\\circ} - \\angle BCE}{2}$！",
          en: "In $\\triangle BCE$, proving $BC = CE$ (equal base angles) and finding apex $\\angle BCE$ determine $\\angle CBE = (180^{\\circ} - \\angle BCE)/2$ by angle sum of triangle!",
        },
        needsLabel: {
          "zh-HK": "邊長連鎖（支線 A）＋ 繞點 $C$ 算角（支線 B）",
          en: "Equal-side chain (A) + angles at point $C$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "等腰邊 BC = CE 與頂角 ∠BCE", en: "Equal sides BC = CE & apex ∠BCE" },
          theorem: { "zh-HK": "等腰三角形底角 (base ∠s, isos. △) + 三角形內角和 (∠ sum of △)", en: "base ∠s, isos. △ + ∠ sum of △" },
          to: { "zh-HK": "目標底角 ∠CBE", en: "Target base angle ∠CBE" },
        },
        highlightId: "h-t-bce-chain",
        reasonChips: [
          {
            id: "rc-20q20-l0",
            label: { "zh-HK": "鎖定等腰 △BCE", en: "Isolate isosceles △BCE" },
            highlightId: "h-t-bce-chain",
          },
        ],
        proofReasons: [
          { id: "base-isos", zh: "等腰三角形底角", en: "base ∠s, isos. △" },
          { id: "angle-sum-tri", zh: "三角形內角和", en: "∠ sum of △" },
        ],
      },
      {
        id: "20q20-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A：證明 $BC = CE$（從「等角對邊相等」接駁等邊與等腰）",
          en: "Branch A: chain $BC = AC = CD = CE$",
        },
        questionPrompt: {
          "zh-HK": "已知 $BC = AC$（等邊），且 $CD = CE$（題幹），中間缺哪一座橋把 $AC$ 和 $CD$ 連起來？",
          en: "Given $BC = AC$ (equilateral) and $CD = CE$, why is $AC = CD$?",
        },
        move: {
          "zh-HK": "在 $\\triangle ACD$ 兩角同為 $40^{\\circ}$，由「等角對邊相等」得 $AC = CD$，三段等號合體即得 $BC = CE$！",
          en: "Because $\\angle ADC = \\angle CAD = 40^{\\circ}$, sides opposite equal angles give $AC = CD$, yielding $BC = CE$!",
        },
        reasoning: {
          from: { "zh-HK": "等邊 △ABC、∠ADC = ∠CAD = 40° 及 CD = CE", en: "Equil. △ABC, ∠ADC = ∠CAD = 40° & CD = CE" },
          theorem: { "zh-HK": "等邊三角形性質 + 等角對邊相等 (sides opp. eq. ∠s)", en: "prop. of equil. △ + sides opp. eq. ∠s" },
          to: { "zh-HK": "BC = AC = CD = CE（即 △BCE 等腰）", en: "BC = AC = CD = CE (isos. △BCE)" },
        },
        highlightId: "h-t-acd-40",
        reasonChips: [
          {
            id: "rc-20q20-l1a",
            label: { "zh-HK": "等角對邊相等 (BC = CE)", en: "sides opp. eq. ∠s → BC = CE" },
            highlightId: "h-t-acd-40",
          },
        ],
      },
      {
        id: "20q20-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B：在中心點 $C$ 由同頂角 $360^{\\circ}$ 得出頂角 $\\angle BCE$",
          en: "Branch B: angles at point $C$ ($360^{\\circ}$) determine apex $\\angle BCE$",
        },
        questionPrompt: {
          "zh-HK": "包圍點 $C$ 的另外三隻角分別是 $\\angle ACB$、$\\angle ACD$、$\\angle DCE$，它們各從哪個條件得出？",
          en: "How are the three neighbouring angles around point $C$ ($\\angle ACB$, $\\angle ACD$, $\\angle DCE$) determined?",
        },
        move: {
          "zh-HK": "由等邊三角形得 $\\angle ACB = 60^{\\circ}$、由 $\\triangle ACD$ 三角形內角和得 $\\angle ACD$、題幹給 $\\angle DCE = 78^{\\circ}$；再於點 $C$ 用同頂角 $360^{\\circ}$ 減出 $\\angle BCE$！",
          en: "Combine equilateral $\\angle ACB = 60^{\\circ}$, $\\angle ACD$ by angle sum of $\\triangle ACD$, and given $\\angle DCE = 78^{\\circ}$ via angles at point $C$ ($360^{\\circ}$) to find $\\angle BCE$!",
        },
        reasoning: {
          from: { "zh-HK": "∠ACB = 60°、∠ACD (由 △ACD) 及 ∠DCE = 78°", en: "∠ACB = 60°, ∠ACD (from △ACD) & ∠DCE = 78°" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △) + 同頂角 (∠s at a pt.)", en: "∠ sum of △ + ∠s at a pt." },
          to: { "zh-HK": "頂角 ∠BCE (= 360° − ∠ACB − ∠ACD − ∠DCE)", en: "Apex ∠BCE (= 360° − ∠ACB − ∠ACD − ∠DCE)" },
        },
        highlightId: "h-fwd-20q20-3",
        reasonChips: [
          {
            id: "rc-20q20-l1b",
            label: { "zh-HK": "三角形內角和 + 同頂角 → 求 ∠BCE", en: "∠ sum of △ + ∠s at a pt. → ∠BCE" },
            highlightId: "h-fwd-20q20-3",
          },
        ],
        proofReasons: [
          { id: "angles-at-pt", zh: "同頂角", en: "∠s at a pt." },
          { id: "angle-sum-tri", zh: "三角形內角和", en: "∠ sum of △" },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "串起等邊鏈 $BC = AC = CD = CE$ 並記下 $\\angle ACB = 60^{\\circ}$", en: "Chain $BC = AC = CD = CE$ and mark $\\angle ACB = 60^{\\circ}$" },
        latex: [
          "BC = AC \\quad (\\text{等邊三角形性質，且 } \\angle ACB = 60^{\\circ})",
          "AC = CD \\quad (\\text{等角對邊相等，因 } \\angle ADC = \\angle CAD = 40^{\\circ})",
          "\\because CD = CE,\\ \\therefore BC = CE",
        ],
        explanation: {
          "zh-HK": "先由等邊 $\\triangle ABC$ 得 $\\angle ACB = 60^{\\circ}$ 與 $BC = AC$，再由 $\\triangle ACD$ 兩底角相等得 $AC = CD$，接上 $CD = CE$ 即證明 $BC = CE$。",
          en: "Equilateral $\\triangle ABC$ gives $\\angle ACB = 60^{\\circ}$ and $BC = AC$; equal $40^{\\circ}$ angles give $AC = CD$; with $CD = CE$, we get $BC = CE$.",
        },
        highlightId: "h-fwd-20q20-1",
        reasonChips: [
          {
            id: "rc-20q20-f1",
            label: { "zh-HK": "等邊性質 + 等角對邊相等", en: "equil. △ + sides opp. eq. ∠s" },
            highlightId: "h-fwd-20q20-1",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 26, label: "60°", labelOffset: [-6, 0] },
              ],
            },
          },
        ],
        proofReasons: [{ id: "sides-opp-eq-angles", zh: "等角對邊相等", en: "sides opp. eq. ∠s" }],
      },
      {
        step: 2,
        title: { "zh-HK": "在 $\\triangle ACD$ 求頂角 $\\angle ACD = 100^{\\circ}$", en: "Find top angle $\\angle ACD = 100^{\\circ}$" },
        latex: "\\angle ACD = 180^{\\circ} - 40^{\\circ} - 40^{\\circ} = 100^{\\circ} \\quad (\\triangle \\text{內角和})",
        explanation: {
          "zh-HK": "上方等腰 $\\triangle ACD$ 兩底角均為 $40^{\\circ}$，由三角形內角和算得頂角 $\\angle ACD = 100^{\\circ}$。",
          en: "In $\\triangle ACD$, two $40^{\\circ}$ base angles leave $\\angle ACD = 100^{\\circ}$ by angle sum of triangle.",
        },
        highlightId: "h-fwd-20q20-2",
        reasonChips: [
          {
            id: "rc-20q20-f2",
            label: { "zh-HK": "三角形內角和得 ∠ACD = 100°", en: "∠ sum of △ (100°)" },
            highlightId: "h-fwd-20q20-2",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 26, label: "100°", labelOffset: [0, -4] },
              ],
            },
          },
        ],
        proofReasons: [{ id: "angle-sum-tri", zh: "三角形內角和", en: "∠ sum of △" }],
      },
      {
        step: 3,
        title: { "zh-HK": "在中心點 $C$ 由同頂角算出 $\\angle BCE = 122^{\\circ}$", en: "Use angles at point $C$ to find $\\angle BCE = 122^{\\circ}$" },
        latex: "\\angle BCE = 360^{\\circ} - 60^{\\circ} - 100^{\\circ} - 78^{\\circ} = 122^{\\circ} \\quad (\\text{同頂角})",
        explanation: {
          "zh-HK": "圍繞點 $C$ 的四角總和為 $360^{\\circ}$，減去 $60^{\\circ}$、$100^{\\circ}$ 及題給 $78^{\\circ}$，得出 $\\triangle BCE$ 的頂角 $\\angle BCE = 122^{\\circ}$。",
          en: "Angles around point $C$ sum to $360^{\\circ}$: $\\angle BCE = 360^{\\circ} - 60^{\\circ} - 100^{\\circ} - 78^{\\circ} = 122^{\\circ}$.",
        },
        highlightId: "h-fwd-20q20-3",
        reasonChips: [
          {
            id: "rc-20q20-f3",
            label: { "zh-HK": "同頂角得 ∠BCE = 122°", en: "∠s at a pt. (122°)" },
            highlightId: "h-fwd-20q20-3",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "B", arm2: "E", tone: "derived", radius: 28, label: "122°", labelOffset: [0, 6] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在等腰 $\\triangle BCE$ 求出 $\\angle CBE = 29^{\\circ}$", en: "Compute $\\angle CBE = 29^{\\circ}$ in isosceles $\\triangle BCE$" },
        latex: [
          "\\angle CBE = \\angle CEB \\quad (\\text{等腰三角形底角，} BC = CE)",
          "\\angle CBE = \\dfrac{180^{\\circ} - 122^{\\circ}}{2} = 29^{\\circ} \\quad (\\triangle \\text{內角和，選 D})",
        ],
        explanation: {
          "zh-HK": "因為 $BC = CE$，$\\triangle BCE$ 兩底角相等，由三角形內角和求得 $\\angle CBE = \\frac{58^{\\circ}}{2} = 29^{\\circ}$（選 D）。",
          en: "Since $BC = CE$, base angles of $\\triangle BCE$ are equal: $\\angle CBE = (180^{\\circ} - 122^{\\circ})/2 = 29^{\\circ}$ (Option D).",
        },
        highlightId: "h-fwd-20q20-4",
        reasonChips: [
          {
            id: "rc-20q20-f4",
            label: { "zh-HK": "等腰三角形底角得 29°", en: "base ∠s, isos. △ → 29°" },
            highlightId: "h-fwd-20q20-4",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 68, label: "29°", labelOffset: [-4, 2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "見到多個三角形共頂點於 $C$（同頂角圖案），若目標三角形看似毫無線索，先檢查能不能用「等角對邊相等 + 等邊」把各邊相等記號全部傳過去！",
      en: "When multiple triangles share vertex $C$ and your target triangle looks empty of angles, test whether equal sides chain together through equilateral/isosceles pieces!",
    },
    commonTrap: {
      "zh-HK": "漏了證明 $BC = CE$ 就猜對稱亂除 $2$，或繞點 $C$ 時忘減某隻角（把 $60^{\\circ}$ 誤算或把 $(180^{\\circ}-122^{\\circ})/2$ 算錯成 $19^{\\circ}$、$24^{\\circ}$）。",
      en: "Forgetting to prove $BC = CE$ via $AC = CD$ or miscalculating angles around point $C$ leads to $19^{\\circ}$ (B) or $24^{\\circ}$ (C).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "把 $122^{\\circ}$ 算成更大的鈍角（或錯把角度減去多一個角）而得 $14^{\\circ}$。", en: "Over-estimated $\\angle BCE$ before taking half ($14^{\\circ}$)." },
        check: { "zh-HK": "$360^{\\circ} - 60^{\\circ} - 100^{\\circ} - 78^{\\circ} = 122^{\\circ}$，一半補角為 $29^{\\circ}$。", en: "$360^{\\circ} - 238^{\\circ} = 122^{\\circ}$, leaving $29^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "在繞點 $C$ 時把 $\\angle ACD$ 錯算成 $120^{\\circ}$ 導致頂角成 $142^{\\circ}$，得出 $19^{\\circ}$。", en: "Miscomputed $\\angle ACD = 120^{\\circ}$ giving $\\angle BCE = 142^{\\circ}$ and $19^{\\circ}$." },
        check: { "zh-HK": "$180^{\\circ} - 40^{\\circ} - 40^{\\circ} = 100^{\\circ}$，不是 $120^{\\circ}$；故 $\\angle CBE = 29^{\\circ}$。", en: "$180^{\\circ} - 80^{\\circ} = 100^{\\circ}$, giving $29^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "算術減錯多扣 $10^{\\circ}$ 而得 $(180^{\\circ} - 132^{\\circ}) / 2 = 24^{\\circ}$。", en: "Arithmetic slip giving $(180^{\\circ} - 132^{\\circ}) / 2 = 24^{\\circ}$." },
        check: { "zh-HK": "$60 + 100 + 78 = 238^{\\circ}$，$360 - 238 = 122^{\\circ}$，答案為 $29^{\\circ}$。", en: "$60 + 100 + 78 = 238^{\\circ}$, $360 - 238 = 122^{\\circ}$, half of $58^{\\circ}$ is $29^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$29^{\\circ}$。", en: "Correct: $29^{\\circ}$." },
        check: { "zh-HK": "檢查點 $C$ 四角和：$60^{\\circ} + 100^{\\circ} + 78^{\\circ} + 122^{\\circ} = 360^{\\circ}$；底角 $\\frac{180^{\\circ}-122^{\\circ}}{2} = 29^{\\circ}$。", en: "Sum around $C$: $60 + 100 + 78 + 122 = 360^{\\circ}$; base angle $= 29^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle CBE$", en: "Target: $\\angle CBE$" },
        angles: [{ vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 68, label: "?", labelOffset: [-4, 2] }],
      },
      "h-given-equil": {
        id: "h-given-equil",
        caption: { "zh-HK": "題幹直接資料：等邊 $\\triangle ABC$（$AB = BC = AC$）", en: "Direct stem data: equilateral $\\triangle ABC$" },
        polygons: [{ points: ["A", "B", "C"], tone: "primary" }],
      },
      "h-given-cdce": {
        id: "h-given-cdce",
        caption: { "zh-HK": "題幹直接資料：$CD = CE$", en: "Direct stem data: $CD = CE$" },
        polygons: [{ points: ["C", "D", "E"], tone: "primary" }],
      },
      "h-given-angles": {
        id: "h-given-angles",
        caption: { "zh-HK": "題幹直接資料：$78^{\\circ}$ 與兩隻底角 $40^{\\circ}$", en: "Direct stem data: $78^{\\circ}$ and two $40^{\\circ}$ angles" },
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 26, label: "78°", labelOffset: [6, 0] },
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 34, label: "40°", labelOffset: [-6, 2] },
          { vertex: "A", arm1: "D", arm2: "C", tone: "primary", radius: 34, label: "40°", labelOffset: [6, 2] },
        ],
      },
      "h-t-equil-abc": {
        id: "h-t-equil-abc",
        caption: { "zh-HK": "等邊三角形：$\\angle ACB = 60^{\\circ}$ 且 $BC = AC$", en: "Equilateral $\\triangle ABC$: $60^{\\circ}$ & $BC = AC$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        angles: [{ vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 26, label: "60°", labelOffset: [-6, 0] }],
      },
      "h-t-acd-40": {
        id: "h-t-acd-40",
        caption: { "zh-HK": "兩底角 $40^{\\circ}$ 得 $AC = CD$ 與頂角 $\\angle ACD = 100^{\\circ}$", en: "$40^{\\circ}$ base angles give $AC = CD$ & $\\angle ACD = 100^{\\circ}$" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        segments: [
          { a: "A", b: "C", tone: "derived", tickCount: 1 },
          { a: "C", b: "D", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 34, label: "40°", labelOffset: [-6, 2] },
          { vertex: "A", arm1: "D", arm2: "C", tone: "secondary", radius: 34, label: "40°", labelOffset: [6, 2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 26, label: "100°", labelOffset: [0, -4] },
        ],
      },
      "h-t-bce-chain": {
        id: "h-t-bce-chain",
        caption: { "zh-HK": "傳導得出等腰 $BC = CE$，由同頂角包出頂角 $\\angle BCE = 122^{\\circ}$", en: "Chain $BC = CE$ & compute $\\angle BCE = 122^{\\circ}$ around $C$" },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
          { a: "C", b: "E", tone: "derived", tickCount: 1 },
        ],
        angles: [{ vertex: "C", arm1: "B", arm2: "E", tone: "derived", radius: 28, label: "122°", labelOffset: [0, 6] }],
      },
      "h-fwd-20q20-1": {
        id: "h-fwd-20q20-1",
        caption: { "zh-HK": "$\\angle ACB = 60^{\\circ}$ 並連貫傳等出 $BC = CE$", en: "$\\angle ACB = 60^{\\circ}$ & chain $BC = CE$" },
        segments: [
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
          { a: "A", b: "C", tone: "secondary", tickCount: 1 },
          { a: "C", b: "D", tone: "secondary", tickCount: 1 },
          { a: "C", b: "E", tone: "derived", tickCount: 1 },
        ],
        angles: [{ vertex: "C", arm1: "A", arm2: "B", tone: "derived", radius: 26, label: "60°", labelOffset: [-6, 0] }],
      },
      "h-fwd-20q20-2": {
        id: "h-fwd-20q20-2",
        caption: { "zh-HK": "$\\triangle ACD$ 內角和得 $\\angle ACD = 100^{\\circ}$", en: "$\\angle ACD = 100^{\\circ}$ in $\\triangle ACD$" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        angles: [{ vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 26, label: "100°", labelOffset: [0, -4] }],
      },
      "h-fwd-20q20-3": {
        id: "h-fwd-20q20-3",
        caption: { "zh-HK": "圍繞點 $C$ 用同頂角算出 $\\angle BCE = 122^{\\circ}$", en: "Angles at $C$ give $\\angle BCE = 122^{\\circ}$" },
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 26, label: "60°", labelOffset: [-6, 0] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 26, label: "100°", labelOffset: [0, -4] },
          { vertex: "C", arm1: "D", arm2: "E", tone: "secondary", radius: 26, label: "78°", labelOffset: [6, 0] },
          { vertex: "C", arm1: "B", arm2: "E", tone: "derived", radius: 28, label: "122°", labelOffset: [0, 6] },
        ],
      },
      "h-fwd-20q20-4": {
        id: "h-fwd-20q20-4",
        caption: { "zh-HK": "等腰 $\\triangle BCE$ 解出 $\\angle CBE = 29^{\\circ}$", en: "$\\angle CBE = 29^{\\circ}$ in isosceles $\\triangle BCE$" },
        polygons: [{ points: ["B", "C", "E"], tone: "derived" }],
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "secondary", radius: 28, label: "122°", labelOffset: [0, 6] },
          { vertex: "B", arm1: "C", arm2: "E", tone: "target", radius: 68, label: "29°", labelOffset: [-4, 2] },
        ],
      },
    },
  },
  {
    id: "dse-2020-p2-q18",
    questionId: "dse-2020-p2-q18",
    wave: 4,
    topicIds: ["jr-23", "jr-22"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 4 · 平行四邊形雙重沙漏相似與同高面積比（Section A）",
      en: "Wave 4 · Twin Hourglass Similarities & Area Ratios (Section A)",
    },
    title: {
      "zh-HK": "2020 P2 Q18 · 兩隻蝴蝶接力縮放：先算 $\\triangle BCG = 420$，再轉比算出 $\\triangle CDH = 343$",
      en: "2020 P2 Q18 · Relay Two Butterflies via Area(ΔBCG) = 420 → Area(ΔCDH) = 343 cm²",
    },
    topicTag: {
      "zh-HK": "jr-23 / jr-22 四邊形與相似 · 平行四邊形、相似面積比及同高比",
      en: "jr-23 / jr-22 Parallelograms & Similar Triangles · Area & Base Ratios",
    },
    summary: {
      "zh-HK":
        "標準「平行線蝴蝶相似＋同高面積比」四步連擊！首先在右側利用 $AD \\parallel CF$ 鎖定 $\\triangle AEG \\sim \\triangle BFG$，由 $AE:BF = 2:5$ 得出 $AG:GB = 2:5$ 及 $\\mathrm{Area}(\\triangle BFG) = 48 \\times (\\frac{5}{2})^2 = 300\\text{ cm}^2$；接著沿底邊 $CBF$ 由同高比（$BC:BF = 7:5$）跳到相鄰的 $\\triangle BCG = 420\\text{ cm}^2$。第二步轉看另一對平行邊 $AB \\parallel CD$ 帶來的蝴蝶 $\\triangle BGH \\sim \\triangle DCH$：邊比 $BG:CD = 5:7$ 給出 $GH:HC = 5:7$，在 $\\triangle BCG$ 內按 $5:12$ 分出 $\\triangle BGH = 175\\text{ cm}^2$，最後平方放大 $(\\frac{7}{5})^2$ 即得 $\\triangle CDH = 343\\text{ cm}^2$。",
      en: "A crisp two-butterfly area relay! First, $AD \\parallel CF$ gives $\\triangle AEG \\sim \\triangle BFG$ with $AE:BF = 2:5$, so $AG:GB = 2:5$ and $\\mathrm{Area}(\\triangle BFG) = 48(\\frac{5}{2})^2 = 300$. Next along $CBF$, equal height with $BC:BF = 7:5$ gives $\\mathrm{Area}(\\triangle BCG) = 420$. Then $AB \\parallel CD$ yields $\\triangle BGH \\sim \\triangle DCH$ with $BG:CD = 5:7$, giving $GH:HC = 5:7$. Splitting $\\triangle BCG$ by $5:12$ leaves $\\mathrm{Area}(\\triangle BGH) = 175$, and scaling by $(\\frac{7}{5})^2$ produces $\\mathrm{Area}(\\triangle CDH) = 343\\text{ cm}^2$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是一個平行四邊形", en: "$ABCD$ is a parallelogram" },
        translationId: "t-pgram-pairs",
      },
      { text: { "zh-HK": "。設 $E$ 為 $AD$ 上的一點，使得 ", en: ". Let $E$ be a point lying on $AD$ such that " } },
      {
        text: { "zh-HK": "$AE : ED = 2 : 5$", en: "$AE : ED = 2 : 5$" },
        translationId: "t-butterfly-1",
      },
      { text: { "zh-HK": "。把 $CB$ 延長至點 $F$，使得 $BF = DE$。$AB$ 與 $EF$ 的交點記為 $G$。已知 $BD$ 與 $CG$ 相交於點 $H$。若 ", en: ". $CB$ is produced to $F$ such that $BF = DE$. Denote the intersection of $AB$ and $EF$ by $G$. $BD$ and $CG$ intersect at $H$. If " } },
      {
        text: { "zh-HK": "$\\triangle AEG$ 的面積是 $48\\,\\mathrm{cm}^{2}$", en: "the area of $\\triangle AEG$ is $48\\,\\mathrm{cm}^{2}$" },
        translationId: "t-butterfly-2",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\triangle CDH$ 的面積是", en: "the area of $\\triangle CDH$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q18-20-pgram",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行四邊形", en: "Parallelogram" },
        stemFact: { "zh-HK": "$AD \\parallel CF$，$AB \\parallel CD$", en: "$AD \\parallel CF$, $AB \\parallel CD$" },
        markNote: {
          "zh-HK": "在上下對邊 $AD, CB$ 標單箭號，左右對邊 $AB, CD$ 標雙箭號",
          en: "Mark parallel chevrons on $AD // CB$ and $AB // CD$",
        },
        highlightId: "h-given-pgram",
        persistentOverlay: {
          segments: [
            { a: "D", b: "A", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "C", b: "B", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "A", b: "B", tone: "primary", parallelCount: 2, strokeHidden: true },
            { a: "D", b: "C", tone: "primary", parallelCount: 2, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q18-20-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "分段比例", en: "Segment ratio" },
        stemFact: { "zh-HK": "$AE : ED = 2 : 5$ 且 $BF = DE$", en: "$AE : ED = 2 : 5$ & $BF = DE$" },
        markNote: {
          "zh-HK": "在頂邊 $AE, ED$ 上方標 $2$ 與 $5$，延長段 $BF$ 下方標 $5$",
          en: "Label $2$ on $AE$, $5$ on $ED$, and $5$ on $BF$",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "2", labelOffset: [0, -14] },
            { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "5", labelOffset: [0, -14] },
            { a: "B", b: "F", tone: "primary", strokeHidden: true, label: "5", labelOffset: [0, 16] },
          ],
        },
      },
      {
        id: "dm-q18-20-area",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle AEG) = 48\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle AEG) = 48\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在右上小三角形 $\\triangle AEG$ 內填上藍色 $48$",
          en: "Shade $\\triangle AEG$ in blue and label $48$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["A", "E", "G"], tone: "primary", strokeHidden: true, label: "48", labelOffset: [0, -2] },
          ],
        },
      },
      {
        id: "dm-q18-20-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(\\triangle CDH)$", en: "Find $\\mathrm{Area}(\\triangle CDH)$" },
        markNote: {
          "zh-HK": "在左側目標三角形 $\\triangle CDH$ 標上紅色「?」",
          en: "Highlight target $\\triangle CDH$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["C", "D", "H"], tone: "target", strokeHidden: true, label: "?" },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-pgram-pairs",
        cue: {
          "zh-HK": "$ABCD$ 是平行四邊形（對邊平行且 $BC = AD$）",
          en: "$ABCD$ is a parallelogram (opposite sides parallel and $BC = AD$)",
        },
        translation: {
          "zh-HK": "由「平行四邊形對邊」立即把頂邊總長 $AD = AE + ED$ 複製給對邊 $BC$，且同時啟動兩套平行線（上下 $AD \\parallel CF$ 與左右 $AB \\parallel CD$），各自對應一隻蝴蝶相似！",
          en: "Opposite sides of a parallelogram copy total length $AD = AE + ED$ onto $BC$, and activate two parallel pairs ($AD \\parallel CF$ and $AB \\parallel CD$)—one per hourglass!",
        },
        figureAction: {
          "zh-HK": "沿平行對邊標記 $BC = AD$ 及 $CD = AB$，同時鎖定兩隻沙漏",
          en: "Match opposite sides $BC = AD$, $CD = AB$ and locate both hourglasses",
        },
        highlightId: "h-t-pgram-7",
        reasonChips: [
          {
            id: "rc-20q18-t1",
            label: { "zh-HK": "平行四邊形對邊 (BC = AD)", en: "opp. sides of //gram" },
            highlightId: "h-t-pgram-7",
          },
        ],
      },
      {
        id: "t-butterfly-1",
        cue: {
          "zh-HK": "比例 $AE:ED = 2:5$ 與 $BF = DE$（右側第一隻蝴蝶）",
          en: "Ratio $AE:ED = 2:5$ & $BF = DE$ (Right Butterfly)",
        },
        translation: {
          "zh-HK": "因為 $AE \\parallel BF$，右上 $\\triangle AEG \\sim \\triangle BFG$（AAA），邊比為 $AE : BF = 2 : 5$！不僅能由相似三角形面積比等於邊長比平方，從 $\\triangle AEG$ 推出 $\\mathrm{Area}(\\triangle BFG)$，更同時給出斜邊比例 $AG : GB = AE : BF$，為下一隻蝴蝶準備 $BG : CD$！",
          en: "Since $AE \\parallel BF$, $\\triangle AEG \\sim \\triangle BFG$ (AAA) with ratio $AE : BF = 2 : 5$. That links $\\mathrm{Area}(\\triangle BFG)$ via the squared side ratio AND yields $AG : GB = AE : BF$ for the next butterfly!",
        },
        figureAction: {
          "zh-HK": "凸顯第一隻蝴蝶 $\\triangle AEG \\sim \\triangle BFG$，建立面積比與邊段比 $AG : GB$",
          en: "Highlight $\\triangle AEG \\sim \\triangle BFG$ for the area ratio and $AG : GB$",
        },
        highlightId: "h-t-bf1",
        reasonChips: [
          {
            id: "rc-20q18-t2",
            label: { "zh-HK": "相似三角形 (AAA) + 面積比", en: "AAA + ratio of areas" },
            highlightId: "h-t-bf1",
          },
        ],
      },
      {
        id: "t-butterfly-2",
        cue: {
          "zh-HK": "$BD$ 與 $CG$ 相交於 $H$（左側第二隻蝴蝶＋兩次同高跳轉）",
          en: "$BD$ cuts $CG$ at $H$ (Left Butterfly + Equal-Height Bridges)",
        },
        translation: {
          "zh-HK": "沿底線 $CBF$ 共頂點 $G$ 的同高比把 $\\mathrm{Area}(\\triangle BFG)$ 按 $BC : BF$ 跳轉至 $\\mathrm{Area}(\\triangle BCG)$。接著看左側蝴蝶 $\\triangle BGH \\sim \\triangle DCH$：邊比 $BG : CD$ 給出 $GH : HC$，先於 $\\triangle BCG$ 內按 $GH : GC$ 切出 $\\mathrm{Area}(\\triangle BGH)$，最後按邊比平方放大即得目標 $\\mathrm{Area}(\\triangle CDH)$！",
          en: "Along base $CBF$ (same height from $G$), scale $\\mathrm{Area}(\\triangle BFG)$ by $BC : BF$ to get $\\mathrm{Area}(\\triangle BCG)$. Next, $\\triangle BGH \\sim \\triangle DCH$ gives $GH : HC = BG : CD$: split $\\triangle BCG$ along $GC$ for $\\mathrm{Area}(\\triangle BGH)$, then scale by $(CD/BG)^2$ to find $\\mathrm{Area}(\\triangle CDH)$!",
        },
        figureAction: {
          "zh-HK": "由 $\\triangle BFG$ 經 $\\triangle BCG$ 與 $\\triangle BGH$ 接力跳轉至目標 $\\triangle CDH$",
          en: "Relay $\\triangle BFG \\to \\triangle BCG \\to \\triangle BGH \\to \\triangle CDH$",
        },
        highlightId: "h-t-bf2",
        reasonChips: [
          {
            id: "rc-20q18-t3",
            label: { "zh-HK": "同高三角形面積比 + 第二隻蝴蝶相似", en: "equal heights + AAA" },
            highlightId: "h-t-bf2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "20q18-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：經蝴蝶 $\\triangle DCH \\sim \\triangle BGH$ 反推，需先求左肩面積 $\\triangle BGH$",
          en: "Goal: link target $\\triangle CDH$ to $\\triangle BGH$ via $\\triangle BGH \\sim \\triangle DCH$",
        },
        questionPrompt: {
          "zh-HK": "目標 $\\triangle CDH$ 位在平行四邊形最左側，與右上的已知面積 $48\\text{ cm}^2$ 相隔好幾格。與 $\\triangle CDH$ 直接形成「蝴蝶相似」的是哪一個小三角形？",
          en: "Which small triangle shares vertex $H$ with $\\triangle CDH$ to form a parallel-line hourglass similarity?",
        },
        move: {
          "zh-HK": "鎖定 $\\triangle BGH \\sim \\triangle DCH$！只要知道邊比 $BG : CD$ 和相鄰面積 $\\triangle BGH$，就能平方算得 $\\triangle CDH$！",
          en: "Lock $\\triangle BGH \\sim \\triangle DCH$! Knowing $BG:CD$ and $\\mathrm{Area}(\\triangle BGH)$ solves $\\triangle CDH$!",
        },
        needsLabel: {
          "zh-HK": "需要 $\\triangle BGH$ 的面積與邊比 $BG : CD$",
          en: "Need $\\mathrm{Area}(\\triangle BGH)$ and side ratio $BG : CD$",
        },
        reasoning: {
          from: { "zh-HK": "BG // CD、相似比 BG : CD 與 Area(△BGH)", en: "BG // CD, ratio BG : CD & Area(△BGH)" },
          theorem: { "zh-HK": "相似三角形 (AAA) + 相似圖形面積比 (ratio of areas = square of side ratio)", en: "Similar △s (AAA) + area ratio = (side ratio)²" },
          to: { "zh-HK": "目標面積 Area(△CDH)", en: "Target Area(△CDH)" },
        },
        highlightId: "h-t-bf2",
        reasonChips: [
          {
            id: "rc-20q18-l0",
            label: { "zh-HK": "鎖定蝴蝶 △BGH ~ △DCH", en: "Lock △BGH ~ △DCH" },
            highlightId: "h-t-bf2",
          },
        ],
      },
      {
        id: "20q18-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "中繼橋梁：先求 $\\mathrm{Area}(\\triangle BCG)$，再沿 $GC$ 按 $GH : HC$ 切給 $\\triangle BGH$",
          en: "Bridge: find $\\mathrm{Area}(\\triangle BCG)$, then split along $GC$ by $GH : HC$ to get $\\triangle BGH$",
        },
        questionPrompt: {
          "zh-HK": "既已由蝴蝶相似得知 $GH : HC = BG : CD$，若要把面積從 $\\triangle BFG$ 傳進左側給 $\\triangle BGH$，中間應該先算出哪一個「跨線大三角形」？",
          en: "With $GH : HC = BG : CD$ from the butterfly, which larger triangle spans $CBF$ and lets you split along $GC$ directly into $\\triangle BGH$?",
        },
        move: {
          "zh-HK": "算出 $\\triangle BCG$！它與 $\\triangle BFG$ 共頂點 $G$ 同高（按底邊比 $BC : BF$ 跳轉），再於 $\\triangle BCG$ 內共頂點 $B$ 沿 $GC$ 按 $GH : GC$ 拆出 $\\mathrm{Area}(\\triangle BGH)$！",
          en: "Find $\\triangle BCG$! Share vertex $G$ with $\\triangle BFG$ (ratio $BC : BF$), then share vertex $B$ along $GC$ (ratio $GH : GC$) to get $\\mathrm{Area}(\\triangle BGH)$!",
        },
        needsLabel: {
          "zh-HK": "由右方第一隻蝴蝶求出 $\\mathrm{Area}(\\triangle BFG)$ 與邊段比 $AG : GB$",
          en: "Solve right butterfly for $\\mathrm{Area}(\\triangle BFG)$ and $AG : GB$",
        },
        reasoning: {
          from: { "zh-HK": "Area(△BFG)、底邊比 BC : BF 與比例 GH : HC", en: "Area(△BFG), base ratio BC : BF & ratio GH : HC" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, ratio of bases)", en: "Triangles with equal heights (ratio of bases)" },
          to: { "zh-HK": "Area(△BCG) → Area(△BGH)", en: "Area(△BCG) → Area(△BGH)" },
        },
        highlightId: "h-fwd-20q18-2",
        reasonChips: [
          {
            id: "rc-20q18-l1",
            label: { "zh-HK": "用 △BCG 橋接兩隻蝴蝶", en: "Bridge via △BCG" },
            highlightId: "h-fwd-20q18-2",
          },
        ],
      },
      {
        id: "20q18-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "起點第一隻蝴蝶 $\\triangle AEG \\sim \\triangle BFG$：打通面積與邊比接力",
          en: "Origin $\\triangle AEG \\sim \\triangle BFG$: start the area & ratio relay",
        },
        questionPrompt: {
          "zh-HK": "起點已知 $\\mathrm{Area}(\\triangle AEG) = 48\\text{ cm}^2$ 且 $AE : BF = 2 : 5$，第一隻蝴蝶能同時送出哪兩個關鍵資訊來驅動後續接力？",
          en: "Starting from $\\mathrm{Area}(\\triangle AEG) = 48\\text{ cm}^2$ and $AE : BF = 2 : 5$, what two pieces of information does the first butterfly unlock?",
        },
        move: {
          "zh-HK": "由 $\\triangle AEG \\sim \\triangle BFG$（AAA）同時得出：(1) $\\mathrm{Area}(\\triangle BFG)$（按邊比平方縮放）；(2) 斜邊段比 $AG : GB = 2 : 5$（進而確定 $BG : CD$），從起點一路推向 $\\mathrm{Area}(\\triangle CDH)$！",
          en: "$\\triangle AEG \\sim \\triangle BFG$ (AAA) yields both $\\mathrm{Area}(\\triangle BFG)$ (by squared side ratio) and $AG : GB = 2 : 5$ (fixing $BG : CD$), completing the full relay to $\\mathrm{Area}(\\triangle CDH)$!",
        },
        reasoning: {
          from: { "zh-HK": "AE // BF、AE : BF = 2 : 5 與 Area(△AEG) = 48 cm²", en: "AE // BF, AE : BF = 2 : 5 & Area(△AEG) = 48 cm²" },
          theorem: { "zh-HK": "相似三角形 (AAA) + 相似圖形面積比 (ratio of areas)", en: "Similar △s (AAA) + area ratio = (side ratio)²" },
          to: { "zh-HK": "AG : GB = 2 : 5 與 Area(△BFG)", en: "AG : GB = 2 : 5 & Area(△BFG)" },
        },
        highlightId: "h-t-bf1",
        reasonChips: [
          {
            id: "rc-20q18-l2",
            label: { "zh-HK": "第一隻蝴蝶 AAA + 面積比啟動接力", en: "First butterfly AAA + area ratio" },
            highlightId: "h-t-bf1",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-20q18-1",
        title: {
          "zh-HK": "平行四邊形對邊定出邊長比例尺 $2k, 5k, 7k$",
          en: "Set side ratio scale $2k, 5k, 7k$ via opposite sides",
        },
        formula: {
          "zh-HK": "設 AE = 2k，ED = 5k ⟹ AD = BC = 7k，BF = DE = 5k（平行四邊形對邊）",
          en: "Let AE = 2k, ED = 5k ⟹ AD = BC = 7k, BF = DE = 5k (opp. sides of //gram)",
        },
        detail: {
          "zh-HK": "由 $AE : ED = 2 : 5$ 設 $AE = 2k$、$ED = 5k$，得整條頂邊 $AD = 7k$。由平行四邊形對邊相等得底邊 $BC = AD = 7k$，加上題設 $BF = DE = 5k$，立即建立底線比例 $BF : BC = 5 : 7$。",
          en: "From $AE : ED = 2 : 5$, let $AE = 2k$ and $ED = 5k$, giving $AD = 7k$. Opposite sides of parallelogram $ABCD$ give $BC = AD = 7k$, and given $BF = DE = 5k$ fixes $BF : BC = 5 : 7$.",
        },
        figureAction: {
          "zh-HK": "在頂邊標出 $AE = 2k$、$ED = 5k$，在底邊標出 $BC = 7k$ 與 $BF = 5k$",
          en: "Mark $AE = 2k$, $ED = 5k$ on top and $BC = 7k$, $BF = 5k$ along the bottom",
        },
        highlightId: "h-rs-20q18-1",
        calloutLabel: { "zh-HK": "平行四邊形對邊", en: "opp. sides of //gram" },
        reasonChips: [
          {
            id: "rc-20q18-rs1",
            label: { "zh-HK": "平行四邊形對邊 (BC = 7k, BF = 5k)", en: "opp. sides of //gram (BC = 7k, BF = 5k)" },
            highlightId: "h-rs-20q18-1",
          },
        ],
        proofReasons: [
          { id: "opp-sides-pgram", zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        ],
        scaleOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, -14] },
            { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, -14] },
            { a: "B", b: "C", tone: "secondary", strokeHidden: true, label: "7k", labelOffset: [0, 16] },
            { a: "B", b: "F", tone: "primary", strokeHidden: true, label: "5k", labelOffset: [0, 16] },
          ],
        },
      },
      {
        id: "rs-20q18-2",
        title: {
          "zh-HK": "第一隻沙漏 $\\triangle AEG \\sim \\triangle BFG$（AAA）定 $AG : BG = 2 : 5$",
          en: "First hourglass $\\triangle AEG \\sim \\triangle BFG$ (AAA) fixes $AG : BG = 2 : 5$",
        },
        formula: {
          "zh-HK": "AE // BF ⟹ △AEG ∼ △BFG (AAA) ⟹ AG : BG = AE : BF = 2 : 5（AB = CD = 7 份）",
          en: "AE // BF ⟹ △AEG ∼ △BFG (AAA) ⟹ AG : BG = AE : BF = 2 : 5 (AB = CD = 7 parts)",
        },
        detail: {
          "zh-HK": "因 $AE // BF$（平行四邊形上下對邊平行），由內錯角及對頂角證得第一隻沙漏相似 $\\triangle AEG \\sim \\triangle BFG$（AAA），相似比為 $AE : BF = 2 : 5$。由此得對應邊比 $AG : BG = 2 : 5$，故 $AB = CD = 7$ 份。",
          en: "Since $AE // BF$, alternate and vertically opposite angles prove $\\triangle AEG \\sim \\triangle BFG$ (AAA) with ratio $AE : BF = 2 : 5$. Hence $AG : BG = 2 : 5$, so $AB = CD = 7$ parts.",
        },
        figureAction: {
          "zh-HK": "框出第一隻沙漏 $\\triangle AEG \\sim \\triangle BFG$，沿 $AB$ 標記 $AG : BG = 2 : 5$",
          en: "Highlight hourglass $\\triangle AEG \\sim \\triangle BFG$ and mark $AG : BG = 2 : 5$",
        },
        highlightId: "h-rs-20q18-2",
        calloutLabel: { "zh-HK": "蝴蝶相似・比 2:5", en: "AAA hourglass · 2:5" },
        reasonChips: [
          {
            id: "rc-20q18-rs2",
            label: { "zh-HK": "相似三角形 (AAA) · AG : BG = 2 : 5", en: "AAA · AG : BG = 2 : 5" },
            highlightId: "h-rs-20q18-2",
          },
        ],
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        scaleOverlay: {
          segments: [
            { a: "A", b: "G", tone: "secondary", strokeHidden: true, label: "2", labelOffset: [16, -2] },
            { a: "G", b: "B", tone: "secondary", strokeHidden: true, label: "5", labelOffset: [16, 4] },
            { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "7", labelOffset: [-18, -4] },
          ],
        },
      },
      {
        id: "rs-20q18-3",
        title: {
          "zh-HK": "第二隻沙漏 $\\triangle BGH \\sim \\triangle DCH$（AAA）定 $GH : CH = 5 : 7$",
          en: "Second hourglass $\\triangle BGH \\sim \\triangle DCH$ (AAA) fixes $GH : CH = 5 : 7$",
        },
        formula: {
          "zh-HK": "BG // CD ⟹ △BGH ∼ △DCH (AAA) ⟹ GH : CH = BG : CD = 5 : 7（GH : GC = 5 : 12）",
          en: "BG // CD ⟹ △BGH ∼ △DCH (AAA) ⟹ GH : CH = BG : CD = 5 : 7 (GH : GC = 5 : 12)",
        },
        detail: {
          "zh-HK": "因平行四邊形左右對邊平行 $BG // CD$，構成第二隻沙漏相似 $\\triangle BGH \\sim \\triangle DCH$（AAA）。配合 $BG = 5$ 份與 $CD = AB = 7$ 份，得對應邊比 $GH : CH = BG : CD = 5 : 7$（即 $GH : GC = 5 : 12$），整幅圖的比例尺已全數備齊！",
          en: "Since $BG // CD$, the second hourglass gives $\\triangle BGH \\sim \\triangle DCH$ (AAA) with ratio $BG : CD = 5 : 7$. Thus $GH : CH = 5 : 7$ (so $GH : GC = 5 : 12$), completing the entire ratio scale.",
        },
        figureAction: {
          "zh-HK": "框出第二隻沙漏 $\\triangle BGH \\sim \\triangle DCH$，沿 $GC$ 標出 $GH : CH = 5 : 7$",
          en: "Highlight hourglass $\\triangle BGH \\sim \\triangle DCH$ and mark $GH : CH = 5 : 7$ along $GC$",
        },
        highlightId: "h-rs-20q18-3",
        calloutLabel: { "zh-HK": "蝴蝶相似・比 5:7", en: "AAA hourglass · 5:7" },
        reasonChips: [
          {
            id: "rc-20q18-rs3",
            label: { "zh-HK": "相似三角形 (AAA) · GH : CH = 5 : 7", en: "AAA · GH : CH = 5 : 7" },
            highlightId: "h-rs-20q18-3",
          },
        ],
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        scaleOverlay: {
          segments: [
            { a: "G", b: "H", tone: "secondary", strokeHidden: true, label: "5", labelOffset: [-8, -14] },
            { a: "H", b: "C", tone: "secondary", strokeHidden: true, label: "7", labelOffset: [-10, -14] },
          ],
        },
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "相似面積比（$2 : 5$）：求 $\\mathrm{Area}(\\triangle BFG) = 300\\text{ cm}^2$", en: "Similar area ratio ($2 : 5$): $\\mathrm{Area}(\\triangle BFG) = 300\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle BFG) = 48 \\times \\left(\\dfrac{5}{2}\\right)^2 = 48 \\times \\dfrac{25}{4} = 300\\text{ cm}^2 \\quad (\\text{相似三角形面積比})",
        ],
        explanation: {
          "zh-HK": "由比例尺已得 $\\triangle AEG \\sim \\triangle BFG$ 相似比為 $2 : 5$，面積比為邊比平方 $(\\frac{5}{2})^2 = \\frac{25}{4}$，直接算得 $\\mathrm{Area}(\\triangle BFG) = 300\\text{ cm}^2$。",
          en: "From $\\triangle AEG \\sim \\triangle BFG$ ($2 : 5$), squaring the side ratio yields $\\mathrm{Area}(\\triangle BFG) = 48 \\times (\\frac{5}{2})^2 = 300\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-20q18-1",
        calloutLabel: { "zh-HK": "相似・面積比 2:5", en: "~ △s · area ratio 2:5" },
        reasonChips: [
          {
            id: "rc-20q18-f1",
            label: { "zh-HK": "相似三角形面積比 (300 cm²)", en: "ratio of areas (300 cm²)" },
            highlightId: "h-fwd-20q18-1",
            derivedOverlay: {
              polygons: [
                { points: ["B", "F", "G"], tone: "derived", strokeHidden: true, label: "300 cm²" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "共頂點 $G$ 同高（底比 $5 : 7$）：求 $\\mathrm{Area}(\\triangle BCG) = 420\\text{ cm}^2$", en: "Equal heights from $G$ ($5 : 7$): $\\mathrm{Area}(\\triangle BCG) = 420\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle BCG) = 300 \\times \\dfrac{BC}{BF} = 300 \\times \\dfrac{7}{5} = 420\\text{ cm}^2 \\quad (\\text{同高三角形面積比})",
        ],
        explanation: {
          "zh-HK": "$\\triangle BCG$ 與 $\\triangle BFG$ 共頂點 $G$ 同高，沿底線 $CBF$ 按底邊比 $BF : BC = 5 : 7$ 傳遞，立刻算出 $\\mathrm{Area}(\\triangle BCG) = 420\\text{ cm}^2$。",
          en: "Sharing vertex $G$ along $CBF$ with $BF : BC = 5 : 7$, equal heights yield $\\mathrm{Area}(\\triangle BCG) = 300 \\times \\frac{7}{5} = 420\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-20q18-2",
        calloutOffset: [19, 45],
        calloutLabel: { "zh-HK": "同高・底比 5:7", en: "Equal heights · 5:7" },
        reasonChips: [
          {
            id: "rc-20q18-f2",
            label: { "zh-HK": "同高面積比 (△BCG = 420)", en: "equal heights (420 cm²)" },
            highlightId: "h-fwd-20q18-2",
            derivedOverlay: {
              polygons: [
                { points: ["B", "C", "G"], tone: "derived", strokeHidden: true, label: "420 cm²", labelOffset: [-58, 28] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "共頂點 $B$ 同高（底比 $5 : 12$）：求 $\\mathrm{Area}(\\triangle BGH) = 175\\text{ cm}^2$", en: "Equal heights from $B$ ($5 : 12$): $\\mathrm{Area}(\\triangle BGH) = 175\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle BGH) = 420 \\times \\dfrac{GH}{GC} = 420 \\times \\dfrac{5}{12} = 175\\text{ cm}^2 \\quad (\\text{同高三角形面積比})",
        ],
        explanation: {
          "zh-HK": "沿線段 $GC$，由比例尺 $GH : CH = 5 : 7$ 知 $GH : GC = 5 : 12$。$\\triangle BGH$ 與 $\\triangle BCG$ 共頂點 $B$ 同高，故 $\\mathrm{Area}(\\triangle BGH) = 420 \\times \\frac{5}{12} = 175\\text{ cm}^2$。",
          en: "Along $GC$, $GH : CH = 5 : 7$ gives $GH : GC = 5 : 12$. Sharing height from $B$, $\\mathrm{Area}(\\triangle BGH) = 420 \\times \\frac{5}{12} = 175\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-20q18-3",
        calloutOffset: [108, 87],
        calloutLabel: { "zh-HK": "同高・底比 5:12", en: "Equal heights · 5:12" },
        reasonChips: [
          {
            id: "rc-20q18-f3",
            label: { "zh-HK": "同高比 5:12 (△BGH = 175)", en: "equal heights 5:12 (175)" },
            highlightId: "h-fwd-20q18-3",
            derivedOverlay: {
              polygons: [
                { points: ["B", "G", "H"], tone: "derived", strokeHidden: true, label: "175 cm²", labelOffset: [-3, -1] },
              ],
              segments: [
                { a: "G", b: "H", tone: "secondary", strokeHidden: true, label: "5", labelOffset: [-8, -14] },
                { a: "H", b: "C", tone: "secondary", strokeHidden: true, label: "7", labelOffset: [-10, -14] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "相似面積比（$5 : 7$）：求目標 $\\mathrm{Area}(\\triangle CDH) = 343\\text{ cm}^2$", en: "Similar area ratio ($5 : 7$): target $\\mathrm{Area}(\\triangle CDH) = 343\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle CDH) = 175 \\times \\left(\\dfrac{7}{5}\\right)^2 = 175 \\times \\dfrac{49}{25} = 343\\text{ cm}^2 \\quad (\\text{選 B})",
        ],
        explanation: {
          "zh-HK": "在第二隻沙漏 $\\triangle BGH \\sim \\triangle DCH$ 中，邊比為 $5 : 7$，將 $\\mathrm{Area}(\\triangle BGH) = 175$ 乘上面積比 $(\\frac{7}{5})^2 = \\frac{49}{25}$ 即得目標 $343\\text{ cm}^2$（選 B）。",
          en: "In $\\triangle BGH \\sim \\triangle DCH$ ($5 : 7$), scaling $\\mathrm{Area}(\\triangle BGH) = 175$ by $(\\frac{7}{5})^2 = \\frac{49}{25}$ yields $343\\text{ cm}^2$ (Option B).",
        },
        highlightId: "h-fwd-20q18-4",
        calloutLabel: { "zh-HK": "相似・面積比 5:7", en: "~ △s · area ratio 5:7" },
        reasonChips: [
          {
            id: "rc-20q18-f4",
            label: { "zh-HK": "相似面積比得 343 cm²", en: "ratio of areas → 343 cm²" },
            highlightId: "h-fwd-20q18-4",
            derivedOverlay: {
              polygons: [
                { points: ["C", "D", "H"], tone: "target", strokeHidden: true, label: "343 cm²" },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "平行四邊形雙截線面積題的極快心算路線：每見到一對平行邊就抓「蝴蝶相似」拿邊比＋平方換面積，中間沒平行的鄰近三角形則靠「共頂點同高比」按底邊一次方比例跳過去！驗算也可檢驗 $\\triangle BHC = 420 - 175 = 245$，且 $175 : 245 : 343 = 5^2 : (5\\cdot 7) : 7^2$ 完全吻合！",
      en: "Every parallel pair gives a butterfly (square ratios for area), and neighbouring triangles share a vertex (linear base ratio)! Cross-check $\\triangle BHC = 420 - 175 = 245$: $175 : 245 : 343 = 25 : 35 : 49$!",
    },
    commonTrap: {
      "zh-HK": "把面積比忘記平方直接乘 $\\frac{7}{5}$ 算出 $98\\text{ cm}^2$（選 A），或算出橋梁 $\\triangle BCG = 420\\text{ cm}^2$（選 C）／$\\triangle BCD = 588\\text{ cm}^2$（選 D）就誤停。",
      en: "Forgetting to square length ratios leads to $98\\text{ cm}^2$ (A), while stopping at $\\triangle BCG = 420$ (C) or $\\triangle BCD = 588$ (D) misses the final $5:7$ butterfly.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤把面積比當成一次方邊比（少做平方或錯算倍數）得出 $98\\text{ cm}^2$。", en: "Forgot to square length ratios ($98\\text{ cm}^2$)." },
        check: { "zh-HK": "相似圖形面積比等於邊長比的平方：$\\left(\\frac{7}{5}\\right)^2 = \\frac{49}{25}$。", en: "Area ratio of similar triangles equals square of side ratio." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$343\\text{ cm}^2$。", en: "Correct: $343\\text{ cm}^2$." },
        check: { "zh-HK": "三區交叉檢驗：$\\triangle BGH=175$、$\\triangle BHC=245$、$\\triangle CDH=343$，$175:245:343 = 25:35:49$ 完全無誤。", en: "Check $175:245:343 = 5^2 : 5\\cdot 7 : 7^2 = 25:35:49$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "算出了第 2 步的 $\\mathrm{Area}(\\triangle BCG) = 420\\text{ cm}^2$ 就選了答案。", en: "Stopped after Step 2 ($\\mathrm{Area}(\\triangle BCG) = 420\\text{ cm}^2$)." },
        check: { "zh-HK": "$420\\text{ cm}^2$ 是跨越整個平行四邊形的 $\\triangle BCG$，還需藉 $5:7$ 蝴蝶算進左側 $\\triangle CDH = 343\\text{ cm}^2$。", en: "$420\\text{ cm}^2$ is $\\triangle BCG$; continue via $\\triangle BGH \\sim \\triangle DCH$ to get $343\\text{ cm}^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "算出整個右半平行四邊形 $\\triangle BCD = 245 + 343 = 588\\text{ cm}^2$ 誤當答案。", en: "Computed the half-parallelogram $\\mathrm{Area}(\\triangle BCD) = 588\\text{ cm}^2$." },
        check: { "zh-HK": "所求只是左側被 $CG$ 切出的 $\\triangle CDH$（占 $\\triangle BCD$ 的 $\\frac{7}{12}$），為 $343\\text{ cm}^2$。", en: "Target $\\triangle CDH$ is $\\frac{7}{12}$ of $\\triangle BCD$, which is $343\\text{ cm}^2$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\mathrm{Area}(\\triangle CDH)$", en: "Target: $\\mathrm{Area}(\\triangle CDH)$" },
        polygons: [{ points: ["C", "D", "H"], tone: "target", label: "?" }],
      },
      "h-given-pgram": {
        id: "h-given-pgram",
        caption: { "zh-HK": "題幹直接資料：平行四邊形 $ABCD$ 對邊平行相等", en: "Direct stem data: parallelogram $ABCD$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$AE:ED = 2:5$，$BF = DE$", en: "Direct stem data: $AE:ED = 2:5$, $BF = DE$" },
        segments: [
          { a: "A", b: "E", tone: "primary", label: "2", labelOffset: [0, -14] },
          { a: "E", b: "D", tone: "primary", label: "5", labelOffset: [0, -14] },
          { a: "B", b: "F", tone: "primary", label: "5", labelOffset: [0, 16] },
        ],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle AEG) = 48\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle AEG) = 48$" },
        polygons: [{ points: ["A", "E", "G"], tone: "primary", label: "48", labelOffset: [0, -2] }],
      },
      "h-t-pgram-7": {
        id: "h-t-pgram-7",
        caption: { "zh-HK": "對邊相等得出底邊 $BC = 7$ 份", en: "Opposite sides give $BC = 7$ parts" },
        segments: [
          { a: "A", b: "D", tone: "secondary", label: "7", labelOffset: [0, -14] },
          { a: "B", b: "C", tone: "derived", label: "7", labelOffset: [0, 16] },
        ],
      },
      "h-t-bf1": {
        id: "h-t-bf1",
        caption: { "zh-HK": "第一隻蝴蝶 $\\triangle AEG \\sim \\triangle BFG$：邊比 $2:5 \\implies 300\\text{ cm}^2$", en: "Butterfly 1 ($2:5$): $\\mathrm{Area}(\\triangle BFG) = 300\\text{ cm}^2$" },
        polygons: [
          { points: ["A", "E", "G"], tone: "secondary", label: "48", labelOffset: [0, -2] },
          { points: ["B", "F", "G"], tone: "derived", label: "300 cm²" },
        ],
        segments: [
          { a: "A", b: "G", tone: "secondary", label: "2", labelOffset: [16, -2] },
          { a: "G", b: "B", tone: "derived", label: "5", labelOffset: [16, 4] },
        ],
      },
      "h-t-bf2": {
        id: "h-t-bf2",
        caption: { "zh-HK": "第二隻蝴蝶 $\\triangle BGH \\sim \\triangle DCH$：邊比 $5:7$", en: "Butterfly 2: $\\triangle BGH \\sim \\triangle DCH$ ($5:7$)" },
        polygons: [
          { points: ["B", "G", "H"], tone: "secondary", label: "175 cm²", labelOffset: [-3, -1] },
          { points: ["C", "D", "H"], tone: "target", label: "?" },
        ],
        segments: [
          { a: "G", b: "B", tone: "secondary", label: "5", labelOffset: [16, 4] },
          { a: "C", b: "D", tone: "derived", label: "7", labelOffset: [-18, -4] },
        ],
      },
      "h-rs-20q18-1": {
        id: "h-rs-20q18-1",
        caption: {
          "zh-HK": "設 $AE = 2k, ED = 5k$，由平行四邊形對邊得 $BC = 7k$ 且 $BF = 5k$",
          en: "Let $AE = 2k, ED = 5k$; opposite sides give $BC = 7k$ and $BF = 5k$",
        },
        segments: [
          { a: "A", b: "E", tone: "primary", label: "2k", labelOffset: [0, -14] },
          { a: "E", b: "D", tone: "primary", label: "5k", labelOffset: [0, -14] },
          { a: "B", b: "C", tone: "secondary", label: "7k", labelOffset: [0, 16] },
          { a: "B", b: "F", tone: "primary", label: "5k", labelOffset: [0, 16] },
        ],
      },
      "h-rs-20q18-2": {
        id: "h-rs-20q18-2",
        caption: {
          "zh-HK": "第一隻沙漏 $\\triangle AEG \\sim \\triangle BFG$（$2 : 5$）得 $AG : BG = 2 : 5$（$CD = 7$ 份）",
          en: "First hourglass $\\triangle AEG \\sim \\triangle BFG$ ($2 : 5$) gives $AG : BG = 2 : 5$",
        },
        polygons: [
          { points: ["A", "E", "G"], tone: "primary" },
          { points: ["B", "F", "G"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "G", tone: "secondary", label: "2", labelOffset: [16, -2] },
          { a: "G", b: "B", tone: "secondary", label: "5", labelOffset: [16, 4] },
          { a: "C", b: "D", tone: "primary", label: "7", labelOffset: [-18, -4] },
        ],
      },
      "h-rs-20q18-3": {
        id: "h-rs-20q18-3",
        caption: {
          "zh-HK": "第二隻沙漏 $\\triangle BGH \\sim \\triangle DCH$（$5 : 7$）得 $GH : CH = 5 : 7$",
          en: "Second hourglass $\\triangle BGH \\sim \\triangle DCH$ ($5 : 7$) gives $GH : CH = 5 : 7$",
        },
        polygons: [
          { points: ["B", "G", "H"], tone: "secondary" },
          { points: ["C", "D", "H"], tone: "primary" },
        ],
        segments: [
          { a: "G", b: "B", tone: "secondary", label: "5", labelOffset: [16, 4] },
          { a: "C", b: "D", tone: "primary", label: "7", labelOffset: [-18, -4] },
          { a: "G", b: "H", tone: "secondary", label: "5", labelOffset: [-8, -14] },
          { a: "H", b: "C", tone: "secondary", label: "7", labelOffset: [-10, -14] },
        ],
      },
      "h-fwd-20q18-1": {
        id: "h-fwd-20q18-1",
        caption: { "zh-HK": "$\\triangle AEG \\sim \\triangle BFG$（$2:5$）：$\\mathrm{Area}(\\triangle BFG) = 300\\text{ cm}^2$", en: "$\\triangle AEG \\sim \\triangle BFG$ ($2:5$): $300\\text{ cm}^2$" },
        polygons: [
          { points: ["A", "E", "G"], tone: "secondary" },
          { points: ["B", "F", "G"], tone: "derived", label: "300 cm²" },
        ],
        segments: [
          { a: "A", b: "G", tone: "secondary", label: "2", labelOffset: [16, -2] },
          { a: "G", b: "B", tone: "secondary", label: "5", labelOffset: [16, 4] },
        ],
      },
      "h-fwd-20q18-2": {
        id: "h-fwd-20q18-2",
        caption: { "zh-HK": "共頂點 $G$ 按 $BC:BF = 7:5$ 算出 $\\triangle BCG = 420\\text{ cm}^2$", en: "Equal height from $G$ ($7:5$): $\\triangle BCG = 420\\text{ cm}^2$" },
        polygons: [
          { points: ["B", "F", "G"], tone: "secondary", dashed: true },
          { points: ["B", "C", "G"], tone: "derived", label: "420 cm²", labelOffset: [-58, 28] },
        ],
      },
      "h-fwd-20q18-3": {
        id: "h-fwd-20q18-3",
        caption: { "zh-HK": "共頂點 $B$ 按 $GH:GC = 5:12$ 得 $\\triangle BGH = 175\\text{ cm}^2$", en: "$GH:GC = 5:12 \\implies \\mathrm{Area}(\\triangle BGH) = 175$" },
        polygons: [
          { points: ["B", "C", "G"], tone: "secondary", dashed: true },
          { points: ["B", "G", "H"], tone: "derived", label: "175 cm²", labelOffset: [-3, -1] },
        ],
        segments: [
          { a: "G", b: "H", tone: "secondary", label: "5", labelOffset: [-8, -14] },
          { a: "H", b: "C", tone: "secondary", label: "7", labelOffset: [-10, -14] },
        ],
      },
      "h-fwd-20q18-4": {
        id: "h-fwd-20q18-4",
        caption: { "zh-HK": "最後由邊比平方 $(\\frac{7}{5})^2$ 求得 $\\triangle CDH = 343\\text{ cm}^2$", en: "Scale $175$ by $(7/5)^2$ to get $343\\text{ cm}^2$" },
        polygons: [
          { points: ["B", "G", "H"], tone: "secondary" },
          { points: ["C", "D", "H"], tone: "target", label: "343 cm²" },
        ],
      },
    },
  },
];
