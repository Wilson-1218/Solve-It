import type { LabPrototype } from "../types.ts";

export const WAVE_5_2018: LabPrototype[] = [
  {
    id: "dse-2018-p2-q39",
    questionId: "dse-2018-p2-q39",
    wave: 5,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 5 · 切線、等弦與圓內接四邊形（Section B）",
      en: "Wave 5 · Tangent, Equal Chords & Cyclic Quad (Section B)",
    },
    title: {
      "zh-HK": "2018 P2 Q39 · 連 $AC, AD$ 兩次交錯弓形＋等弦鎖 $x = 42^{\\circ}$，對角互補得 $66^{\\circ}$",
      en: "2018 P2 Q39 · Join $AC, AD$: Alt. Segment + Equal Chords Give $x = 42^{\\circ}$ → $\\angle ABC = 66^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 交錯弓形的圓周角、等弦與圓內接四邊形",
      en: "cp-11 Circle Properties · Alt. Segment, Equal Chords & Cyclic Quads",
    },
    summary: {
      "zh-HK":
        "題目同時給切線 $TA$（$\\angle BAT = 24^{\\circ}$）、等弦 $AB = CD$ 與外角點 $\\angle AED = 72^{\\circ}$。連輔助弦 $AC$ 與 $AD$：先由交錯弓形的圓周角得 $\\angle ACB = \\angle BAT = 24^{\\circ}$，再由等弦對等圓周角得 $\\angle CAD = 24^{\\circ}$；設 $\\angle DAE = x$，再對弦 $AD$ 用一次交錯弓形的圓周角得 $\\angle ACD = x$。在 $\\triangle ACE$ 內角和列出 $72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ} \\implies x = 42^{\\circ}$，由 $\\triangle ADE$ 外角得 $\\angle ADC = 114^{\\circ}$，最後圓內接四邊形對角互補得 $\\angle ABC = 180^{\\circ} - 114^{\\circ} = 66^{\\circ}$！",
      en: "Join chords $AC$ and $AD$. By $\\angle$ in alt. segment, $\\angle ACB = \\angle BAT = 24^{\\circ}$; by equal chords ($AB = CD$), $\\angle CAD = 24^{\\circ}$. Let $\\angle DAE = x$; by $\\angle$ in alt. segment again, $\\angle ACD = x$. In $\\triangle ACE$, $72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ} \\implies x = 42^{\\circ}$. Then ext. $\\angle$ of $\\triangle ADE$ gives $\\angle ADC = 114^{\\circ}$, and opp. $\\angle$s of cyclic quad $ABCD$ give $\\angle ABC = 180^{\\circ} - 114^{\\circ} = 66^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$TA$ 是圓 $ABCD$ 於點 $A$ 的切線", en: "$TA$ is the tangent to the circle $ABCD$ at the point $A$" },
        translationId: "t-alt-seg-ab",
      },
      { text: { "zh-HK": "。$CD$ 的延長線與 $TA$ 的延長線相交於點 $E$。已知 ", en: ". $CD$ produced and $TA$ produced meet at the point $E$. It is given that " } },
      {
        text: { "zh-HK": "$AB = CD$", en: "$AB = CD$" },
        translationId: "t-eq-chords",
      },
      { text: { "zh-HK": "、$\\angle BAT = 24^{\\circ}$ 及 ", en: ", $\\angle BAT = 24^{\\circ}$ and " } },
      {
        text: { "zh-HK": "$\\angle AED = 72^{\\circ}$", en: "$\\angle AED = 72^{\\circ}$" },
        translationId: "t-ace-eq",
      },
      { text: { "zh-HK": "。求 ", en: ". Find " } },
      { text: { "zh-HK": "$\\angle ABC$", en: "$\\angle ABC$" }, isTarget: true },
      { text: { "zh-HK": "。", en: "." } },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q39-18-bat",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BAT = 24^{\\circ}$（切線 $TA$ 於點 $A$）", en: "$\\angle BAT = 24^{\\circ}$ (tangent $TA$ at $A$)" },
        markNote: {
          "zh-HK": "在切點 $A$ 右側標出 $\\angle BAT = 24^{\\circ}$",
          en: "Mark $\\angle BAT = 24^{\\circ}$ on the right side of tangent point $A$",
        },
        highlightId: "h-given-bat",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "T", tone: "primary", label: "24°", radius: 34 },
          ],
        },
      },
      {
        id: "dm-q39-18-aed",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle AED = 72^{\\circ}$", en: "$\\angle AED = 72^{\\circ}$" },
        markNote: {
          "zh-HK": "在左下角交點 $E$ 標出 $\\angle AED = 72^{\\circ}$",
          en: "Mark $\\angle AED = 72^{\\circ}$ at vertex $E$",
        },
        highlightId: "h-given-aed",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "D", arm2: "A", tone: "primary", label: "72°", radius: 28 },
          ],
        },
      },
      {
        id: "dm-q39-18-eq",
        kind: "equal",
        kindLabel: { "zh-HK": "等弦條件", en: "Equal chords" },
        stemFact: { "zh-HK": "$AB = CD$", en: "$AB = CD$" },
        markNote: {
          "zh-HK": "在弦 $AB$ 與 $CD$ 上加上單等號記號",
          en: "Place single tick marks on equal chords $AB$ and $CD$",
        },
        highlightId: "h-given-eq",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "C", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q39-18-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ABC$", en: "Find $\\angle ABC$" },
        markNote: {
          "zh-HK": "在右側頂點 $B$ 標上紅色「?」",
          en: "Mark target $\\angle ABC$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "C", arm2: "A", tone: "target", label: "?", radius: 26 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-alt-seg-ab",
        cue: {
          "zh-HK": "切線 $TA$ 配弦 $AB$（$\\angle BAT = 24^{\\circ}$）",
          en: "Tangent $TA$ with chord $AB$ ($\\angle BAT = 24^{\\circ}$)",
        },
        translation: {
          "zh-HK": "切點 $A$ 處看到切線與弦的夾角 $24^{\\circ}$，馬上連輔助弦 $AC$！由交錯弓形的圓周角（$\\angle$ in alt. segment），對面弓形的圓周角 $\\angle ACB = \\angle BAT = 24^{\\circ}$。",
          en: "Join chord $AC$. By $\\angle$ in alt. segment, $\\angle ACB = \\angle BAT = 24^{\\circ}$.",
        },
        figureAction: {
          "zh-HK": "連 $AC$，把切點角 $24^{\\circ}$ 搬到頂部 $\\angle ACB = 24^{\\circ}$",
          en: "Join $AC$ and transfer $24^{\\circ}$ to $\\angle ACB$",
        },
        highlightId: "h-t-alt-ab",
        reasonChips: [
          {
            id: "rc-18q39-t1",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ACB = 24°)", en: "∠ in alt. segment (24°)" },
            highlightId: "h-t-alt-ab",
          },
        ],
      },
      {
        id: "t-eq-chords",
        cue: {
          "zh-HK": "等弦 $AB = CD$ 連輔助弦 $AD$ 接力傳角",
          en: "Equal chords $AB = CD$ with chord $AD$",
        },
        translation: {
          "zh-HK": "剛算出弧 $AB$ 所對的 $\\angle ACB = 24^{\\circ}$；再連輔助弦 $AD$，因為 $AB = CD$，等弦對等圓周角立刻給出 $\\angle CAD = \\angle ACB = 24^{\\circ}$！",
          en: "Join chord $AD$. Since $AB = CD$, equal chords subtend equal angles at the circumference, giving $\\angle CAD = \\angle ACB = 24^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "連 $AD$，由等弦 $AB = CD$ 標出 $\\angle CAD = 24^{\\circ}$",
          en: "Join $AD$ and mark $\\angle CAD = 24^{\\circ}$",
        },
        highlightId: "h-t-eq-chords",
        reasonChips: [
          {
            id: "rc-18q39-t2",
            label: { "zh-HK": "等弦對等圓周角 (∠CAD = 24°)", en: "equal chords, equal ∠s (24°)" },
            highlightId: "h-t-eq-chords",
          },
        ],
      },
      {
        id: "t-ace-eq",
        cue: {
          "zh-HK": "設 $\\angle DAE = x$，再配切線 $EA$ 與 $\\angle AED = 72^{\\circ}$ 鎖入 $\\triangle ACE$",
          en: "Let $\\angle DAE = x$: second alt. segment + $\\triangle ACE$ angle sum",
        },
        translation: {
          "zh-HK": "$EA$ 也是同一條切線！設 $\\angle DAE = x$，對弦 $AD$ 再用一次交錯弓形的圓周角得 $\\angle ACD = x$。整個大三角形 $\\triangle ACE$ 三角齊備：$72^{\\circ}$、$x$、$x + 24^{\\circ}$，由內角和列出方程即可解出 $x$！",
          en: "Let $\\angle DAE = x$. By $\\angle$ in alt. segment on chord $AD$, $\\angle ACD = x$. Then angle sum in $\\triangle ACE$ gives $72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ}$ to solve for $x$!",
        },
        figureAction: {
          "zh-HK": "標出兩個 $x$（$\\angle DAE = \\angle ACD = x$），在 $\\triangle ACE$ 列內角和方程求 $x$",
          en: "Mark $\\angle DAE = \\angle ACD = x$ and set up the angle-sum equation in $\\triangle ACE$",
        },
        highlightId: "h-t-ace",
        reasonChips: [
          {
            id: "rc-18q39-t3",
            label: { "zh-HK": "交錯弓形＋△ACE 內角和", en: "alt. segment + ∠ sum of △ACE" },
            highlightId: "h-t-ace",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "18q39-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：求圓內接四邊形 $ABCD$ 的內角 $\\angle ABC$",
          en: "Goal: find $\\angle ABC$ in cyclic quadrilateral $ABCD$",
        },
        questionPrompt: {
          "zh-HK": "頂點 $B$ 離已知的 $72^{\\circ}$ 較遠，怎麼先用圓內接四邊形把目標轉到對面頂點 $D$？",
          en: "How can we redirect $\\angle ABC$ across the cyclic quadrilateral to vertex $D$?",
        },
        move: {
          "zh-HK": "四點 $A, B, C, D$ 共圓，由圓內接四邊形對角互補得 $\\angle ABC = 180^{\\circ} - \\angle ADC$！只要先找到 $\\angle ADC$ 就收工！",
          en: "By opp. $\\angle$s of cyclic quad $ABCD$, $\\angle ABC = 180^{\\circ} - \\angle ADC$—so find $\\angle ADC$ first!",
        },
        needsLabel: {
          "zh-HK": "需要先求 $\\angle ADC$",
          en: "Need $\\angle ADC$ first",
        },
        reasoning: {
          from: { "zh-HK": "圓內接四邊形 ABCD 與待求對角 ∠ADC", en: "Cyclic quad ABCD & needed opp. ∠ADC" },
          theorem: { "zh-HK": "圓內接四邊形對角 (opp. ∠s, cyclic quad.)", en: "Opposite angles of cyclic quad (opp. ∠s, cyclic quad.)" },
          to: { "zh-HK": "目標角 ∠ABC = 180° − ∠ADC", en: "Target ∠ABC = 180° − ∠ADC" },
        },
        highlightId: "h-fwd-18q39-5",
        reasonChips: [
          {
            id: "rc-18q39-l0",
            label: { "zh-HK": "圓內接四邊形對角互補", en: "opp. ∠s, cyclic quad." },
            highlightId: "h-fwd-18q39-5",
          },
        ],
      },
      {
        id: "18q39-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "倒推 $\\angle ADC$：看成 $\\triangle ADE$ 的外角 $\\angle AED + \\angle DAE$",
          en: "Find $\\angle ADC$ as exterior angle of $\\triangle ADE$ ($72^{\\circ} + x$)",
        },
        questionPrompt: {
          "zh-HK": "連輔助弦 $AD$ 後，$\\angle ADC$ 正好是哪個三角形的外角？裡面已經知道哪隻角？",
          en: "After joining $AD$, which triangle has $\\angle ADC$ as its exterior angle?",
        },
        move: {
          "zh-HK": "連輔助弦 $AD$（同時連 $AC$ 啟動交錯弓形）！在 $\\triangle ADE$ 中，外角 $\\angle ADC = \\angle AED + \\angle DAE = 72^{\\circ} + x$！所以關鍵只剩求 $x = \\angle DAE$！",
          en: "Join auxiliary chords $AC$ and $AD$! In $\\triangle ADE$, ext. $\\angle ADC = 72^{\\circ} + x$, where $x = \\angle DAE$!",
        },
        needsLabel: {
          "zh-HK": "需要設 $x = \\angle DAE$ 並找包含 $x$ 的三角形方程",
          en: "Solve for $x = \\angle DAE$",
        },
        reasoning: {
          from: { "zh-HK": "輔助弦 AD、已知 ∠AED = 72° 與設角 ∠DAE = x", en: "Chord AD, given ∠AED = 72° & ∠DAE = x" },
          theorem: { "zh-HK": "三角形外角 (ext. ∠ of △)", en: "Exterior angle of △ADE (ext. ∠ of △)" },
          to: { "zh-HK": "∠ADC = 72° + x", en: "∠ADC = 72° + x" },
        },
        highlightId: "h-fwd-18q39-4",
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 },
          { op: "addSegment", a: "A", b: "D", role: "solution", solutionStep: 1 },
        ],
        reasonChips: [
          {
            id: "rc-18q39-l1",
            label: { "zh-HK": "連 AC, AD＋△ADE 外角", en: "Join AC, AD + ext. ∠ of △ADE" },
            highlightId: "h-fwd-18q39-4",
          },
        ],
      },
      {
        id: "18q39-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：由 $24^{\\circ}$ 兩步推得 $\\angle CAD = 24^{\\circ}$，再於 $\\triangle ACE$ 解 $x$",
          en: "Reaches givens: get $\\angle CAD = 24^{\\circ}$ from $24^{\\circ}$ & $AB = CD$, solve $x$ in $\\triangle ACE$",
        },
        questionPrompt: {
          "zh-HK": "在 $\\triangle ACE$ 裡，$\\angle ACD$ 和 $\\angle CAD$ 各等於什麼？",
          en: "Inside $\\triangle ACE$, how are $\\angle ACD$ and $\\angle CAD$ determined by the givens?",
        },
        move: {
          "zh-HK": "對弦 $AD$ 用交錯弓形的圓周角得 $\\angle ACD = x$；對弦 $AB$ 用交錯弓形＋等弦 $AB = CD$ 得 $\\angle CAD = \\angle ACB = 24^{\\circ}$！於是 $\\triangle ACE$ 內角和列出 $72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ}$，即可解出 $x$！",
          en: "By $\\angle$ in alt. segment, $\\angle ACD = x$ and $\\angle ACB = 24^{\\circ}$; equal chords give $\\angle CAD = 24^{\\circ}$. Angle sum of $\\triangle ACE$ sets up $72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ}$ to solve for $x$!",
        },
        reasoning: {
          from: { "zh-HK": "切線 EAT、等弦 AB = CD、∠BAT = 24° 與 ∠AED = 72°", en: "Tangent EAT, AB = CD, ∠BAT = 24° & ∠AED = 72°" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment) + 等弦對等圓周角 + △內角和", en: "∠ in alt. segment + equal chords + ∠ sum of △ACE" },
          to: { "zh-HK": "72° + x + (x + 24°) = 180°（可解出 x）", en: "72° + x + (x + 24°) = 180° (solves for x)" },
        },
        highlightId: "h-t-ace",
        reasonChips: [
          {
            id: "rc-18q39-l2",
            label: { "zh-HK": "交錯弓形＋等弦＋△ACE 內角和", en: "alt. segment + equal chords + ∠ sum of △ACE" },
            highlightId: "h-t-ace",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連 $AC, AD$，由交錯弓形的圓周角與等弦得 $\\angle ACB = \\angle CAD = 24^{\\circ}$", en: "Join $AC, AD$: alt. segment + equal chords give $\\angle ACB = \\angle CAD = 24^{\\circ}$" },
        latex: [
          "\\angle ACB = \\angle BAT = 24^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
          "\\because AB = CD \\implies \\angle CAD = \\angle ACB = 24^{\\circ} \\quad (\\text{等弦對等圓周角})",
        ],
        explanation: {
          "zh-HK": "連輔助弦 $AC$、$AD$。先由切線 $TA$ 與弦 $AB$ 用交錯弓形的圓周角得 $\\angle ACB = 24^{\\circ}$；再由等弦 $AB = CD$ 對等圓周角得 $\\angle CAD = 24^{\\circ}$。",
          en: "Join $AC$ and $AD$. By $\\angle$ in alt. segment, $\\angle ACB = 24^{\\circ}$; equal chords $AB = CD$ then give $\\angle CAD = 24^{\\circ}$.",
        },
        highlightId: "h-fwd-18q39-1",
        reasonChips: [
          {
            id: "rc-18q39-f1",
            label: { "zh-HK": "交錯弓形＋等弦對等圓周角 (24°)", en: "alt. segment + equal chords (24°)" },
            highlightId: "h-fwd-18q39-1",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "24°", radius: 36 },
                { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "24°", radius: 38 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "設 $\\angle DAE = x$，再由交錯弓形的圓周角得 $\\angle ACD = x$", en: "Let $\\angle DAE = x$; by $\\angle$ in alt. segment, $\\angle ACD = x$" },
        latex: "\\text{設 } \\angle DAE = x \\implies \\angle ACD = \\angle DAE = x \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "切線 $EA$ 與弦 $AD$ 夾出 $\\angle DAE = x$，它所對交錯弓形的圓周角正是 $\\angle ACD$，故 $\\angle ACD = x$。",
          en: "With tangent $EA$ and chord $AD$, $\\angle$ in alt. segment gives $\\angle ACD = \\angle DAE = x$.",
        },
        highlightId: "h-fwd-18q39-2",
        reasonChips: [
          {
            id: "rc-18q39-f2",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ACD = x)", en: "∠ in alt. segment (x)" },
            highlightId: "h-fwd-18q39-2",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "D", arm2: "E", tone: "derived", label: "x", radius: 24 },
                { vertex: "C", arm1: "D", arm2: "A", tone: "derived", label: "x", radius: 24 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在 $\\triangle ACE$ 內角和解出 $x = 42^{\\circ}$", en: "Solve $x = 42^{\\circ}$ by angle sum of $\\triangle ACE$" },
        latex: [
          "\\text{在 } \\triangle ACE \\text{ 中：}\\angle AEC + \\angle ACE + \\angle CAE = 180^{\\circ} \\quad (\\triangle\\text{內角和})",
          "72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ} \\implies 2x = 84^{\\circ} \\implies x = 42^{\\circ}",
        ],
        explanation: {
          "zh-HK": "$\\triangle ACE$ 的三隻內角分別是 $72^{\\circ}$、$x$ 與 $x + 24^{\\circ}$，相加等於 $180^{\\circ}$，立即解出 $x = 42^{\\circ}$。",
          en: "Summing the angles of $\\triangle ACE$ ($72^{\\circ}$, $x$, and $x + 24^{\\circ}$) gives $2x = 84^{\\circ}$, so $x = 42^{\\circ}$.",
        },
        highlightId: "h-fwd-18q39-3",
        reasonChips: [
          {
            id: "rc-18q39-f3",
            label: { "zh-HK": "△ACE 內角和 (x = 42°)", en: "∠ sum of △ACE (42°)" },
            highlightId: "h-fwd-18q39-3",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "D", arm2: "E", tone: "derived", label: "42°", radius: 24 },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由 $\\triangle ADE$ 外角算出 $\\angle ADC = 114^{\\circ}$", en: "Exterior angle of $\\triangle ADE$ gives $\\angle ADC = 114^{\\circ}$" },
        latex: "\\angle ADC = \\angle AED + \\angle DAE = 72^{\\circ} + 42^{\\circ} = 114^{\\circ} \\quad (\\triangle\\text{外角})",
        explanation: {
          "zh-HK": "$C$-$D$-$E$ 共線，所以 $\\angle ADC$ 是 $\\triangle ADE$ 的外角，等於兩內對角之和 $72^{\\circ} + 42^{\\circ} = 114^{\\circ}$。",
          en: "Since $CDE$ is a straight line, ext. $\\angle$ of $\\triangle ADE$ gives $\\angle ADC = 72^{\\circ} + 42^{\\circ} = 114^{\\circ}$.",
        },
        highlightId: "h-fwd-18q39-4",
        reasonChips: [
          {
            id: "rc-18q39-f4",
            label: { "zh-HK": "△ADE 外角 (∠ADC = 114°)", en: "ext. ∠ of △ADE (114°)" },
            highlightId: "h-fwd-18q39-4",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "C", arm2: "A", tone: "derived", label: "114°", radius: 24 },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "圓內接四邊形 $ABCD$ 對角互補得 $\\angle ABC = 66^{\\circ}$", en: "Opposite angles of cyclic quad $ABCD$ give $\\angle ABC = 66^{\\circ}$" },
        latex: "\\angle ABC = 180^{\\circ} - \\angle ADC = 180^{\\circ} - 114^{\\circ} = 66^{\\circ} \\quad (\\text{圓內接四邊形對角，選 B})",
        explanation: {
          "zh-HK": "最後由圓內接四邊形 $ABCD$ 對角互補，得 $\\angle ABC = 180^{\\circ} - 114^{\\circ} = 66^{\\circ}$（選 B）。",
          en: "Opposite angles of cyclic quadrilateral $ABCD$ are supplementary, yielding $\\angle ABC = 180^{\\circ} - 114^{\\circ} = 66^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-18q39-5",
        reasonChips: [
          {
            id: "rc-18q39-f5",
            label: { "zh-HK": "圓內接四邊形對角 (66°)", en: "opp. ∠s, cyclic quad. (66°)" },
            highlightId: "h-fwd-18q39-5",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "C", arm2: "A", tone: "target", label: "66°", radius: 26 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "切點 $A$ 的左右兩側（$TA$ 與 $EA$）同屬一條切線！連輔助弦 $AC, AD$ 後兩次使用交錯弓形的圓周角，再用等弦傳角，就能把外部 $72^{\\circ}$ 與內部圓周角串成一條一次方程。",
      en: "Both $AT$ and $AE$ lie on the same tangent at $A$. Joining $AC$ and $AD$ unlocks two alternate-segment pairs plus equal-chord angles, turning the whole diagram into one linear equation in $\\triangle ACE$.",
    },
    commonTrap: {
      "zh-HK": "漏計 $\\angle CAE$ 裡面的 $\\angle CAD = 24^{\\circ}$，錯列 $72^{\\circ} + 2x = 180^{\\circ} \\implies x = 54^{\\circ}$，會誤算出錯誤角度（如 $60^{\\circ}$ 或 $72^{\\circ}$）。",
      en: "Forgetting to include $\\angle CAD = 24^{\\circ}$ inside $\\angle CAE = x + 24^{\\circ}$ leads to $2x = 108^{\\circ}$ and wrong options.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "漏加 $\\angle CAD = 24^{\\circ}$ 或錯算 $x = 48^{\\circ}$ 得到 $\\angle ADC = 120^{\\circ} \\implies 60^{\\circ}$。", en: "Omitting $24^{\\circ}$ yields $60^{\\circ}$." },
        check: { "zh-HK": "$\\triangle ACE$ 內角和是 $72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ}$，解得 $x = 42^{\\circ}$、$\\angle ABC = 66^{\\circ}$。", en: "Correct sum gives $x = 42^{\\circ}$ and $\\angle ABC = 66^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$66^{\\circ}$。", en: "Correct: $66^{\\circ}$." },
        check: { "zh-HK": "驗算直線 $EAT$：$\\angle CAB = 180^{\\circ} - 42^{\\circ} - 24^{\\circ} - 24^{\\circ} = 90^{\\circ}$，故 $\\triangle ABC$ 中 $\\angle ABC = 180^{\\circ} - 90^{\\circ} - 24^{\\circ} = 66^{\\circ}$，完全吻合！", en: "Check: $\\angle CAB = 90^{\\circ}$ and $\\angle ACB = 24^{\\circ} \\implies \\angle ABC = 66^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "誤以為 $\\angle ABC = \\angle AED = 72^{\\circ}$。", en: "Assumed $\\angle ABC = \\angle AED = 72^{\\circ}$." },
        check: { "zh-HK": "$AB$ 與 $CD$ 並不平行，須經 $\\angle ADC = 114^{\\circ}$ 再互補得 $66^{\\circ}$。", en: "$AB$ is not parallel to $CD$; $\\angle ABC = 180^{\\circ} - 114^{\\circ} = 66^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "錯把 $x = 42^{\\circ}$ 當成 $\\angle ADE$ 或多加了 $12^{\\circ}$ 得 $78^{\\circ}$。", en: "Miscomputed $x$ or complementary angle ($78^{\\circ}$)." },
        check: { "zh-HK": "$\\angle ADC = 72^{\\circ} + 42^{\\circ} = 114^{\\circ}$，補角為 $66^{\\circ}$。", en: "$180^{\\circ} - (72^{\\circ} + 42^{\\circ}) = 66^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ABC$", en: "Target: $\\angle ABC$" },
        angles: [{ vertex: "B", arm1: "C", arm2: "A", tone: "target", label: "?", radius: 26 }],
      },
      "h-given-bat": {
        id: "h-given-bat",
        caption: { "zh-HK": "題幹直接資料：切線 $TA$ 與弦 $AB$ 夾角 $\\angle BAT = 24^{\\circ}$", en: "Direct stem data: $\\angle BAT = 24^{\\circ}$" },
        angles: [{ vertex: "A", arm1: "B", arm2: "T", tone: "primary", label: "24°", radius: 34 }],
      },
      "h-given-aed": {
        id: "h-given-aed",
        caption: { "zh-HK": "題幹直接資料：$\\angle AED = 72^{\\circ}$", en: "Direct stem data: $\\angle AED = 72^{\\circ}$" },
        angles: [{ vertex: "E", arm1: "D", arm2: "A", tone: "primary", label: "72°", radius: 28 }],
      },
      "h-given-eq": {
        id: "h-given-eq",
        caption: { "zh-HK": "題幹直接資料：等弦 $AB = CD$", en: "Direct stem data: equal chords $AB = CD$" },
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
        ],
      },
      "h-t-alt-ab": {
        id: "h-t-alt-ab",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle ACB = \\angle BAT = 24^{\\circ}$", en: "$\\angle$ in alt. segment: $\\angle ACB = 24^{\\circ}$" },
        segments: [{ a: "A", b: "C", tone: "secondary", dashed: true }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "T", tone: "secondary", label: "24°", radius: 34 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "24°", radius: 36 },
        ],
      },
      "h-t-eq-chords": {
        id: "h-t-eq-chords",
        caption: { "zh-HK": "等弦 $AB = CD$ 對等圓周角：$\\angle CAD = \\angle ACB = 24^{\\circ}$", en: "Equal chords $AB = CD \\implies \\angle CAD = 24^{\\circ}$" },
        segments: [
          { a: "A", b: "B", tone: "secondary", tickCount: 1 },
          { a: "C", b: "D", tone: "secondary", tickCount: 1 },
          { a: "A", b: "C", tone: "secondary", dashed: true },
          { a: "A", b: "D", tone: "secondary", dashed: true },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "24°", radius: 36 },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "24°", radius: 38 },
        ],
      },
      "h-t-ace": {
        id: "h-t-ace",
        caption: { "zh-HK": "$\\triangle ACE$ 內角和：$72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ} \\implies x = 42^{\\circ}$", en: "In $\\triangle ACE$, $72^{\\circ} + x + (x + 24^{\\circ}) = 180^{\\circ}$" },
        polygons: [{ points: ["A", "C", "E"], tone: "secondary" }],
        angles: [
          { vertex: "E", arm1: "D", arm2: "A", tone: "secondary", label: "72°", radius: 28 },
          { vertex: "A", arm1: "D", arm2: "E", tone: "derived", label: "x", radius: 24 },
          { vertex: "C", arm1: "D", arm2: "A", tone: "derived", label: "x", radius: 24 },
        ],
      },
      "h-fwd-18q39-1": {
        id: "h-fwd-18q39-1",
        caption: { "zh-HK": "交錯弓形＋等弦得 $\\angle ACB = \\angle CAD = 24^{\\circ}$", en: "Alt. segment + equal chords give $24^{\\circ}$" },
        segments: [
          { a: "A", b: "B", tone: "secondary", tickCount: 1 },
          { a: "C", b: "D", tone: "secondary", tickCount: 1 },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "24°", radius: 36 },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "24°", radius: 38 },
        ],
      },
      "h-fwd-18q39-2": {
        id: "h-fwd-18q39-2",
        caption: { "zh-HK": "設 $\\angle DAE = x$，交錯弓形的圓周角得 $\\angle ACD = x$", en: "Let $\\angle DAE = x \\implies \\angle ACD = x$" },
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "derived", label: "x", radius: 24 },
          { vertex: "C", arm1: "D", arm2: "A", tone: "derived", label: "x", radius: 24 },
        ],
      },
      "h-fwd-18q39-3": {
        id: "h-fwd-18q39-3",
        caption: { "zh-HK": "$\\triangle ACE$ 內角和解出 $x = 42^{\\circ}$", en: "$\\angle$ sum of $\\triangle ACE \\implies x = 42^{\\circ}$" },
        polygons: [{ points: ["A", "C", "E"], tone: "secondary" }],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "derived", label: "42°", radius: 24 },
        ],
      },
      "h-fwd-18q39-4": {
        id: "h-fwd-18q39-4",
        caption: { "zh-HK": "$\\triangle ADE$ 外角：$\\angle ADC = 72^{\\circ} + 42^{\\circ} = 114^{\\circ}$", en: "Ext. $\\angle$ of $\\triangle ADE$: $\\angle ADC = 114^{\\circ}$" },
        polygons: [{ points: ["A", "D", "E"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "C", arm2: "A", tone: "derived", label: "114°", radius: 24 },
        ],
      },
      "h-fwd-18q39-5": {
        id: "h-fwd-18q39-5",
        caption: { "zh-HK": "圓內接四邊形 $ABCD$ 對角互補：$\\angle ABC = 180^{\\circ} - 114^{\\circ} = 66^{\\circ}$", en: "Cyclic quad $ABCD$: $\\angle ABC = 66^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "C", arm2: "A", tone: "derived", label: "114°", radius: 24 },
          { vertex: "B", arm1: "C", arm2: "A", tone: "target", label: "66°", radius: 26 },
        ],
      },
    },
  },
  {
    id: "dse-2018-p2-q22",
    questionId: "dse-2018-p2-q22",
    wave: 5,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 5 · 圓周角＋等腰外角代數追蹤（Section A）",
      en: "Wave 5 · Circle Angle Chasing + Isosceles Exterior Angle (Section A)",
    },
    title: {
      "zh-HK": "2018 P2 Q22 · 不加輔助線！設 $\\angle CED = x$，推 $2x$ 搬進 $\\triangle ABC$ 一行解 $28^{\\circ}$",
      en: "2018 P2 Q22 · Zero Aux Lines: Let $\\angle CED = x \\to 2x$ into $\\triangle ABC \\implies 28^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 同弓形內的圓周角與三角形外角",
      en: "cp-11 Circle Properties · Angles in the Same Segment & Exterior Angle",
    },
    summary: {
      "zh-HK":
        "這題完全不需要畫輔助線！直接設所求 $\\angle CED = x$：先在等腰 $\\triangle BDE$（$BD = DE$）讀出底角 $\\angle DBE = x$，再由外角定理得 $\\angle ADB = 2x$；接著用同弓形內的圓周角把 $2x$ 瞬間搬到 $\\angle ACB = 2x$！此時 $\\triangle ABC$ 的三隻角全部湊齊：$66^{\\circ}$、$30^{\\circ} + x$ 與 $2x$，內角和 $66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ} \\implies 3x = 84^{\\circ} \\implies x = 28^{\\circ}$！",
      en: "No auxiliary line needed! Let $\\angle CED = x$. Since $BD = DE$, base $\\angle DBE = x$, and ext. $\\angle$ of $\\triangle BDE$ gives $\\angle ADB = 2x$. By $\\angle$s in the same segment, $\\angle ACB = \\angle ADB = 2x$. Now all three angles of $\\triangle ABC$ are known: $66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ} \\implies x = 28^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$ABCD$ 是圓。$AD$ 的延長線與 $BC$ 的延長線相交於點 $E$。已知 ", en: "In the figure, $ABCD$ is a circle. $AD$ produced and $BC$ produced meet at the point $E$. It is given that " } },
      {
        text: { "zh-HK": "$BD = DE$", en: "$BD = DE$" },
        translationId: "t-isos-bde",
      },
      { text: { "zh-HK": "、", en: ", " } },
      {
        text: { "zh-HK": "$\\angle BAC = 66^{\\circ}$ 及 $\\angle ABD = 30^{\\circ}$", en: "$\\angle BAC = 66^{\\circ}$ and $\\angle ABD = 30^{\\circ}$" },
        translationId: "t-same-seg-abc",
      },
      { text: { "zh-HK": "。求 ", en: ". Find " } },
      { text: { "zh-HK": "$\\angle CED$", en: "$\\angle CED$" }, isTarget: true },
      { text: { "zh-HK": "。", en: "." } },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q22-18-eq",
        kind: "equal",
        kindLabel: { "zh-HK": "等邊條件", en: "Equal sides" },
        stemFact: { "zh-HK": "$BD = DE$", en: "$BD = DE$" },
        markNote: {
          "zh-HK": "在線段 $BD$ 與 $DE$ 上加上單等號記號",
          en: "Mark single ticks on $BD$ and $DE$",
        },
        highlightId: "h-given-eq",
        persistentOverlay: {
          segments: [
            { a: "B", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "D", b: "E", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q22-18-bac",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BAC = 66^{\\circ}$", en: "$\\angle BAC = 66^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂點 $A$ 標出 $\\angle BAC = 66^{\\circ}$",
          en: "Mark $\\angle BAC = 66^{\\circ}$ at $A$",
        },
        highlightId: "h-given-bac",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "C", tone: "primary", label: "66°", radius: 28 },
          ],
        },
      },
      {
        id: "dm-q22-18-abd",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle ABD = 30^{\\circ}$", en: "$\\angle ABD = 30^{\\circ}$" },
        markNote: {
          "zh-HK": "在左下頂點 $B$ 標出 $\\angle ABD = 30^{\\circ}$",
          en: "Mark $\\angle ABD = 30^{\\circ}$ at $B$",
        },
        highlightId: "h-given-abd",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "D", tone: "primary", label: "30°", radius: 34 },
          ],
        },
      },
      {
        id: "dm-q22-18-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle CED$", en: "Find $\\angle CED$" },
        markNote: {
          "zh-HK": "在最右尖角 $E$ 標上紅色「?」",
          en: "Mark target $\\angle CED$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "D", arm2: "C", tone: "target", label: "?", radius: 42 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-isos-bde",
        cue: {
          "zh-HK": "等腰 $\\triangle BDE$（$BD = DE$）配外角 $\\angle ADB$",
          en: "Isosceles $\\triangle BDE$ ($BD = DE$) + exterior angle $\\angle ADB$",
        },
        translation: {
          "zh-HK": "設所求 $\\angle CED = x$（即 $\\angle DEB = x$）。等腰三角形底角給出 $\\angle DBE = x$（即 $\\angle DBC = x$），同時由 $\\triangle BDE$ 外角立刻讀出 $\\angle ADB = x + x = 2x$！",
          en: "Let $\\angle CED = x$. Base angles of isosceles $\\triangle BDE$ give $\\angle DBE = x$, and ext. $\\angle$ of $\\triangle BDE$ gives $\\angle ADB = 2x$!",
        },
        figureAction: {
          "zh-HK": "在圖中標出 $\\angle DBE = x$ 與外角 $\\angle ADB = 2x$",
          en: "Label $\\angle DBE = x$ and exterior angle $\\angle ADB = 2x$",
        },
        highlightId: "h-t-isos-ext",
        reasonChips: [
          {
            id: "rc-18q22-t1",
            label: { "zh-HK": "等腰底角＋△外角 (∠ADB = 2x)", en: "isos. △ + ext. ∠ (2x)" },
            highlightId: "h-t-isos-ext",
          },
        ],
      },
      {
        id: "t-same-seg-abc",
        cue: {
          "zh-HK": "同弓形內的圓周角搬運 $2x$，把所有已知角鎖進 $\\triangle ABC$",
          en: "Angles in same segment move $2x$ into $\\triangle ABC$",
        },
        translation: {
          "zh-HK": "$\\angle ADB$ 與 $\\angle ACB$ 同對弧 $AB$！由同弓形內的圓周角得 $\\angle ACB = \\angle ADB = 2x$。立刻鎖定 $\\triangle ABC$：三隻角分別是 $66^{\\circ}$、$30^{\\circ} + x$ 與 $2x$，一次方程收工！",
          en: "$\\angle ACB$ and $\\angle ADB$ stand on arc $AB$, so $\\angle ACB = 2x$ ($\\angle$s in the same segment). In $\\triangle ABC$, $66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "將 $2x$ 搬到 $\\angle ACB$，圈出 $\\triangle ABC$ 列內角和方程",
          en: "Transfer $2x$ to $\\angle ACB$ and solve inside $\\triangle ABC$",
        },
        highlightId: "h-t-abc",
        reasonChips: [
          {
            id: "rc-18q22-t2",
            label: { "zh-HK": "同弓形內的圓周角＋△ABC 內角和", en: "same segment + ∠ sum of △ABC" },
            highlightId: "h-t-abc",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "18q22-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：設 $\\angle CED = x$，把所有 $x$ 與已知角收攏進 $\\triangle ABC$",
          en: "Goal: let $\\angle CED = x$ and gather all terms inside $\\triangle ABC$",
        },
        questionPrompt: {
          "zh-HK": "已知的 $66^{\\circ}$ 與 $30^{\\circ}$ 都集中在左側 $\\triangle ABC$ 裡，怎麼把右側的 $x$ 搬進 $\\triangle ABC$ 列一條方程？",
          en: "Both $66^{\\circ}$ and $30^{\\circ}$ sit inside $\\triangle ABC$—how do we bring $x$ into $\\triangle ABC$?",
        },
        move: {
          "zh-HK": "在 $\\triangle ABC$ 中已有 $\\angle BAC = 66^{\\circ}$ 與 $\\angle ABD = 30^{\\circ}$；只要用 $x$ 表達剩下的 $\\angle DBC$ 與 $\\angle ACB$，三角形內角和就能直接解出 $x$！",
          en: "Inside $\\triangle ABC$, we already have $66^{\\circ}$ and part of $\\angle B$ ($30^{\\circ}$); express $\\angle DBC$ and $\\angle ACB$ in terms of $x$!",
        },
        needsLabel: {
          "zh-HK": "用 $x$ 表示 $\\angle DBC$（支線 A）與 $\\angle ACB$（支線 B）",
          en: "Express $\\angle DBC$ (A) and $\\angle ACB$ (B) in terms of $x$",
        },
        reasoning: {
          from: { "zh-HK": "△ABC 內已知 ∠BAC = 66°、∠ABD = 30° 與待求 ∠DBC、∠ACB", en: "Given ∠BAC = 66°, ∠ABD = 30° & needed ∠DBC, ∠ACB in △ABC" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "Angle sum of △ABC (∠ sum of △)" },
          to: { "zh-HK": "建立含 x = ∠CED 的一次方程", en: "Linear equation for x = ∠CED" },
        },
        highlightId: "h-t-abc",
        reasonChips: [
          {
            id: "rc-18q22-l0",
            label: { "zh-HK": "鎖定 △ABC 內角和", en: "∠ sum of △ABC" },
            highlightId: "h-t-abc",
          },
        ],
      },
      {
        id: "18q22-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A：由等腰 $BD = DE$ 直接得 $\\angle DBC = x$，故 $\\angle ABC = 30^{\\circ} + x$",
          en: "Branch A: $BD = DE \\implies \\angle DBC = x$, so $\\angle ABC = 30^{\\circ} + x$",
        },
        questionPrompt: {
          "zh-HK": "$\\angle DBC$ 就是等腰 $\\triangle BDE$ 的哪隻角？",
          en: "Which angle of isosceles $\\triangle BDE$ is $\\angle DBC$?",
        },
        move: {
          "zh-HK": "點 $C$ 在 $BE$ 上，所以 $\\angle DBC = \\angle DBE$！因 $BD = DE$，等腰三角形底角得 $\\angle DBC = x$，合起來 $\\angle ABC = 30^{\\circ} + x$！",
          en: "Since $C$ lies on $BE$ and $BD = DE$, base $\\angle DBC = \\angle DBE = x$, giving $\\angle ABC = 30^{\\circ} + x$!",
        },
        reasoning: {
          from: { "zh-HK": "等腰 △BDE 中 BD = DE 且 ∠DEB = x", en: "Isosceles △BDE with BD = DE & ∠DEB = x" },
          theorem: { "zh-HK": "等腰三角形底角 (base ∠s, isos. △)", en: "Base angles of isos. △ (base ∠s, isos. △)" },
          to: { "zh-HK": "∠DBC = x，故 ∠ABC = 30° + x", en: "∠DBC = x, so ∠ABC = 30° + x" },
        },
        highlightId: "h-fwd-18q22-1",
        reasonChips: [
          {
            id: "rc-18q22-l1a",
            label: { "zh-HK": "等腰底角 (∠DBC = x)", en: "base ∠s, isos. △ (x)" },
            highlightId: "h-fwd-18q22-1",
          },
        ],
      },
      {
        id: "18q22-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 B：由同弓形內的圓周角，把 $\\angle ACB$ 轉成求 $\\angle ADB$",
          en: "Branch B: redirect $\\angle ACB$ to $\\angle ADB$ via same segment",
        },
        questionPrompt: {
          "zh-HK": "圓上哪隻圓周角與 $\\angle ACB$ 對著同一段弧 $AB$，又緊貼著等腰 $\\triangle BDE$？",
          en: "Which inscribed angle shares arc $AB$ with $\\angle ACB$ and touches $\\triangle BDE$?",
        },
        move: {
          "zh-HK": "$\\angle ACB$ 與 $\\angle ADB$ 同對弧 $AB$，由同弓形內的圓周角得 $\\angle ACB = \\angle ADB$！",
          en: "By $\\angle$s in the same segment on arc $AB$, $\\angle ACB = \\angle ADB$!",
        },
        needsLabel: {
          "zh-HK": "用 $\\triangle BDE$ 外角表示 $\\angle ADB$",
          en: "Express $\\angle ADB$ via ext. $\\angle$ of $\\triangle BDE$",
        },
        reasoning: {
          from: { "zh-HK": "共對劣弧 AB 的圓周角 ∠ACB 與 ∠ADB", en: "Inscribed angles ∠ACB & ∠ADB on minor arc AB" },
          theorem: { "zh-HK": "同弓形內的圓周角 (∠s in the same segment)", en: "Angles in the same segment (∠s in the same segment)" },
          to: { "zh-HK": "∠ACB = ∠ADB", en: "∠ACB = ∠ADB" },
        },
        highlightId: "h-fwd-18q22-3",
        reasonChips: [
          {
            id: "rc-18q22-l1b",
            label: { "zh-HK": "同弓形內的圓周角 (∠ACB = ∠ADB)", en: "∠s in the same segment" },
            highlightId: "h-fwd-18q22-3",
          },
        ],
      },
      {
        id: "18q22-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：$\\triangle BDE$ 外角得 $\\angle ADB = 2x \\implies \\angle ACB = 2x$",
          en: "Branch B reaches givens: ext. $\\angle$ of $\\triangle BDE$ gives $\\angle ADB = 2x = \\angle ACB$",
        },
        questionPrompt: {
          "zh-HK": "因為 $ADE$ 是直線，$\\angle ADB$ 是 $\\triangle BDE$ 的外角，等於多少個 $x$？",
          en: "Since $ADE$ is a straight line, what is ext. $\\angle ADB$ of $\\triangle BDE$?",
        },
        move: {
          "zh-HK": "$\\angle ADB = \\angle DBE + \\angle DEB = x + x = 2x$（$\\triangle$外角），傳到 $\\angle ACB = 2x$，放回 $\\triangle ABC$ 即可由 $66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ}$ 解出 $x$！",
          en: "Ext. $\\angle$ of $\\triangle BDE$ gives $\\angle ADB = 2x = \\angle ACB$, letting angle sum of $\\triangle ABC$ ($66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ}$) solve for $x$!",
        },
        reasoning: {
          from: { "zh-HK": "直線 ADE 與等腰 △BDE 兩底角 ∠DBE = ∠DEB = x", en: "Straight line ADE & base angles ∠DBE = ∠DEB = x" },
          theorem: { "zh-HK": "三角形外角 (ext. ∠ of △)", en: "Exterior angle of △BDE (ext. ∠ of △)" },
          to: { "zh-HK": "∠ADB = 2x（進而 ∠ACB = 2x）", en: "∠ADB = 2x (hence ∠ACB = 2x)" },
        },
        highlightId: "h-fwd-18q22-2",
        reasonChips: [
          {
            id: "rc-18q22-l2b",
            label: { "zh-HK": "△BDE 外角 (2x)", en: "ext. ∠ of △BDE (2x)" },
            highlightId: "h-fwd-18q22-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "設 $\\angle CED = x$，由等腰 $BD = DE$ 得 $\\angle DBC = x$", en: "Let $\\angle CED = x$; isosceles $BD = DE$ gives $\\angle DBC = x$" },
        latex: [
          "\\text{設 } \\angle CED = x \\quad (\\text{即 } \\angle DEB = x)",
          "\\because BD = DE \\implies \\angle DBE = \\angle DEB = x \\quad (\\text{等腰三角形底角})",
        ],
        explanation: {
          "zh-HK": "設所求角為 $x$，由於 $BD = DE$，等腰三角形底角相等得 $\\angle DBE = x$（即 $\\angle DBC = x$）。",
          en: "Let $\\angle CED = x$. Since $BD = DE$, base angles of isosceles $\\triangle BDE$ give $\\angle DBC = \\angle DBE = x$.",
        },
        highlightId: "h-fwd-18q22-1",
        reasonChips: [
          {
            id: "rc-18q22-f1",
            label: { "zh-HK": "等腰三角形底角 (∠DBC = x)", en: "base ∠s, isos. △ (x)" },
            highlightId: "h-fwd-18q22-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "D", arm2: "C", tone: "derived", label: "x", radius: 48 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由 $\\triangle BDE$ 外角得 $\\angle ADB = 2x$", en: "Exterior angle of $\\triangle BDE$ gives $\\angle ADB = 2x$" },
        latex: "\\angle ADB = \\angle DBE + \\angle DEB = x + x = 2x \\quad (\\triangle\\text{外角})",
        explanation: {
          "zh-HK": "$A$-$D$-$E$ 共線，$\\angle ADB$ 是 $\\triangle BDE$ 的外角，直接等於兩底角之和 $2x$。",
          en: "Since $ADE$ is straight, the exterior angle $\\angle ADB$ of $\\triangle BDE$ equals $x + x = 2x$.",
        },
        highlightId: "h-fwd-18q22-2",
        reasonChips: [
          {
            id: "rc-18q22-f2",
            label: { "zh-HK": "△BDE 外角 (∠ADB = 2x)", en: "ext. ∠ of △BDE (2x)" },
            highlightId: "h-fwd-18q22-2",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "B", tone: "derived", label: "2x", radius: 34 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由同弓形內的圓周角得 $\\angle ACB = 2x$", en: "Angles in the same segment give $\\angle ACB = 2x$" },
        latex: "\\angle ACB = \\angle ADB = 2x \\quad (\\text{同弓形內的圓周角})",
        explanation: {
          "zh-HK": "$\\angle ACB$ 與 $\\angle ADB$ 同對劣弧 $AB$，所以 $\\angle ACB = 2x$，成功把 $2x$ 搬進 $\\triangle ABC$。",
          en: "$\\angle ACB$ and $\\angle ADB$ are inscribed angles on arc $AB$, so $\\angle ACB = 2x$.",
        },
        highlightId: "h-fwd-18q22-3",
        reasonChips: [
          {
            id: "rc-18q22-f3",
            label: { "zh-HK": "同弓形內的圓周角 (∠ACB = 2x)", en: "∠s in the same segment (2x)" },
            highlightId: "h-fwd-18q22-3",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "2x", radius: 34 },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle ABC$ 內角和解出 $\\angle CED = 28^{\\circ}$", en: "Solve $\\angle CED = 28^{\\circ}$ by angle sum of $\\triangle ABC$" },
        latex: [
          "\\text{在 } \\triangle ABC \\text{ 中：}\\angle BAC + \\angle ABC + \\angle ACB = 180^{\\circ} \\quad (\\triangle\\text{內角和})",
          "66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ} \\implies 3x = 84^{\\circ} \\implies x = 28^{\\circ} \\quad (\\text{選 B})",
        ],
        explanation: {
          "zh-HK": "$\\triangle ABC$ 三隻內角分別是 $66^{\\circ}$、$30^{\\circ} + x$ 與 $2x$，相加等於 $180^{\\circ}$，立即解得 $x = 28^{\\circ}$（選 B）。",
          en: "Summing angles in $\\triangle ABC$ yields $66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ} \\implies 3x = 84^{\\circ} \\implies x = 28^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-18q22-4",
        reasonChips: [
          {
            id: "rc-18q22-f4",
            label: { "zh-HK": "△ABC 內角和 (x = 28°)", en: "∠ sum of △ABC (28°)" },
            highlightId: "h-fwd-18q22-4",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "D", arm2: "C", tone: "target", label: "28°", radius: 42 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "看到「圓外等腰三角形 ($BD = DE$)＋對角線已知角」，設尖角為 $x$，用「外角 $2x$ $\\to$ 同弓形圓周角 $2x$」兩步就能零輔助線收束進同一三角形！",
      en: "With an external isosceles triangle ($BD = DE$), setting the vertex to $x$ feeds $2x$ via ext. $\\angle$ and same-segment angle straight into $\\triangle ABC$ with zero auxiliary lines!",
    },
    commonTrap: {
      "zh-HK": "忘了把 $\\angle ABC$ 寫成 $30^{\\circ} + x$（誤漏 $+x$ 變成 $66^{\\circ} + 30^{\\circ} + 2x = 180^{\\circ} \\implies x = 42^{\\circ}$ 選 D），或錯把 $\\angle ADB$ 當成 $x$ 而非 $2x$。",
      en: "Forgetting the $+x$ inside $\\angle ABC = 30^{\\circ} + x$ yields $2x = 84^{\\circ} \\implies 42^{\\circ}$ (Option D)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把 $x$ 當成 $(66^{\\circ} - 30^{\\circ}) / 2$ 附近估計而得 $20^{\\circ}$。", en: "Incorrect angle subtraction gives $20^{\\circ}$." },
        check: { "zh-HK": "正確方程是 $66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ}$，得 $x = 28^{\\circ}$。", en: "Correct equation gives $3x = 84^{\\circ} \\implies 28^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$28^{\\circ}$。", en: "Correct: $28^{\\circ}$." },
        check: { "zh-HK": "驗算 $\\triangle ABC$：$66^{\\circ} + (30^{\\circ} + 28^{\\circ}) + 56^{\\circ} = 66^{\\circ} + 58^{\\circ} + 56^{\\circ} = 180^{\\circ}$！", en: "Check $\\triangle ABC$: $66^{\\circ} + 58^{\\circ} + 56^{\\circ} = 180^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "直接拿 $66^{\\circ} - 30^{\\circ} = 36^{\\circ}$ 當答案。", en: "Subtracted $66^{\\circ} - 30^{\\circ} = 36^{\\circ}$ directly." },
        check: { "zh-HK": "$\\angle BAC$ 與 $\\angle ABD$ 並非同底角，須代入 $\\triangle ABC$ 內角和得 $28^{\\circ}$。", en: "Angle sum of $\\triangle ABC$ gives $28^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "漏了 $\\angle DBC = x$，誤列 $66^{\\circ} + 30^{\\circ} + 2x = 180^{\\circ}$ 得出 $42^{\\circ}$！", en: "Omitted $\\angle DBC = x$ and solved $96^{\\circ} + 2x = 180^{\\circ} \\implies 42^{\\circ}$." },
        check: { "zh-HK": "$\\angle ABC = 30^{\\circ} + x$，係數總和是 $3x = 84^{\\circ}$，故 $x = 28^{\\circ}$。", en: "Total $x$ coefficient is $3x = 84^{\\circ} \\implies x = 28^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle CED$", en: "Target: $\\angle CED$" },
        angles: [{ vertex: "E", arm1: "D", arm2: "C", tone: "target", label: "?", radius: 42 }],
      },
      "h-given-eq": {
        id: "h-given-eq",
        caption: { "zh-HK": "題幹直接資料：$BD = DE$", en: "Direct stem data: $BD = DE$" },
        segments: [
          { a: "B", b: "D", tone: "primary", tickCount: 1 },
          { a: "D", b: "E", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-bac": {
        id: "h-given-bac",
        caption: { "zh-HK": "題幹直接資料：$\\angle BAC = 66^{\\circ}$", en: "Direct stem data: $\\angle BAC = 66^{\\circ}$" },
        angles: [{ vertex: "A", arm1: "B", arm2: "C", tone: "primary", label: "66°", radius: 28 }],
      },
      "h-given-abd": {
        id: "h-given-abd",
        caption: { "zh-HK": "題幹直接資料：$\\angle ABD = 30^{\\circ}$", en: "Direct stem data: $\\angle ABD = 30^{\\circ}$" },
        angles: [{ vertex: "B", arm1: "A", arm2: "D", tone: "primary", label: "30°", radius: 34 }],
      },
      "h-t-isos-ext": {
        id: "h-t-isos-ext",
        caption: { "zh-HK": "等腰 $\\triangle BDE$ 底角 $x$ 與外角 $\\angle ADB = 2x$", en: "Isosceles $\\triangle BDE$: base $x$ and ext. $\\angle ADB = 2x$" },
        polygons: [{ points: ["B", "D", "E"], tone: "secondary" }],
        angles: [
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", label: "x", radius: 42 },
          { vertex: "B", arm1: "D", arm2: "C", tone: "derived", label: "x", radius: 48 },
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", label: "2x", radius: 34 },
        ],
      },
      "h-t-abc": {
        id: "h-t-abc",
        caption: { "zh-HK": "收束進 $\\triangle ABC$：$66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ}$", en: "Solve inside $\\triangle ABC$: $66^{\\circ} + (30^{\\circ} + x) + 2x = 180^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", label: "66°", radius: 28 },
          { vertex: "B", arm1: "D", arm2: "C", tone: "derived", label: "x", radius: 48 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "2x", radius: 34 },
        ],
      },
      "h-fwd-18q22-1": {
        id: "h-fwd-18q22-1",
        caption: { "zh-HK": "等腰 $BD = DE$ 得 $\\angle DBC = \\angle DEB = x$", en: "Isosceles $BD = DE \\implies \\angle DBC = x$" },
        polygons: [{ points: ["B", "D", "E"], tone: "secondary" }],
        angles: [
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", label: "x", radius: 42 },
          { vertex: "B", arm1: "D", arm2: "C", tone: "derived", label: "x", radius: 48 },
        ],
      },
      "h-fwd-18q22-2": {
        id: "h-fwd-18q22-2",
        caption: { "zh-HK": "$\\triangle BDE$ 外角：$\\angle ADB = x + x = 2x$", en: "Ext. $\\angle$ of $\\triangle BDE$: $\\angle ADB = 2x$" },
        polygons: [{ points: ["B", "D", "E"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", label: "2x", radius: 34 },
        ],
      },
      "h-fwd-18q22-3": {
        id: "h-fwd-18q22-3",
        caption: { "zh-HK": "同弓形內的圓周角：$\\angle ACB = \\angle ADB = 2x$", en: "$\\angle$s in the same segment: $\\angle ACB = 2x$" },
        angles: [
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", label: "2x", radius: 34 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "2x", radius: 34 },
        ],
      },
      "h-fwd-18q22-4": {
        id: "h-fwd-18q22-4",
        caption: { "zh-HK": "$\\triangle ABC$ 內角和解出 $x = 28^{\\circ}$", en: "$\\angle$ sum of $\\triangle ABC \\implies x = 28^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        angles: [
          { vertex: "E", arm1: "D", arm2: "C", tone: "target", label: "28°", radius: 42 },
        ],
      },
    },
  },
  {
    id: "dse-2018-p2-q16",
    questionId: "dse-2018-p2-q16",
    wave: 5,
    topicIds: ["jr-23", "jr-22"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 5 · 平行四邊形蝴蝶相似與補減面積（Section A）",
      en: "Wave 5 · Parallelogram Butterfly & Area Subtraction (Section A)",
    },
    title: {
      "zh-HK": "2018 P2 Q16 · $5:8$ 蝴蝶一次切出 $\\triangle BEF = 75$ 與 $\\triangle BCD = 312$，相減得 $237$",
      en: "2018 P2 Q16 · $5:8$ Butterfly Gives $\\triangle BEF = 75$ & $\\triangle BCD = 312$ → $237\\text{ cm}^2$",
    },
    topicTag: {
      "zh-HK": "jr-23 / jr-22 平行四邊形與相似 · 蝴蝶相似與同高面積比",
      en: "jr-23 / jr-22 Parallelograms & Similarity · Butterfly & Equal Heights",
    },
    summary: {
      "zh-HK":
        "求右下不規則四邊形 $CDFE$ 的面積，把它看成半個平行四邊形 $\\triangle BCD$ 減去左下角 $\\triangle BEF$！由 $BE:EC = 5:3$ 知對邊 $AD = BC = 8$ 份；蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$（AAA）直接給出比例 $BF:FD = EF:FA = 5:8$。從已知 $\\triangle ABF = 120$ 用兩次同高比：沿 $BD$ 先由同高比得 $\\triangle ADF = 120 \\times \\frac{8}{5} = 192$，故 $\\triangle ABD = 120 + 192 = 312 = \\triangle BCD$；沿 $AE$ 得 $\\triangle BEF = 120 \\times \\frac{5}{8} = 75$，最後 $312 - 75 = 237\\text{ cm}^2$！",
      en: "Rewrite irregular quad $CDFE$ as $\\triangle BCD - \\triangle BEF$. Since $AD = BC = 5 + 3 = 8$ parts, butterfly $\\triangle BEF \\sim \\triangle DAF$ gives $BF:FD = EF:FA = 5:8$. Using equal heights from $\\mathrm{Area}(\\triangle ABF) = 120$: along $BD$, $\\mathrm{Area}(\\triangle ADF) = 120 \\times \\frac{8}{5} = 192$, so $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = 120 + 192 = 312$; along $AE$, $\\mathrm{Area}(\\triangle BEF) = 120 \\times \\frac{5}{8} = 75$. Subtracting yields $312 - 75 = 237\\text{ cm}^2$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是平行四邊形", en: "$ABCD$ is a parallelogram" },
        translationId: "t-pgram-sub",
      },
      { text: { "zh-HK": "。$E$ 是 $BC$ 上的一點，使得 ", en: ". $E$ is a point lying on $BC$ such that " } },
      {
        text: { "zh-HK": "$BE : EC = 5 : 3$", en: "$BE : EC = 5 : 3$" },
        translationId: "t-bf-58",
      },
      { text: { "zh-HK": "。$AE$ 與 $BD$ 相交於點 $F$。若 ", en: ". $AE$ and $BD$ intersect at the point $F$. If " } },
      {
        text: { "zh-HK": "$\\triangle ABF$ 的面積是 $120\\,\\mathrm{cm}^{2}$", en: "the area of $\\triangle ABF$ is $120\\,\\mathrm{cm}^{2}$" },
        translationId: "t-eq-height-120",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "四邊形 $CDFE$ 的面積是", en: "the area of the quadrilateral $CDFE$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q16-18-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "底邊比例", en: "Base ratio" },
        stemFact: { "zh-HK": "$BE : EC = 5 : 3$", en: "$BE : EC = 5 : 3$" },
        markNote: {
          "zh-HK": "在底邊 $BE$ 與 $EC$ 下方分別標出 $5$ 與 $3$",
          en: "Label $5$ on $BE$ and $3$ on $EC$",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          segments: [
            { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "5", labelOffset: [0, 16] },
            { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, 16] },
          ],
        },
      },
      {
        id: "dm-q16-18-pgram",
        kind: "parallel",
        kindLabel: { "zh-HK": "對邊平行", en: "Parallel sides" },
        stemFact: { "zh-HK": "$AD \\parallel BC$（平行四邊形）", en: "$AD \\parallel BC$ (parallelogram)" },
        markNote: {
          "zh-HK": "在頂底對邊 $AD$ 與 $BC$ 標出平行箭頭",
          en: "Mark parallel chevrons on $AD$ and $BC$",
        },
        highlightId: "h-given-pgram",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.72 },
            { a: "B", b: "C", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.78 },
          ],
        },
      },
      {
        id: "dm-q16-18-area",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle ABF) = 120\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle ABF) = 120\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在左側 $\\triangle ABF$ 標上藍色 $120$",
          en: "Shade $\\triangle ABF$ in blue and label $120$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "F"], tone: "primary", strokeHidden: true, label: "120", labelOffset: [-4, 4] },
          ],
        },
      },
      {
        id: "dm-q16-18-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求四邊形 $CDFE$ 的面積", en: "Find $\\mathrm{Area}(CDFE)$" },
        markNote: {
          "zh-HK": "在右側四邊形 $CDFE$ 標上紅色「?」",
          en: "Highlight target quadrilateral $CDFE$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["C", "D", "F", "E"], tone: "target", strokeHidden: true, label: "?" },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-pgram-sub",
        cue: {
          "zh-HK": "平行四邊形對角線 $BD$ 平分面積 $\\implies CDFE = \\triangle BCD - \\triangle BEF$",
          en: "Diagonal $BD$ halves the parallelogram: $CDFE = \\triangle BCD - \\triangle BEF$",
        },
        translation: {
          "zh-HK": "不要硬切不規則四邊形 $CDFE$！它正好是右下整半邊 $\\triangle BCD$ 扣掉左下小三角形 $\\triangle BEF$；而且由平行四邊形性質知 $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$。",
          en: "View $CDFE$ as $\\triangle BCD - \\triangle BEF$, where diagonal bisection gives $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$!",
        },
        figureAction: {
          "zh-HK": "鎖定補減方案：$\\mathrm{Area}(CDFE) = \\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BEF)$",
          en: "Plan subtraction: $CDFE = \\triangle BCD - \\triangle BEF$",
        },
        highlightId: "h-t-subtract",
        reasonChips: [
          {
            id: "rc-18q16-t1",
            label: { "zh-HK": "平行四邊形對角線平分面積", en: "prop. of //gram" },
            highlightId: "h-t-subtract",
          },
        ],
      },
      {
        id: "t-bf-58",
        cue: {
          "zh-HK": "對邊 $AD = BC = BE + EC$ 觸發蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$",
          en: "$AD = BC = BE + EC$ triggers butterfly $\\triangle BEF \\sim \\triangle DAF$",
        },
        translation: {
          "zh-HK": "平行四邊形對邊相等給出 $AD = BC = BE + EC$；由 $BE \\parallel AD$ 觸發蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$（AAA），一口氣鎖定兩條相交線段的比例：$EF : FA = BF : FD = BE : AD$！",
          en: "Opposite sides give $AD = BC = BE + EC$. Since $BE \\parallel AD$, butterfly $\\triangle BEF \\sim \\triangle DAF$ (AAA) yields both $EF : FA = BF : FD = BE : AD$!",
        },
        figureAction: {
          "zh-HK": "對應頂邊 $AD = BC$，在 $F$ 兩側鎖定蝴蝶比例 $EF : FA = BF : FD = BE : AD$",
          en: "Match $AD = BC$ and lock butterfly ratios $EF : FA = BF : FD = BE : AD$ across $F$",
        },
        highlightId: "h-fwd-18q16-1",
        reasonChips: [
          {
            id: "rc-18q16-t2",
            label: { "zh-HK": "蝴蝶相似 (AAA)：△BEF ~ △DAF", en: "AAA butterfly: △BEF ~ △DAF" },
            highlightId: "h-fwd-18q16-1",
          },
        ],
      },
      {
        id: "t-eq-height-120",
        cue: {
          "zh-HK": "從已知 $\\mathrm{Area}(\\triangle ABF) = 120\\,\\mathrm{cm}^2$ 用兩次同高比連通 $\\triangle BEF$ 與 $\\triangle ABD$",
          en: "Two equal-height ratios from $\\mathrm{Area}(\\triangle ABF) = 120\\,\\mathrm{cm}^2$ link $\\triangle BEF$ and $\\triangle ABD$",
        },
        translation: {
          "zh-HK": "已知 $\\mathrm{Area}(\\triangle ABF) = 120\\,\\mathrm{cm}^2$ 剛好同時貼著兩塊關鍵區域：沿 $AE$ 用同高比 $EF : FA$ 可求 $\\mathrm{Area}(\\triangle BEF)$；沿 $BD$ 用同高比 $FD : BF$ 可求 $\\mathrm{Area}(\\triangle ADF)$ 並拼出整半邊 $\\mathrm{Area}(\\triangle ABD) = \\mathrm{Area}(\\triangle BCD)$，最後相減即得 $\\mathrm{Area}(CDFE)$！",
          en: "Given $\\mathrm{Area}(\\triangle ABF) = 120\\,\\mathrm{cm}^2$ borders both key regions: equal heights along $AE$ ($EF : FA$) find $\\mathrm{Area}(\\triangle BEF)$, while equal heights along $BD$ ($FD : BF$) find $\\mathrm{Area}(\\triangle ADF)$ and half-parallelogram $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$, then subtract!",
        },
        figureAction: {
          "zh-HK": "分別沿 $BD$ 與 $AE$ 用同高比，由 $120\\,\\mathrm{cm}^2$ 連通 $\\triangle BCD$ 與 $\\triangle BEF$",
          en: "Use equal heights along $BD$ and $AE$ to link $120\\,\\mathrm{cm}^2$ to $\\triangle BCD$ and $\\triangle BEF$",
        },
        highlightId: "h-fwd-18q16-2",
        reasonChips: [
          {
            id: "rc-18q16-t3",
            label: { "zh-HK": "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
            highlightId: "h-fwd-18q16-2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "18q16-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把四邊形 $CDFE$ 寫成 $\\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BEF)$",
          en: "Goal: rewrite quad $CDFE$ as $\\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BEF)$",
        },
        questionPrompt: {
          "zh-HK": "四邊形 $CDFE$ 不規則，怎樣用「大三角形減小三角形」來算它的面積？",
          en: "How do we express irregular quadrilateral $CDFE$ as a difference of two triangles?",
        },
        move: {
          "zh-HK": "把 $CDFE$ 放在右下半邊 $\\triangle BCD$ 裡看：扣去左下小角 $\\triangle BEF$ 就正好剩下 $CDFE$！分成兩支求：支線 A 求 $\\triangle BCD$，支線 B 求 $\\triangle BEF$。",
          en: "$CDFE$ is $\\triangle BCD$ minus corner $\\triangle BEF$! Branch A finds $\\triangle BCD$, Branch B finds $\\triangle BEF$.",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\mathrm{Area}(\\triangle BCD)$ 與 $\\mathrm{Area}(\\triangle BEF)$",
          en: "Find $\\mathrm{Area}(\\triangle BCD)$ (A) and $\\mathrm{Area}(\\triangle BEF)$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "右下半邊 Area(△BCD) 與左下小角 Area(△BEF)", en: "Area(△BCD) & corner Area(△BEF)" },
          theorem: { "zh-HK": "面積補減拆解 (area subtraction)", en: "Area subtraction" },
          to: { "zh-HK": "Area(CDFE) = Area(△BCD) − Area(△BEF)", en: "Area(CDFE) = Area(△BCD) − Area(△BEF)" },
        },
        highlightId: "h-t-subtract",
        reasonChips: [
          {
            id: "rc-18q16-l0",
            label: { "zh-HK": "補減拆解：CDFE = △BCD − △BEF", en: "CDFE = △BCD − △BEF" },
            highlightId: "h-t-subtract",
          },
        ],
      },
      {
        id: "18q16-l1-a",
        layer: 1,
        branch: "A",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 A：由對角線平分轉求 $\\mathrm{Area}(\\triangle ABD) = 120 + \\mathrm{Area}(\\triangle ADF)$",
          en: "Branch A: convert $\\mathrm{Area}(\\triangle BCD)$ to $\\mathrm{Area}(\\triangle ABD)$ via $BF : FD$",
        },
        questionPrompt: {
          "zh-HK": "已知 $\\mathrm{Area}(\\triangle ABF) = 120$ 落在左上這半邊 $\\triangle ABD$ 裡，怎麼把 $\\triangle BCD$ 連過去？",
          en: "How do we connect $\\triangle BCD$ to the given $\\mathrm{Area}(\\triangle ABF) = 120$ inside $\\triangle ABD$?",
        },
        move: {
          "zh-HK": "平行四邊形對角線 $BD$ 平分面積，故 $\\triangle BCD = \\triangle ABD$！又 $\\triangle ABF$ 與 $\\triangle ADF$ 共頂點 $A$（同高），只要先找到比例 $BF : FD$，就能算出 $\\triangle ADF$ 與整個 $\\triangle ABD$！",
          en: "Diagonal $BD$ gives $\\triangle BCD = \\triangle ABD$. Since $\\triangle ABF$ and $\\triangle ADF$ share height from $A$, we just need $BF : FD$!",
        },
        needsLabel: {
          "zh-HK": "找對角線分段比 $BF : FD$",
          en: "Find diagonal ratio $BF : FD$",
        },
        reasoning: {
          from: { "zh-HK": "平行四邊形對角線 BD、Area(△ABF) = 120 cm² 與比 BF : FD", en: "Diagonal BD, Area(△ABF) = 120 cm² & ratio BF : FD" },
          theorem: { "zh-HK": "平行四邊形對角線平分 (prop. of //gram) + 同高面積比", en: "Diagonal bisection (prop. of //gram) + equal heights" },
          to: { "zh-HK": "Area(△BCD) = Area(△ABD)", en: "Area(△BCD) = Area(△ABD)" },
        },
        highlightId: "h-fwd-18q16-2",
        reasonChips: [
          {
            id: "rc-18q16-l1a",
            label: { "zh-HK": "對角線平分：△BCD = △ABD", en: "prop. of //gram" },
            highlightId: "h-fwd-18q16-2",
          },
        ],
      },
      {
        id: "18q16-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 B：沿線段 $AE$ 用同高比把 $\\triangle BEF$ 連回已知 $\\triangle ABF = 120$",
          en: "Branch B: link $\\triangle BEF$ to $\\triangle ABF = 120$ via equal heights along $AE$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle BEF$ 與已知的 $\\triangle ABF = 120$ 緊貼在線段 $AE$ 兩側，它們共用哪個頂點？",
          en: "Which vertex do $\\triangle BEF$ and $\\triangle ABF$ share along line $AE$?",
        },
        move: {
          "zh-HK": "兩三角形共頂點 $B$、底邊 $EF$ 與 $FA$ 在同一直線 $AE$ 上（同高三角形面積比等於底邊比）！只要知道 $EF : FA$，乘上 $120$ 就立刻得到 $\\mathrm{Area}(\\triangle BEF)$！",
          en: "Sharing vertex $B$ along $AE$ (equal heights), $\\mathrm{Area}(\\triangle BEF) = 120 \\times \\frac{EF}{FA}$, so we just need $EF : FA$!",
        },
        needsLabel: {
          "zh-HK": "找線段比 $EF : FA$",
          en: "Find ratio $EF : FA$",
        },
        reasoning: {
          from: { "zh-HK": "共頂點 B 的 Area(△ABF) = 120 cm² 與比 EF : FA", en: "Area(△ABF) = 120 cm² & ratio EF : FA from vertex B" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, area ratio = base ratio)", en: "Equal heights along AE (area ratio = base ratio)" },
          to: { "zh-HK": "Area(△BEF) = 120 × (EF / FA)", en: "Area(△BEF) = 120 × (EF / FA)" },
        },
        highlightId: "h-fwd-18q16-3",
        reasonChips: [
          {
            id: "rc-18q16-l1b",
            label: { "zh-HK": "沿 AE 同高比求 △BEF", en: "equal heights along AE" },
            highlightId: "h-fwd-18q16-3",
          },
        ],
      },
      {
        id: "18q16-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "兩支匯合到達已知：蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$ 同時送來 $BF : FD = EF : FA = BE : AD$",
          en: "Both branches meet at butterfly $\\triangle BEF \\sim \\triangle DAF$, giving $BF : FD = EF : FA = BE : AD$",
        },
        questionPrompt: {
          "zh-HK": "點 $F$ 處哪對平行線夾出蝴蝶相似？怎樣從 $BE : EC = 5 : 3$ 讀出對邊 $AD$ 的份數？",
          en: "Which parallel sides create a butterfly at $F$, and how does $BE : EC = 5 : 3$ fix $AD$?",
        },
        move: {
          "zh-HK": "由平行四邊形對邊知 $AD = BC = BE + EC$ 且 $BE \\parallel AD$！蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$（AAA）一次給出兩條線段的分段比 $BF : FD = EF : FA = BE : AD$，從 $\\mathrm{Area}(\\triangle ABF) = 120\\,\\mathrm{cm}^2$ 即可分別推出 $\\mathrm{Area}(\\triangle BCD)$ 與 $\\mathrm{Area}(\\triangle BEF)$ 再相減！",
          en: "Opposite sides give $AD = BC = BE + EC$ and $BE \\parallel AD$, so butterfly $\\triangle BEF \\sim \\triangle DAF$ (AAA) yields $BF : FD = EF : FA = BE : AD$, linking $120\\,\\mathrm{cm}^2$ to both $\\triangle BCD$ and $\\triangle BEF$!",
        },
        reasoning: {
          from: { "zh-HK": "平行四邊形 BE // AD、AD = BC 且 BE : EC = 5 : 3", en: "Parallelogram BE // AD, AD = BC & BE : EC = 5 : 3" },
          theorem: { "zh-HK": "平行四邊形對邊 + 相似三角形 (AAA)", en: "Opp. sides of //gram + AAA similarity (△BEF ∼ △DAF)" },
          to: { "zh-HK": "BF : FD = EF : FA = BE : AD", en: "BF : FD = EF : FA = BE : AD" },
        },
        highlightId: "h-fwd-18q16-1",
        reasonChips: [
          {
            id: "rc-18q16-l2",
            label: { "zh-HK": "對邊相等＋蝴蝶相似 (AAA)", en: "opp. sides of //gram + AAA butterfly" },
            highlightId: "h-fwd-18q16-1",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-18q16-1",
        title: {
          "zh-HK": "設份數＋蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$（AAA）得 $5 : 8$",
          en: "Opposite sides + hourglass $\\triangle BEF \\sim \\triangle DAF$ (AAA) give $5 : 8$",
        },
        formula: {
          "zh-HK": "BE = 5k, EC = 3k ⟹ AD = BC = 8k；△BEF ∼ △DAF (AAA) ⟹ BF : DF = EF : AF = 5 : 8",
          en: "BE = 5k, EC = 3k ⟹ AD = BC = 8k; △BEF ∼ △DAF (AAA) ⟹ BF : DF = EF : AF = 5 : 8",
        },
        detail: {
          "zh-HK":
            "由 $BE : EC = 5 : 3$，設 $BE = 5k$、$EC = 3k$，則由平行四邊形對邊相等得 $AD = BC = 8k$。又因 $BC // AD$，交點 $F$ 處形成蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$（AAA），由相似三角形對應邊比例一次鎖定 $BF : DF = EF : AF = BE : AD = 5 : 8$。",
          en: "From $BE : EC = 5 : 3$, set $BE = 5k$ and $EC = 3k$, so opp. sides of //gram give $AD = BC = 8k$. Since $BC // AD$, hourglass $\\triangle BEF \\sim \\triangle DAF$ (AAA) gives corr. sides $BF : DF = EF : AF = BE : AD = 5 : 8$.",
        },
        figureAction: {
          "zh-HK": "在頂邊 $AD$ 標出 $8k$，並在對角線 $BD$ 與線段 $AE$ 上鎖定 $5 : 8$ 分段比",
          en: "Label $AD = 8k$ and lock the $5 : 8$ segment ratio along $BD$ and $AE$",
        },
        highlightId: "h-rs-18q16-1",
        proofReasons: [
          { id: "opp-sides-pgram", zh: "平行四邊形對邊", en: "opp. sides of //gram" },
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        reasonChips: [
          {
            id: "rc-18q16-rs1",
            label: { "zh-HK": "平行四邊形對邊＋蝴蝶相似 (5 : 8)", en: "opp. sides + AAA hourglass (5 : 8)" },
            highlightId: "h-rs-18q16-1",
          },
        ],
      },
      {
        id: "rs-18q16-2",
        title: {
          "zh-HK": "對角線面積守恆與補減藍圖",
          en: "Diagonal Area Conservation & Subtraction Blueprint",
        },
        formula: {
          "zh-HK": "Area(△BCD) = Area(△ABD) = Area(△ABF) + Area(△ADF)；Area(CDFE) = Area(△BCD) − Area(△BEF)",
          en: "Area(△BCD) = Area(△ABD) = Area(△ABF) + Area(△ADF); Area(CDFE) = Area(△BCD) − Area(△BEF)",
        },
        detail: {
          "zh-HK":
            "平行四邊形對角線 $BD$ 將面積平分為兩半：$\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = \\mathrm{Area}(\\triangle ABF) + \\mathrm{Area}(\\triangle ADF)$。因此四邊形 $CDFE$ 可直接寫成右下半邊減去左下小角：$\\mathrm{Area}(CDFE) = \\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BEF)$。",
          en: "Diagonal $BD$ bisects parallelogram $ABCD$ into equal halves: $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = \\mathrm{Area}(\\triangle ABF) + \\mathrm{Area}(\\triangle ADF)$. Hence quadrilateral $CDFE$ equals $\\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BEF)$.",
        },
        figureAction: {
          "zh-HK": "對照對角線 $BD$ 兩側等面積平分，鎖定補減路徑 $\\triangle BCD - \\triangle BEF$",
          en: "Observe diagonal $BD$ bisecting the parallelogram and lock $CDFE = \\triangle BCD - \\triangle BEF$",
        },
        highlightId: "h-rs-18q16-2",
        proofReasons: [
          { id: "prop-pgram", zh: "平行四邊形性質", en: "prop. of //gram" },
        ],
        reasonChips: [
          {
            id: "rc-18q16-rs2",
            label: { "zh-HK": "平行四邊形對角線平分面積", en: "diagonal bisects //gram" },
            highlightId: "h-rs-18q16-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: {
          "zh-HK": "同高・底比 $5:8$（沿 $BD$）：求 $\\mathrm{Area}(\\triangle ADF) = 192$ 及 $\\mathrm{Area}(\\triangle BCD) = 312\\text{ cm}^2$",
          en: "Equal heights ($5:8$ along $BD$): $\\mathrm{Area}(\\triangle ADF) = 192$ & $\\mathrm{Area}(\\triangle BCD) = 312\\text{ cm}^2$",
        },
        latex: [
          "\\mathrm{Area}(\\triangle ADF) = 120 \\times \\dfrac{DF}{BF} = 120 \\times \\dfrac{8}{5} = 192\\text{ cm}^2 \\quad (\\text{同高三角形面積比})",
          "\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = 120 + 192 = 312\\text{ cm}^2 \\quad (\\text{平行四邊形性質})",
        ],
        explanation: {
          "zh-HK":
            "$\\triangle ABF$ 與 $\\triangle ADF$ 共頂點 $A$（同高），沿 $BD$ 的底邊比 $BF:DF = 5:8$ 得 $\\mathrm{Area}(\\triangle ADF) = 192\\text{ cm}^2$；合起來整半邊 $\\triangle ABD = 312\\text{ cm}^2$，由對角線平分面積即得 $\\mathrm{Area}(\\triangle BCD) = 312\\text{ cm}^2$。",
          en: "Sharing height from $A$ along $BD$ with $BF:DF = 5:8$, $\\mathrm{Area}(\\triangle ADF) = 120 \\times \\frac{8}{5} = 192\\text{ cm}^2$, so by diagonal bisection $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = 120 + 192 = 312\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-18q16-2",
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
          { id: "prop-pgram", zh: "平行四邊形性質", en: "prop. of //gram" },
        ],
        reasonChips: [
          {
            id: "rc-18q16-f1",
            label: { "zh-HK": "同高・底比 5:8（沿 BD）→ 192 / 312", en: "equal heights 5:8 along BD (192 / 312)" },
            highlightId: "h-fwd-18q16-2",
            derivedOverlay: {
              polygons: [
                { points: ["A", "D", "F"], tone: "derived", strokeHidden: true, label: "192" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: {
          "zh-HK": "同高・底比 $5:8$（沿 $AE$）：求左下角 $\\mathrm{Area}(\\triangle BEF) = 75\\text{ cm}^2$",
          en: "Equal heights ($5:8$ along $AE$): $\\mathrm{Area}(\\triangle BEF) = 75\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(\\triangle BEF) = \\mathrm{Area}(\\triangle ABF) \\times \\dfrac{EF}{AF} = 120 \\times \\dfrac{5}{8} = 75\\text{ cm}^2 \\quad (\\text{同高三角形面積比})",
        explanation: {
          "zh-HK":
            "$\\triangle BEF$ 與 $\\triangle ABF$ 共頂點 $B$（同高），沿 $AE$ 的底邊比 $EF:AF = 5:8$，立即切出 $\\mathrm{Area}(\\triangle BEF) = 75\\text{ cm}^2$。",
          en: "Sharing height from $B$ along $AE$ with $EF:AF = 5:8$, $\\mathrm{Area}(\\triangle BEF) = 120 \\times \\frac{5}{8} = 75\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-18q16-3",
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
        reasonChips: [
          {
            id: "rc-18q16-f2",
            label: { "zh-HK": "同高・底比 5:8（沿 AE）→ △BEF = 75", en: "equal heights 5:8 along AE (75)" },
            highlightId: "h-fwd-18q16-3",
            derivedOverlay: {
              polygons: [
                { points: ["B", "E", "F"], tone: "derived", strokeHidden: true, label: "75", labelOffset: [0, 8] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: {
          "zh-HK": "面積補減：得出四邊形 $\\mathrm{Area}(CDFE) = 237\\text{ cm}^2$",
          en: "Area subtraction: conclude $\\mathrm{Area}(CDFE) = 237\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(CDFE) = \\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BEF) = 312 - 75 = 237\\text{ cm}^2 \\quad (\\text{選 A})",
        explanation: {
          "zh-HK":
            "由右下半邊 $\\triangle BCD = 312$ 減去左下小三角形 $\\triangle BEF = 75$，得出目標四邊形面積為 $237\\text{ cm}^2$（選 A）。",
          en: "Subtracting $\\triangle BEF = 75$ from $\\triangle BCD = 312$ leaves $\\mathrm{Area}(CDFE) = 237\\text{ cm}^2$ (Option A).",
        },
        highlightId: "h-fwd-18q16-4",
        reasonChips: [
          {
            id: "rc-18q16-f3",
            label: { "zh-HK": "面積補減：312 − 75 = 237 cm²", en: "area subtraction: 312 − 75 = 237 cm²" },
            highlightId: "h-fwd-18q16-4",
            derivedOverlay: {
              polygons: [
                { points: ["C", "D", "F", "E"], tone: "target", strokeHidden: true, label: "237 cm²" },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "平行四邊形「底邊分點連頂點＋交對角線」是 HKDSE 高頻母題：蝴蝶 $a:(a+b)$ 一口氣給出兩條同高比例，先算整半邊、再扣小蝴蝶，百發百中！",
      en: "In the classic parallelogram + diagonal + base-point figure, the $a:(a+b)$ butterfly delivers both equal-height ratios at once: half-parallelogram minus the small butterfly triangle!",
    },
    commonTrap: {
      "zh-HK": "算出整半邊 $\\triangle BCD = 312\\text{ cm}^2$ 就停手（選 C），忘了減去 $\\triangle BEF = 75$！",
      en: "Stopping at half-parallelogram $\\mathrm{Area}(\\triangle BCD) = 312$ picks C without subtracting $\\triangle BEF = 75$!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "正確答案：$237\\text{ cm}^2$。", en: "Correct: $237\\text{ cm}^2$." },
        check: { "zh-HK": "總面積驗算：$120 + 192 + 75 + 237 = 624 = 2 \\times 312$，精確吻合！", en: "Total check: $120 + 192 + 75 + 237 = 624 = 2 \\times 312$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤算 $\\triangle BEF$ 或面積比例偏差得到 $307\\text{ cm}^2$。", en: "Miscalculated area ratio ($307\\text{ cm}^2$)." },
        check: { "zh-HK": "$\\triangle BEF = 120 \\times \\frac{5}{8} = 75$，故 $312 - 75 = 237\\text{ cm}^2$。", en: "$312 - 75 = 237\\text{ cm}^2$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "停在第 2 步算出的 $\\mathrm{Area}(\\triangle BCD) = 312\\text{ cm}^2$，忘了扣除 $\\triangle BEF = 75$。", en: "Stopped at $\\mathrm{Area}(\\triangle BCD) = 312\\text{ cm}^2$." },
        check: { "zh-HK": "須扣去左下角 $75$ 得 $312 - 75 = 237\\text{ cm}^2$。", en: "Subtract $75$ to get $237\\text{ cm}^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "錯把 $192 + 237 = 429\\text{ cm}^2$（多加了 $\\triangle ADF$）當成目標區域。", en: "Added $\\mathrm{Area}(\\triangle ADF) = 192$ to get $429\\text{ cm}^2$." },
        check: { "zh-HK": "題目求的是 $CDFE$（不含 $\\triangle ADF$），面積為 $237\\text{ cm}^2$。", en: "$CDFE$ excludes $\\triangle ADF$, giving $237\\text{ cm}^2$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：四邊形 $CDFE$ 的面積", en: "Target: $\\mathrm{Area}(CDFE)$" },
        polygons: [{ points: ["C", "D", "F", "E"], tone: "target", label: "?" }],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$BE : EC = 5 : 3$", en: "Direct stem data: $BE : EC = 5 : 3$" },
        segments: [
          { a: "B", b: "E", tone: "primary", label: "5", labelOffset: [0, 16] },
          { a: "E", b: "C", tone: "primary", label: "3", labelOffset: [0, 16] },
        ],
      },
      "h-given-pgram": {
        id: "h-given-pgram",
        caption: { "zh-HK": "題幹直接資料：平行四邊形 $ABCD$（$AD \\parallel BC$）", en: "Direct stem data: parallelogram $ABCD$" },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.72 },
          { a: "B", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.78 },
        ],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle ABF) = 120\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle ABF) = 120$" },
        polygons: [{ points: ["A", "B", "F"], tone: "primary", label: "120", labelOffset: [-4, 4] }],
      },
      "h-t-subtract": {
        id: "h-t-subtract",
        caption: { "zh-HK": "補減策略：$\\mathrm{Area}(CDFE) = \\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BEF)$", en: "Subtraction plan: $CDFE = \\triangle BCD - \\triangle BEF$" },
        polygons: [
          { points: ["C", "D", "F", "E"], tone: "target", label: "?" },
          { points: ["B", "E", "F"], tone: "secondary", dashed: true, label: "扣去 △BEF", labelOffset: [0, 8] },
        ],
      },
      "h-rs-18q16-1": {
        id: "h-rs-18q16-1",
        caption: { "zh-HK": "對邊 $AD = 8k$ 與蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$（$5 : 8$）", en: "$AD = 8k$ & hourglass $\\triangle BEF \\sim \\triangle DAF$ ($5 : 8$)" },
        polygons: [
          { points: ["B", "E", "F"], tone: "primary" },
          { points: ["D", "A", "F"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "D", tone: "secondary", label: "8k", labelOffset: [0, -14] },
          { a: "B", b: "F", tone: "auxiliary", label: "5", labelOffset: [-12, -10] },
          { a: "F", b: "D", tone: "auxiliary", label: "8", labelOffset: [-10, -12] },
        ],
      },
      "h-rs-18q16-2": {
        id: "h-rs-18q16-2",
        caption: { "zh-HK": "對角線平分：$\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$，故 $CDFE = \\triangle BCD - \\triangle BEF$", en: "Diagonal conservation: $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$ & $CDFE = \\triangle BCD - \\triangle BEF$" },
        polygons: [
          { points: ["C", "D", "F", "E"], tone: "secondary" },
          { points: ["B", "E", "F"], tone: "auxiliary", dashed: true, label: "扣去 △BEF", labelOffset: [0, 8] },
        ],
        segments: [
          { a: "B", b: "D", tone: "primary" },
        ],
      },
      "h-fwd-18q16-1": {
        id: "h-fwd-18q16-1",
        caption: { "zh-HK": "蝴蝶相似 $\\triangle BEF \\sim \\triangle DAF$（$5:8$）", en: "Butterfly $\\triangle BEF \\sim \\triangle DAF$ ($5:8$)" },
        polygons: [
          { points: ["B", "E", "F"], tone: "derived" },
          { points: ["D", "A", "F"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "D", tone: "secondary", label: "8", labelOffset: [0, -14] },
          { a: "B", b: "F", tone: "derived", label: "5", labelOffset: [-12, -10] },
          { a: "F", b: "D", tone: "derived", label: "8", labelOffset: [-10, -12] },
        ],
      },
      "h-fwd-18q16-2": {
        id: "h-fwd-18q16-2",
        caption: { "zh-HK": "沿 $BD$ 同高比得 $\\triangle ADF = 192$，整半邊 $\\triangle BCD = 312$", en: "Equal heights give $\\triangle ADF = 192$ & $\\triangle BCD = 312$" },
        polygons: [
          { points: ["A", "D", "F"], tone: "derived", label: "192" },
          { points: ["A", "B", "F"], tone: "secondary" },
        ],
      },
      "h-fwd-18q16-3": {
        id: "h-fwd-18q16-3",
        caption: { "zh-HK": "沿 $AE$ 同高比（$5:8$）切出 $\\triangle BEF = 75\\text{ cm}^2$", en: "Equal heights along $AE$ give $\\triangle BEF = 75$" },
        polygons: [
          { points: ["B", "E", "F"], tone: "derived", label: "75", labelOffset: [0, 8] },
          { points: ["A", "B", "F"], tone: "secondary" },
        ],
      },
      "h-fwd-18q16-4": {
        id: "h-fwd-18q16-4",
        caption: { "zh-HK": "相減得四邊形 $CDFE = 312 - 75 = 237\\text{ cm}^2$", en: "$\\mathrm{Area}(CDFE) = 312 - 75 = 237\\text{ cm}^2$" },
        polygons: [
          { points: ["C", "D", "F", "E"], tone: "target", label: "237 cm²" },
          { points: ["B", "E", "F"], tone: "secondary", dashed: true, label: "75", labelOffset: [0, 8] },
        ],
      },
    },
  },
  {
    id: "dse-2018-p2-q18",
    questionId: "dse-2018-p2-q18",
    wave: 5,
    topicIds: ["jr-23", "jr-21"],
    badge: {
      "zh-HK": "Wave 5 · 菱形對稱與 SAS 全等追角（Section A）",
      en: "Wave 5 · Rhombus Symmetry & SAS Congruence (Section A)",
    },
    title: {
      "zh-HK": "2018 P2 Q18 · 菱形等邊減去 $AE = AF$ 證 SAS 全等，對分夾角得 $\\angle BEC = 76^{\\circ}$",
      en: "2018 P2 Q18 · Rhombus $BE = DF$ Gives SAS Congruence → $\\angle BEC = 76^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "jr-23 / jr-21 四邊形與全等 · 菱形性質與 SAS 全等三角形",
      en: "jr-23 / jr-21 Quadrilaterals & Congruence · Rhombus & SAS",
    },
    summary: {
      "zh-HK":
        "在菱形 $ABCD$ 中，四邊相等且對角相等、鄰角互補：$\\angle BCD = \\angle BAD = 110^{\\circ}$，且 $\\angle B = \\angle D = 180^{\\circ} - 110^{\\circ} = 70^{\\circ}$。因 $AB = AD$ 且 $AE = AF$，相減立得 $BE = DF$！連同 $BC = DC$ 與 $\\angle B = \\angle D$，證得 $\\triangle EBC \\cong \\triangle FDC$（SAS）。於是對應角 $\\angle BCE = \\angle DCF = (110^{\\circ} - 42^{\\circ}) \\div 2 = 34^{\\circ}$，最後在 $\\triangle EBC$ 用內角和算得 $\\angle BEC = 180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ}$！",
      en: "In rhombus $ABCD$, $\\angle BCD = \\angle BAD = 110^{\\circ}$ and $\\angle B = \\angle D = 70^{\\circ}$. Subtracting $AE = AF$ from $AB = AD$ gives $BE = DF$. With $BC = DC$ and $\\angle B = \\angle D$, $\\triangle EBC \\cong \\triangle FDC$ (SAS). Thus $\\angle BCE = \\angle DCF = (110^{\\circ} - 42^{\\circ}) / 2 = 34^{\\circ}$, and in $\\triangle EBC$, $\\angle BEC = 180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是菱形", en: "$ABCD$ is a rhombus" },
        translationId: "t-rhom-angles",
      },
      { text: { "zh-HK": "。$E$ 及 $F$ 分別是 $AB$ 及 $AD$ 上的點，使得 ", en: ". $E$ and $F$ are points lying on $AB$ and $AD$ respectively such that " } },
      {
        text: { "zh-HK": "$AE = AF$", en: "$AE = AF$" },
        translationId: "t-sas-cong",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$\\angle ECF = 42^{\\circ}$。若 $\\angle BAD = 110^{\\circ}$", en: "$\\angle ECF = 42^{\\circ}$. If $\\angle BAD = 110^{\\circ}$" },
        translationId: "t-split-110",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle BEC =$", en: "$\\angle BEC =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q18-18-rhom",
        kind: "equal",
        kindLabel: { "zh-HK": "菱形四邊相等", en: "Rhombus equal sides" },
        stemFact: { "zh-HK": "$BC = DC$，$AB = AD$（菱形）", en: "$BC = DC$, $AB = AD$ (rhombus)" },
        markNote: {
          "zh-HK": "在菱形外邊 $BC$ 與 $CD$ 標上單等號記號",
          en: "Mark single ticks on rhombus sides $BC$ and $CD$",
        },
        highlightId: "h-given-rhom",
        persistentOverlay: {
          segments: [
            { a: "B", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "C", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q18-18-aeaf",
        kind: "equal",
        kindLabel: { "zh-HK": "等距點條件", en: "Equal segments" },
        stemFact: { "zh-HK": "$AE = AF$", en: "$AE = AF$" },
        markNote: {
          "zh-HK": "在線段 $AE$ 與 $AF$ 上標上雙等號記號",
          en: "Mark double ticks on $AE$ and $AF$",
        },
        highlightId: "h-given-aeaf",
        persistentOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", tickCount: 2, strokeHidden: true },
            { a: "A", b: "F", tone: "primary", tickCount: 2, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q18-18-angles",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angles" },
        stemFact: { "zh-HK": "$\\angle BAD = 110^{\\circ}$，$\\angle ECF = 42^{\\circ}$", en: "$\\angle BAD = 110^{\\circ}$, $\\angle ECF = 42^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂點 $A$ 標 $110^{\\circ}$，並在 $C$ 標中間夾角 $\\angle ECF = 42^{\\circ}$",
          en: "Mark $\\angle BAD = 110^{\\circ}$ at $A$ and $\\angle ECF = 42^{\\circ}$ at $C$",
        },
        highlightId: "h-given-angles",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "D", tone: "primary", label: "110°", radius: 26 },
            { vertex: "C", arm1: "E", arm2: "F", tone: "primary", label: "42°", radius: 34 },
          ],
        },
      },
      {
        id: "dm-q18-18-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle BEC$", en: "Find $\\angle BEC$" },
        markNote: {
          "zh-HK": "在底邊點 $E$ 左側標上紅色「?」",
          en: "Mark target $\\angle BEC$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "C", arm2: "B", tone: "target", label: "?", radius: 26 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-rhom-angles",
        cue: {
          "zh-HK": "菱形 $ABCD$ 配 $\\angle BAD = 110^{\\circ}$ 一次送出四隻頂角",
          en: "Rhombus $ABCD$ with $\\angle BAD = 110^{\\circ}$ fixes all four corner angles",
        },
        translation: {
          "zh-HK": "菱形性質（對角相等、鄰角互補）：對角 $\\angle BCD = \\angle BAD = 110^{\\circ}$，而左右鄰角 $\\angle B = \\angle D = 180^{\\circ} - \\angle BAD$！",
          en: "By prop. of rhombus, opposite $\\angle BCD = \\angle BAD = 110^{\\circ}$, and interior angles give $\\angle B = \\angle D = 180^{\\circ} - \\angle BAD$!",
        },
        figureAction: {
          "zh-HK": "記下 $\\angle BCD = 110^{\\circ}$，並由同旁內角互補標出等角 $\\angle B = \\angle D$",
          en: "Note $\\angle BCD = 110^{\\circ}$ and mark equal interior angles $\\angle B = \\angle D$",
        },
        highlightId: "h-fwd-18q18-1",
        reasonChips: [
          {
            id: "rc-18q18-t1",
            label: { "zh-HK": "菱形性質＋同旁內角互補", en: "prop. of rhombus + int. ∠s" },
            highlightId: "h-fwd-18q18-1",
          },
        ],
      },
      {
        id: "t-sas-cong",
        cue: {
          "zh-HK": "四邊相等減去 $AE = AF \\implies BE = DF$，觸發 SAS 全等",
          en: "$AB = AD$ and $AE = AF \\implies BE = DF$, unlocking SAS congruence",
        },
        translation: {
          "zh-HK": "從 $AB = AD$ 兩邊減去 $AE = AF$，立得剩餘線段 $BE = DF$！配合 $BC = DC$ 與夾角 $\\angle B = \\angle D$，立刻證明 $\\triangle EBC \\cong \\triangle FDC$（SAS）！",
          en: "Subtracting $AE = AF$ from $AB = AD$ gives $BE = DF$. With $BC = DC$ and $\\angle B = \\angle D$, $\\triangle EBC \\cong \\triangle FDC$ (SAS)!",
        },
        figureAction: {
          "zh-HK": "配對左右兩隻全等三角形 $\\triangle EBC \\cong \\triangle FDC$（SAS）",
          en: "Highlight congruent pair $\\triangle EBC \\cong \\triangle FDC$ (SAS)",
        },
        highlightId: "h-fwd-18q18-2",
        reasonChips: [
          {
            id: "rc-18q18-t2",
            label: { "zh-HK": "全等三角形 (SAS)", en: "SAS congruence" },
            highlightId: "h-fwd-18q18-2",
          },
        ],
      },
      {
        id: "t-split-110",
        cue: {
          "zh-HK": "對應角 $\\angle BCE = \\angle DCF$ 平分 $\\angle BCD - \\angle ECF$",
          en: "Corresponding angles split $\\angle BCD - \\angle ECF$ equally",
        },
        translation: {
          "zh-HK": "全等三角形對應角得 $\\angle BCE = \\angle DCF$，兩隻等角夾住中間的 $\\angle ECF = 42^{\\circ}$ 組成 $\\angle BCD = 110^{\\circ}$，因此可用 $\\frac{\\angle BCD - \\angle ECF}{2}$ 求出 $\\angle BCE$，再放回 $\\triangle EBC$ 用內角和即可求得 $\\angle BEC$！",
          en: "Corresponding angles give $\\angle BCE = \\angle DCF$ flanking $\\angle ECF = 42^{\\circ}$ inside $\\angle BCD = 110^{\\circ}$, so halving $\\angle BCD - \\angle ECF$ gives $\\angle BCE$, and angle sum of $\\triangle EBC$ finishes $\\angle BEC$!",
        },
        figureAction: {
          "zh-HK": "在 $C$ 標出等角 $\\angle BCE = \\angle DCF$，再於 $\\triangle EBC$ 用內角和求 $\\angle BEC$",
          en: "Mark equal angles $\\angle BCE = \\angle DCF$ at $C$, then finish in $\\triangle EBC$",
        },
        highlightId: "h-fwd-18q18-3",
        reasonChips: [
          {
            id: "rc-18q18-t3",
            label: { "zh-HK": "全等對應角＋△EBC 內角和", en: "corr. ∠s, ≅ △s + ∠ sum of △EBC" },
            highlightId: "h-fwd-18q18-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "18q18-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：在 $\\triangle EBC$ 中用內角和求 $\\angle BEC$",
          en: "Goal: find $\\angle BEC$ using angle sum of $\\triangle EBC$",
        },
        questionPrompt: {
          "zh-HK": "$\\angle BEC$ 落在 $\\triangle EBC$ 內，要先求出這個三角形裡另外哪兩隻角？",
          en: "Which two other angles of $\\triangle EBC$ do we need to find $\\angle BEC$?",
        },
        move: {
          "zh-HK": "需要 $\\angle B$（支線 A）與 $\\angle BCE$（支線 B）！算出這兩隻角，用 $180^{\\circ}$ 一減就得 $\\angle BEC$！",
          en: "We need $\\angle B$ (Branch A) and $\\angle BCE$ (Branch B); then $\\angle BEC = 180^{\\circ} - \\angle B - \\angle BCE$!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\angle B$ 與 $\\angle BCE$",
          en: "Find $\\angle B$ (A) and $\\angle BCE$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "△EBC 內待求的 ∠B 與 ∠BCE", en: "Needed ∠B & ∠BCE inside △EBC" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "Angle sum of △EBC (∠ sum of △)" },
          to: { "zh-HK": "目標角 ∠BEC = 180° − ∠B − ∠BCE", en: "Target ∠BEC = 180° − ∠B − ∠BCE" },
        },
        highlightId: "h-fwd-18q18-4",
        reasonChips: [
          {
            id: "rc-18q18-l0",
            label: { "zh-HK": "△EBC 內角和", en: "∠ sum of △EBC" },
            highlightId: "h-fwd-18q18-4",
          },
        ],
      },
      {
        id: "18q18-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由菱形鄰角互補求 $\\angle B = 180^{\\circ} - \\angle BAD$",
          en: "Branch A reaches givens: $\\angle B = 180^{\\circ} - \\angle BAD$",
        },
        questionPrompt: {
          "zh-HK": "菱形中 $BC \\parallel AD$，$\\angle B$ 與已知的 $\\angle BAD = 110^{\\circ}$ 是什麼關係？",
          en: "How does $\\angle B$ relate to $\\angle BAD = 110^{\\circ}$ in rhombus $ABCD$?",
        },
        move: {
          "zh-HK": "同旁內角互補：$BC \\parallel AD$ 給出 $\\angle B = 180^{\\circ} - \\angle BAD$（同理 $\\angle D = \\angle B$），直接打通支線 A！",
          en: "Interior angles ($BC \\parallel AD$) directly determine $\\angle B = 180^{\\circ} - \\angle BAD$ (and $\\angle D = \\angle B$)!",
        },
        reasoning: {
          from: { "zh-HK": "菱形對邊 BC // AD 與已知 ∠BAD = 110°", en: "Rhombus side BC // AD & given ∠BAD = 110°" },
          theorem: { "zh-HK": "同旁內角互補 (int. ∠s, BC // AD)", en: "Interior angles on parallel lines (int. ∠s, BC // AD)" },
          to: { "zh-HK": "∠B = ∠D = 180° − ∠BAD", en: "∠B = ∠D = 180° − ∠BAD" },
        },
        highlightId: "h-fwd-18q18-1",
        reasonChips: [
          {
            id: "rc-18q18-l1a",
            label: { "zh-HK": "同旁內角互補 (BC // AD)", en: "int. ∠s, BC // AD" },
            highlightId: "h-fwd-18q18-1",
          },
        ],
      },
      {
        id: "18q18-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 B：由 $\\angle BCD = 110^{\\circ}$ 扣掉 $\\angle ECF = 42^{\\circ}$，需要證明 $\\angle BCE = \\angle DCF$",
          en: "Branch B: show $\\angle BCE = \\angle DCF$ to split $\\angle BCD - \\angle ECF$",
        },
        questionPrompt: {
          "zh-HK": "$\\angle BCD = 110^{\\circ}$ 被分成三隻角，中間已知 $42^{\\circ}$，怎樣說明兩側的 $\\angle BCE$ 與 $\\angle DCF$ 相等？",
          en: "How can we prove that the two outer angles $\\angle BCE$ and $\\angle DCF$ inside $\\angle BCD = 110^{\\circ}$ are equal?",
        },
        move: {
          "zh-HK": "只要證明 $\\triangle EBC \\cong \\triangle FDC$，全等三角形對應角就立刻保證 $\\angle BCE = \\angle DCF$，從而用 $(\\angle BCD - \\angle ECF) \\div 2$ 求出 $\\angle BCE$！",
          en: "Proving $\\triangle EBC \\cong \\triangle FDC$ immediately guarantees $\\angle BCE = \\angle DCF$, giving $\\angle BCE = (\\angle BCD - \\angle ECF) \\div 2$!",
        },
        needsLabel: {
          "zh-HK": "用 SAS 條件證明 $\\triangle EBC \\cong \\triangle FDC$",
          en: "Prove $\\triangle EBC \\cong \\triangle FDC$ by SAS",
        },
        reasoning: {
          from: { "zh-HK": "菱形對角 ∠BCD = 110°、已知 ∠ECF = 42° 與待證 ∠BCE = ∠DCF", en: "∠BCD = 110°, ∠ECF = 42° & needed ∠BCE = ∠DCF" },
          theorem: { "zh-HK": "菱形對角相等 (prop. of rhombus) + 全等三角形對應角 (corr. ∠s, ≅ △s)", en: "Prop. of rhombus + corr. ∠s, ≅ △s" },
          to: { "zh-HK": "∠BCE = (∠BCD − ∠ECF) ÷ 2", en: "∠BCE = (∠BCD − ∠ECF) ÷ 2" },
        },
        highlightId: "h-fwd-18q18-3",
        reasonChips: [
          {
            id: "rc-18q18-l1b",
            label: { "zh-HK": "全等對應角對分 (∠BCD − ∠ECF)", en: "corr. ∠s split ∠BCD − ∠ECF" },
            highlightId: "h-fwd-18q18-3",
          },
        ],
      },
      {
        id: "18q18-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由 $BE = DF$、$\\angle B = \\angle D$、$BC = DC$ 得 SAS 全等",
          en: "Branch B reaches givens: $BE = DF$, $\\angle B = \\angle D$, $BC = DC$ (SAS)",
        },
        questionPrompt: {
          "zh-HK": "哪三組邊角條件把 $\\triangle EBC$ 與 $\\triangle FDC$ 鎖成全等？",
          en: "Which three SAS pieces prove $\\triangle EBC \\cong \\triangle FDC$?",
        },
        move: {
          "zh-HK": "$BE = AB - AE = AD - AF = DF$、$\\angle B = \\angle D$、$BC = DC$ $\\implies \\triangle EBC \\cong \\triangle FDC$（SAS）！由全等對應角對分出 $\\angle BCE$，再代回 $\\triangle EBC$ 內角和即求得 $\\angle BEC$！",
          en: "$BE = DF$, $\\angle B = \\angle D$, and $BC = DC$ prove $\\triangle EBC \\cong \\triangle FDC$ (SAS), giving $\\angle BCE = \\angle DCF$ to complete $\\triangle EBC$!",
        },
        reasoning: {
          from: { "zh-HK": "BE = DF（等邊相減）、∠B = ∠D 與 BC = DC", en: "BE = DF (equal sides minus AE = AF), ∠B = ∠D & BC = DC" },
          theorem: { "zh-HK": "全等三角形判定 (SAS)", en: "Congruent triangles (SAS)" },
          to: { "zh-HK": "△EBC ≅ △FDC（故 ∠BCE = ∠DCF）", en: "△EBC ≅ △FDC (hence ∠BCE = ∠DCF)" },
        },
        highlightId: "h-fwd-18q18-2",
        reasonChips: [
          {
            id: "rc-18q18-l2b",
            label: { "zh-HK": "SAS 全等：△EBC ≅ △FDC", en: "SAS: △EBC ≅ △FDC" },
            highlightId: "h-fwd-18q18-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由菱形性質得 $\\angle BCD = 110^{\\circ}$ 及 $\\angle B = \\angle D = 70^{\\circ}$", en: "Prop. of rhombus gives $\\angle BCD = 110^{\\circ}$ and $\\angle B = \\angle D = 70^{\\circ}$" },
        latex: [
          "\\angle BCD = \\angle BAD = 110^{\\circ} \\quad (\\text{菱形性質})",
          "\\angle B = \\angle D = 180^{\\circ} - 110^{\\circ} = 70^{\\circ} \\quad (\\text{同旁內角，} BC \\parallel AD)",
        ],
        explanation: {
          "zh-HK": "菱形對角相等得 $\\angle BCD = 110^{\\circ}$，鄰角互補得 $\\angle B = \\angle D = 70^{\\circ}$。",
          en: "In rhombus $ABCD$, opposite angles give $\\angle BCD = 110^{\\circ}$ and interior angles give $\\angle B = \\angle D = 70^{\\circ}$.",
        },
        highlightId: "h-fwd-18q18-1",
        reasonChips: [
          {
            id: "rc-18q18-f1",
            label: { "zh-HK": "菱形性質＋同旁內角 (70°)", en: "prop. of rhombus (70°)" },
            highlightId: "h-fwd-18q18-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "C", arm2: "A", tone: "derived", label: "70°", radius: 26 },
                { vertex: "D", arm1: "C", arm2: "A", tone: "derived", label: "70°", radius: 26 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由 $BE = DF$ 證明 $\\triangle EBC \\cong \\triangle FDC$（SAS）", en: "Prove $\\triangle EBC \\cong \\triangle FDC$ (SAS) using $BE = DF$" },
        latex: [
          "BE = AB - AE = AD - AF = DF \\quad (\\text{菱形四邊相等且 } AE = AF)",
          "\\text{又 } BC = DC,\\; \\angle B = \\angle D = 70^{\\circ} \\implies \\triangle EBC \\cong \\triangle FDC \\quad (\\text{SAS})",
        ],
        explanation: {
          "zh-HK": "菱形四邊相等減去已知 $AE = AF$ 得 $BE = DF$，連同夾角 $70^{\\circ}$ 與邊 $BC = DC$，由 SAS 證得兩三角形全等。",
          en: "Since $AB = AD$ and $AE = AF$, $BE = DF$. With $\\angle B = \\angle D$ and $BC = DC$, $\\triangle EBC \\cong \\triangle FDC$ (SAS).",
        },
        highlightId: "h-fwd-18q18-2",
        calloutOffset: [133, -20],
        reasonChips: [
          {
            id: "rc-18q18-f2",
            label: { "zh-HK": "全等三角形 (SAS)", en: "SAS congruence" },
            highlightId: "h-fwd-18q18-2",
            derivedOverlay: {
              polygons: [
                { points: ["E", "B", "C"], tone: "derived", strokeHidden: true },
                { points: ["F", "D", "C"], tone: "secondary", strokeHidden: true },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由全等對應角對分求得 $\\angle BCE = 34^{\\circ}$", en: "Corresponding angles give $\\angle BCE = 34^{\\circ}$" },
        latex: [
          "\\angle BCE = \\angle DCF \\quad (\\text{全等三角形對應角})",
          "2\\angle BCE + 42^{\\circ} = 110^{\\circ} \\implies \\angle BCE = \\dfrac{110^{\\circ} - 42^{\\circ}}{2} = 34^{\\circ}",
        ],
        explanation: {
          "zh-HK": "兩隻相等的對應角 $\\angle BCE$ 與 $\\angle DCF$ 加上中間的 $42^{\\circ}$ 等於 $110^{\\circ}$，立即解得 $\\angle BCE = 34^{\\circ}$。",
          en: "Equal corresponding angles $\\angle BCE = \\angle DCF$ plus $42^{\\circ}$ sum to $110^{\\circ}$, giving $\\angle BCE = 34^{\\circ}$.",
        },
        highlightId: "h-fwd-18q18-3",
        reasonChips: [
          {
            id: "rc-18q18-f3",
            label: { "zh-HK": "全等三角形對應角 (34°)", en: "corr. ∠s, ≅ △s (34°)" },
            highlightId: "h-fwd-18q18-3",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "B", arm2: "E", tone: "derived", label: "34°", radius: 42 },
                { vertex: "C", arm1: "F", arm2: "D", tone: "secondary", label: "34°", radius: 42 },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle EBC$ 內角和算出 $\\angle BEC = 76^{\\circ}$", en: "Angle sum of $\\triangle EBC$ concludes $\\angle BEC = 76^{\\circ}$" },
        latex: "\\angle BEC = 180^{\\circ} - \\angle B - \\angle BCE = 180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ} \\quad (\\triangle\\text{內角和，選 B})",
        explanation: {
          "zh-HK": "在 $\\triangle EBC$ 中用三角形內角和，得 $\\angle BEC = 180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ}$（選 B）。",
          en: "By angle sum of $\\triangle EBC$, $\\angle BEC = 180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-18q18-4",
        reasonChips: [
          {
            id: "rc-18q18-f4",
            label: { "zh-HK": "△EBC 內角和 (76°)", en: "∠ sum of △EBC (76°)" },
            highlightId: "h-fwd-18q18-4",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "C", arm2: "B", tone: "target", label: "76°", radius: 26 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "菱形（或正方形）鄰邊截出等長線段 $AE = AF$，標準第一反應是相減得 $BE = DF$，再由對角與等邊啟動 SAS 全等對稱！",
      en: "Equal cutoffs $AE = AF$ on adjacent sides of a rhombus (or square) always give $BE = DF$, unlocking SAS symmetry at the opposite vertex!",
    },
    commonTrap: {
      "zh-HK": "誤以為 $CE$ 垂直 $AB$ 或錯把 $70^{\\circ}$ 直接當作 $\\angle BEC$（選 A），或忘記把 $110^{\\circ} - 42^{\\circ}$ 除以 $2$。",
      en: "Assuming $\\angle BEC = \\angle B = 70^{\\circ}$ picks A, or forgetting to divide $110^{\\circ} - 42^{\\circ} = 68^{\\circ}$ by $2$!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "直接選了剛算出的 $\\angle B = 70^{\\circ}$。", en: "Picked $\\angle B = 70^{\\circ}$ instead of $\\angle BEC$." },
        check: { "zh-HK": "$\\triangle EBC$ 中 $\\angle B = 70^{\\circ}$、$\\angle BCE = 34^{\\circ}$，故 $\\angle BEC = 76^{\\circ}$。", en: "$180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$76^{\\circ}$。", en: "Correct: $76^{\\circ}$." },
        check: { "zh-HK": "驗算四邊形 $AECF$ 內角和：$110^{\\circ} + 42^{\\circ} + 104^{\\circ} + 104^{\\circ} = 360^{\\circ}$，完全吻合！", en: "Check quad $AECF$: $110^{\\circ} + 42^{\\circ} + 104^{\\circ} + 104^{\\circ} = 360^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "心算誤差將 $180^{\\circ} - 104^{\\circ}$ 算成 $80^{\\circ}$。", en: "Arithmetic slip ($80^{\\circ}$)." },
        check: { "zh-HK": "$180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ}$。", en: "$180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤用 $42^{\\circ} \\times 2 = 84^{\\circ}$ 當成 $\\angle BEC$。", en: "Doubled $42^{\\circ}$ to $84^{\\circ}$." },
        check: { "zh-HK": "須先算 $\\angle BCE = 34^{\\circ}$，再由 $\\triangle EBC$ 內角和得 $76^{\\circ}$。", en: "$\\angle BCE = 34^{\\circ}$ gives $\\angle BEC = 76^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle BEC$", en: "Target: $\\angle BEC$" },
        angles: [{ vertex: "E", arm1: "C", arm2: "B", tone: "target", label: "?", radius: 26 }],
      },
      "h-given-rhom": {
        id: "h-given-rhom",
        caption: { "zh-HK": "題幹直接資料：菱形四邊相等 ($BC = CD = AB = AD$)", en: "Direct stem data: rhombus equal sides" },
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-aeaf": {
        id: "h-given-aeaf",
        caption: { "zh-HK": "題幹直接資料：$AE = AF$", en: "Direct stem data: $AE = AF$" },
        segments: [
          { a: "A", b: "E", tone: "primary", tickCount: 2 },
          { a: "A", b: "F", tone: "primary", tickCount: 2 },
        ],
      },
      "h-given-angles": {
        id: "h-given-angles",
        caption: { "zh-HK": "題幹直接資料：$\\angle BAD = 110^{\\circ}$，$\\angle ECF = 42^{\\circ}$", en: "Direct stem data: $110^{\\circ}$ and $42^{\\circ}$" },
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "primary", label: "110°", radius: 26 },
          { vertex: "C", arm1: "E", arm2: "F", tone: "primary", label: "42°", radius: 34 },
        ],
      },
      "h-fwd-18q18-1": {
        id: "h-fwd-18q18-1",
        caption: { "zh-HK": "菱形性質：$\\angle BCD = 110^{\\circ}$，鄰角 $\\angle B = \\angle D = 70^{\\circ}$", en: "Rhombus: $\\angle B = \\angle D = 70^{\\circ}$" },
        angles: [
          { vertex: "B", arm1: "C", arm2: "A", tone: "derived", label: "70°", radius: 26 },
          { vertex: "D", arm1: "C", arm2: "A", tone: "derived", label: "70°", radius: 26 },
        ],
      },
      "h-fwd-18q18-2": {
        id: "h-fwd-18q18-2",
        caption: { "zh-HK": "全等三角形 $\\triangle EBC \\cong \\triangle FDC$（SAS）", en: "$\\triangle EBC \\cong \\triangle FDC$ (SAS)" },
        polygons: [
          { points: ["E", "B", "C"], tone: "derived" },
          { points: ["F", "D", "C"], tone: "secondary" },
        ],
      },
      "h-fwd-18q18-3": {
        id: "h-fwd-18q18-3",
        caption: { "zh-HK": "全等對應角對分 $110^{\\circ} - 42^{\\circ}$ 得 $\\angle BCE = \\angle DCF = 34^{\\circ}$", en: "Corresponding angles: $\\angle BCE = \\angle DCF = 34^{\\circ}$" },
        angles: [
          { vertex: "C", arm1: "B", arm2: "E", tone: "derived", label: "34°", radius: 42 },
          { vertex: "C", arm1: "F", arm2: "D", tone: "secondary", label: "34°", radius: 42 },
        ],
      },
      "h-fwd-18q18-4": {
        id: "h-fwd-18q18-4",
        caption: { "zh-HK": "$\\triangle EBC$ 內角和：$\\angle BEC = 180^{\\circ} - 70^{\\circ} - 34^{\\circ} = 76^{\\circ}$", en: "$\\angle$ sum of $\\triangle EBC$: $76^{\\circ}$" },
        polygons: [{ points: ["E", "B", "C"], tone: "secondary" }],
        angles: [
          { vertex: "E", arm1: "C", arm2: "B", tone: "target", label: "76°", radius: 26 },
        ],
      },
    },
  },
];
