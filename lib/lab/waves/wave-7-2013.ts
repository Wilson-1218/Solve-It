import type { LabPrototype } from "../types.ts";

export const WAVE_7_2013: LabPrototype[] = [
  {
    id: "dse-2013-p2-q41",
    questionId: "dse-2013-p2-q41",
    wave: 7,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 7 · 切線、角平分線與連弦 $BC$（Section B）",
      en: "Wave 7 · Tangent, Angle Bisector & Aux Chord $BC$ (Section B)",
    },
    title: {
      "zh-HK": "2013 P2 Q41 · 連輔助弦 $BC$：交錯弓形的圓周角 $62^{\\circ}$ 減等腰底角 $28^{\\circ}$ 秒出 $34^{\\circ}$",
      en: "2013 P2 Q41 · Join Chord $BC$: Alt. Segment $62^{\\circ} - 28^{\\circ} = 34^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 圓心角兩倍於圓周角、角平分線與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · Angle at Centre, Bisector & Alt. Segment",
    },
    summary: {
      "zh-HK":
        "這題只需連一條輔助弦 $BC$ 就把所有線索完美接通！第一，由圓心角兩倍於圓周角得 $\\angle BAC = 124^{\\circ} \\div 2 = 62^{\\circ}$；第二，$AB$ 平分 $\\angle CAE$，立刻複製出 $\\angle BAE = 62^{\\circ}$；第三，連起輔助弦 $BC$，切線 $DE$ 配弦 $AB$ 用交錯弓形的圓周角把 $62^{\\circ}$ 搬成整隻 $\\angle ACB = 62^{\\circ}$；第四，同圓半徑 $OB = OC$ 給出等腰 $\\triangle OBC$ 底角 $\\angle OCB = (180^{\\circ} - 124^{\\circ}) \\div 2 = 28^{\\circ}$，兩角相減立得 $\\angle ACO = 62^{\\circ} - 28^{\\circ} = 34^{\\circ}$！",
      en: "Joining one auxiliary chord $BC$ connects every clue! First, $\\angle$ at centre twice $\\angle$ at circumference gives $\\angle BAC = 124^{\\circ} / 2 = 62^{\\circ}$. Second, bisector $AB$ copies $\\angle BAE = 62^{\\circ}$. Third, joining $BC$, $\\angle$ in alt. segment carries $62^{\\circ}$ to $\\angle ACB = 62^{\\circ}$. Fourth, equal radii $OB = OC$ give base angle $\\angle OCB = (180^{\\circ} - 124^{\\circ})/2 = 28^{\\circ}$, so $\\angle ACO = 62^{\\circ} - 28^{\\circ} = 34^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$O$ 是圓 $ABC$ 的圓心", en: "$O$ is the centre of the circle $ABC$" },
        translationId: "t-centre-bac",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$DE$ 是該圓在 $A$ 的切線", en: "$DE$ is the tangent to the circle at $A$" },
        translationId: "t-alt-seg-acb",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$AB$ 是 $\\angle CAE$ 的角平分線", en: "$AB$ is the angle bisector of $\\angle CAE$" },
        translationId: "t-bisector-bae",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle ACO =$", en: "$\\angle ACO =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q41-13-boc",
        kind: "angle",
        kindLabel: { "zh-HK": "已知圓心角", en: "Given centre angle" },
        stemFact: { "zh-HK": "$\\angle BOC = 124^{\\circ}$（原圖已標）", en: "$\\angle BOC = 124^{\\circ}$ (shown)" },
        markNote: {
          "zh-HK": "標亮原圖頂點 $O$ 上方的圓心角 $124^{\\circ}$ 與兩條相等半徑 $OB = OC$",
          en: "Highlight given centre angle $\\angle BOC = 124^{\\circ}$ and equal radii $OB = OC$",
        },
        highlightId: "h-given-boc",
        persistentOverlay: {
          angles: [
            { vertex: "O", arm1: "C", arm2: "B", tone: "primary", radius: 22 },
          ],
          segments: [
            { a: "O", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "O", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q41-13-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ACO$", en: "Find $\\angle ACO$" },
        markNote: {
          "zh-HK": "在左上頂點 $C$ 下側標上紅色「?」",
          en: "Mark target $\\angle ACO$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "A", arm2: "O", tone: "target", label: "?", radius: 60, labelOffset: [-2, 6] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-centre-bac",
        cue: {
          "zh-HK": "圓心角 $\\angle BOC = 124^{\\circ}$ 一石二鳥：送圓周角 $\\angle BAC$ ＋ 等腰 $\\triangle OBC$ 底角 $\\angle OCB$",
          en: "Centre $\\angle BOC = 124^{\\circ}$ gives both inscribed $\\angle BAC$ and base angle $\\angle OCB$",
        },
        translation: {
          "zh-HK": "$O$ 是圓心，由圓心角兩倍於圓周角立得底部圓周角 $\\angle BAC = \\frac{1}{2}\\angle BOC$；同時連起輔助弦 $BC$，雙半徑 $OB = OC$ 立刻把 $\\triangle OBC$ 變成等腰三角形，可由頂角 $124^{\\circ}$ 求出底角 $\\angle OCB$！",
          en: "Angle at centre twice angle at circumference gives $\\angle BAC = \\frac{1}{2}\\angle BOC$; joining chord $BC$, equal radii $OB = OC$ form isosceles $\\triangle OBC$, fixing base angle $\\angle OCB$ from apex $124^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "在底部標出圓周角 $\\angle BAC = \\frac{1}{2}\\angle BOC$",
          en: "Mark inscribed angle $\\angle BAC = \\frac{1}{2}\\angle BOC$ at $A$",
        },
        highlightId: "h-fwd-13q41-1",
        reasonChips: [
          {
            id: "rc-13q41-t1",
            label: { "zh-HK": "圓心角兩倍於圓周角 (∠BAC = ½∠BOC)", en: "∠ at centre twice ∠ at ⊙ce (∠BAC)" },
            highlightId: "h-fwd-13q41-1",
          },
        ],
      },
      {
        id: "t-bisector-bae",
        cue: {
          "zh-HK": "$AB$ 平分 $\\angle CAE \\implies \\angle BAE = \\angle BAC$",
          en: "$AB$ bisects $\\angle CAE \\implies \\angle BAE = \\angle BAC$",
        },
        translation: {
          "zh-HK": "因為 $AB$ 是 $\\angle CAE$ 的角平分線，所以切線旁夾角 $\\angle BAE$ 直接等於剛連通的 $\\angle BAC$！",
          en: "Since $AB$ bisects $\\angle CAE$, tangent-chord angle $\\angle BAE$ directly equals $\\angle BAC$!",
        },
        figureAction: {
          "zh-HK": "在切點 $A$ 右側標出與 $\\angle BAC$ 相等的 $\\angle BAE$",
          en: "Mark $\\angle BAE = \\angle BAC$ beside tangent $AE$",
        },
        highlightId: "h-fwd-13q41-2",
        reasonChips: [
          {
            id: "rc-13q41-t2",
            label: { "zh-HK": "角平分線 (∠BAE = ∠BAC)", en: "angle bisector (∠BAE = ∠BAC)" },
            highlightId: "h-fwd-13q41-2",
          },
        ],
      },
      {
        id: "t-alt-seg-acb",
        cue: {
          "zh-HK": "連弦 $BC$ 用交錯弓形的圓周角：$\\angle ACB = \\angle BAE$",
          en: "Join $BC$ for $\\angle$ in alt. segment: $\\angle ACB = \\angle BAE$",
        },
        translation: {
          "zh-HK": "切線 $AE$ 與弦 $AB$ 夾出 $\\angle BAE$，只要連起輔助弦 $BC$，由交錯弓形的圓周角立刻把它搬成頂點 $C$ 的整隻 $\\angle ACB = \\angle BAE$，再扣掉等腰底角 $\\angle OCB$ 即得目標 $\\angle ACO$！",
          en: "Joining $BC$, $\\angle$ in alt. segment moves $\\angle BAE$ onto $\\angle ACB$, and subtracting base angle $\\angle OCB$ yields target $\\angle ACO$!",
        },
        figureAction: {
          "zh-HK": "虛線預覽輔助弦 $BC$，把 $\\angle BAE$ 搬到頂點 $C$ 的 $\\angle ACB$",
          en: "Preview chord $BC$ and transfer $\\angle BAE$ to $\\angle ACB$",
        },
        highlightId: "h-t-alt-bc",
        reasonChips: [
          {
            id: "rc-13q41-t3",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ACB = ∠BAE)", en: "∠ in alt. segment (∠ACB = ∠BAE)" },
            highlightId: "h-t-alt-bc",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "13q41-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連輔助弦 $BC$，將 $\\angle ACO$ 寫成 $\\angle ACB - \\angle OCB$",
          en: "Goal: join aux chord $BC$ so $\\angle ACO = \\angle ACB - \\angle OCB$",
        },
        questionPrompt: {
          "zh-HK": "目標角 $\\angle ACO$ 緊靠頂點 $C$，連起哪條輔助弦可以同時接通「等腰 $\\triangle OBC$」與「切線交錯弓形角」？",
          en: "Which auxiliary chord connects both isosceles $\\triangle OBC$ and tangent angle $\\angle BAE$ to vertex $C$?",
        },
        move: {
          "zh-HK": "連輔助弦 $BC$！這樣整隻 $\\angle ACB$ 可用交錯弓形的圓周角求（支線 A），而上半部 $\\angle OCB$ 就是等腰 $\\triangle OBC$ 的底角（支線 B）！",
          en: "Join $BC$! Full $\\angle ACB$ comes from $\\angle$ in alt. segment (Branch A), and $\\angle OCB$ is the base angle of isosceles $\\triangle OBC$ (Branch B)!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\angle ACB$ 與 $\\angle OCB$",
          en: "Find $\\angle ACB$ (A) and $\\angle OCB$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 BC 分割出的整角 ∠ACB 與底角 ∠OCB", en: "Auxiliary chord BC splitting ∠ACB into ∠OCB and ∠ACO" },
          theorem: { "zh-HK": "角度差關係 (∠ACO = ∠ACB − ∠OCB)", en: "Angle subtraction (∠ACO = ∠ACB − ∠OCB)" },
          to: { "zh-HK": "目標角 ∠ACO", en: "Target angle ∠ACO" },
        },
        unlockAuxOps: [
          { op: "addSegment", a: "B", b: "C", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-13q41-4",
        reasonChips: [
          {
            id: "rc-13q41-l0",
            label: { "zh-HK": "連弦 BC：∠ACO = ∠ACB − ∠OCB", en: "Join BC: ∠ACB − ∠OCB" },
            highlightId: "h-fwd-13q41-4",
          },
        ],
      },
      {
        id: "13q41-l1-a",
        layer: 1,
        branch: "A",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 A：由交錯弓形的圓周角知 $\\angle ACB = \\angle BAE$，再由角平分線轉成找 $\\angle BAC$",
          en: "Branch A: $\\angle ACB = \\angle BAE = \\angle BAC$",
        },
        questionPrompt: {
          "zh-HK": "切線 $DE$ 配弦 $AB$ 把 $\\angle ACB$ 轉到 $\\angle BAE$，再透過角平分線 $AB$ 等於哪隻圓周角？",
          en: "By $\\angle$ in alt. segment and bisector $AB$, $\\angle ACB$ equals which inscribed angle?",
        },
        move: {
          "zh-HK": "$\\angle ACB = \\angle BAE$（交錯弓形的圓周角）$= \\angle BAC$（角平分線），只差把 $\\angle BAC$ 寫成 $\\frac{1}{2}\\angle BOC$！",
          en: "$\\angle ACB = \\angle BAE = \\angle BAC$, leaving only $\\angle BAC = \\frac{1}{2}\\angle BOC$!",
        },
        needsLabel: {
          "zh-HK": "由已知圓心角 $\\angle BOC$ 求 $\\angle BAC = \\frac{1}{2}\\angle BOC$",
          en: "Use given centre angle $\\angle BOC$ to find $\\angle BAC = \\frac{1}{2}\\angle BOC$",
        },
        reasoning: {
          from: { "zh-HK": "切線 DE、弦 AB 及角平分線 AB（平分 ∠CAE）", en: "Tangent DE, chord AB & angle bisector AB of ∠CAE" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment) + 角平分線", en: "∠ in alt. segment + angle bisector" },
          to: { "zh-HK": "∠ACB = ∠BAE = ∠BAC", en: "∠ACB = ∠BAE = ∠BAC" },
        },
        highlightId: "h-fwd-13q41-3",
        reasonChips: [
          {
            id: "rc-13q41-l1a",
            label: { "zh-HK": "交錯弓形的圓周角＋角平分線", en: "∠ in alt. segment + bisector" },
            highlightId: "h-fwd-13q41-3",
          },
        ],
        proofReasons: [
          { id: "alt-segment", zh: "交錯弓形的圓周角", en: "∠ in alt. segment" },
          { id: "angle-bisector", zh: "角平分線", en: "angle bisector" },
        ],
      },
      {
        id: "13q41-l2-a",
        layer: 2,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由圓心角兩倍於圓周角得 $\\angle BAC = \\frac{1}{2}\\angle BOC$",
          en: "Branch A reaches givens: $\\angle BAC = \\frac{1}{2}\\angle BOC$",
        },
        questionPrompt: {
          "zh-HK": "原圖已標圓心角 $\\angle BOC = 124^{\\circ}$，由圓心角兩倍於圓周角怎樣把 $\\angle BAC = \\angle BAE = \\angle ACB$ 接通已知？",
          en: "With given centre angle $\\angle BOC = 124^{\\circ}$, how does $\\angle$ at centre twice $\\angle$ at circumference determine $\\angle ACB$?",
        },
        move: {
          "zh-HK": "由圓心角兩倍於圓周角知 $\\angle BAC = \\frac{1}{2}\\angle BOC$，連同角平分線與交錯弓形的圓周角即鎖定 $\\angle ACB = \\angle BAE = \\angle BAC$！",
          en: "By $\\angle$ at centre twice $\\angle$ at circumference, $\\angle BAC = \\frac{1}{2}\\angle BOC$, fixing $\\angle ACB = \\angle BAE = \\angle BAC$!",
        },
        reasoning: {
          from: { "zh-HK": "圓心 O 與已知圓心角 ∠BOC = 124°", en: "Centre O & given centre angle ∠BOC = 124°" },
          theorem: { "zh-HK": "圓心角兩倍於圓周角 (∠ at centre twice ∠ at ⊙ce)", en: "Angle at centre twice angle at circumference" },
          to: { "zh-HK": "∠BAC = ½∠BOC（即 ∠ACB）", en: "∠BAC = ½∠BOC (hence ∠ACB)" },
        },
        highlightId: "h-fwd-13q41-1",
        reasonChips: [
          {
            id: "rc-13q41-l2a",
            label: { "zh-HK": "圓心角兩倍於圓周角 (∠BAC)", en: "∠ at centre twice ∠ at ⊙ce (∠BAC)" },
            highlightId: "h-fwd-13q41-1",
          },
        ],
        proofReasons: [
          { id: "centre-twice", zh: "圓心角兩倍於圓周角", en: "∠ at centre twice ∠ at circumference" },
        ],
      },
      {
        id: "13q41-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：同圓半徑 $OB = OC \\implies \\angle OCB = \\frac{180^{\\circ} - \\angle BOC}{2}$",
          en: "Branch B reaches givens: equal radii $OB = OC \\implies \\angle OCB = \\frac{180^{\\circ} - \\angle BOC}{2}$",
        },
        questionPrompt: {
          "zh-HK": "在等腰 $\\triangle OBC$ 中頂角為 $124^{\\circ}$，怎樣求底角 $\\angle OCB$ 並與 $\\angle ACB$ 相減求 $\\angle ACO$？",
          en: "In isosceles $\\triangle OBC$ with apex $124^{\\circ}$, how do we find base angle $\\angle OCB$ and combine it with $\\angle ACB$?",
        },
        move: {
          "zh-HK": "由同圓半徑相等 $OB = OC$ 與等腰三角形底角得 $\\angle OCB = (180^{\\circ} - \\angle BOC) \\div 2$，最後由 $\\angle ACO = \\angle ACB - \\angle OCB$ 即可算出答案！",
          en: "Equal radii $OB = OC$ give base angle $\\angle OCB = (180^{\\circ} - \\angle BOC) \\div 2$, and $\\angle ACO = \\angle ACB - \\angle OCB$ finishes the chain!",
        },
        reasoning: {
          from: { "zh-HK": "同圓半徑 OB = OC 及已知頂角 ∠BOC = 124°", en: "Equal radii OB = OC & given apex ∠BOC = 124°" },
          theorem: { "zh-HK": "等腰三角形底角 (base ∠s, isos. △) + 三角形內角和", en: "Base angles of isosceles △ + ∠ sum of △" },
          to: { "zh-HK": "底角 ∠OCB = (180° − ∠BOC) ÷ 2", en: "Base angle ∠OCB = (180° − ∠BOC) ÷ 2" },
        },
        highlightId: "h-fwd-13q41-4",
        reasonChips: [
          {
            id: "rc-13q41-l1b",
            label: { "zh-HK": "等腰三角形底角 (∠OCB) → 相減求 ∠ACO", en: "base ∠s, isos. △ (∠OCB) → ∠ACO" },
            highlightId: "h-fwd-13q41-4",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由圓心角兩倍於圓周角求 $\\angle BAC = 62^{\\circ}$", en: "Angle at centre twice angle at circumference gives $\\angle BAC = 62^{\\circ}$" },
        latex: "\\angle BAC = \\dfrac{1}{2}\\angle BOC = \\dfrac{124^{\\circ}}{2} = 62^{\\circ} \\quad (\\text{圓心角兩倍於圓周角})",
        explanation: {
          "zh-HK": "劣弧 $BC$ 所對圓心角為 $124^{\\circ}$，故圓周角 $\\angle BAC = 62^{\\circ}$。",
          en: "Arc $BC$ subtends $124^{\\circ}$ at centre $O$, so $\\angle BAC = 62^{\\circ}$.",
        },
        highlightId: "h-fwd-13q41-1",
        reasonChips: [
          {
            id: "rc-13q41-f1",
            label: { "zh-HK": "圓心角兩倍於圓周角 (62°)", en: "∠ at centre twice ∠ at ⊙ce (62°)" },
            highlightId: "h-fwd-13q41-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "C", arm2: "B", tone: "derived", label: "62°", radius: 30 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由角平分線 $AB$ 得 $\\angle BAE = 62^{\\circ}$", en: "Angle bisector $AB$ gives $\\angle BAE = 62^{\\circ}$" },
        latex: "\\angle BAE = \\angle BAC = 62^{\\circ} \\quad (AB\\text{ 為角平分線})",
        explanation: {
          "zh-HK": "題目指明 $AB$ 是 $\\angle CAE$ 的角平分線，因此 $\\angle BAE = 62^{\\circ}$。",
          en: "Since $AB$ bisects $\\angle CAE$, $\\angle BAE = \\angle BAC = 62^{\\circ}$.",
        },
        highlightId: "h-fwd-13q41-2",
        reasonChips: [
          {
            id: "rc-13q41-f2",
            label: { "zh-HK": "角平分線 (∠BAE = 62°)", en: "angle bisector (62°)" },
            highlightId: "h-fwd-13q41-2",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "E", tone: "derived", label: "62°", radius: 28 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "連輔助弦 $BC$，由交錯弓形的圓周角得 $\\angle ACB = 62^{\\circ}$", en: "Join $BC$: angle in alternate segment gives $\\angle ACB = 62^{\\circ}$" },
        latex: "\\angle ACB = \\angle BAE = 62^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "連接輔助弦 $BC$。切線 $AE$ 與弦 $AB$ 夾角等於弦 $AB$ 所對圓周角 $\\angle ACB$，得 $62^{\\circ}$。",
          en: "Joining $BC$, $\\angle$ in alt. segment gives $\\angle ACB = \\angle BAE = 62^{\\circ}$.",
        },
        highlightId: "h-fwd-13q41-3",
        reasonChips: [
          {
            id: "rc-13q41-f3",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ACB = 62°)", en: "∠ in alt. segment (62°)" },
            highlightId: "h-fwd-13q41-3",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "62°", radius: 22, labelOffset: [-6, -2] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由等腰 $\\triangle OBC$ 底角 $28^{\\circ}$ 相減求 $\\angle ACO = 34^{\\circ}$", en: "Subtract base angle $28^{\\circ}$ of isosceles $\\triangle OBC$ for $\\angle ACO = 34^{\\circ}$" },
        latex: [
          "\\angle OCB = \\dfrac{180^{\\circ} - 124^{\\circ}}{2} = 28^{\\circ} \\quad (OB = OC\\text{ 半徑相等，等腰}\\triangle\\text{底角})",
          "\\angle ACO = \\angle ACB - \\angle OCB = 62^{\\circ} - 28^{\\circ} = 34^{\\circ} \\quad (\\text{選 D})",
        ],
        explanation: {
          "zh-HK": "在等腰 $\\triangle OBC$ 中求得底角 $\\angle OCB = 28^{\\circ}$，再以 $62^{\\circ} - 28^{\\circ}$ 得出 $\\angle ACO = 34^{\\circ}$（選 D）。",
          en: "Isosceles $\\triangle OBC$ ($OB = OC$) gives $\\angle OCB = 28^{\\circ}$, so $\\angle ACO = 62^{\\circ} - 28^{\\circ} = 34^{\\circ}$ (Option D).",
        },
        highlightId: "h-fwd-13q41-4",
        reasonChips: [
          {
            id: "rc-13q41-f4",
            label: { "zh-HK": "等腰底角 (28°) → ∠ACO = 34°", en: "base ∠s, isos. △ (28°) → 34°" },
            highlightId: "h-fwd-13q41-4",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "O", arm2: "B", tone: "derived", label: "28°", radius: 62, labelOffset: [8, 4] },
                { vertex: "C", arm1: "A", arm2: "O", tone: "target", label: "34°", radius: 60, labelOffset: [-2, 6] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "這題集齊圓幾何四大天王：圓心角 $\\to$ 角平分線 $\\to$ 交錯弓形的圓周角 $\\to$ 雙半徑等腰！關鍵一眼看穿補弦 $BC$，全題水到渠成。",
      en: "A four-theorem tour de force—centre angle, bisector, alt. segment, and equal radii—all unlocked by adding chord $BC$!",
    },
    commonTrap: {
      "zh-HK": "停在等腰底角 $28^{\\circ}$（選 B），或錯把 $62^{\\circ}$ 直接除以 $2$ 得 $31^{\\circ}$（選 C）！",
      en: "Stopping at base angle $28^{\\circ}$ (Option B), or halving $62^{\\circ}$ to $31^{\\circ}$ (Option C)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯算 $90^{\\circ} - 64^{\\circ} = 26^{\\circ}$。", en: "Incorrect subtraction giving $26^{\\circ}$." },
        check: { "zh-HK": "$\\angle ACO = 62^{\\circ} - 28^{\\circ} = 34^{\\circ}$。", en: "$62^{\\circ} - 28^{\\circ} = 34^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "把算出的 $\\angle OCB = 28^{\\circ}$ 誤當所求 $\\angle ACO$。", en: "Picked $\\angle OCB = 28^{\\circ}$ instead of $\\angle ACO$." },
        check: { "zh-HK": "還須計算 $62^{\\circ} - 28^{\\circ} = 34^{\\circ}$。", en: "$62^{\\circ} - 28^{\\circ} = 34^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "誤以為 $CO$ 平分 $\\angle ACB$ 而算 $62^{\\circ} \\div 2 = 31^{\\circ}$。", en: "Assumed $CO$ bisects $\\angle ACB$ ($31^{\\circ}$)." },
        check: { "zh-HK": "$\\angle OCB = 28^{\\circ} \\neq 31^{\\circ}$，故 $\\angle ACO = 62^{\\circ} - 28^{\\circ} = 34^{\\circ}$。", en: "$62^{\\circ} - 28^{\\circ} = 34^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$34^{\\circ}$。", en: "Correct: $34^{\\circ}$." },
        check: { "zh-HK": "驗算：連 $OA$ 得 $OA \\perp DE$，故 $\\angle OAB = 90^{\\circ} - 62^{\\circ} = 28^{\\circ} \\implies \\angle OAC = 62^{\\circ} - 28^{\\circ} = 34^{\\circ} = \\angle ACO$！", en: "Check via $OA \\perp DE$: $\\angle OAC = 34^{\\circ} = \\angle ACO$!" },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ACO$", en: "Target: $\\angle ACO$" },
        angles: [{ vertex: "C", arm1: "A", arm2: "O", tone: "target", label: "?", radius: 60, labelOffset: [-2, 6] }],
      },
      "h-given-boc": {
        id: "h-given-boc",
        caption: { "zh-HK": "題幹與原圖直接資料：$\\angle BOC = 124^{\\circ}$ 與半徑 $OB = OC$", en: "Given $\\angle BOC = 124^{\\circ}$ and equal radii $OB = OC$" },
        angles: [{ vertex: "O", arm1: "C", arm2: "B", tone: "primary", radius: 22 }],
        segments: [
          { a: "O", b: "B", tone: "primary", tickCount: 1 },
          { a: "O", b: "C", tone: "primary", tickCount: 1 },
        ],
      },
      "h-fwd-13q41-1": {
        id: "h-fwd-13q41-1",
        caption: { "zh-HK": "圓心角兩倍於圓周角：$\\angle BAC = 124^{\\circ} \\div 2 = 62^{\\circ}$", en: "$\\angle$ at centre twice $\\angle$ at $\\odot$ce: $62^{\\circ}$" },
        angles: [
          { vertex: "A", arm1: "C", arm2: "B", tone: "derived", label: "62°", radius: 30 },
        ],
      },
      "h-fwd-13q41-2": {
        id: "h-fwd-13q41-2",
        caption: { "zh-HK": "角平分線 $AB$：$\\angle BAE = \\angle BAC = 62^{\\circ}$", en: "Angle bisector $AB$: $\\angle BAE = 62^{\\circ}$" },
        angles: [
          { vertex: "A", arm1: "C", arm2: "B", tone: "secondary", label: "62°", radius: 30 },
          { vertex: "A", arm1: "B", arm2: "E", tone: "derived", label: "62°", radius: 28 },
        ],
      },
      "h-t-alt-bc": {
        id: "h-t-alt-bc",
        caption: { "zh-HK": "預覽輔助弦 $BC$：交錯弓形的圓周角 $\\angle ACB = 62^{\\circ}$", en: "Preview chord $BC$: $\\angle ACB = 62^{\\circ}$" },
        segments: [{ a: "B", b: "C", tone: "secondary", dashed: true }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "E", tone: "secondary", label: "62°", radius: 28 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "62°", radius: 22, labelOffset: [-6, -2] },
        ],
      },
      "h-fwd-13q41-3": {
        id: "h-fwd-13q41-3",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle ACB = \\angle BAE = 62^{\\circ}$", en: "$\\angle$ in alt. segment: $\\angle ACB = 62^{\\circ}$" },
        angles: [
          { vertex: "A", arm1: "B", arm2: "E", tone: "secondary", label: "62°", radius: 28 },
          { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "62°", radius: 22, labelOffset: [-6, -2] },
        ],
      },
      "h-fwd-13q41-4": {
        id: "h-fwd-13q41-4",
        caption: { "zh-HK": "等腰 $\\triangle OBC$ 底角 $28^{\\circ} \\implies \\angle ACO = 62^{\\circ} - 28^{\\circ} = 34^{\\circ}$", en: "Isosceles $\\triangle OBC$ ($28^{\\circ}$) $\\implies \\angle ACO = 34^{\\circ}$" },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary" }],
        angles: [
          { vertex: "C", arm1: "O", arm2: "B", tone: "derived", label: "28°", radius: 62, labelOffset: [8, 4] },
          { vertex: "C", arm1: "A", arm2: "O", tone: "target", label: "34°", radius: 60, labelOffset: [-2, 6] },
        ],
      },
    },
  },
  {
    id: "dse-2013-p2-q19",
    questionId: "dse-2013-p2-q19",
    wave: 7,
    topicIds: ["cp-11", "jr-19"],
    badge: {
      "zh-HK": "Wave 7 · 等腰＋平行線＋同弓形「四角連等」設 $x$（Section A）",
      en: "Wave 7 · Four Equal Angles ($x$) via Isosceles, Parallel & Same Segment (Section A)",
    },
    title: {
      "zh-HK": "2013 P2 Q19 · 四角齊等 $x$：外角 $2x = 74^{\\circ} \\implies x = 37^{\\circ} \\to \\angle BAE = 69^{\\circ}$",
      en: "2013 P2 Q19 · Four Equal Angles $x$: $2x = 74^{\\circ} \\implies x = 37^{\\circ} \\to 69^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 / jr-19 圓與平行線 · 內錯角、同弓形內的圓周角與三角形外角",
      en: "cp-11 / jr-19 Circles & Parallel Lines · Alt. Angles, Same Segment & Ext. Angle",
    },
    summary: {
      "zh-HK":
        "完全不需加輔助線！圖中 $AB = AD$ 且 $AD \\parallel BC$ 會瞬間製造「四隻相等的角 $x$」：設 $\\angle ADB = x$，第一由等腰 $\\triangle ABD$ 底角得 $\\angle ABD = x$；第二由平行線內錯角得 $\\angle CBD = x$；第三由同弓形內的圓周角（劣弧 $CD$）得 $\\angle CAD = x$！接著在 $\\triangle ADE$ 用三角形外角立得 $x + x = 74^{\\circ} \\implies x = 37^{\\circ}$；最後在 $\\triangle ABE$ 由對頂角 $\\angle AEB = 74^{\\circ}$ 與內角和得 $\\angle BAE = 180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$！",
      en: "Zero auxiliary lines needed! Let $\\angle ADB = x$: isosceles $\\triangle ABD$ gives $\\angle ABD = x$, parallel lines $AD \\parallel BC$ give alternate angle $\\angle CBD = x$, and $\\angle$s in the same segment (arc $CD$) give $\\angle CAD = x$. By exterior angle of $\\triangle ADE$, $x + x = 74^{\\circ} \\implies x = 37^{\\circ}$. Finally, vertically opposite $\\angle AEB = 74^{\\circ}$ in $\\triangle ABE$ gives $\\angle BAE = 180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$ABCD$ 為一圓。$AC$ 與 $BD$ 相交於 $E$。若 ", en: "In the figure, $ABCD$ is a circle. $AC$ and $BD$ intersect at $E$. If " } },
      {
        text: { "zh-HK": "$AB = AD$", en: "$AB = AD$" },
        translationId: "t-isos-x",
      },
      { text: { "zh-HK": " 且 ", en: " and " } },
      {
        text: { "zh-HK": "$AD \\parallel BC$", en: "$AD \\parallel BC$" },
        translationId: "t-par-same",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle BAE =$", en: "$\\angle BAE =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q19-13-eq",
        kind: "equal",
        kindLabel: { "zh-HK": "等邊", en: "Equal chords" },
        stemFact: { "zh-HK": "$AB = AD$", en: "$AB = AD$" },
        markNote: {
          "zh-HK": "在兩條相等弦 $AB, AD$ 上標上藍色單等號",
          en: "Mark equal ticks on chords $AB$ and $AD$",
        },
        highlightId: "h-given-eq",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "A", b: "D", tone: "primary", tickCount: 1, strokeHidden: true, tickPos: 0.36 },
          ],
        },
      },
      {
        id: "dm-q19-13-par",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行線", en: "Parallel chords" },
        stemFact: { "zh-HK": "$AD \\parallel BC$", en: "$AD \\parallel BC$" },
        markNote: {
          "zh-HK": "在平行弦 $AD$ 與 $BC$ 標出箭頭（避開 $AD$ 的等號）",
          en: "Mark parallel chevrons on $AD$ and $BC$",
        },
        highlightId: "h-given-par",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.64 },
            { a: "B", b: "C", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.52 },
          ],
        },
      },
      {
        id: "dm-q19-13-ced",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle CED = 74^{\\circ}$（原圖已標）", en: "$\\angle CED = 74^{\\circ}$ (shown)" },
        markNote: {
          "zh-HK": "標亮原圖交點 $E$ 右側已知角 $74^{\\circ}$",
          en: "Highlight given $\\angle CED = 74^{\\circ}$",
        },
        highlightId: "h-given-ced",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "D", arm2: "C", tone: "primary", radius: 22 },
          ],
        },
      },
      {
        id: "dm-q19-13-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle BAE$", en: "Find $\\angle BAE$" },
        markNote: {
          "zh-HK": "在左側頂點 $A$ 下側標上紅色「?」",
          en: "Mark target $\\angle BAE$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "E", tone: "target", label: "?", radius: 28 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-isos-x",
        cue: {
          "zh-HK": "設 $\\angle ADB = x$：等腰 $\\triangle ABD$（$AB = AD$）立得底角 $\\angle ABD = x$",
          en: "Let $\\angle ADB = x$: isosceles $\\triangle ABD$ ($AB = AD$) gives $\\angle ABD = x$",
        },
        translation: {
          "zh-HK": "看到「兩弦相等＋平行」就設一隻底角為 $x$！由等腰三角形底角立刻把 $\\angle ADB = x$ 複製到底部 $\\angle ABD = x$。",
          en: "Let $\\angle ADB = x$: by base angles of isosceles $\\triangle ABD$, $\\angle ABD = x$.",
        },
        figureAction: {
          "zh-HK": "在頂點 $D$ 與 $B$ 左側同時標上 $x$",
          en: "Mark $x$ at both $\\angle ADB$ and $\\angle ABD$",
        },
        highlightId: "h-fwd-13q19-1",
        reasonChips: [
          {
            id: "rc-13q19-t1",
            label: { "zh-HK": "等腰三角形底角 (x)", en: "base ∠s, isos. △ (x)" },
            highlightId: "h-fwd-13q19-1",
          },
        ],
      },
      {
        id: "t-par-same",
        cue: {
          "zh-HK": "平行線內錯角＋同弓形圓周角：把 $x$ 搬進 $\\triangle ADE$，由外角列出 $2x = 74^{\\circ}$",
          en: "Alt. angles + same segment carry $x$ into $\\triangle ADE$, so ext. angle gives $2x = 74^{\\circ}$",
        },
        translation: {
          "zh-HK": "先由平行線內錯角（$AD \\parallel BC$）得 $\\angle CBD = \\angle ADB = x$；再由同弓形內的圓周角（劣弧 $CD$）把 $\\angle CBD$ 搬到 $\\angle CAD = x$！於是 $\\triangle ADE$ 兩底角都是 $x$，由三角形外角立刻列出 $x + x = 74^{\\circ}$ 解出 $x$！",
          en: "By alt. $\\angle$s ($AD \\parallel BC$), $\\angle CBD = x$, and $\\angle$s in the same segment (arc $CD$) give $\\angle CAD = x$! Exterior angle of $\\triangle ADE$ then sets up $x + x = 74^{\\circ}$ to solve for $x$!",
        },
        figureAction: {
          "zh-HK": "把 $x$ 經 $B$ 搬到 $A$ 上側，鎖定 $\\triangle ADE$ 外角 $74^{\\circ}$",
          en: "Carry $x$ via $\\angle CBD$ to $\\angle CAD$ and apply ext. $\\angle$ of $\\triangle ADE$",
        },
        highlightId: "h-fwd-13q19-2",
        reasonChips: [
          {
            id: "rc-13q19-t2",
            label: { "zh-HK": "內錯角＋同弓形圓周角 (x)", en: "alt. ∠s + same segment (x)" },
            highlightId: "h-fwd-13q19-2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "13q19-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：在 $\\triangle ABE$ 中用內角和求 $\\angle BAE = 180^{\\circ} - \\angle AEB - \\angle ABE$",
          en: "Goal: find $\\angle BAE$ in $\\triangle ABE$ via $180^{\\circ} - \\angle AEB - \\angle ABE$",
        },
        questionPrompt: {
          "zh-HK": "目標 $\\angle BAE$ 在 $\\triangle ABE$ 裡，對頂角已經送出 $\\angle AEB = 74^{\\circ}$，還差求哪一隻角？",
          en: "Vertically opposite angles already give $\\angle AEB = 74^{\\circ}$—which angle of $\\triangle ABE$ remains?",
        },
        move: {
          "zh-HK": "只差求 $\\angle ABE$（即等腰 $\\triangle ABD$ 的底角 $x$）！只要算出 $x$，用 $180^{\\circ} - \\angle AEB - x$ 就收工！",
          en: "We only need $\\angle ABE = x$! Once $x$ is known, $\\angle BAE = 180^{\\circ} - \\angle AEB - x$!",
        },
        needsLabel: {
          "zh-HK": "利用 $\\triangle ADE$ 外角 $74^{\\circ}$ 解出 $x$",
          en: "Solve for $x$ using exterior angle $74^{\\circ}$ of $\\triangle ADE$",
        },
        reasoning: {
          from: { "zh-HK": "對頂角 ∠AEB = ∠CED = 74° 及 △ABE 內的底角 ∠ABE = x", en: "Vert. opp. ∠AEB = ∠CED = 74° & ∠ABE = x in △ABE" },
          theorem: { "zh-HK": "對頂角 (vert. opp. ∠s) + 三角形內角和 (∠ sum of △)", en: "Vert. opp. ∠s + angle sum of △ABE" },
          to: { "zh-HK": "目標角 ∠BAE = 180° − ∠AEB − x", en: "Target ∠BAE = 180° − ∠AEB − x" },
        },
        highlightId: "h-fwd-13q19-4",
        reasonChips: [
          {
            id: "rc-13q19-l0",
            label: { "zh-HK": "對頂角 (74°) ＋ △ABE 內角和", en: "vert. opp. ∠s + ∠ sum of △" },
            highlightId: "h-fwd-13q19-4",
          },
        ],
      },
      {
        id: "13q19-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：連用內錯角與同弓形圓周角證 $\\angle CAD = \\angle ADB = x \\implies 2x = 74^{\\circ}$",
          en: "Reaches givens: $\\angle CAD = \\angle CBD = \\angle ADB = x \\implies 2x = 74^{\\circ}$",
        },
        questionPrompt: {
          "zh-HK": "怎樣用 $AD \\parallel BC$ 把 $\\angle ADB = x$ 搬成 $\\angle CAD = x$，再靠 $\\triangle ADE$ 外角列出 $2x = 74^{\\circ}$？",
          en: "How do $AD \\parallel BC$ and arc $CD$ make $\\angle CAD = x$ so $2x = 74^{\\circ}$?",
        },
        move: {
          "zh-HK": "由等腰三角形底角得 $\\angle ABD = x$；平行線內錯角給出 $\\angle CBD = x$，同弓形內的圓周角再搬成 $\\angle CAD = x$！由 $\\triangle ADE$ 外角得 $x + x = 74^{\\circ}$ 解出 $x$，再代回 $\\triangle ABE$ 內角和 $180^{\\circ} - \\angle AEB - x$ 即求得 $\\angle BAE$！",
          en: "Isosceles base angles give $\\angle ABD = x$, alt. $\\angle$s give $\\angle CBD = x$, and same segment gives $\\angle CAD = x$; ext. $\\angle$ of $\\triangle ADE$ gives $2x = 74^{\\circ}$ to find $x$, then $180^{\\circ} - \\angle AEB - x$ yields $\\angle BAE$!",
        },
        reasoning: {
          from: { "zh-HK": "AD // BC、AB = AD（設 ∠ADB = x）及外角 ∠CED = 74°", en: "AD // BC, AB = AD (let ∠ADB = x) & ext. ∠CED = 74°" },
          theorem: { "zh-HK": "等腰三角形底角 (base ∠s, isos. △) + 內錯角 (alt. ∠s) + 同弓形內的圓周角 + 三角形外角 (ext. ∠ of △)", en: "Base ∠s, isos. △ + alt. ∠s + ∠s in the same segment + ext. ∠ of △" },
          to: { "zh-HK": "∠CAD = ∠ADB = x，列出 2x = 74° 求 x", en: "∠CAD = ∠ADB = x, giving 2x = 74° for x" },
        },
        highlightId: "h-fwd-13q19-3",
        reasonChips: [
          {
            id: "rc-13q19-l1",
            label: { "zh-HK": "△ADE 外角 (2x = 74°)", en: "ext. ∠ of △ (2x = 74°)" },
            highlightId: "h-fwd-13q19-3",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "設 $\\angle ADB = x$，由等腰底角得 $\\angle ABD = x$", en: "Let $\\angle ADB = x$; isosceles base angles give $\\angle ABD = x$" },
        latex: "\\text{設 } \\angle ADB = x,\\quad \\angle ABD = \\angle ADB = x \\quad (\\text{等腰}\\triangle\\text{底角，} AB = AD)",
        explanation: {
          "zh-HK": "由 $AB = AD$ 知 $\\triangle ABD$ 是等腰三角形，兩底角均為 $x$。",
          en: "Since $AB = AD$, base angles of isosceles $\\triangle ABD$ give $\\angle ABD = x$.",
        },
        highlightId: "h-fwd-13q19-1",
        reasonChips: [
          {
            id: "rc-13q19-f1",
            label: { "zh-HK": "等腰三角形底角 (x)", en: "base ∠s, isos. △ (x)" },
            highlightId: "h-fwd-13q19-1",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "B", tone: "derived", label: "x", radius: 32 },
                { vertex: "B", arm1: "A", arm2: "D", tone: "derived", label: "x", radius: 32 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由內錯角與同弓形內的圓周角得 $\\angle CAD = x$", en: "Alt. angles and same segment give $\\angle CAD = x$" },
        latex: [
          "\\angle CBD = \\angle ADB = x \\quad (\\text{內錯角，} AD \\parallel BC)",
          "\\angle CAD = \\angle CBD = x \\quad (\\text{同弓形內的圓周角})",
        ],
        explanation: {
          "zh-HK": "先由平行線內錯角得 $\\angle CBD = x$，再由同對劣弧 $CD$ 的同弓形內的圓周角得 $\\angle CAD = x$。",
          en: "Alt. $\\angle$s ($AD \\parallel BC$) give $\\angle CBD = x$, and $\\angle$s in the same segment (arc $CD$) give $\\angle CAD = x$.",
        },
        highlightId: "h-fwd-13q19-2",
        reasonChips: [
          {
            id: "rc-13q19-f2",
            label: { "zh-HK": "內錯角＋同弓形圓周角 (x)", en: "alt. ∠s + same segment (x)" },
            highlightId: "h-fwd-13q19-2",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "C", arm2: "D", tone: "derived", label: "x", radius: 34 },
                { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "x", radius: 36 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由 $\\triangle ADE$ 外角解出 $x = 37^{\\circ}$", en: "Exterior angle of $\\triangle ADE$ solves $x = 37^{\\circ}$" },
        latex: "x + x = 74^{\\circ} \\; (\\triangle\\text{外角}) \\implies 2x = 74^{\\circ} \\implies x = 37^{\\circ}",
        explanation: {
          "zh-HK": "在 $\\triangle ADE$ 中外角 $\\angle CED = 74^{\\circ}$ 等於兩內對角之和 $x + x$，立刻解得 $x = 37^{\\circ}$。",
          en: "By exterior angle of $\\triangle ADE$, $2x = 74^{\\circ} \\implies x = 37^{\\circ}$.",
        },
        highlightId: "h-fwd-13q19-3",
        reasonChips: [
          {
            id: "rc-13q19-f3",
            label: { "zh-HK": "三角形外角 (x = 37°)", en: "ext. ∠ of △ (37°)" },
            highlightId: "h-fwd-13q19-3",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "D", tone: "derived", label: "37°", radius: 32 },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle ABE$ 由對頂角與內角和算出 $\\angle BAE = 69^{\\circ}$", en: "Vert. opp. angles + angle sum in $\\triangle ABE$ give $\\angle BAE = 69^{\\circ}$" },
        latex: [
          "\\angle AEB = \\angle CED = 74^{\\circ} \\quad (\\text{對頂角})",
          "\\angle BAE = 180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ} \\quad (\\triangle\\text{內角和，選 C})",
        ],
        explanation: {
          "zh-HK": "對頂角給出 $\\angle AEB = 74^{\\circ}$，在 $\\triangle ABE$ 用三角形內角和得 $\\angle BAE = 180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$（選 C）。",
          en: "Vertically opposite $\\angle AEB = 74^{\\circ}$, so $\\angle BAE = 180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-13q19-4",
        reasonChips: [
          {
            id: "rc-13q19-f4",
            label: { "zh-HK": "對頂角＋△內角和 (69°)", en: "vert. opp. + ∠ sum of △ (69°)" },
            highlightId: "h-fwd-13q19-4",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "A", arm2: "B", tone: "derived", label: "74°", radius: 24 },
                { vertex: "A", arm1: "B", arm2: "E", tone: "target", label: "69°", radius: 28 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "圓內見到「平行弦 $AD \\parallel BC$」就自動條件反射：它會造出等腰梯形對稱性，令內錯角與同弓形圓周角連環相等，設一個 $x$ 就能用外角秒解！",
      en: "Parallel chords in a circle create instant symmetry—alt. angles + same segment collapse four angles into one variable $x$!",
    },
    commonTrap: {
      "zh-HK": "忘記 $AB = AD$ 給出的是 $\\angle ABD = x$，錯將 $180^{\\circ} - 74^{\\circ} = 106^{\\circ}$ 除以 $2$ 誤選 A（$53^{\\circ}$）！",
      en: "Taking $(180^{\\circ} - 74^{\\circ})/2 = 53^{\\circ}$ (Option A) instead of solving $2x = 74^{\\circ}$ first!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把 $\\triangle ABE$ 當等腰三角形算 $(180^{\\circ} - 74^{\\circ})/2 = 53^{\\circ}$。", en: "Assumed $\\triangle ABE$ is isosceles ($53^{\\circ}$)." },
        check: { "zh-HK": "$\\angle ABE = 37^{\\circ}$、$\\angle AEB = 74^{\\circ}$，故 $\\angle BAE = 69^{\\circ}$。", en: "$180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "計算失誤得 $57^{\\circ}$。", en: "Arithmetic slip yielding $57^{\\circ}$." },
        check: { "zh-HK": "$180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$。", en: "$180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$69^{\\circ}$。", en: "Correct: $69^{\\circ}$." },
        check: { "zh-HK": "驗算圓內接四邊形 $ABCD$：$\\angle BAD = 69^{\\circ} + 37^{\\circ} = 106^{\\circ}$，且 $\\angle BCD = 74^{\\circ}$，對角之和 $180^{\\circ}$ 完全吻合！", en: "Check cyclic quad: $\\angle BAD + \\angle BCD = 106^{\\circ} + 74^{\\circ} = 180^{\\circ}$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "直接選原圖已知數字 $74^{\\circ}$。", en: "Picked the printed $74^{\\circ}$." },
        check: { "zh-HK": "$\\angle BAE = 180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$。", en: "$\\angle BAE = 69^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle BAE$", en: "Target: $\\angle BAE$" },
        angles: [{ vertex: "A", arm1: "B", arm2: "E", tone: "target", label: "?", radius: 28 }],
      },
      "h-given-eq": {
        id: "h-given-eq",
        caption: { "zh-HK": "題幹直接資料：$AB = AD$", en: "Direct stem data: $AB = AD$" },
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "A", b: "D", tone: "primary", tickCount: 1, tickPos: 0.36 },
        ],
      },
      "h-given-par": {
        id: "h-given-par",
        caption: { "zh-HK": "題幹直接資料：$AD \\parallel BC$", en: "Direct stem data: $AD \\parallel BC$" },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.64 },
          { a: "B", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.52 },
        ],
      },
      "h-given-ced": {
        id: "h-given-ced",
        caption: { "zh-HK": "原圖直接資料：$\\angle CED = 74^{\\circ}$", en: "Given $\\angle CED = 74^{\\circ}$" },
        angles: [{ vertex: "E", arm1: "D", arm2: "C", tone: "primary", radius: 22 }],
      },
      "h-fwd-13q19-1": {
        id: "h-fwd-13q19-1",
        caption: { "zh-HK": "等腰 $\\triangle ABD$ 底角：$\\angle ABD = \\angle ADB = x$", en: "Isosceles $\\triangle ABD$: $\\angle ABD = \\angle ADB = x$" },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", label: "x", radius: 32 },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", label: "x", radius: 32 },
        ],
      },
      "h-fwd-13q19-2": {
        id: "h-fwd-13q19-2",
        caption: { "zh-HK": "內錯角＋同弓形圓周角：$\\angle CAD = \\angle CBD = x$", en: "Alt. $\\angle$s + same segment: $\\angle CAD = x$" },
        angles: [
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", label: "x", radius: 32 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "derived", label: "x", radius: 34 },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "x", radius: 36 },
        ],
      },
      "h-fwd-13q19-3": {
        id: "h-fwd-13q19-3",
        caption: { "zh-HK": "$\\triangle ADE$ 外角：$x + x = 74^{\\circ} \\implies x = 37^{\\circ}$", en: "Ext. $\\angle$ of $\\triangle ADE$: $2x = 74^{\\circ} \\implies x = 37^{\\circ}$" },
        polygons: [{ points: ["A", "D", "E"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", label: "37°", radius: 32 },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "37°", radius: 36 },
        ],
      },
      "h-fwd-13q19-4": {
        id: "h-fwd-13q19-4",
        caption: { "zh-HK": "$\\triangle ABE$ 內角和：$180^{\\circ} - 74^{\\circ} - 37^{\\circ} = 69^{\\circ}$", en: "$\\angle$ sum of $\\triangle ABE$: $69^{\\circ}$" },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        angles: [
          { vertex: "E", arm1: "A", arm2: "B", tone: "derived", label: "74°", radius: 24 },
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", label: "37°", radius: 32 },
          { vertex: "A", arm1: "B", arm2: "E", tone: "target", label: "69°", radius: 28 },
        ],
      },
    },
  },
  {
    id: "dse-2013-p2-q18",
    questionId: "dse-2013-p2-q18",
    wave: 7,
    topicIds: ["jr-22", "jr-23"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 7 · 梯形蝴蝶相似＋兩次同高面積比（Section A）",
      en: "Wave 7 · Trapezium Butterfly + Equal-Height Ratios (Section A)",
    },
    title: {
      "zh-HK": "2013 P2 Q18 · 擴分比例 $4:6$ 拆出 $AD:EC = 4:3$，蝴蝶 $16:9$ 連推整塊梯形 $280\\,\\mathrm{cm}^{2}$",
      en: "2013 P2 Q18 · Scale $2:3 \\to 4:6$ for $AD:EC = 4:3$, Butterfly $16:9 \\implies 280\\,\\mathrm{cm}^{2}$",
    },
    topicTag: {
      "zh-HK": "jr-22 / jr-23 相似三角形與梯形 · 蝴蝶面積比與平行線同高比",
      en: "jr-22 / jr-23 Similar Triangles & Trapezium · Butterfly & Equal Heights",
    },
    summary: {
      "zh-HK":
        "看到「$AD:BC = 2:3$」又「$E$ 是 $BC$ 中點」，先將比例乘 $2$ 寫成整數 $AD:BC = 4:6$，立得 $AD$ 佔 $4$ 份、$BE$ 與 $EC$ 各佔 $3$ 份，故 $AD:EC = 4:3$！第一步，蝴蝶相似 $\\triangle AFD \\sim \\triangle CFE$（AAA）面積比為 $4^2 : 3^2 = 16 : 9$，由 $\\triangle CFE = 36$ 算出 $\\triangle AFD = 64$；第二步，由相似對應邊得 $DF:FE = AD:EC = 4:3$，沿線段 $DE$（共頂點 $C$ 同高）用同高三角形面積比算出 $\\triangle DFC = 36 \\times \\frac{4}{3} = 48$，合得 $\\triangle ACD = 64 + 48 = 112$；第三步，$\\triangle ABC$ 與 $\\triangle ACD$ 同夾在平行線 $AD \\parallel BC$ 之間同高，底邊比 $6:4$，立得 $\\triangle ABC = 112 \\times \\frac{6}{4} = 168$，總面積 $112 + 168 = 280\\,\\mathrm{cm}^{2}$！",
      en: "Scale $AD:BC = 2:3$ to $4:6$ so midpoint $E$ gives integer parts $AD:BE:EC = 4:3:3$ and $AD:EC = 4:3$! Step 1: butterfly $\\triangle AFD \\sim \\triangle CFE$ (AAA) has area ratio $16:9$, giving $\\mathrm{Area}(\\triangle AFD) = 64$. Step 2: along $DE$ ($DF:FE = AD:EC = 4:3$), equal heights from $C$ give $\\mathrm{Area}(\\triangle DFC) = 36 \\times \\frac{4}{3} = 48$, so $\\mathrm{Area}(\\triangle ACD) = 112$. Step 3: between $AD \\parallel BC$, equal heights give $\\mathrm{Area}(\\triangle ABC) = 112 \\times \\frac{6}{4} = 168$, totalling $112 + 168 = 280\\,\\mathrm{cm}^{2}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 為一梯形，其中 $AD \\parallel BC$ 且 $AD:BC = 2:3$。設 $E$ 為 $BC$ 的中點", en: "$ABCD$ is a trapezium with $AD \\parallel BC$ and $AD:BC = 2:3$. Let $E$ be the mid-point of $BC$" },
        translationId: "t-scale-43",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$AC$ 與 $DE$ 相交於 $F$。若 $\\triangle CEF$ 的面積是 $36\\,\\mathrm{cm}^{2}$", en: "$AC$ and $DE$ intersect at $F$. If the area of $\\triangle CEF$ is $36\\,\\mathrm{cm}^{2}$" },
        translationId: "t-butterfly-169",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "梯形 $ABCD$ 的面積是", en: "the area of the trapezium $ABCD$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q18-13-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "整數比例", en: "Integer ratios" },
        stemFact: { "zh-HK": "$AD : BC = 4 : 6$，$BE : EC = 3 : 3$", en: "$AD : BC = 4 : 6$, $BE : EC = 3 : 3$" },
        markNote: {
          "zh-HK": "把 $2:3$ 擴分為 $4:6$，標出比例份數 $AD$（$4$）、$BE$（$3$）、$EC$（$3$）",
          en: "Scale $2:3 \\to 4:6$ and label ratio parts $AD$ ($4$), $BE$ ($3$), $EC$ ($3$)",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.34, label: "4", labelOffset: [16, -14] },
            { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, 18] },
            { a: "E", b: "C", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.28, label: "3", labelOffset: [10, 18] },
          ],
        },
      },
      {
        id: "dm-q18-13-cef",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle CEF) = 36\\,\\mathrm{cm}^{2}$", en: "$\\mathrm{Area}(\\triangle CEF) = 36\\,\\mathrm{cm}^{2}$" },
        markNote: {
          "zh-HK": "在右下三角形 $\\triangle CEF$ 標上藍色面積 $36$",
          en: "Mark $\\mathrm{Area}(\\triangle CEF) = 36$",
        },
        highlightId: "h-given-cef",
        persistentOverlay: {
          polygons: [
            { points: ["C", "E", "F"], tone: "primary", strokeHidden: true, label: "36", labelOffset: [0, 6] },
          ],
        },
      },
      {
        id: "dm-q18-13-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target area" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(ABCD)$", en: "Find $\\mathrm{Area}(ABCD)$" },
        markNote: {
          "zh-HK": "標亮整塊梯形 $ABCD$，於左側留待填充",
          en: "Highlight target trapezium $ABCD$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, label: "?", labelOffset: [-60, 26] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-scale-43",
        cue: {
          "zh-HK": "把 $AD:BC = 2:3$ 乘 $2$ 寫成 $4:6$，中點 $E$ 馬上切成 $BE$、$EC$ 各佔 $3$ 份",
          en: "Double $2:3$ to $4:6$ so midpoint $E$ splits $BC$ cleanly into $3 + 3$ parts",
        },
        translation: {
          "zh-HK": "遇到奇數比例 $3$ 份取中點，先同乘 $2$ 避免分數！立刻得到整數份數比例：$AD$ 佔 $4$ 份、$BE$ 與 $EC$ 各佔 $3$ 份（$BC$ 共 $6$ 份），蝴蝶邊比就是乾乾淨淨的 $AD:EC = 4:3$！",
          en: "Doubling $2:3$ to $4:6$ avoids fractions and gives clean integer ratio parts: $AD$ is $4$ parts while $BE$ and $EC$ are $3$ parts each ($BC$ is $6$ parts), making the butterfly ratio $AD:EC = 4:3$!",
        },
        figureAction: {
          "zh-HK": "核對頂底比例 $4$、$3$、$3$",
          en: "Confirm top/bottom parts $4$, $3$, $3$",
        },
        highlightId: "h-fwd-13q18-1",
        reasonChips: [
          {
            id: "rc-13q18-t1",
            label: { "zh-HK": "擴分整數比 AD : EC = 4 : 3", en: "Scale ratio AD : EC = 4 : 3" },
            highlightId: "h-fwd-13q18-1",
          },
        ],
      },
      {
        id: "t-butterfly-169",
        cue: {
          "zh-HK": "蝴蝶 $\\triangle AFD \\sim \\triangle CFE$（邊比 $4:3$）連推 $\\triangle AFD \\to \\triangle DFC \\to \\triangle ABC$",
          en: "Butterfly $\\triangle AFD \\sim \\triangle CFE$ ($4:3$) chains $\\triangle AFD \\to \\triangle DFC \\to \\triangle ABC$",
        },
        translation: {
          "zh-HK": "由 $AD \\parallel EC$ 得蝴蝶相似 $\\triangle AFD \\sim \\triangle CFE$（AAA）：由相似三角形面積比（邊比平方）可先由 $\\triangle CFE = 36$ 求出 $\\triangle AFD$，再沿線段 $DE$ 由對應邊比 $DF:FE = 4:3$（共頂點 $C$）用同高面積比求出 $\\triangle DFC$ 湊成 $\\triangle ACD$，最後沿平行線同高比 $BC:AD = 6:4$ 推出整個 $\\triangle ABC$！",
          en: "Butterfly AAA similarity ($4:3$) links given $\\triangle CFE = 36$ to $\\triangle AFD$ via squared area ratio and gives $DF:FE = 4:3$ along $DE$ for $\\triangle DFC$ (equal heights from $C$); then $\\triangle ACD$ scales by $BC:AD = 6:4$ to $\\triangle ABC$!",
        },
        figureAction: {
          "zh-HK": "標亮上下蝴蝶 $\\triangle AFD$ 與已知 $\\triangle CFE$（$36$）",
          en: "Highlight butterfly $\\triangle AFD$ and given $\\triangle CFE$ ($36$)",
        },
        highlightId: "h-fwd-13q18-1",
        reasonChips: [
          {
            id: "rc-13q18-t2",
            label: { "zh-HK": "蝴蝶相似 (AAA) 面積比等於邊比平方", en: "AAA butterfly area ratio = (4:3)²" },
            highlightId: "h-fwd-13q18-1",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "13q18-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把梯形 $ABCD$ 沿對角線 $AC$ 拆成 $\\triangle ACD + \\triangle ABC$",
          en: "Goal: split trapezium $ABCD$ along diagonal $AC$ into $\\triangle ACD + \\triangle ABC$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle ACD$（底 $AD$ 佔 $4$ 份）與 $\\triangle ABC$（底 $BC$ 佔 $6$ 份）夾在平行線 $AD \\parallel BC$ 之間，它們面積比是多少？",
          en: "Sharing the trapezium's height between $AD \\parallel BC$, what is $\\mathrm{Area}(\\triangle ABC) : \\mathrm{Area}(\\triangle ACD)$?",
        },
        move: {
          "zh-HK": "等高三角形面積比等於底邊比 $6:4 = 3:2$！所以只要算出右上角 $\\triangle ACD = \\triangle AFD + \\triangle DFC$，乘以 $\\frac{3}{2}$ 就得 $\\triangle ABC$，一次全包！",
          en: "By equal heights between $AD \\parallel BC$, $\\mathrm{Area}(\\triangle ABC) = \\frac{6}{4}\\mathrm{Area}(\\triangle ACD)$—so we only need $\\triangle ACD = \\triangle AFD + \\triangle DFC$!",
        },
        needsLabel: {
          "zh-HK": "先用蝴蝶相似算 $\\triangle AFD$ 與 $\\triangle DFC$",
          en: "Find $\\triangle AFD$ and $\\triangle DFC$ via butterfly similarity",
        },
        reasoning: {
          from: { "zh-HK": "對角線 AC 分割梯形，AD // BC 且底邊比 BC : AD = 6 : 4", en: "Diagonal AC splitting ABCD, AD // BC with BC : AD = 6 : 4" },
          theorem: { "zh-HK": "平行線同高三角形面積比 (equal heights, ratio of bases)", en: "Triangles with equal heights between parallel lines" },
          to: { "zh-HK": "由 △ACD 按 6 : 4 推 △ABC，相加得目標 Area(ABCD)", en: "△ACD scales 6 : 4 to △ABC, summing to target Area(ABCD)" },
        },
        highlightId: "h-fwd-13q18-3",
        reasonChips: [
          {
            id: "rc-13q18-l0",
            label: { "zh-HK": "同高三角形面積比 (6:4)", en: "equal heights (6:4)" },
            highlightId: "h-fwd-13q18-3",
          },
        ],
      },
      {
        id: "13q18-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：蝴蝶 $\\triangle AFD \\sim \\triangle CFE$（$4:3$）直接連通 $\\triangle AFD$ 與 $\\triangle DFC$",
          en: "Reaches givens: butterfly $\\triangle AFD \\sim \\triangle CFE$ ($4:3$) determines $\\triangle AFD$ and $\\triangle DFC$",
        },
        questionPrompt: {
          "zh-HK": "由 $AD:EC = 4:3$ 配已知 $\\triangle CFE = 36$，怎樣立刻讀出 $\\triangle AFD$ 和旁邊的 $\\triangle DFC$？",
          en: "With $AD:EC = 4:3$ and $\\mathrm{Area}(\\triangle CFE) = 36$, how do we get $\\triangle AFD$ and $\\triangle DFC$?",
        },
        move: {
          "zh-HK": "由相似三角形面積比等於邊比平方（$4:3$ 的平方）可從 $\\triangle CFE = 36$ 算出 $\\triangle AFD$；再沿線段 $DE$ 由對應邊比 $DF:FE = 4:3$（共頂點 $C$）用同高面積比從 $\\triangle CEF$ 算出 $\\triangle DFC$，相加即得 $\\triangle ACD$，全鏈接通！",
          en: "Squared area ratio from $4:3$ gives $\\triangle AFD$ from $\\triangle CFE = 36$, and along $DE$ the ratio $DF:FE = 4:3$ (equal heights from $C$) gives $\\triangle DFC$ from $\\triangle CEF$, summing to $\\triangle ACD$!",
        },
        reasoning: {
          from: { "zh-HK": "AD // EC、邊比 AD : EC = 4 : 3 及已知 Area(△CFE) = 36 cm²", en: "AD // EC, AD : EC = 4 : 3 & given Area(△CFE) = 36 cm²" },
          theorem: { "zh-HK": "相似三角形 (AAA) 面積比平方 + 同高三角形面積比", en: "Similar △s (AAA) squared area ratio + equal heights" },
          to: { "zh-HK": "求出 △AFD 與 △DFC，合併成 △ACD", en: "Find △AFD & △DFC, combining into △ACD" },
        },
        highlightId: "h-fwd-13q18-1",
        reasonChips: [
          {
            id: "rc-13q18-l1",
            label: { "zh-HK": "相似面積比平方 ＋ 同高比 (4:3)", en: "squared area ratio + equal heights (4:3)" },
            highlightId: "h-fwd-13q18-1",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-13q18-1",
        title: {
          "zh-HK": "擴分底邊比 $AD : BC = 2 : 3 = 4 : 6$，由中點 $E$ 拆出 $AD : EC = 4 : 3$",
          en: "Scale $AD : BC = 2 : 3 = 4 : 6$ so midpoint $E$ gives $AD : EC = 4 : 3$",
        },
        formula: {
          "zh-HK": "AD : BC = 2 : 3 = 4 : 6，E 為中點 ⟹ BE = EC = 3k ⟹ AD : EC = 4 : 3",
          en: "AD : BC = 2 : 3 = 4 : 6, midpoint E ⟹ BE = EC = 3k ⟹ AD : EC = 4 : 3",
        },
        detail: {
          "zh-HK": "因 $E$ 是 $BC$ 中點，先把 $AD : BC = 2 : 3$ 乘 $2$ 擴分為 $4 : 6$，設 $AD = 4k$、$BC = 6k$，即可避免分數並直接得 $BE = EC = 3k$，立刻確立平行底邊比 $AD : EC = 4 : 3$。",
          en: "Since $E$ is the midpoint of $BC$, double $AD : BC = 2 : 3$ to $4 : 6$ ($AD = 4k$, $BC = 6k$) to avoid fractions: $BE = EC = 3k$, immediately giving $AD : EC = 4 : 3$.",
        },
        figureAction: {
          "zh-HK": "在頂底平行邊核對整數份數 $AD = 4k$、$BE = 3k$、$EC = 3k$",
          en: "Verify integer parts $AD = 4k$, $BE = 3k$, and $EC = 3k$ along the parallel sides",
        },
        highlightId: "h-rs-13q18-1",
        calloutLabel: { "zh-HK": "擴分整數比 4:3", en: "scale ratio 4:3" },
        reasonChips: [
          {
            id: "rc-13q18-rs1",
            label: { "zh-HK": "中點擴分 (AD:EC = 4:3)", en: "midpoint scaling (AD:EC = 4:3)" },
            highlightId: "h-rs-13q18-1",
          },
        ],
      },
      {
        id: "rs-13q18-2",
        title: {
          "zh-HK": "沙漏相似 $\\triangle AFD \\sim \\triangle CFE$（AAA），鎖定線段比 $4 : 3$",
          en: "Hourglass $\\triangle AFD \\sim \\triangle CFE$ (AAA) fixes segment ratio $4 : 3$",
        },
        formula: {
          "zh-HK": "AD // BC ⟹ △AFD ∼ △CFE (AAA) ⟹ AF : CF = DF : EF = AD : EC = 4 : 3",
          en: "AD // BC ⟹ △AFD ∼ △CFE (AAA) ⟹ AF : CF = DF : EF = AD : EC = 4 : 3",
        },
        detail: {
          "zh-HK": "因為 $AD // BC$，內錯角與對頂角構成沙漏相似 $\\triangle AFD \\sim \\triangle CFE$（AAA）。相似三角形對應邊成比例，得 $AF : CF = DF : EF = AD : EC = 4 : 3$，同步建立相似面積比與沿 $DE$ 的同高底邊比。",
          en: "Because $AD // BC$, alternate and vertically opposite angles yield hourglass $\\triangle AFD \\sim \\triangle CFE$ (AAA). Corresponding sides give $AF : CF = DF : EF = AD : EC = 4 : 3$, setting up both the similar-triangle area ratio and the equal-height ratio along $DE$.",
        },
        figureAction: {
          "zh-HK": "標亮沙漏相似 $\\triangle AFD$ 與 $\\triangle CFE$，對照對應邊比 $DF : EF = 4 : 3$",
          en: "Highlight hourglass $\\triangle AFD \\sim \\triangle CFE$ and corresponding ratio $DF : EF = 4 : 3$",
        },
        highlightId: "h-rs-13q18-2",
        calloutLabel: { "zh-HK": "相似・對應邊 4:3", en: "similar △s (AAA), 4:3" },
        reasonChips: [
          {
            id: "rc-13q18-rs2",
            label: { "zh-HK": "相似三角形 (AAA) ＋ 對應邊比 4:3", en: "similar △s (AAA) + corr. sides 4:3" },
            highlightId: "h-rs-13q18-2",
          },
        ],
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
      },
      {
        id: "rs-13q18-3",
        title: {
          "zh-HK": "平行底邊 $AD // BC$ 同高面積比，把梯形拆成 $\\triangle ACD + \\triangle ABC$",
          en: "Parallel bases $AD // BC$ give equal-height ratio splitting $ABCD = \\triangle ACD + \\triangle ABC$",
        },
        formula: {
          "zh-HK": "AD // BC ⟹ Area(△ACD) : Area(△ABC) = AD : BC = 2 : 3；Area(ABCD) = Area(△ACD) + Area(△ABC)",
          en: "AD // BC ⟹ Area(△ACD) : Area(△ABC) = AD : BC = 2 : 3; Area(ABCD) = Area(△ACD) + Area(△ABC)",
        },
        detail: {
          "zh-HK": "對角線 $AC$ 將梯形 $ABCD$ 拆為 $\\triangle ACD$ 與 $\\triangle ABC$。兩塊三角形同夾於平行線 $AD // BC$ 之間（同高），因此面積比等於底邊比 $AD : BC = 2 : 3$，合併兩塊面積即得整塊梯形 $ABCD$。",
          en: "Diagonal $AC$ splits trapezium $ABCD$ into $\\triangle ACD$ and $\\triangle ABC$. Lying between parallel lines $AD // BC$, they share the same height, so $\\mathrm{Area}(\\triangle ACD) : \\mathrm{Area}(\\triangle ABC) = AD : BC = 2 : 3$, and summing them yields $\\mathrm{Area}(ABCD)$.",
        },
        figureAction: {
          "zh-HK": "標亮夾於平行線 $AD // BC$ 之間的 $\\triangle ACD$ 與 $\\triangle ABC$（底邊比 $2 : 3$）",
          en: "Highlight $\\triangle ACD$ and $\\triangle ABC$ between $AD // BC$ with base ratio $2 : 3$",
        },
        highlightId: "h-rs-13q18-3",
        calloutLabel: { "zh-HK": "同高・底比 2:3", en: "equal heights (2:3)" },
        reasonChips: [
          {
            id: "rc-13q18-rs3",
            label: { "zh-HK": "平行線同高面積比 (AD:BC = 2:3)", en: "equal heights between // lines (2:3)" },
            highlightId: "h-rs-13q18-3",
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
        title: { "zh-HK": "由蝴蝶相似 $\\triangle AFD \\sim \\triangle CFE$（$4:3$）求 $\\mathrm{Area}(\\triangle AFD) = 64\\,\\mathrm{cm}^{2}$", en: "Butterfly $\\triangle AFD \\sim \\triangle CFE$ ($4:3$) gives $\\mathrm{Area}(\\triangle AFD) = 64\\,\\mathrm{cm}^{2}$" },
        latex: [
          "AD : BC = 4 : 6,\\; BE : EC = 3 : 3 \\implies AD : EC = 4 : 3",
          "\\triangle AFD \\sim \\triangle CFE \\; (\\text{AAA}) \\implies \\mathrm{Area}(\\triangle AFD) = 36 \\times \\left(\\dfrac{4}{3}\\right)^{2} = 64\\,\\mathrm{cm}^{2}",
        ],
        explanation: {
          "zh-HK": "擴分得 $AD:EC = 4:3$。由 $AD // EC$ 證得蝴蝶相似（AAA），相似三角形面積比為 $16:9$，算出 $\\triangle AFD = 64\\,\\mathrm{cm}^{2}$。",
          en: "With $AD:EC = 4:3$, butterfly AAA similarity ($AD // EC$) gives area ratio $16:9$, so $\\mathrm{Area}(\\triangle AFD) = 64\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-13q18-1",
        calloutLabel: { "zh-HK": "相似・面積比 4:3", en: "similar △s, ratio 4:3" },
        reasonChips: [
          {
            id: "rc-13q18-f1",
            label: { "zh-HK": "蝴蝶相似 (AAA) 面積比 16:9 (64)", en: "AAA area ratio 16:9 (64)" },
            highlightId: "h-fwd-13q18-1",
            derivedOverlay: {
              polygons: [
                { points: ["A", "F", "D"], tone: "derived", strokeHidden: true, label: "64" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "沿 $DE$ 用同高面積比求 $\\mathrm{Area}(\\triangle DFC) = 48\\,\\mathrm{cm}^{2}$，得 $\\triangle ACD = 112$", en: "Equal heights along $DE$ give $\\mathrm{Area}(\\triangle DFC) = 48$, so $\\triangle ACD = 112$" },
        latex: [
          "DF : FE = AD : EC = 4 : 3 \\quad (\\text{相似}\\triangle\\text{對應邊})",
          "\\mathrm{Area}(\\triangle DFC) = \\mathrm{Area}(\\triangle CEF) \\times \\dfrac{DF}{FE} = 36 \\times \\dfrac{4}{3} = 48\\,\\mathrm{cm}^{2} \\implies \\mathrm{Area}(\\triangle ACD) = 64 + 48 = 112\\,\\mathrm{cm}^{2}",
        ],
        explanation: {
          "zh-HK": "由相似三角形對應邊得 $DF:FE = AD:EC = 4:3$。$\\triangle DFC$ 與 $\\triangle CEF$ 共頂點 $C$ 且底邊同在線段 $DE$ 上，由同高三角形面積比得 $36 \\times \\frac{4}{3} = 48\\,\\mathrm{cm}^{2}$，合得 $\\triangle ACD = 64 + 48 = 112\\,\\mathrm{cm}^{2}$。",
          en: "Corresponding sides of similar triangles give $DF:FE = AD:EC = 4:3$. Sharing vertex $C$ along base $DE$, equal heights give $\\mathrm{Area}(\\triangle DFC) = 36 \\times \\frac{4}{3} = 48\\,\\mathrm{cm}^{2}$, making $\\mathrm{Area}(\\triangle ACD) = 64 + 48 = 112\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-13q18-2",
        calloutLabel: { "zh-HK": "同高・底比 4:3", en: "equal heights (4:3)" },
        reasonChips: [
          {
            id: "rc-13q18-f2",
            label: { "zh-HK": "相似對應邊＋同高面積比 (48)", en: "corr. sides + equal heights (48)" },
            highlightId: "h-fwd-13q18-2",
            derivedOverlay: {
              polygons: [
                { points: ["D", "F", "C"], tone: "derived", strokeHidden: true, label: "48" },
              ],
            },
          },
        ],
        proofReasons: [
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由平行線同高面積比求 $\\mathrm{Area}(\\triangle ABC) = 168\\,\\mathrm{cm}^{2}$", en: "Equal heights between $AD // BC$ give $\\mathrm{Area}(\\triangle ABC) = 168\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(\\triangle ABC) = \\mathrm{Area}(\\triangle ACD) \\times \\dfrac{BC}{AD} = 112 \\times \\dfrac{3}{2} = 168\\,\\mathrm{cm}^{2} \\quad (\\text{同高三角形面積比})",
        explanation: {
          "zh-HK": "$\\triangle ABC$ 與 $\\triangle ACD$ 同夾在平行線 $AD // BC$ 之間同高，底邊比 $AD:BC = 2:3$，故 $\\mathrm{Area}(\\triangle ABC) = 112 \\times \\frac{3}{2} = 168\\,\\mathrm{cm}^{2}$。",
          en: "Sharing the height between $AD // BC$ with base ratio $AD:BC = 2:3$, $\\mathrm{Area}(\\triangle ABC) = 112 \\times \\frac{3}{2} = 168\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-13q18-3",
        calloutLabel: { "zh-HK": "同高・底比 2:3", en: "equal heights (2:3)" },
        reasonChips: [
          {
            id: "rc-13q18-f3",
            label: { "zh-HK": "同高三角形面積比 (168)", en: "equal heights (168)" },
            highlightId: "h-fwd-13q18-3",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "C"], tone: "derived", strokeHidden: true, label: "168", labelOffset: [-42, 26] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "相加得出梯形總面積 $280\\,\\mathrm{cm}^{2}$", en: "Sum both halves for $\\mathrm{Area}(ABCD) = 280\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(ABCD) = 112 + 168 = 280\\,\\mathrm{cm}^{2} \\quad (\\text{選 C})",
        explanation: {
          "zh-HK": "將 $\\triangle ACD (112)$ 與 $\\triangle ABC (168)$ 合併，得出梯形 $ABCD$ 總面積為 $280\\,\\mathrm{cm}^{2}$（選 C）。",
          en: "Adding $\\triangle ACD$ ($112$) and $\\triangle ABC$ ($168$) gives $280\\,\\mathrm{cm}^{2}$ (Option C).",
        },
        highlightId: "h-fwd-13q18-4",
        calloutLabel: { "zh-HK": "合併面積", en: "sum of areas" },
        reasonChips: [
          {
            id: "rc-13q18-f4",
            label: { "zh-HK": "112 + 168 = 280 cm²", en: "112 + 168 = 280 cm²" },
            highlightId: "h-fwd-13q18-4",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, label: "280 cm²", labelOffset: [-58, -14] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "梯形配底邊中點求面積，記住三連技：① 擴分去分數（$2:3 \\to 4:6$）；② 蝴蝶面積比平方出 $64$ 與同高出 $48$；③ 對角線左右兩半直接用底邊比 $6:4$ 秒殺整塊梯形！",
      en: "Trapezium + midpoint formula: double $2:3 \\to 4:6$, run butterfly $16:9$ + equal heights to get $\\triangle ACD = 112$, then scale by $6:4$ for $\\triangle ABC$!",
    },
    commonTrap: {
      "zh-HK": "把 $AD:EC$ 誤當 $2:3$（忘記 $E$ 是中點而把 $EC$ 算成整條 $BC$），或忘記算面積比要平方而誤選 A（$216$）！",
      en: "Using $AD:EC = 2:3$ instead of $4:3$, or forgetting to square the linear ratio!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "把 $\\triangle AFD$ 與 $\\triangle DFC$ 當成線性比而非平方比，少算了梯形上半部。", en: "Used linear ratio instead of squared ratio ($216$)." },
        check: { "zh-HK": "蝴蝶面積比是 $16:9$ 得 $64$，總面積為 $280\\,\\mathrm{cm}^{2}$。", en: "Squared ratio $16:9$ gives total $280\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "錯把 $\\triangle ABE$ 當成 $2 \\times 36$ 導致少算（$264$）。", en: "Miscalculated left region ($264$)." },
        check: { "zh-HK": "$\\triangle ACD = 112$、$\\triangle ABC = 168$，合計 $280\\,\\mathrm{cm}^{2}$。", en: "$112 + 168 = 280\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$280\\,\\mathrm{cm}^{2}$。", en: "Correct: $280\\,\\mathrm{cm}^{2}$." },
        check: { "zh-HK": "驗算：$\\triangle DEC = 36 + 48 = 84$（底 $3$），故整梯形（上下底和 $4+6=10$）為 $84 \\times \\frac{10}{3} = 280\\,\\mathrm{cm}^{2}$！", en: "Check: $\\triangle DEC = 84$ (base $3$) $\\implies 84 \\times \\frac{10}{3} = 280\\,\\mathrm{cm}^{2}$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "錯用 $(4+6) \\times 32 = 320$ 忘記除以 $2$ 或混用高度。", en: "Misapplied trapezium height ($320$)." },
        check: { "zh-HK": "$\\triangle DEC = 84$ 對應底 $3$，整梯形 $= 84 \\times \\frac{10}{3} = 280\\,\\mathrm{cm}^{2}$。", en: "$84 \\times \\frac{10}{3} = 280\\,\\mathrm{cm}^{2}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：梯形 $ABCD$ 面積", en: "Target: $\\mathrm{Area}(ABCD)$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "target", label: "?", labelOffset: [-60, 26] }],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$AD // BC$，比例份數 $AD:BE:EC = 4:3:3$", en: "Direct stem data: $AD // BC$, ratio parts $AD:BE:EC = 4:3:3$" },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.34, label: "4", labelOffset: [16, -14] },
          { a: "B", b: "E", tone: "primary", label: "3", labelOffset: [0, 18] },
          { a: "E", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.28, label: "3", labelOffset: [10, 18] },
        ],
      },
      "h-given-cef": {
        id: "h-given-cef",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle CEF) = 36\\,\\mathrm{cm}^{2}$", en: "Direct stem data: $\\mathrm{Area}(\\triangle CEF) = 36$" },
        polygons: [{ points: ["C", "E", "F"], tone: "primary", label: "36", labelOffset: [0, 6] }],
      },
      "h-rs-13q18-1": {
        id: "h-rs-13q18-1",
        caption: {
          "zh-HK": "擴分比例尺：$AD : BC = 2 : 3 = 4 : 6$，中點 $E$ 得 $BE = EC = 3k \\implies AD : EC = 4 : 3$",
          en: "Scaled ratio: $AD : BC = 4 : 6$, midpoint $E \\implies BE = EC = 3k$ and $AD : EC = 4 : 3$",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.34, label: "4k", labelOffset: [16, -14] },
          { a: "B", b: "E", tone: "secondary", label: "3k", labelOffset: [0, 18] },
          { a: "E", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.28, label: "3k", labelOffset: [10, 18] },
        ],
      },
      "h-rs-13q18-2": {
        id: "h-rs-13q18-2",
        caption: {
          "zh-HK": "沙漏相似 $\\triangle AFD \\sim \\triangle CFE$（AAA，$AD // BC$）$\\implies AF : CF = DF : EF = 4 : 3$",
          en: "Hourglass $\\triangle AFD \\sim \\triangle CFE$ (AAA, $AD // BC$) $\\implies AF : CF = DF : EF = 4 : 3$",
        },
        polygons: [
          { points: ["A", "F", "D"], tone: "secondary" },
          { points: ["C", "F", "E"], tone: "primary" },
        ],
        segments: [
          { a: "D", b: "F", tone: "secondary", label: "4", labelOffset: [12, -4] },
          { a: "F", b: "E", tone: "primary", label: "3", labelOffset: [-12, 4] },
        ],
      },
      "h-rs-13q18-3": {
        id: "h-rs-13q18-3",
        caption: {
          "zh-HK": "平行底邊 $AD // BC$ 同高：$\\mathrm{Area}(\\triangle ACD) : \\mathrm{Area}(\\triangle ABC) = AD : BC = 2 : 3$",
          en: "Parallel bases $AD // BC$: $\\mathrm{Area}(\\triangle ACD) : \\mathrm{Area}(\\triangle ABC) = AD : BC = 2 : 3$",
        },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.34, label: "2", labelOffset: [16, -14] },
          { a: "B", b: "C", tone: "secondary", parallelCount: 1, parallelPos: 0.45, label: "3", labelOffset: [0, 18] },
        ],
        polygons: [
          { points: ["A", "C", "D"], tone: "primary" },
          { points: ["A", "B", "C"], tone: "secondary" },
        ],
      },
      "h-fwd-13q18-1": {
        id: "h-fwd-13q18-1",
        caption: { "zh-HK": "蝴蝶相似 $\\triangle AFD \\sim \\triangle CFE$（$16:9$）$\\implies \\triangle AFD = 64$", en: "Butterfly $16:9 \\implies \\triangle AFD = 64$" },
        polygons: [
          { points: ["C", "E", "F"], tone: "secondary", label: "36", labelOffset: [0, 6] },
          { points: ["A", "F", "D"], tone: "derived", label: "64" },
        ],
      },
      "h-fwd-13q18-2": {
        id: "h-fwd-13q18-2",
        caption: { "zh-HK": "沿 $DE$ 同高比 $4:3$：$\\triangle DFC = 48 \\implies \\triangle ACD = 112$", en: "Equal heights $4:3 \\implies \\triangle DFC = 48$" },
        polygons: [
          { points: ["C", "E", "F"], tone: "secondary", label: "36", labelOffset: [0, 6] },
          { points: ["D", "F", "C"], tone: "derived", label: "48" },
        ],
      },
      "h-fwd-13q18-3": {
        id: "h-fwd-13q18-3",
        caption: { "zh-HK": "平行線 $AD // BC$ 同高比 $2:3$：$\\triangle ABC = 112 \\times \\frac{3}{2} = 168$", en: "Parallel equal heights $2:3 \\implies \\triangle ABC = 168$" },
        polygons: [
          { points: ["A", "C", "D"], tone: "secondary" },
          { points: ["A", "B", "C"], tone: "derived", label: "168", labelOffset: [-42, 26] },
        ],
      },
      "h-fwd-13q18-4": {
        id: "h-fwd-13q18-4",
        caption: { "zh-HK": "整塊梯形 $ABCD = 112 + 168 = 280\\,\\mathrm{cm}^{2}$", en: "$\\mathrm{Area}(ABCD) = 280\\,\\mathrm{cm}^{2}$" },
        polygons: [
          { points: ["A", "C", "D"], tone: "secondary" },
          { points: ["A", "B", "C"], tone: "derived", label: "168", labelOffset: [-42, 26] },
          { points: ["A", "B", "C", "D"], tone: "target", fillHidden: true, label: "280 cm²", labelOffset: [-58, -14] },
        ],
      },
    },
  },
  {
    id: "dse-2013-p2-q20",
    questionId: "dse-2013-p2-q20",
    wave: 7,
    topicIds: ["cp-14", "jr-19"],
    badge: {
      "zh-HK": "Wave 7 · 方位角＋等腰三角形＋平行南北線內錯角（Section A）",
      en: "Wave 7 · Bearings + Isosceles Triangle + Parallel N–S Line (Section A)",
    },
    title: {
      "zh-HK": "2013 P2 Q20 · 畫正南輔助線 $QS$：等腰底角 $59^{\\circ}$ 減內錯角 $32^{\\circ}$ 秒出 $\\mathrm{S}27^{\\circ}\\mathrm{E}$",
      en: "2013 P2 Q20 · Draw South Ray $QS$: Base Angle $59^{\\circ} - 32^{\\circ} = \\mathrm{S}27^{\\circ}\\mathrm{E}$",
    },
    topicTag: {
      "zh-HK": "cp-14 / jr-19 方位角與平面幾何 · 等腰三角形底角與平行線內錯角",
      en: "cp-14 / jr-19 Bearings & Plane Geometry · Isosceles Triangle & Alt. Angles",
    },
    summary: {
      "zh-HK":
        "這條方位題其實是純幾何追角題！第一步，由 $O$ 點南北直線上的鄰角算出夾角 $\\angle POQ = 180^{\\circ} - 32^{\\circ} - 86^{\\circ} = 62^{\\circ}$；第二步，題目給出 $OP = OQ$，等腰 $\\triangle OPQ$ 立刻送來底角 $\\angle OQP = (180^{\\circ} - 62^{\\circ}) \\div 2 = 59^{\\circ}$；第三步，過點 $Q$ 向下畫正南輔助線 $QS$（平行於 $O$ 的南北線），由平行線內錯角把 $\\mathrm{N}32^{\\circ}\\mathrm{E}$ 直接搬成 $\\angle SQO = 32^{\\circ}$；最後相減得 $\\angle SQP = 59^{\\circ} - 32^{\\circ} = 27^{\\circ}$，故由 $Q$ 測得 $P$ 的方位是 $\\mathrm{S}27^{\\circ}\\mathrm{E}$！",
      en: "A pure geometry angle chase in disguise! First, adjacent angles on the North–South line at $O$ give $\\angle POQ = 180^{\\circ} - 32^{\\circ} - 86^{\\circ} = 62^{\\circ}$. Second, $OP = OQ$ gives isosceles base angle $\\angle OQP = (180^{\\circ} - 62^{\\circ})/2 = 59^{\\circ}$. Third, draw South ray $QS$ at $Q$ parallel to the N–S line at $O$: alternate angles give $\\angle SQO = 32^{\\circ}$. Subtracting gives $\\angle SQP = 59^{\\circ} - 32^{\\circ} = 27^{\\circ}$, i.e. $\\mathrm{S}27^{\\circ}\\mathrm{E}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "由 $O$ 測得 $P$ 的方位是 $\\mathrm{S}86^{\\circ}\\mathrm{E}$，由 $O$ 測得 $Q$ 的方位是 $\\mathrm{N}32^{\\circ}\\mathrm{E}$", en: "the bearing of $P$ from $O$ is $\\mathrm{S}86^{\\circ}\\mathrm{E}$ and the bearing of $Q$ from $O$ is $\\mathrm{N}32^{\\circ}\\mathrm{E}$" },
        translationId: "t-poq-62",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$P$ 與 $Q$ 至 $O$ 的距離相等", en: "$P$ and $Q$ are equidistant from $O$" },
        translationId: "t-isos-oqp",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "由 $Q$ 測得 $P$ 的方位是", en: "the bearing of $P$ from $Q$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-13-bearings",
        kind: "ratio",
        kindLabel: { "zh-HK": "已知方位", en: "Given bearings" },
        stemFact: { "zh-HK": "$OQ$ 為 $\\mathrm{N}32^{\\circ}\\mathrm{E}$，$OP$ 為 $\\mathrm{S}86^{\\circ}\\mathrm{E}$", en: "$OQ$: $\\mathrm{N}32^{\\circ}\\mathrm{E}$, $OP$: $\\mathrm{S}86^{\\circ}\\mathrm{E}$" },
        markNote: {
          "zh-HK": "沿 $OQ$ 與 $OP$ 標出已知方位 $\\mathrm{N}32^{\\circ}\\mathrm{E}$ 與 $\\mathrm{S}86^{\\circ}\\mathrm{E}$",
          en: "Tag rays $OQ$ ($\\mathrm{N}32^{\\circ}\\mathrm{E}$) and $OP$ ($\\mathrm{S}86^{\\circ}\\mathrm{E}$)",
        },
        highlightId: "h-given-bearings",
        persistentOverlay: {
          segments: [
            { a: "O", b: "Q", tone: "primary", strokeHidden: true, label: "N32°E", labelOffset: [-34, -18] },
            { a: "O", b: "P", tone: "primary", strokeHidden: true, label: "S86°E", labelOffset: [-12, 22] },
          ],
        },
      },
      {
        id: "dm-q20-13-eq",
        kind: "equal",
        kindLabel: { "zh-HK": "等距等腰", en: "Equal distances" },
        stemFact: { "zh-HK": "$OP = OQ$", en: "$OP = OQ$" },
        markNote: {
          "zh-HK": "在 $OQ$ 與 $OP$ 上標出藍色單等號（避開方位標籤）",
          en: "Mark equal ticks on $OQ$ and $OP$",
        },
        highlightId: "h-given-eq",
        persistentOverlay: {
          segments: [
            { a: "O", b: "Q", tone: "primary", tickCount: 1, strokeHidden: true, tickPos: 0.68 },
            { a: "O", b: "P", tone: "primary", tickCount: 1, strokeHidden: true, tickPos: 0.68 },
          ],
        },
      },
      {
        id: "dm-q20-13-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求方位", en: "Target bearing" },
        stemFact: { "zh-HK": "求由 $Q$ 測得 $P$ 的方位", en: "Find the bearing of $P$ from $Q$" },
        markNote: {
          "zh-HK": "沿方向線 $QP$ 標出紅色虛線與「?」",
          en: "Highlight target direction $QP$ with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "Q", b: "P", tone: "target", dashed: true, label: "?", labelOffset: [22, -6] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-poq-62",
        cue: {
          "zh-HK": "由 $O$ 點南北直線上的鄰角求夾角 $\\angle POQ$",
          en: "Adjacent angles on the N–S line at $O$ give included angle $\\angle POQ$",
        },
        translation: {
          "zh-HK": "正北與正南成一條 $180^{\\circ}$ 的豎直線！把北偏東 $32^{\\circ}$ 與南偏東 $86^{\\circ}$ 從 $180^{\\circ}$ 減去，即可得出 $\\triangle OPQ$ 的頂角 $\\angle POQ$！",
          en: "North and South form a $180^{\\circ}$ straight line! Subtracting $32^{\\circ}$ and $86^{\\circ}$ from $180^{\\circ}$ gives apex angle $\\angle POQ$ of $\\triangle OPQ$!",
        },
        figureAction: {
          "zh-HK": "在頂點 $O$ 標出由 $180^{\\circ}$ 扣除兩方位角所得的夾角 $\\angle POQ$",
          en: "Mark included angle $\\angle POQ$ at $O$ along the N–S line",
        },
        highlightId: "h-fwd-13q20-1",
        reasonChips: [
          {
            id: "rc-13q20-t1",
            label: { "zh-HK": "直線上的鄰角 (求 ∠POQ)", en: "adj. ∠s on st. line (find ∠POQ)" },
            highlightId: "h-fwd-13q20-1",
          },
        ],
      },
      {
        id: "t-isos-oqp",
        cue: {
          "zh-HK": "$OP = OQ$ 得等腰底角 $\\angle OQP$，過 $Q$ 畫正南線用內錯角 $\\angle SQO = 32^{\\circ}$ 相減求方位",
          en: "Isosceles $OP = OQ$ gives $\\angle OQP$; South ray at $Q$ gives alt. angle $\\angle SQO = 32^{\\circ}$ to find the bearing",
        },
        translation: {
          "zh-HK": "先由等腰 $\\triangle OPQ$ 底角從頂角 $\\angle POQ$ 算出 $\\angle OQP$；再過 $Q$ 畫一條平行於南北軸的正南輔助線 $QS$，平行線內錯角立得 $\\angle SQO = 32^{\\circ}$，一減即得夾角 $\\angle SQP$，從而讀出由 $Q$ 測得 $P$ 的南偏東方位！",
          en: "Isosceles $\\triangle OPQ$ gives base angle $\\angle OQP$ from $\\angle POQ$. Drawing South ray $QS$ at $Q$, alt. $\\angle$s give $\\angle SQO = 32^{\\circ}$, and subtracting yields $\\angle SQP$ for the South-East bearing!",
        },
        figureAction: {
          "zh-HK": "預覽 $Q$ 點正南線 $QS$，把 $\\angle OQP$ 減去內錯角 $32^{\\circ}$ 求 $\\angle SQP$",
          en: "Preview South ray $QS$ and subtract alt. angle $32^{\\circ}$ from $\\angle OQP$",
        },
        highlightId: "h-t-south",
        reasonChips: [
          {
            id: "rc-13q20-t2",
            label: { "zh-HK": "等腰底角 (∠OQP) ＋ 內錯角 (32°)", en: "isos. (∠OQP) + alt. ∠s (32°)" },
            highlightId: "h-t-south",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "13q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：過點 $Q$ 畫正南輔助線 $QS$，求正南偏東的夾角 $\\angle SQP$",
          en: "Goal: draw South ray $QS$ at $Q$ and find $\\angle SQP$",
        },
        questionPrompt: {
          "zh-HK": "題目問「由 $Q$ 測得 $P$ 的方位」，應該在哪個點畫南北參考線？$\\angle SQP$ 等於哪兩隻角相減？",
          en: "To read the bearing of $P$ from $Q$, where do we draw the reference ray, and how do we split $\\angle OQP$?",
        },
        move: {
          "zh-HK": "過觀測點 $Q$ 向下畫正南輔助線 $QS$！圖上立刻看到 $\\angle SQP = \\angle OQP - \\angle SQO$，分兩支分別求出 $\\angle OQP$（支線 A）與 $\\angle SQO$（支線 B）即可相減得方位！",
          en: "Draw South ray $QS$ from $Q$! Then $\\angle SQP = \\angle OQP - \\angle SQO$: find $\\angle OQP$ (Branch A) and $\\angle SQO$ (Branch B), then subtract for the bearing!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\angle OQP$ 與 $\\angle SQO$",
          en: "Find $\\angle OQP$ (A) and $\\angle SQO$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "過 Q 畫正南輔助線 QS 分割出的 ∠OQP 與 ∠SQO", en: "South ray QS at Q splitting ∠OQP into ∠SQO and ∠SQP" },
          theorem: { "zh-HK": "方位角定義 + 角度差關係 (∠SQP = ∠OQP − ∠SQO)", en: "Bearing definition + angle subtraction (∠OQP − ∠SQO)" },
          to: { "zh-HK": "目標夾角 ∠SQP（由 Q 測得 P 的南偏東方位）", en: "Target ∠SQP (South-East bearing of P from Q)" },
        },
        unlockAuxOps: [
          { op: "addPoint", id: "NO", x: 200, y: 208, hidden: true, role: "solution", solutionStep: 1 },
          { op: "addPoint", id: "SO", x: 200, y: 314, hidden: true, role: "solution", solutionStep: 1 },
          { op: "addPoint", id: "NQ", x: 355, y: 72, label: "N", labelOx: -14, labelOy: 4, role: "solution", solutionStep: 1 },
          { op: "addPoint", id: "SQ", x: 355, y: 230, label: "S", labelOx: -14, labelOy: 4, role: "solution", solutionStep: 1 },
          { op: "addSegment", a: "NQ", b: "SQ", style: "dashed", role: "solution", solutionStep: 1 },
          { op: "addPoint", id: "NP", x: 425, y: 255, label: "N", labelOx: 12, labelOy: 4, role: "solution", solutionStep: 1 },
          { op: "addPoint", id: "SP", x: 425, y: 380, label: "S", labelOx: 12, labelOy: 4, role: "solution", solutionStep: 1 },
          { op: "addSegment", a: "NP", b: "SP", style: "dashed", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-13q20-4",
        reasonChips: [
          {
            id: "rc-13q20-l0",
            label: { "zh-HK": "畫正南線 QS：∠SQP = ∠OQP − ∠SQO", en: "South ray QS: ∠OQP − ∠SQO" },
            highlightId: "h-fwd-13q20-4",
          },
        ],
      },
      {
        id: "13q20-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由南北直線求頂角 $\\angle POQ$，再由等腰 $OP = OQ$ 求底角 $\\angle OQP$",
          en: "Branch A reaches givens: N–S line gives $\\angle POQ$, then $OP = OQ$ gives $\\angle OQP$",
        },
        questionPrompt: {
          "zh-HK": "先由 $O$ 點南北直線上的鄰角算出頂角 $\\angle POQ$，再怎樣由等腰三角形底角求出 $\\angle OQP$？",
          en: "After finding $\\angle POQ$ from adjacent angles on the N–S line at $O$, how does isosceles $\\triangle OPQ$ give base angle $\\angle OQP$?",
        },
        move: {
          "zh-HK": "由南北直線上的鄰角求夾角 $\\angle POQ$（從 $180^{\\circ}$ 扣除兩個已知方位角），再由等腰三角形底角得 $\\angle OQP = \\frac{180^{\\circ} - \\angle POQ}{2}$！",
          en: "Adj. $\\angle$s on the N–S line give included angle $\\angle POQ$ ($180^{\\circ}$ minus the two given bearings), and base $\\angle$s of isos. $\\triangle OPQ$ give $\\angle OQP = \\frac{180^{\\circ} - \\angle POQ}{2}$!",
        },
        reasoning: {
          from: { "zh-HK": "O 點方位 N32°E、S86°E 及等距 OP = OQ", en: "Bearings N32°E & S86°E at O + equal distances OP = OQ" },
          theorem: { "zh-HK": "直線上的鄰角 (adj. ∠s on st. line) + 等腰三角形底角 (base ∠s, isos. △)", en: "Adj. ∠s on st. line + base ∠s of isos. △" },
          to: { "zh-HK": "先求頂角 ∠POQ，再求底角 ∠OQP", en: "Find apex ∠POQ, then base angle ∠OQP" },
        },
        highlightId: "h-fwd-13q20-2",
        reasonChips: [
          {
            id: "rc-13q20-l1a",
            label: { "zh-HK": "直線鄰角 (∠POQ) → 等腰底角 (∠OQP)", en: "adj. ∠s (∠POQ) → isos. (∠OQP)" },
            highlightId: "h-fwd-13q20-2",
          },
        ],
      },
      {
        id: "13q20-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：南北線平行內錯角得 $\\angle SQO = 32^{\\circ}$，與 $\\angle OQP$ 相減求方位",
          en: "Branch B reaches givens: parallel N–S lines give $\\angle SQO = 32^{\\circ}$, completing $\\angle SQP$",
        },
        questionPrompt: {
          "zh-HK": "$QS$ 與 $O$ 的正北線平行，平行線內錯角把哪隻已知角搬成 $\\angle SQO$？最後怎樣求 $\\angle SQP$？",
          en: "Since $QS$ is parallel to North at $O$, which given angle equals $\\angle SQO$, and how does that yield $\\angle SQP$?",
        },
        move: {
          "zh-HK": "由平行線內錯角得 $\\angle SQO = 32^{\\circ}$，故 $\\angle SQP = \\angle OQP - 32^{\\circ}$，即可讀出由 $Q$ 測得 $P$ 的南偏東方位！",
          en: "Alt. $\\angle$s give $\\angle SQO = 32^{\\circ}$, so $\\angle SQP = \\angle OQP - 32^{\\circ}$ directly gives the South-East bearing of $P$ from $Q$!",
        },
        reasoning: {
          from: { "zh-HK": "正南輔助線 QS // O 點南北軸，及已知 N32°E", en: "South ray QS // N–S axis at O & given N32°E" },
          theorem: { "zh-HK": "內錯角，平行線 (alt. ∠s, // lines)", en: "Alternate angles, parallel lines (alt. ∠s, // lines)" },
          to: { "zh-HK": "∠SQO = 32°（進而 ∠SQP = ∠OQP − 32°）", en: "∠SQO = 32° (hence ∠SQP = ∠OQP − 32°)" },
        },
        highlightId: "h-fwd-13q20-3",
        reasonChips: [
          {
            id: "rc-13q20-l1b",
            label: { "zh-HK": "平行線內錯角 (∠SQO = 32°) → 求方位", en: "alt. ∠s (∠SQO = 32°) → bearing" },
            highlightId: "h-fwd-13q20-3",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "在點 $P$ 及 $Q$ 加上平行於 $O$ 的南北方向線（羅盤線）", en: "Add N–S compass lines at $P$ and $Q$ parallel to the N–S line at $O$" },
        latex: [
          "\\text{分別過 } Q \\text{ 及 } P \\text{ 畫南北方向線 } N_Q S_Q \\text{ 與 } N_P S_P",
          "N_O S_O \\parallel N_Q S_Q \\parallel N_P S_P \\quad (\\text{南北方向線互相平行})",
        ],
        explanation: {
          "zh-HK": "先在點 $Q$ 及點 $P$ 各自加上垂直的南北方向線 $N_Q S_Q$ 與 $N_P S_P$，三條南北線 $N_O S_O // N_Q S_Q // N_P S_P$ 互相平行，準備利用平行線內錯角搬移方位角。",
          en: "Draw vertical N–S compass lines $N_Q S_Q$ at $Q$ and $N_P S_P$ at $P$, all parallel to the N–S axis at $O$ ($N_O S_O // N_Q S_Q // N_P S_P$), setting up alternate interior angles.",
        },
        highlightId: "h-fwd-13q20-compass",
        calloutLabel: { "zh-HK": "在 P、Q 加南北方向線", en: "Add N–S compass at P & Q" },
        reasonChips: [
          {
            id: "rc-13q20-f0a",
            label: { "zh-HK": "在 P、Q 加南北方向線 (三線平行)", en: "Add N–S compass at P & Q (// lines)" },
            highlightId: "h-fwd-13q20-compass",
            derivedOverlay: {
              segments: [
                { a: "NO", b: "SO", tone: "auxiliary", strokeHidden: true, parallelCount: 1, parallelPos: 0.25 },
                { a: "NQ", b: "SQ", tone: "auxiliary", strokeHidden: true, parallelCount: 1, parallelPos: 0.72 },
                { a: "NP", b: "SP", tone: "auxiliary", strokeHidden: true, parallelCount: 1, parallelPos: 0.28 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由平行線內錯角連結 $O$、$Q$、$P$ 三點方位角（$32^{\\circ}$ 與 $86^{\\circ}$）", en: "Use alternate angles between parallel N–S lines to link bearings $32^{\\circ}$ and $86^{\\circ}$" },
        latex: [
          "\\angle N_O OQ = 32^{\\circ},\\quad \\angle S_O OP = 86^{\\circ} \\quad (\\text{由 } O \\text{ 測得之已知方位})",
          "\\angle S_Q QO = \\angle N_O OQ = 32^{\\circ},\\quad \\angle N_P PO = \\angle S_O OP = 86^{\\circ} \\quad (\\text{平行線內錯角})",
        ],
        explanation: {
          "zh-HK": "由題幹方位得 $O$ 點正北偏東 $\\angle N_O OQ = 32^{\\circ}$、正南偏東 $\\angle S_O OP = 86^{\\circ}$；因三條南北線互相平行，由平行線內錯角立刻得 $\\angle S_Q QO = 32^{\\circ}$ 與 $\\angle N_P PO = 86^{\\circ}$。",
          en: "The given bearings at $O$ give $\\angle N_O OQ = 32^{\\circ}$ and $\\angle S_O OP = 86^{\\circ}$; since the N–S lines are parallel, alternate angles transfer them to $\\angle S_Q QO = 32^{\\circ}$ and $\\angle N_P PO = 86^{\\circ}$.",
        },
        highlightId: "h-fwd-13q20-alt",
        proofReasons: [
          { id: "alt-angles", zh: "平行線內錯角", en: "alt. ∠s, // lines" },
        ],
        reasonChips: [
          {
            id: "rc-13q20-f0b",
            label: { "zh-HK": "平行線內錯角 (32°、86°)", en: "alt. ∠s, // lines (32°, 86°)" },
            highlightId: "h-fwd-13q20-alt",
            derivedOverlay: {
              angles: [
                { vertex: "O", arm1: "NO", arm2: "Q", tone: "derived", label: "32°", radius: 34, labelOffset: [4, -10] },
                { vertex: "O", arm1: "SO", arm2: "P", tone: "derived", label: "86°", radius: 30, labelOffset: [8, 12] },
                { vertex: "P", arm1: "NP", arm2: "O", tone: "derived", label: "86°", radius: 30, labelOffset: [-12, -10] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由南北直線上的鄰角求 $\\angle POQ = 62^{\\circ}$", en: "Adjacent angles on N–S line give $\\angle POQ = 62^{\\circ}$" },
        latex: "\\angle POQ = 180^{\\circ} - 32^{\\circ} - 86^{\\circ} = 62^{\\circ} \\quad (\\text{直線上的鄰角})",
        explanation: {
          "zh-HK": "在 $O$ 點的南北直線上，扣除 $\\mathrm{N}32^{\\circ}\\mathrm{E}$ 與 $\\mathrm{S}86^{\\circ}\\mathrm{E}$ 即得 $\\angle POQ = 62^{\\circ}$。",
          en: "Subtracting $32^{\\circ}$ and $86^{\\circ}$ along the N–S line at $O$ yields $\\angle POQ = 62^{\\circ}$.",
        },
        highlightId: "h-fwd-13q20-1",
        reasonChips: [
          {
            id: "rc-13q20-f1",
            label: { "zh-HK": "直線上的鄰角 (∠POQ = 62°)", en: "adj. ∠s on st. line (62°)" },
            highlightId: "h-fwd-13q20-1",
            derivedOverlay: {
              angles: [
                { vertex: "O", arm1: "Q", arm2: "P", tone: "derived", label: "62°", radius: 32, labelOffset: [-6, -12] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由等腰 $\\triangle OPQ$（$OP = OQ$）求底角 $\\angle OQP = 59^{\\circ}$", en: "Isosceles $\\triangle OPQ$ ($OP = OQ$) gives $\\angle OQP = 59^{\\circ}$" },
        latex: "\\angle OQP = \\dfrac{180^{\\circ} - 62^{\\circ}}{2} = 59^{\\circ} \\quad (\\text{等腰}\\triangle\\text{底角，} OP = OQ)",
        explanation: {
          "zh-HK": "$P$ 與 $Q$ 至 $O$ 等距，故 $\\triangle OPQ$ 是等腰三角形，由等腰三角形底角得 $\\angle OQP = 59^{\\circ}$。",
          en: "Since $OP = OQ$, base angles of isosceles $\\triangle OPQ$ give $\\angle OQP = 59^{\\circ}$.",
        },
        highlightId: "h-fwd-13q20-2",
        reasonChips: [
          {
            id: "rc-13q20-f2",
            label: { "zh-HK": "等腰三角形底角 (∠OQP = 59°)", en: "base ∠s, isos. △ (59°)" },
            highlightId: "h-fwd-13q20-2",
            derivedOverlay: {
              angles: [
                { vertex: "Q", arm1: "O", arm2: "P", tone: "derived", label: "59°", radius: 26, labelOffset: [4, -6] },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "在 $Q$ 點正南方向線 $QS$ 鎖定平行線內錯角 $\\angle SQO = 32^{\\circ}$", en: "Lock alternate angle $\\angle SQO = 32^{\\circ}$ on South ray $QS$ at $Q$" },
        latex: "\\angle SQO = \\angle N_O OQ = 32^{\\circ} \\quad (\\text{內錯角，南北線平行})",
        explanation: {
          "zh-HK": "利用 $Q$ 點已畫出的正南方向線 $QS$，因南北線互相平行，由平行線內錯角鎖定 $\\angle SQO = 32^{\\circ}$。",
          en: "Using South ray $QS$ at $Q$ parallel to the N–S line at $O$, alt. $\\angle$s lock $\\angle SQO = 32^{\\circ}$.",
        },
        highlightId: "h-fwd-13q20-3",
        reasonChips: [
          {
            id: "rc-13q20-f3",
            label: { "zh-HK": "平行線內錯角 (∠SQO = 32°)", en: "alt. ∠s, // lines (32°)" },
            highlightId: "h-fwd-13q20-3",
            derivedOverlay: {
              angles: [
                { vertex: "Q", arm1: "SQ", arm2: "O", tone: "derived", label: "32°", radius: 52, labelOffset: [-10, 6] },
              ],
            },
          },
        ],
      },
      {
        step: 6,
        title: { "zh-HK": "相減求 $\\angle SQP = 27^{\\circ}$，讀出方位 $\\mathrm{S}27^{\\circ}\\mathrm{E}$", en: "Subtract for $\\angle SQP = 27^{\\circ}$, bearing $\\mathrm{S}27^{\\circ}\\mathrm{E}$" },
        latex: [
          "\\angle SQP = \\angle OQP - \\angle SQO = 59^{\\circ} - 32^{\\circ} = 27^{\\circ}",
          "\\therefore \\text{由 } Q \\text{ 測得 } P \\text{ 的方位是 } \\mathrm{S}27^{\\circ}\\mathrm{E} \\quad (\\text{選 D})",
        ],
        explanation: {
          "zh-HK": "$P$ 落在正南線 $QS$ 以東 $27^{\\circ}$，因此由 $Q$ 測得 $P$ 的羅盤方位角為 $\\mathrm{S}27^{\\circ}\\mathrm{E}$（選 D）。",
          en: "Since $P$ lies $27^{\\circ}$ east of South ray $QS$, the bearing of $P$ from $Q$ is $\\mathrm{S}27^{\\circ}\\mathrm{E}$ (Option D).",
        },
        highlightId: "h-fwd-13q20-4",
        reasonChips: [
          {
            id: "rc-13q20-f4",
            label: { "zh-HK": "59° − 32° = 27° → S27°E", en: "59° − 32° = 27° → S27°E" },
            highlightId: "h-fwd-13q20-4",
            derivedOverlay: {
              angles: [
                { vertex: "Q", arm1: "SQ", arm2: "P", tone: "target", label: "27°", radius: 82, labelOffset: [2, -6] },
              ],
              segments: [
                { a: "Q", b: "P", tone: "target", strokeHidden: true, label: "S27°E", labelOffset: [28, -6] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "解方位角題的黃金鐵律：「由誰測，就在誰身上畫南北十字！」在 $Q$ 畫出正南線 $QS$ 後，立刻自動形成平行線內錯角，把方位題變成小學級加減。",
      en: "Golden rule of bearings: always draw the N–S reference ray at the 'from' point ($Q$), turning bearings into instant alternate interior angles!",
    },
    commonTrap: {
      "zh-HK": "把「由 $Q$ 測 $P$」看反成「由 $P$ 測 $Q$」而誤選 $\\mathrm{N}27^{\\circ}\\mathrm{W}$（選 B）！緊記 $P$ 在 $Q$ 的右下方，方向一定是南偏東（$\\mathrm{S}\\cdots\\mathrm{E}$）！",
      en: "Reversing 'of $P$ from $Q$' into 'of $Q$ from $P$' picks B ($\\mathrm{N}27^{\\circ}\\mathrm{W}$) instead of D ($\\mathrm{S}27^{\\circ}\\mathrm{E}$)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算錯角度（$24^{\\circ}$）且把方向讀反成北偏西。", en: "Wrong angle ($24^{\\circ}$) and reversed direction." },
        check: { "zh-HK": "$P$ 在 $Q$ 的東南方，夾角為 $59^{\\circ} - 32^{\\circ} = 27^{\\circ}$，故為 $\\mathrm{S}27^{\\circ}\\mathrm{E}$。", en: "Bearing is $\\mathrm{S}27^{\\circ}\\mathrm{E}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "角度算對 $27^{\\circ}$，卻讀成「由 $P$ 測 $Q$」的 $\\mathrm{N}27^{\\circ}\\mathrm{W}$。", en: "Correct $27^{\\circ}$, but gave bearing of $Q$ from $P$." },
        check: { "zh-HK": "題目問「由 $Q$ 測得 $P$」，從 $Q$ 看向 $P$ 是南偏東 $\\mathrm{S}27^{\\circ}\\mathrm{E}$。", en: "From $Q$ toward $P$ is South-East: $\\mathrm{S}27^{\\circ}\\mathrm{E}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "把 $86^{\\circ} - 62^{\\circ} = 24^{\\circ}$ 誤當夾角。", en: "Subtracted $62^{\\circ}$ from $86^{\\circ}$ ($24^{\\circ}$)." },
        check: { "zh-HK": "等腰底角 $59^{\\circ}$ 減內錯角 $32^{\\circ}$ 得 $27^{\\circ}$。", en: "$59^{\\circ} - 32^{\\circ} = 27^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$\\mathrm{S}27^{\\circ}\\mathrm{E}$。", en: "Correct: $\\mathrm{S}27^{\\circ}\\mathrm{E}$." },
        check: { "zh-HK": "驗算真方位角：$180^{\\circ} - 27^{\\circ} = 153^{\\circ}$，合乎 $Q$ 向右下方望向 $P$！", en: "Check true bearing $153^{\\circ}$ (SE quadrant)!" },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：由 $Q$ 測得 $P$ 的方位", en: "Target: bearing of $P$ from $Q$" },
        segments: [{ a: "Q", b: "P", tone: "target", dashed: true, label: "?", labelOffset: [22, -6] }],
      },
      "h-given-bearings": {
        id: "h-given-bearings",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{N}32^{\\circ}\\mathrm{E}$ 與 $\\mathrm{S}86^{\\circ}\\mathrm{E}$", en: "Direct stem data: $\\mathrm{N}32^{\\circ}\\mathrm{E}$ and $\\mathrm{S}86^{\\circ}\\mathrm{E}$" },
        segments: [
          { a: "O", b: "Q", tone: "primary", label: "N32°E", labelOffset: [-34, -18] },
          { a: "O", b: "P", tone: "primary", label: "S86°E", labelOffset: [-12, 22] },
        ],
      },
      "h-given-eq": {
        id: "h-given-eq",
        caption: { "zh-HK": "題幹直接資料：$OP = OQ$", en: "Direct stem data: $OP = OQ$" },
        segments: [
          { a: "O", b: "Q", tone: "primary", tickCount: 1, tickPos: 0.68 },
          { a: "O", b: "P", tone: "primary", tickCount: 1, tickPos: 0.68 },
        ],
      },
      "h-fwd-13q20-compass": {
        id: "h-fwd-13q20-compass",
        caption: { "zh-HK": "在 $P$、$Q$ 加上平行於 $O$ 的南北方向線（$N_O S_O // N_Q S_Q // N_P S_P$）", en: "Add parallel N–S compass lines at $P$ and $Q$ ($N_O S_O // N_Q S_Q // N_P S_P$)" },
        segments: [
          { a: "NO", b: "SO", tone: "auxiliary", parallelCount: 1, parallelPos: 0.25 },
          { a: "NQ", b: "SQ", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.72 },
          { a: "NP", b: "SP", tone: "auxiliary", dashed: true, parallelCount: 1, parallelPos: 0.28 },
        ],
      },
      "h-fwd-13q20-alt": {
        id: "h-fwd-13q20-alt",
        caption: { "zh-HK": "平行線內錯角：$\\angle S_Q QO = \\angle N_O OQ = 32^{\\circ}$、$\\angle N_P PO = \\angle S_O OP = 86^{\\circ}$", en: "Alt. $\\angle$s (N–S //): $\\angle S_Q QO = 32^{\\circ}$ & $\\angle N_P PO = 86^{\\circ}$" },
        angles: [
          { vertex: "O", arm1: "NO", arm2: "Q", tone: "derived", label: "32°", radius: 34, labelOffset: [4, -10] },
          { vertex: "O", arm1: "SO", arm2: "P", tone: "derived", label: "86°", radius: 30, labelOffset: [8, 12] },
          { vertex: "Q", arm1: "SQ", arm2: "O", tone: "derived", label: "32°", radius: 52, labelOffset: [-10, 6] },
          { vertex: "P", arm1: "NP", arm2: "O", tone: "derived", label: "86°", radius: 30, labelOffset: [-12, -10] },
        ],
      },
      "h-fwd-13q20-1": {
        id: "h-fwd-13q20-1",
        caption: { "zh-HK": "直線上的鄰角：$\\angle POQ = 180^{\\circ} - 32^{\\circ} - 86^{\\circ} = 62^{\\circ}$", en: "Adj. $\\angle$s on st. line: $\\angle POQ = 62^{\\circ}$" },
        angles: [
          { vertex: "O", arm1: "Q", arm2: "P", tone: "derived", label: "62°", radius: 32, labelOffset: [-6, -12] },
        ],
      },
      "h-fwd-13q20-2": {
        id: "h-fwd-13q20-2",
        caption: { "zh-HK": "等腰 $\\triangle OPQ$ 底角：$\\angle OQP = (180^{\\circ} - 62^{\\circ}) \\div 2 = 59^{\\circ}$", en: "Isosceles $\\triangle OPQ$: $\\angle OQP = 59^{\\circ}$" },
        polygons: [{ points: ["O", "P", "Q"], tone: "secondary" }],
        angles: [
          { vertex: "O", arm1: "Q", arm2: "P", tone: "secondary", label: "62°", radius: 32, labelOffset: [-6, -12] },
          { vertex: "Q", arm1: "O", arm2: "P", tone: "derived", label: "59°", radius: 26, labelOffset: [4, -6] },
        ],
      },
      "h-t-south": {
        id: "h-t-south",
        caption: { "zh-HK": "預覽正南輔助線 $QS$：內錯角 $32^{\\circ}$ 與 $\\angle SQP = 27^{\\circ}$", en: "Preview South ray $QS$: $32^{\\circ}$ and $27^{\\circ}$" },
        segments: [{ a: "Q", b: "SQ", tone: "secondary", dashed: true }],
        angles: [
          { vertex: "Q", arm1: "SQ", arm2: "O", tone: "secondary", label: "32°", radius: 52, labelOffset: [-10, 6] },
          { vertex: "Q", arm1: "SQ", arm2: "P", tone: "derived", label: "27°", radius: 82, labelOffset: [2, -6] },
        ],
      },
      "h-fwd-13q20-3": {
        id: "h-fwd-13q20-3",
        caption: { "zh-HK": "南北線平行內錯角：$\\angle SQO = 32^{\\circ}$", en: "Alt. $\\angle$s (N–S //): $\\angle SQO = 32^{\\circ}$" },
        angles: [
          { vertex: "Q", arm1: "SQ", arm2: "O", tone: "derived", label: "32°", radius: 52, labelOffset: [-10, 6] },
        ],
      },
      "h-fwd-13q20-4": {
        id: "h-fwd-13q20-4",
        caption: { "zh-HK": "相減得 $\\angle SQP = 59^{\\circ} - 32^{\\circ} = 27^{\\circ} \\implies \\mathrm{S}27^{\\circ}\\mathrm{E}$", en: "$59^{\\circ} - 32^{\\circ} = 27^{\\circ} \\implies \\mathrm{S}27^{\\circ}\\mathrm{E}$" },
        angles: [
          { vertex: "Q", arm1: "SQ", arm2: "O", tone: "secondary", label: "32°", radius: 52, labelOffset: [-10, 6] },
          { vertex: "Q", arm1: "SQ", arm2: "P", tone: "target", label: "27°", radius: 82, labelOffset: [2, -6] },
        ],
      },
    },
  },
];
