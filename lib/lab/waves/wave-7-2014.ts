import type { LabPrototype } from "../types.ts";

export const WAVE_7_2014: LabPrototype[] = [
  {
    id: "dse-2014-p2-q41",
    questionId: "dse-2014-p2-q41",
    wave: 7,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 7 · 切線、內心與交錯弓形的圓周角（Section B）",
      en: "Wave 7 · Tangent, In-centre & Alternate Segment (Section B)",
    },
    title: {
      "zh-HK": "2014 P2 Q41 · 內心雙倍 $24^{\\circ}$ 配交錯弓形的圓周角設 $x$，大三角形內角和秒解 $43^{\\circ}$",
      en: "2014 P2 Q41 · In-centre Doubles to $24^{\\circ}$ + Alt. Segment $x \\implies x = 43^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 內心角平分線與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · In-centre & Angle in Alternate Segment",
    },
    summary: {
      "zh-HK":
        "完全不需加輔助線！第一步先翻譯「$I$ 是 $\\triangle QRS$ 的內心」：內心在角平分線上，所以 $RI$ 平分 $\\angle QRS$，立刻得 $\\angle QRS = 2 \\times 12^{\\circ} = 24^{\\circ}$。第二步設所求 $\\angle QPS = x$，因為 $RS$ 是切線、$QS$ 是弦，由交錯弓形的圓周角立得 $\\angle RSQ = \\angle QPS = x$！最後把大三角形 $\\triangle PRS$ 三隻角（$x$、$70^{\\circ} + x$、$24^{\\circ}$）加起來等於 $180^{\\circ}$，兩行解出 $2x = 86^{\\circ} \\implies x = 43^{\\circ}$！",
      en: "Zero auxiliary lines needed! First, since $I$ is the in-centre of $\\triangle QRS$, $RI$ bisects $\\angle QRS$, giving $\\angle QRS = 2 \\times 12^{\\circ} = 24^{\\circ}$. Next, let $\\angle QPS = x$: since $RS$ is tangent at $S$, $\\angle$ in alt. segment gives $\\angle RSQ = x$. Finally, angle sum of $\\triangle PRS$ gives $x + (70^{\\circ} + x) + 24^{\\circ} = 180^{\\circ} \\implies 2x = 86^{\\circ} \\implies x = 43^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，$PQS$ 為一圓。把 $PQ$ 延長至 $R$ 使得 ", en: "In the figure, $PQS$ is a circle. $PQ$ is produced to $R$ such that " } },
      {
        text: { "zh-HK": "$RS$ 為該圓在 $S$ 的切線", en: "$RS$ is the tangent to the circle at $S$" },
        translationId: "t-alt-seg",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$I$ 為 $\\triangle QRS$ 的內心。若 $\\angle IRQ = 12^{\\circ}$", en: "$I$ is the in-centre of $\\triangle QRS$. If $\\angle IRQ = 12^{\\circ}$" },
        translationId: "t-incentre",
      },
      { text: { "zh-HK": " 且 ", en: " and " } },
      {
        text: { "zh-HK": "$\\angle PSQ = 70^{\\circ}$", en: "$\\angle PSQ = 70^{\\circ}$" },
        translationId: "t-prs-sum",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle QPS =$", en: "$\\angle QPS =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q41-14-irq",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle IRQ = 12^{\\circ}$", en: "$\\angle IRQ = 12^{\\circ}$" },
        markNote: {
          "zh-HK": "在右端頂點 $R$ 下方狹角標上 $\\angle IRQ = 12^{\\circ}$",
          en: "Mark $\\angle IRQ = 12^{\\circ}$ at vertex $R$",
        },
        highlightId: "h-given-irq",
        persistentOverlay: {
          angles: [
            { vertex: "R", arm1: "I", arm2: "Q", tone: "primary", label: "12°", radius: 66, labelOffset: [-2, 4] },
          ],
        },
      },
      {
        id: "dm-q41-14-psq",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle PSQ = 70^{\\circ}$", en: "$\\angle PSQ = 70^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂端切點 $S$ 左下角標出 $\\angle PSQ = 70^{\\circ}$",
          en: "Mark $\\angle PSQ = 70^{\\circ}$ at vertex $S$",
        },
        highlightId: "h-given-psq",
        persistentOverlay: {
          angles: [
            { vertex: "S", arm1: "P", arm2: "Q", tone: "primary", label: "70°", radius: 26 },
          ],
        },
      },
      {
        id: "dm-q41-14-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle QPS$", en: "Find $\\angle QPS$" },
        markNote: {
          "zh-HK": "在左下頂點 $P$ 標上紅色「?」",
          en: "Mark target $\\angle QPS$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "P", arm1: "S", arm2: "Q", tone: "target", label: "?", radius: 32 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-incentre",
        cue: {
          "zh-HK": "$I$ 是 $\\triangle QRS$ 的內心 $\\implies RI$ 是 $\\angle QRS$ 的角平分線",
          en: "$I$ is the in-centre of $\\triangle QRS \\implies RI$ bisects $\\angle QRS$",
        },
        translation: {
          "zh-HK": "三角形的內心是三條內角平分線的交點！所以 $RI$ 直接把 $\\angle QRS$ 一分為二，立即得到 $\\angle QRS = 2\\angle IRQ$！",
          en: "The in-centre lies on the angle bisectors, so $RI$ bisects $\\angle QRS$, giving $\\angle QRS = 2\\angle IRQ$!",
        },
        figureAction: {
          "zh-HK": "由角平分線 $RI$ 把 $\\angle IRQ = 12^{\\circ}$ 翻倍對應到整個 $\\angle SRQ$",
          en: "Double $\\angle IRQ = 12^{\\circ}$ via angle bisector $RI$ to represent the full $\\angle SRQ$",
        },
        highlightId: "h-fwd-14q41-1",
        reasonChips: [
          {
            id: "rc-14q41-t1",
            label: { "zh-HK": "內心角平分線 (∠QRS = 2∠IRQ)", en: "angle bisector (∠QRS = 2∠IRQ)" },
            highlightId: "h-fwd-14q41-1",
          },
        ],
      },
      {
        id: "t-alt-seg",
        cue: {
          "zh-HK": "切線 $RS$ 配弦 $QS$：交錯弓形的圓周角把 $\\angle QPS = x$ 搬到 $\\angle RSQ = x$",
          en: "Tangent $RS$ + chord $QS$: $\\angle$ in alt. segment copies $\\angle QPS = x$ to $\\angle RSQ$",
        },
        translation: {
          "zh-HK": "設目標 $\\angle QPS = x$。切線 $RS$ 與弦 $QS$ 所夾的角 $\\angle RSQ$，剛好等於弦 $QS$ 所對的圓周角 $\\angle QPS$（交錯弓形的圓周角），所以 $\\angle RSQ = x$！",
          en: "Let $\\angle QPS = x$. By angle in alternate segment (tangent $RS$, chord $QS$), $\\angle RSQ = \\angle QPS = x$!",
        },
        figureAction: {
          "zh-HK": "同時在 $P$ 與 $S$ 右側標出相等的 $x$",
          en: "Mark both $\\angle QPS = x$ and $\\angle RSQ = x$",
        },
        highlightId: "h-fwd-14q41-2",
        reasonChips: [
          {
            id: "rc-14q41-t2",
            label: { "zh-HK": "交錯弓形的圓周角 (∠RSQ = x)", en: "∠ in alt. segment (x)" },
            highlightId: "h-fwd-14q41-2",
          },
        ],
      },
      {
        id: "t-prs-sum",
        cue: {
          "zh-HK": "大三角形 $\\triangle PRS$ 內角和：$x + (70^{\\circ} + x) + \\angle QRS = 180^{\\circ}$",
          en: "Angle sum of $\\triangle PRS$: $x + (70^{\\circ} + x) + \\angle QRS = 180^{\\circ}$",
        },
        translation: {
          "zh-HK": "因為 $P$-$Q$-$R$ 共線，$\\triangle PRS$ 的三隻內角分別是 $x$、$70^{\\circ} + x$ 及 $\\angle QRS$！一步列出三角形內角和方程即可解出 $x$！",
          en: "Since $PQR$ is straight, the angles of $\\triangle PRS$ are $x$, $70^{\\circ} + x$, and $\\angle QRS$, setting up one clean equation for $x$!",
        },
        figureAction: {
          "zh-HK": "標亮大三角形 $\\triangle PRS$，將三隻內角代入 $180^{\\circ}$ 列方程求 $x$",
          en: "Highlight $\\triangle PRS$ and form the $180^{\\circ}$ angle-sum equation for $x$",
        },
        highlightId: "h-fwd-14q41-3",
        reasonChips: [
          {
            id: "rc-14q41-t3",
            label: { "zh-HK": "△PRS 內角和列方程", en: "∠ sum of △PRS equation" },
            highlightId: "h-fwd-14q41-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "14q41-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把 $\\angle QPS = x$ 放進大三角形 $\\triangle PRS$ 用內角和列方程",
          en: "Goal: put $\\angle QPS = x$ into $\\triangle PRS$ for an angle-sum equation",
        },
        questionPrompt: {
          "zh-HK": "目標角 $\\angle QPS$ 是大三角形 $\\triangle PRS$ 的左下角，只要知道哪兩隻角就能列出方程？",
          en: "Which two other angles of $\\triangle PRS$ do we need to solve for $\\angle QPS = x$?",
        },
        move: {
          "zh-HK": "需要右端角 $\\angle PRS$（支線 A）和頂角右半部 $\\angle RSQ$（支線 B，用 $x$ 表示），再配已知 $70^{\\circ}$ 用三角形內角和一舉解出 $x$！",
          en: "We need $\\angle PRS$ (Branch A) and $\\angle RSQ$ in terms of $x$ (Branch B); together with $70^{\\circ}$, $\\angle$ sum of $\\triangle PRS$ solves $x$!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\angle PRS$ 與 $\\angle RSQ$",
          en: "Find $\\angle PRS$ (A) and $\\angle RSQ$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "△PRS 內設 ∠QPS = x、已知 ∠PSQ = 70°、待求 ∠PRS 與 ∠RSQ", en: "In △PRS: let ∠QPS = x, given ∠PSQ = 70°, plus ∠PRS & ∠RSQ" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "Angle sum of △PRS (∠ sum of △)" },
          to: { "zh-HK": "以 x 列出方程求解 ∠QPS", en: "Equation in x to solve for ∠QPS" },
        },
        highlightId: "h-fwd-14q41-3",
        reasonChips: [
          {
            id: "rc-14q41-l0",
            label: { "zh-HK": "鎖定 △PRS 三角形內角和", en: "∠ sum of △PRS" },
            highlightId: "h-fwd-14q41-3",
          },
        ],
      },
      {
        id: "14q41-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由內心角平分線得 $\\angle PRS = 2\\angle IRQ$",
          en: "Branch A reaches givens: in-centre bisector gives $\\angle PRS = 2\\angle IRQ$",
        },
        questionPrompt: {
          "zh-HK": "$I$ 是 $\\triangle QRS$ 的內心，且 $\\angle IRQ = 12^{\\circ}$，那麼整個 $\\angle QRS$（即 $\\angle PRS$）與 $\\angle IRQ$ 有甚麼關係？",
          en: "Since $I$ is the in-centre of $\\triangle QRS$ and $\\angle IRQ = 12^{\\circ}$, how does $\\angle PRS$ relate to $\\angle IRQ$?",
        },
        move: {
          "zh-HK": "內心平分內角，所以 $RI$ 是 $\\angle QRS$ 的角平分線，直接得 $\\angle PRS = 2\\angle IRQ$（已知 $\\angle IRQ = 12^{\\circ}$）！",
          en: "As $RI$ bisects $\\angle QRS$, $\\angle PRS = 2\\angle IRQ$ (with given $\\angle IRQ = 12^{\\circ}$)!",
        },
        reasoning: {
          from: { "zh-HK": "I 為 △QRS 內心，已知 ∠IRQ = 12°", en: "In-centre I of △QRS & given ∠IRQ = 12°" },
          theorem: { "zh-HK": "內心角平分線性質 (in-centre angle bisector)", en: "In-centre lies on angle bisectors" },
          to: { "zh-HK": "∠PRS = ∠QRS = 2∠IRQ", en: "∠PRS = ∠QRS = 2∠IRQ" },
        },
        highlightId: "h-fwd-14q41-1",
        reasonChips: [
          {
            id: "rc-14q41-l1a",
            label: { "zh-HK": "角平分線 (∠PRS = 2∠IRQ)", en: "angle bisector (∠PRS = 2∠IRQ)" },
            highlightId: "h-fwd-14q41-1",
          },
        ],
      },
      {
        id: "14q41-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由交錯弓形的圓周角得 $\\angle RSQ = \\angle QPS = x$",
          en: "Branch B reaches givens: $\\angle$ in alt. segment gives $\\angle RSQ = x$",
        },
        questionPrompt: {
          "zh-HK": "$RS$ 是切線、$QS$ 是弦——切線與弦的夾角 $\\angle RSQ$ 與目標 $\\angle QPS = x$ 有甚麼關係？",
          en: "How does tangent-chord angle $\\angle RSQ$ relate to $\\angle QPS = x$?",
        },
        move: {
          "zh-HK": "由交錯弓形的圓周角知 $\\angle RSQ = \\angle QPS = x$，代入 $\\triangle PRS$ 內角和即可列出 $x + (70^{\\circ} + x) + \\angle PRS = 180^{\\circ}$ 求解 $x$！",
          en: "By $\\angle$ in alt. segment, $\\angle RSQ = x$, completing the equation $x + (70^{\\circ} + x) + \\angle PRS = 180^{\\circ}$ for $x$!",
        },
        reasoning: {
          from: { "zh-HK": "切線 RS、弦 QS 與圓周角 ∠QPS = x", en: "Tangent RS, chord QS & inscribed ∠QPS = x" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment)", en: "Angle in alternate segment (∠ in alt. segment)" },
          to: { "zh-HK": "∠RSQ = ∠QPS = x", en: "∠RSQ = ∠QPS = x" },
        },
        highlightId: "h-fwd-14q41-2",
        reasonChips: [
          {
            id: "rc-14q41-l1b",
            label: { "zh-HK": "交錯弓形的圓周角 (x)", en: "∠ in alt. segment (x)" },
            highlightId: "h-fwd-14q41-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由內心角平分線求出 $\\angle QRS = 24^{\\circ}$", en: "In-centre angle bisector gives $\\angle QRS = 24^{\\circ}$" },
        latex: "\\angle QRS = 2\\angle IRQ = 2 \\times 12^{\\circ} = 24^{\\circ} \\quad (I\\text{ 為內心，角平分線})",
        explanation: {
          "zh-HK": "$I$ 是 $\\triangle QRS$ 的內心，故 $RI$ 為 $\\angle QRS$ 的角平分線，得出 $\\angle QRS = 24^{\\circ}$。",
          en: "Since $I$ is the in-centre of $\\triangle QRS$, $RI$ bisects $\\angle QRS$, giving $24^{\\circ}$.",
        },
        highlightId: "h-fwd-14q41-1",
        reasonChips: [
          {
            id: "rc-14q41-f1",
            label: { "zh-HK": "角平分線 (∠QRS = 24°)", en: "angle bisector (24°)" },
            highlightId: "h-fwd-14q41-1",
            derivedOverlay: {
              angles: [
                { vertex: "R", arm1: "S", arm2: "Q", tone: "derived", label: "24°", radius: 34 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "設 $\\angle QPS = x$，由交錯弓形的圓周角得 $\\angle RSQ = x$", en: "Let $\\angle QPS = x$; $\\angle$ in alt. segment gives $\\angle RSQ = x$" },
        latex: "\\text{設 } \\angle QPS = x,\\quad \\angle RSQ = \\angle QPS = x \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "$RS$ 為圓在 $S$ 的切線，由交錯弓形的圓周角知切線與弦 $QS$ 夾角 $\\angle RSQ$ 等於 $\\angle QPS = x$。",
          en: "Since $RS$ is tangent at $S$, $\\angle$ in alt. segment gives $\\angle RSQ = \\angle QPS = x$.",
        },
        highlightId: "h-fwd-14q41-2",
        reasonChips: [
          {
            id: "rc-14q41-f2",
            label: { "zh-HK": "交錯弓形的圓周角 (∠RSQ = x)", en: "∠ in alt. segment (x)" },
            highlightId: "h-fwd-14q41-2",
            derivedOverlay: {
              angles: [
                { vertex: "S", arm1: "Q", arm2: "R", tone: "derived", label: "x", radius: 34 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在 $\\triangle PRS$ 用三角形內角和解出 $\\angle QPS = 43^{\\circ}$", en: "Angle sum of $\\triangle PRS$ solves $\\angle QPS = 43^{\\circ}$" },
        latex: [
          "x + (70^{\\circ} + x) + 24^{\\circ} = 180^{\\circ} \\quad (\\triangle\\text{內角和})",
          "2x = 86^{\\circ} \\implies x = 43^{\\circ} \\quad (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "在 $\\triangle PRS$ 中將三隻內角相加等於 $180^{\\circ}$，解得 $2x = 86^{\\circ}$，故 $\\angle QPS = 43^{\\circ}$（選 C）。",
          en: "By angle sum of $\\triangle PRS$, $2x + 94^{\\circ} = 180^{\\circ} \\implies x = 43^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-14q41-3",
        reasonChips: [
          {
            id: "rc-14q41-f3",
            label: { "zh-HK": "△PRS 內角和 (43°)", en: "∠ sum of △PRS (43°)" },
            highlightId: "h-fwd-14q41-3",
            derivedOverlay: {
              angles: [
                { vertex: "P", arm1: "S", arm2: "Q", tone: "target", label: "43°", radius: 32 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "DSE 乙部最愛把「內心（角平分線）」跟「交錯弓形的圓周角」混考：先乘 $2$ 還原內角，再設目標角為 $x$ 搬進切線旁，放進外圍大三角形一次解方程！",
      en: "Section B loves pairing in-centre (double the angle) with $\\angle$ in alt. segment (copy $x$ next to the tangent) and closing with one big-triangle angle sum!",
    },
    commonTrap: {
      "zh-HK": "忘記內心要乘 $2$（錯用 $12^{\\circ}$ 解出 $49^{\\circ}$），或錯把外角當成 $70^{\\circ} - 24^{\\circ}$ 而誤選 A（$24^{\\circ}$）或 B（$37^{\\circ}$）！",
      en: "Forgetting to double $12^{\\circ}$, or misreading $\\angle PSR$ as $70^{\\circ}$ alone!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "把 $\\angle QRS = 24^{\\circ}$ 直接當作答案。", en: "Stopped at $\\angle QRS = 24^{\\circ}$." },
        check: { "zh-HK": "還須解 $2x + 70^{\\circ} + 24^{\\circ} = 180^{\\circ}$ 得 $x = 43^{\\circ}$。", en: "$2x + 94^{\\circ} = 180^{\\circ} \\implies x = 43^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "錯算 $(180^{\\circ} - 70^{\\circ} - 36^{\\circ})/2 = 37^{\\circ}$。", en: "Arithmetic slip yielding $37^{\\circ}$." },
        check: { "zh-HK": "$\\angle QRS = 24^{\\circ}$，故 $2x = 180^{\\circ} - 94^{\\circ} = 86^{\\circ} \\implies x = 43^{\\circ}$。", en: "$2x = 86^{\\circ} \\implies x = 43^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$43^{\\circ}$。", en: "Correct: $43^{\\circ}$." },
        check: { "zh-HK": "驗算：$\\angle PQS = 180^{\\circ} - 70^{\\circ} - 43^{\\circ} = 67^{\\circ} = 24^{\\circ} + 43^{\\circ}$（$\\triangle QRS$ 外角），完全吻合！", en: "Check: $\\angle PQS = 67^{\\circ} = 24^{\\circ} + 43^{\\circ}$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "把 $86^{\\circ} - 24^{\\circ} = 62^{\\circ}$ 當作單一角。", en: "Subtracted $24^{\\circ}$ from $86^{\\circ}$ instead of halving." },
        check: { "zh-HK": "目標角是 $2x = 86^{\\circ}$ 的一半，即 $43^{\\circ}$。", en: "Halve $86^{\\circ}$ to get $43^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle QPS$", en: "Target: $\\angle QPS$" },
        angles: [{ vertex: "P", arm1: "S", arm2: "Q", tone: "target", label: "?", radius: 32 }],
      },
      "h-given-irq": {
        id: "h-given-irq",
        caption: { "zh-HK": "題幹直接資料：$\\angle IRQ = 12^{\\circ}$", en: "Direct stem data: $\\angle IRQ = 12^{\\circ}$" },
        angles: [{ vertex: "R", arm1: "I", arm2: "Q", tone: "primary", label: "12°", radius: 66, labelOffset: [-2, 4] }],
      },
      "h-given-psq": {
        id: "h-given-psq",
        caption: { "zh-HK": "題幹直接資料：$\\angle PSQ = 70^{\\circ}$", en: "Direct stem data: $\\angle PSQ = 70^{\\circ}$" },
        angles: [{ vertex: "S", arm1: "P", arm2: "Q", tone: "primary", label: "70°", radius: 26 }],
      },
      "h-fwd-14q41-1": {
        id: "h-fwd-14q41-1",
        caption: { "zh-HK": "內心角平分線：$\\angle QRS = 2 \\times 12^{\\circ} = 24^{\\circ}$", en: "In-centre angle bisector: $\\angle QRS = 24^{\\circ}$" },
        angles: [
          { vertex: "R", arm1: "S", arm2: "Q", tone: "derived", label: "24°", radius: 34 },
        ],
      },
      "h-fwd-14q41-2": {
        id: "h-fwd-14q41-2",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle RSQ = \\angle QPS = x$", en: "$\\angle$ in alt. segment: $\\angle RSQ = \\angle QPS = x$" },
        angles: [
          { vertex: "P", arm1: "S", arm2: "Q", tone: "secondary", label: "x", radius: 32 },
          { vertex: "S", arm1: "Q", arm2: "R", tone: "derived", label: "x", radius: 34 },
        ],
      },
      "h-fwd-14q41-3": {
        id: "h-fwd-14q41-3",
        caption: { "zh-HK": "$\\triangle PRS$ 內角和：$2x + 94^{\\circ} = 180^{\\circ} \\implies 43^{\\circ}$", en: "$\\angle$ sum of $\\triangle PRS$: $x = 43^{\\circ}$" },
        polygons: [{ points: ["P", "R", "S"], tone: "secondary" }],
        angles: [
          { vertex: "R", arm1: "S", arm2: "Q", tone: "secondary", label: "24°", radius: 34 },
          { vertex: "S", arm1: "Q", arm2: "R", tone: "secondary", label: "43°", radius: 34 },
          { vertex: "P", arm1: "S", arm2: "Q", tone: "target", label: "43°", radius: 32 },
        ],
      },
    },
  },
  {
    id: "dse-2014-p2-q20",
    questionId: "dse-2014-p2-q20",
    wave: 7,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 7 · 一條輔助弦連通半圓直角與同弓形圓周角（Section A）",
      en: "Wave 7 · One Aux Chord Links Semi-circle 90° & Same Segment (Section A)",
    },
    title: {
      "zh-HK": "2014 P2 Q20 · 連輔助弦 $AB$：半圓直角 $90^{\\circ}$ 減同弓形角 $28^{\\circ}$ 秒出 $62^{\\circ}$",
      en: "2014 P2 Q20 · Join Aux Chord $AB$: Semi-circle $90^{\\circ} - 28^{\\circ} = 62^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 半圓上的圓周角與同弓形內的圓周角",
      en: "cp-11 Basic Properties of Circles · Angle in Semi-circle & Same Segment",
    },
    summary: {
      "zh-HK":
        "這題堪稱「一線封神」的典範！看到「$AC$ 是直徑」且目標在頂點 $B$（$\\angle CBE$），立刻連起輔助弦 $AB$——這條紅線一口氣送來兩件神器：第一，直徑 $AC$ 對著圓周角 $\\angle ABC = 90^{\\circ}$（半圓上的圓周角）；第二，同對劣弧 $AE$ 的圓周角把 $\\angle ADE = 28^{\\circ}$ 直接搬成 $\\angle ABE = 28^{\\circ}$（同弓形內的圓周角）！兩角一減立刻得 $\\angle CBE = 90^{\\circ} - 28^{\\circ} = 62^{\\circ}$！",
      en: "One auxiliary chord solves it all! Seeing diameter $AC$ and target $\\angle CBE$ at vertex $B$, join chord $AB$: it instantly creates both $\\angle ABC = 90^{\\circ}$ ($\\angle$ in semi-circle) and $\\angle ABE = \\angle ADE = 28^{\\circ}$ ($\\angle$s in the same segment on arc $AE$). Subtracting gives $\\angle CBE = 90^{\\circ} - 28^{\\circ} = 62^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AC$ 為圓 $ABCDE$ 的直徑", en: "$AC$ is a diameter of the circle $ABCDE$" },
        translationId: "t-semi",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle ADE = 28^{\\circ}$", en: "$\\angle ADE = 28^{\\circ}$" },
        translationId: "t-same-seg",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle CBE =$", en: "$\\angle CBE =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-14-diam",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "直徑", en: "Diameter" },
        stemFact: { "zh-HK": "$AC$ 是直徑", en: "$AC$ is a diameter" },
        markNote: {
          "zh-HK": "沿弦 $AC$ 標上「直徑」，提醒半圓直角 $90^{\\circ}$",
          en: "Tag chord $AC$ as diameter",
        },
        highlightId: "h-given-diam",
        persistentOverlay: {
          segments: [
            { a: "A", b: "C", tone: "primary", strokeHidden: true, label: "直徑", labelOffset: [-26, 2] },
          ],
        },
      },
      {
        id: "dm-q20-14-ade",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle ADE = 28^{\\circ}$", en: "$\\angle ADE = 28^{\\circ}$" },
        markNote: {
          "zh-HK": "在底部頂點 $D$ 上方標出 $\\angle ADE = 28^{\\circ}$",
          en: "Mark $\\angle ADE = 28^{\\circ}$ at vertex $D$",
        },
        highlightId: "h-given-ade",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "A", arm2: "E", tone: "primary", label: "28°", radius: 60 },
          ],
        },
      },
      {
        id: "dm-q20-14-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle CBE$", en: "Find $\\angle CBE$" },
        markNote: {
          "zh-HK": "在左上頂點 $B$ 標上紅色「?」",
          en: "Mark target $\\angle CBE$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "C", arm2: "E", tone: "target", label: "?", radius: 26 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-semi",
        cue: {
          "zh-HK": "看到直徑 $AC$ 配圓周點 $B$：連輔助弦 $AB$ 立刻召喚半圓直角 $\\angle ABC = 90^{\\circ}$",
          en: "Diameter $AC$ + vertex $B$: join chord $AB$ to get $\\angle ABC = 90^{\\circ}$",
        },
        translation: {
          "zh-HK": "圖中已有 $BC$ 和直徑 $AC$，只差補上弦 $AB$ 就湊成半圓直角 $\\triangle ABC$！由半圓上的圓周角立即得 $\\angle ABC = 90^{\\circ}$！",
          en: "With $BC$ and diameter $AC$ already drawn, joining $AB$ immediately unlocks $\\angle ABC = 90^{\\circ}$ ($\\angle$ in semi-circle)!",
        },
        figureAction: {
          "zh-HK": "虛線預覽輔助弦 $AB$，在頂點 $B$ 標出 $90^{\\circ}$",
          en: "Preview chord $AB$ and mark right angle $\\angle ABC = 90^{\\circ}$",
        },
        highlightId: "h-t-semi",
        reasonChips: [
          {
            id: "rc-14q20-t1",
            label: { "zh-HK": "半圓上的圓周角 (∠ABC = 90°)", en: "∠ in semi-circle (90°)" },
            highlightId: "h-t-semi",
          },
        ],
      },
      {
        id: "t-same-seg",
        cue: {
          "zh-HK": "同弧 $AE$ 搬角：$\\angle ABE = \\angle ADE = 28^{\\circ}$（同弓形內的圓周角）",
          en: "Same arc $AE$: $\\angle ABE = \\angle ADE = 28^{\\circ}$ ($\\angle$s in the same segment)",
        },
        translation: {
          "zh-HK": "連出 $AB$ 後，你會驚喜發現 $\\angle ABE$ 和已知的 $\\angle ADE = 28^{\\circ}$ 剛好站在同一段劣弧 $AE$ 上！由同弓形內的圓周角立得 $\\angle ABE = \\angle ADE$，再從整隻 $\\angle ABC$ 減去即可求出 $\\angle CBE$！",
          en: "Joining $AB$ also puts $\\angle ABE$ on the same arc $AE$ as $\\angle ADE = 28^{\\circ}$ ($\\angle$s in the same segment), so $\\angle ABE = \\angle ADE$, and subtracting from $\\angle ABC$ yields $\\angle CBE$!",
        },
        figureAction: {
          "zh-HK": "把底部的 $28^{\\circ}$ 沿同弧 $AE$ 搬到頂點 $B$ 上側",
          en: "Carry $28^{\\circ}$ from $D$ to $\\angle ABE$ via arc $AE$",
        },
        highlightId: "h-t-same-seg",
        reasonChips: [
          {
            id: "rc-14q20-t2",
            label: { "zh-HK": "同弓形內的圓周角 (28°)", en: "∠s in the same segment (28°)" },
            highlightId: "h-t-same-seg",
          },
        ],
        proofReasons: [
          { id: "same-segment", zh: "同弓形內的圓周角", en: "∠s in the same segment" },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "14q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連輔助弦 $AB$，將 $\\angle CBE$ 寫成 $\\angle ABC - \\angle ABE$",
          en: "Goal: join aux chord $AB$ so $\\angle CBE = \\angle ABC - \\angle ABE$",
        },
        questionPrompt: {
          "zh-HK": "已知條件在 $D$ 點（$28^{\\circ}$）和直徑 $AC$，怎樣添一條線就能同時連到目標角頂點 $B$？",
          en: "Which single auxiliary chord connects diameter endpoint $A$ to target vertex $B$?",
        },
        move: {
          "zh-HK": "連輔助弦 $AB$！目標 $\\angle CBE$ 立刻拆成整隻 $\\angle ABC$（支線 A）減去上半部 $\\angle ABE$（支線 B），兩支都能直接接通已知！",
          en: "Join chord $AB$! Target $\\angle CBE$ splits cleanly into full $\\angle ABC$ (Branch A) minus upper slice $\\angle ABE$ (Branch B), both linking directly to the givens!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\angle ABC$ 與 $\\angle ABE$",
          en: "Find $\\angle ABC$ (A) and $\\angle ABE$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 AB 分割出的 ∠ABC 與 ∠ABE", en: "Auxiliary chord AB splitting ∠ABC into ∠ABE and ∠CBE" },
          theorem: { "zh-HK": "角度差關係 (∠CBE = ∠ABC − ∠ABE)", en: "Angle subtraction (∠CBE = ∠ABC − ∠ABE)" },
          to: { "zh-HK": "目標角 ∠CBE", en: "Target angle ∠CBE" },
        },
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "B", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-14q20-3",
        reasonChips: [
          {
            id: "rc-14q20-l0",
            label: { "zh-HK": "連弦 AB：∠CBE = ∠ABC − ∠ABE", en: "Join AB: ∠ABC − ∠ABE" },
            highlightId: "h-fwd-14q20-3",
          },
        ],
      },
      {
        id: "14q20-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由直徑 $AC$ 得半圓直角 $\\angle ABC = 90^{\\circ}$",
          en: "Branch A reaches givens: diameter $AC \\implies \\angle ABC = 90^{\\circ}$",
        },
        questionPrompt: {
          "zh-HK": "$AC$ 是直徑、$B$ 在圓上，由半圓上的圓周角立即得出 $\\angle ABC$ 是多少度？",
          en: "With diameter $AC$ and $B$ on the circle, what is $\\angle ABC$?",
        },
        move: {
          "zh-HK": "由半圓上的圓周角直接得 $\\angle ABC = 90^{\\circ}$！",
          en: "By $\\angle$ in semi-circle, $\\angle ABC = 90^{\\circ}$!",
        },
        reasoning: {
          from: { "zh-HK": "直徑 AC 與圓周點 B（已連弦 AB）", en: "Diameter AC & point B on circle (chord AB joined)" },
          theorem: { "zh-HK": "半圓上的圓周角 (∠ in semi-circle)", en: "Angle in semi-circle (∠ in semi-circle)" },
          to: { "zh-HK": "∠ABC = 90°", en: "∠ABC = 90°" },
        },
        highlightId: "h-fwd-14q20-1",
        reasonChips: [
          {
            id: "rc-14q20-l1a",
            label: { "zh-HK": "半圓上的圓周角 (90°)", en: "∠ in semi-circle (90°)" },
            highlightId: "h-fwd-14q20-1",
          },
        ],
      },
      {
        id: "14q20-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由同弓形內的圓周角得 $\\angle ABE = \\angle ADE = 28^{\\circ}$",
          en: "Branch B reaches givens: $\\angle$s in the same segment give $\\angle ABE = 28^{\\circ}$",
        },
        questionPrompt: {
          "zh-HK": "$\\angle ABE$ 與已知的 $\\angle ADE = 28^{\\circ}$ 同對哪一段弧？如何與 $\\angle ABC = 90^{\\circ}$ 結合求 $\\angle CBE$？",
          en: "Which arc do $\\angle ABE$ and $\\angle ADE = 28^{\\circ}$ share, and how do we combine it with $\\angle ABC = 90^{\\circ}$?",
        },
        move: {
          "zh-HK": "同對劣弧 $AE$，由同弓形內的圓周角得 $\\angle ABE = \\angle ADE = 28^{\\circ}$，最後由 $\\angle CBE = \\angle ABC - \\angle ABE$ 即可算出答案！",
          en: "Standing on arc $AE$, $\\angle$s in the same segment give $\\angle ABE = \\angle ADE = 28^{\\circ}$, so $\\angle CBE = \\angle ABC - \\angle ABE$ completes the chain!",
        },
        reasoning: {
          from: { "zh-HK": "同對劣弧 AE 的圓周角 ∠ADE = 28°", en: "Inscribed ∠ADE = 28° on minor arc AE" },
          theorem: { "zh-HK": "同弓形內的圓周角 (∠s in the same segment)", en: "Angles in the same segment (∠s in the same segment)" },
          to: { "zh-HK": "∠ABE = ∠ADE = 28°", en: "∠ABE = ∠ADE = 28°" },
        },
        highlightId: "h-fwd-14q20-2",
        reasonChips: [
          {
            id: "rc-14q20-l1b",
            label: { "zh-HK": "同弓形內的圓周角 (28°)", en: "∠s in the same segment (28°)" },
            highlightId: "h-fwd-14q20-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助弦 $AB$，由半圓上的圓周角得 $\\angle ABC = 90^{\\circ}$", en: "Join chord $AB$: angle in semi-circle gives $\\angle ABC = 90^{\\circ}$" },
        latex: "\\angle ABC = 90^{\\circ} \\quad (\\text{半圓上的圓周角})",
        explanation: {
          "zh-HK": "連接輔助弦 $AB$。由於 $AC$ 是圓的直徑，半圓上的圓周角立即給出 $\\angle ABC = 90^{\\circ}$。",
          en: "Join $AB$. Since $AC$ is a diameter, $\\angle$ in semi-circle gives $\\angle ABC = 90^{\\circ}$.",
        },
        highlightId: "h-fwd-14q20-1",
        reasonChips: [
          {
            id: "rc-14q20-f1",
            label: { "zh-HK": "半圓上的圓周角 (∠ABC = 90°)", en: "∠ in semi-circle (90°)" },
            highlightId: "h-fwd-14q20-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由同弓形內的圓周角得 $\\angle ABE = 28^{\\circ}$", en: "Angles in the same segment give $\\angle ABE = 28^{\\circ}$" },
        latex: "\\angle ABE = \\angle ADE = 28^{\\circ} \\quad (\\text{同弓形內的圓周角})",
        explanation: {
          "zh-HK": "$\\angle ABE$ 與 $\\angle ADE$ 同對劣弧 $AE$，由同弓形內的圓周角立得 $\\angle ABE = 28^{\\circ}$。",
          en: "Standing on arc $AE$, $\\angle$s in the same segment give $\\angle ABE = \\angle ADE = 28^{\\circ}$.",
        },
        highlightId: "h-fwd-14q20-2",
        reasonChips: [
          {
            id: "rc-14q20-f2",
            label: { "zh-HK": "同弓形內的圓周角 (∠ABE = 28°)", en: "∠s in the same segment (28°)" },
            highlightId: "h-fwd-14q20-2",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "E", tone: "derived", label: "28°", radius: 60 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "相減得出 $\\angle CBE = 62^{\\circ}$", en: "Subtract to conclude $\\angle CBE = 62^{\\circ}$" },
        latex: "\\angle CBE = \\angle ABC - \\angle ABE = 90^{\\circ} - 28^{\\circ} = 62^{\\circ} \\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "由直角 $\\angle ABC = 90^{\\circ}$ 減去 $\\angle ABE = 28^{\\circ}$，直接得出 $\\angle CBE = 62^{\\circ}$（選 B）。",
          en: "Subtracting $28^{\\circ}$ from $90^{\\circ}$ yields $\\angle CBE = 62^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-14q20-3",
        reasonChips: [
          {
            id: "rc-14q20-f3",
            label: { "zh-HK": "90° − 28° = 62°", en: "90° − 28° = 62°" },
            highlightId: "h-fwd-14q20-3",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "C", arm2: "E", tone: "target", label: "62°", radius: 26 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "「見直徑就想連出半圓直角」是圓幾何第一反射動作！補上輔助弦 $AB$ 後，半圓直角與同弓形圓周角同時浮現，三行完題。",
      en: "Always complete a right triangle on a diameter: adding $AB$ unlocks both $90^{\\circ}$ and same-segment $28^{\\circ}$ in one stroke!",
    },
    commonTrap: {
      "zh-HK": "把 $28^{\\circ}$ 乘以 $2$ 當成圓心角（選 A $56^{\\circ}$），或錯用 $180^{\\circ} - 28^{\\circ}$ 減半（選 D $76^{\\circ}$）！",
      en: "Doubling $28^{\\circ}$ to $56^{\\circ}$ (Option A), or taking $(180^{\\circ} - 28^{\\circ})/2 = 76^{\\circ}$ (Option D)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "把 $28^{\\circ}$ 乘以 $2$ 得 $56^{\\circ}$。", en: "Doubled $28^{\\circ}$ to $56^{\\circ}$." },
        check: { "zh-HK": "$\\angle CBE = 90^{\\circ} - 28^{\\circ} = 62^{\\circ}$。", en: "$90^{\\circ} - 28^{\\circ} = 62^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$62^{\\circ}$。", en: "Correct: $62^{\\circ}$." },
        check: { "zh-HK": "另一驗算法：連 $CE$ 得 $\\angle AEC = 90^{\\circ}$ 與 $\\angle ACE = 28^{\\circ}$，再由圓內接四邊形 $ABCE$ 亦可驗得 $62^{\\circ}$！", en: "Check via $CE$: $\\angle ACE = 28^{\\circ} \\implies \\angle CBE = 62^{\\circ}$!" },
      },
      {
        choice: "C",
        why: { "zh-HK": "錯用 $100^{\\circ} - 28^{\\circ} = 72^{\\circ}$。", en: "Subtracted from $100^{\\circ}$ instead of $90^{\\circ}$." },
        check: { "zh-HK": "半圓上的圓周角是 $90^{\\circ}$，故 $90^{\\circ} - 28^{\\circ} = 62^{\\circ}$。", en: "$90^{\\circ} - 28^{\\circ} = 62^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤當等腰三角形算 $(180^{\\circ} - 28^{\\circ})/2 = 76^{\\circ}$。", en: "Assumed an isosceles triangle ($76^{\\circ}$)." },
        check: { "zh-HK": "題目沒給等弦，只靠直徑直角得 $90^{\\circ} - 28^{\\circ} = 62^{\\circ}$。", en: "Use diameter $90^{\\circ} - 28^{\\circ} = 62^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle CBE$", en: "Target: $\\angle CBE$" },
        angles: [{ vertex: "B", arm1: "C", arm2: "E", tone: "target", label: "?", radius: 26 }],
      },
      "h-given-diam": {
        id: "h-given-diam",
        caption: { "zh-HK": "題幹直接資料：直徑 $AC$", en: "Direct stem data: diameter $AC$" },
        segments: [{ a: "A", b: "C", tone: "primary", label: "直徑", labelOffset: [-26, 2] }],
      },
      "h-given-ade": {
        id: "h-given-ade",
        caption: { "zh-HK": "題幹直接資料：$\\angle ADE = 28^{\\circ}$", en: "Direct stem data: $\\angle ADE = 28^{\\circ}$" },
        angles: [{ vertex: "D", arm1: "A", arm2: "E", tone: "primary", label: "28°", radius: 60 }],
      },
      "h-t-semi": {
        id: "h-t-semi",
        caption: { "zh-HK": "預覽輔助弦 $AB$：半圓上的圓周角 $\\angle ABC = 90^{\\circ}$", en: "Preview chord $AB$: $\\angle ABC = 90^{\\circ}$" },
        segments: [{ a: "A", b: "B", tone: "secondary", dashed: true }],
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 }],
      },
      "h-t-same-seg": {
        id: "h-t-same-seg",
        caption: { "zh-HK": "預覽輔助弦 $AB$：同弓形內的圓周角（劣弧 $AE$）得 $\\angle ABE = \\angle ADE = 28^{\\circ}$", en: "Preview chord $AB$: $\\angle$s in the same segment give $\\angle ABE = 28^{\\circ}$" },
        segments: [{ a: "A", b: "B", tone: "secondary", dashed: true }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", label: "28°", radius: 60 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "derived", label: "28°", radius: 60 },
        ],
      },
      "h-fwd-14q20-1": {
        id: "h-fwd-14q20-1",
        caption: { "zh-HK": "半圓上的圓周角：$\\angle ABC = 90^{\\circ}$", en: "$\\angle$ in semi-circle: $\\angle ABC = 90^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 }],
      },
      "h-fwd-14q20-2": {
        id: "h-fwd-14q20-2",
        caption: { "zh-HK": "同弓形內的圓周角（劣弧 $AE$）：$\\angle ABE = \\angle ADE = 28^{\\circ}$", en: "$\\angle$s in the same segment: $\\angle ABE = 28^{\\circ}$" },
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", label: "28°", radius: 60 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "derived", label: "28°", radius: 60 },
        ],
      },
      "h-fwd-14q20-3": {
        id: "h-fwd-14q20-3",
        caption: { "zh-HK": "相減得 $\\angle CBE = 90^{\\circ} - 28^{\\circ} = 62^{\\circ}$", en: "$\\angle CBE = 90^{\\circ} - 28^{\\circ} = 62^{\\circ}$" },
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14 },
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", label: "28°", radius: 60 },
          { vertex: "B", arm1: "C", arm2: "E", tone: "target", label: "62°", radius: 26 },
        ],
      },
    },
  },
  {
    id: "dse-2014-p2-q17",
    questionId: "dse-2014-p2-q17",
    wave: 7,
    topicIds: ["jr-22", "jr-18"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 7 · 平行線拉點等積＋同高面積比（Section A）",
      en: "Wave 7 · Parallel-Line Equal Area + Equal-Height Ratio (Section A)",
    },
    title: {
      "zh-HK": "2014 P2 Q17 · 連輔助線 $BE$：平行線等積搬出 $6$，再沿 $AC$ 同高比 $3:2$ 推出 $33\\,\\mathrm{cm}^{2}$",
      en: "2014 P2 Q17 · Join $BE$: Parallel Equal Area ($6$) + $3:2$ Ratio $\\implies 33\\,\\mathrm{cm}^{2}$",
    },
    topicTag: {
      "zh-HK": "jr-22 / jr-18 面積比 · 平行線同底等高與同高三角形面積比",
      en: "jr-22 / jr-18 Area Ratios · Parallel Equal Area & Equal Heights",
    },
    summary: {
      "zh-HK":
        "這題不用設任何未知數或高 $h$！只要連一條輔助線 $BE$ 把梯形 $ABDE$ 切成兩塊三角形：第一，因為 $AE \\parallel BD$，把 $\\triangle ABD$ 沿平行線把頂點 $A$ 滑到 $E$（同底 $BD$ 等高）得 $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$，而 $\\triangle ABD$ 與 $\\triangle BCD$ 同高且底邊比 $AB:BC = 3:2$，故立刻算出 $\\mathrm{Area}(\\triangle BDE) = 4 \\times \\frac{3}{2} = 6\\,\\mathrm{cm}^{2}$！第二，湊齊 $\\triangle BCE = 4 + 8 + 6 = 18\\,\\mathrm{cm}^{2}$；第三，沿底邊 $ABC$ 再用同高面積比 $3:2$ 得 $\\mathrm{Area}(\\triangle ABE) = 18 \\times \\frac{3}{2} = 27\\,\\mathrm{cm}^{2}$，最後相加 $27 + 6 = 33\\,\\mathrm{cm}^{2}$！",
      en: "No algebra needed! Join one auxiliary segment $BE$: first, $AB:BC = 3:2$ gives $\\mathrm{Area}(\\triangle ABD) = 4 \\times \\frac{3}{2} = 6\\,\\mathrm{cm}^{2}$, and since $AE \\parallel BD$, equal base $BD$ and equal height give $\\mathrm{Area}(\\triangle BDE) = 6\\,\\mathrm{cm}^{2}$. Adding inside $\\triangle BCE$ gives $4 + 8 + 6 = 18\\,\\mathrm{cm}^{2}$. By equal heights along $AC$ ($3:2$), $\\mathrm{Area}(\\triangle ABE) = 27\\,\\mathrm{cm}^{2}$, so $\\mathrm{Area}(ABDE) = 27 + 6 = 33\\,\\mathrm{cm}^{2}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$B$ 為 $AC$ 上的一點使得 $AB:BC = 3:2$", en: "$B$ is a point lying on $AC$ such that $AB:BC = 3:2$" },
        translationId: "t-base-ratio",
      },
      { text: { "zh-HK": "。已知 ", en: ". It is given that " } },
      {
        text: { "zh-HK": "$AE \\parallel BD$", en: "$AE \\parallel BD$" },
        translationId: "t-parallel-slide",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\triangle BCD$ 的面積及 $\\triangle CDE$ 的面積分別為 $4\\,\\mathrm{cm}^{2}$ 及 $8\\,\\mathrm{cm}^{2}$", en: "the area of $\\triangle BCD$ and the area of $\\triangle CDE$ are $4\\,\\mathrm{cm}^{2}$ and $8\\,\\mathrm{cm}^{2}$ respectively" },
        translationId: "t-sum-bce",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "梯形 $ABDE$ 的面積是", en: "the area of the trapezium $ABDE$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q17-14-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "線段比", en: "Segment ratio" },
        stemFact: { "zh-HK": "$AB : BC = 3 : 2$", en: "$AB : BC = 3 : 2$" },
        markNote: {
          "zh-HK": "沿底邊 $AB$ 及 $BC$ 標上比例 $3$ 及 $2$",
          en: "Mark ratio $3$ and $2$ along $AB$ and $BC$",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, 18] },
            { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "2", labelOffset: [0, 18] },
          ],
        },
      },
      {
        id: "dm-q17-14-par",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行線", en: "Parallel sides" },
        stemFact: { "zh-HK": "$AE \\parallel BD$", en: "$AE \\parallel BD$" },
        markNote: {
          "zh-HK": "在平行線 $AE$ 與 $BD$ 標上單箭頭",
          en: "Mark parallel chevrons on $AE$ and $BD$",
        },
        highlightId: "h-given-par",
        persistentOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.45 },
            { a: "B", b: "D", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.5 },
          ],
        },
      },
      {
        id: "dm-q17-14-areas",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given areas" },
        stemFact: { "zh-HK": "$\\triangle BCD = 4$，$\\triangle CDE = 8$", en: "$\\triangle BCD = 4$, $\\triangle CDE = 8$" },
        markNote: {
          "zh-HK": "在 $\\triangle BCD$ 與 $\\triangle CDE$ 標上藍色面積 $4$ 與 $8$",
          en: "Mark known areas $4$ and $8$",
        },
        highlightId: "h-given-areas",
        persistentOverlay: {
          polygons: [
            { points: ["B", "C", "D"], tone: "primary", strokeHidden: true, label: "4", labelOffset: [0, 4] },
            { points: ["C", "D", "E"], tone: "primary", strokeHidden: true, label: "8", labelOffset: [-6, 0] },
          ],
        },
      },
      {
        id: "dm-q17-14-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target area" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(ABDE)$", en: "Find $\\mathrm{Area}(ABDE)$" },
        markNote: {
          "zh-HK": "標亮目標梯形 $ABDE$ 並標上紅色「?」",
          en: "Highlight target trapezium $ABDE$ with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "D", "E"], tone: "target", strokeHidden: true, label: "?", labelOffset: [-26, 36] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-parallel-slide",
        cue: {
          "zh-HK": "平行線 $AE \\parallel BD$ 觸發「同底等高」：$\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$",
          en: "Parallel $AE \\parallel BD$ gives equal area: $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$",
        },
        translation: {
          "zh-HK": "連出輔助線 $BE$！因為 $\\triangle BDE$ 與 $\\triangle ABD$ 共底 $BD$ 且夾在平行線 $AE \\parallel BD$ 之間，兩者面積完全相等！而 $\\triangle ABD$ 與已知 $\\triangle BCD$（$4\\,\\mathrm{cm}^{2}$）同高且底邊比 $AB:BC = 3:2$，故可直接按比例求出 $\\mathrm{Area}(\\triangle BDE)$！",
          en: "Join $BE$! Sharing base $BD$ between $AE \\parallel BD$, $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$. Since $\\triangle ABD$ and given $\\triangle BCD$ ($4\\,\\mathrm{cm}^{2}$) share the height from $D$ with base ratio $AB:BC = 3:2$, $\\mathrm{Area}(\\triangle BDE)$ follows directly!",
        },
        figureAction: {
          "zh-HK": "預覽 $BE$，把 $\\triangle ABD$ 的面積等積搬進狹長三角形 $\\triangle BDE$",
          en: "Preview $BE$ and transfer $\\mathrm{Area}(\\triangle ABD)$ onto $\\triangle BDE$",
        },
        highlightId: "h-t-bde",
        reasonChips: [
          {
            id: "rc-14q17-t1",
            label: { "zh-HK": "同高面積比＋平行線等積 (△BDE = △ABD)", en: "equal heights + // area (△BDE = △ABD)" },
            highlightId: "h-t-bde",
          },
        ],
      },
      {
        id: "t-sum-bce",
        cue: {
          "zh-HK": "三塊拼出大塊 $\\triangle BCE = \\triangle BCD + \\triangle CDE + \\triangle BDE$",
          en: "Combine three pieces to form $\\triangle BCE = \\triangle BCD + \\triangle CDE + \\triangle BDE$",
        },
        translation: {
          "zh-HK": "連了 $BE$ 之後，$\\triangle BCE$ 剛好被無縫分成三塊三角形：已知的 $\\triangle BCD$（$4\\,\\mathrm{cm}^{2}$）、$\\triangle CDE$（$8\\,\\mathrm{cm}^{2}$）和剛連通的 $\\triangle BDE$，相加即得整塊 $\\triangle BCE$ 的面積！",
          en: "With $BE$ drawn, $\\triangle BCE$ splits cleanly into given $\\triangle BCD$ ($4$), $\\triangle CDE$ ($8$), and $\\triangle BDE$, summing directly to $\\mathrm{Area}(\\triangle BCE)$!",
        },
        figureAction: {
          "zh-HK": "標亮整塊右側三角形 $\\triangle BCE$，由三小塊相加得出",
          en: "Highlight right triangle $\\triangle BCE$ as the sum of its three parts",
        },
        highlightId: "h-fwd-14q17-2",
        reasonChips: [
          {
            id: "rc-14q17-t2",
            label: { "zh-HK": "三塊合併求 △BCE", en: "Sum 3 pieces for △BCE" },
            highlightId: "h-fwd-14q17-2",
          },
        ],
      },
      {
        id: "t-base-ratio",
        cue: {
          "zh-HK": "沿底邊 $AC$ 再用一次 $AB:BC = 3:2$ 同高面積比，由 $\\triangle BCE$ 推出 $\\triangle ABE$",
          en: "Apply $AB:BC = 3:2$ equal-height ratio along $AC$ to link $\\triangle BCE$ to $\\triangle ABE$",
        },
        translation: {
          "zh-HK": "$\\triangle ABE$ 與 $\\triangle BCE$ 共頂點 $E$、底邊在同一直線 $AC$ 上，由同高三角形面積比等於底邊比 $AB:BC = 3:2$，即可由 $\\triangle BCE$ 算出 $\\triangle ABE$，再加上 $\\triangle BDE$ 就得梯形 $ABDE$ 面積！",
          en: "$\\triangle ABE$ and $\\triangle BCE$ share vertex $E$ along $AC$ ($3:2$), so equal heights determine $\\mathrm{Area}(\\triangle ABE)$ from $\\mathrm{Area}(\\triangle BCE)$; adding $\\mathrm{Area}(\\triangle BDE)$ yields $\\mathrm{Area}(ABDE)$!",
        },
        figureAction: {
          "zh-HK": "沿 $AC$ 按 $3:2$ 推出 $\\triangle ABE$，再與 $\\triangle BDE$ 拼合梯形 $ABDE$",
          en: "Scale $\\triangle BCE$ by $3:2$ to $\\triangle ABE$, then combine with $\\triangle BDE$",
        },
        highlightId: "h-fwd-14q17-3",
        reasonChips: [
          {
            id: "rc-14q17-t3",
            label: { "zh-HK": "同高三角形面積比 (3:2)", en: "equal heights (3:2)" },
            highlightId: "h-fwd-14q17-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "14q17-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連輔助線 $BE$，把梯形 $ABDE$ 拆成 $\\triangle ABE + \\triangle BDE$",
          en: "Goal: join aux line $BE$ to split trapezium $ABDE$ into $\\triangle ABE + \\triangle BDE$",
        },
        questionPrompt: {
          "zh-HK": "把梯形 $ABDE$ 沿哪條對角線切開，就能把已知的 $4$ 和 $8$ 拼進大三角形並用上 $AB:BC = 3:2$？",
          en: "Which diagonal splits $ABDE$ so we can combine $4$ and $8$ and use $AB:BC = 3:2$?",
        },
        move: {
          "zh-HK": "連輔助線 $BE$！先把梯形拆成 $\\mathrm{Area}(\\triangle ABE) + \\mathrm{Area}(\\triangle BDE)$，再沿 $\\triangle ABE \\to \\triangle BCE \\to \\triangle BDE$ 一條鏈追下去，全都能用 $3:2$ 接通！",
          en: "Join $BE$! Splitting $ABDE$ into $\\mathrm{Area}(\\triangle ABE) + \\mathrm{Area}(\\triangle BDE)$, we chain $\\triangle ABE \\to \\triangle BCE \\to \\triangle BDE$ cleanly via the $3:2$ ratio!",
        },
        needsLabel: {
          "zh-HK": "先求 $\\triangle BDE$，再由 $\\triangle BCE$ 推 $\\triangle ABE$",
          en: "Find $\\triangle BDE$, then $\\triangle BCE \\to \\triangle ABE$",
        },
        reasoning: {
          from: { "zh-HK": "連輔助線 BE 分割出的 △ABE 與 △BDE", en: "Auxiliary diagonal BE splitting ABDE into △ABE & △BDE" },
          theorem: { "zh-HK": "圖形面積分割相加 (area partition)", en: "Area addition by diagonal partition" },
          to: { "zh-HK": "目標梯形面積 Area(ABDE) = △ABE + △BDE", en: "Target Area(ABDE) = Area(△ABE) + Area(△BDE)" },
        },
        unlockAuxOps: [
          { op: "addSegment", a: "B", b: "E", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-14q17-4",
        reasonChips: [
          {
            id: "rc-14q17-l0",
            label: { "zh-HK": "連輔助線 BE 拆梯形", en: "Join BE to split ABDE" },
            highlightId: "h-fwd-14q17-4",
          },
        ],
      },
      {
        id: "14q17-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "用 $AB:BC = 3:2$ 同高面積比把 $\\triangle ABE$ 轉成先算 $\\triangle BCE = \\triangle BCD + \\triangle CDE + \\triangle BDE$",
          en: "Use $AB:BC = 3:2$ equal-height ratio: $\\triangle ABE = \\frac{3}{2}\\triangle BCE$, where $\\triangle BCE = \\triangle BCD + \\triangle CDE + \\triangle BDE$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle ABE$ 與 $\\triangle BCE$ 共頂點 $E$、底邊比 $3:2$，還缺哪一塊小三角形就能算出 $\\triangle BCE$？",
          en: "Which single missing triangle completes $\\triangle BCE = \\triangle BCD + \\triangle CDE + ?$?",
        },
        move: {
          "zh-HK": "因 $\\triangle BCE = \\triangle BCD + \\triangle CDE + \\triangle BDE$，整題的瓶頸只剩下 $\\triangle BDE$ 這一塊！只要算出 $\\mathrm{Area}(\\triangle BDE)$，就能立刻推出 $\\triangle BCE$ 和 $\\triangle ABE$！",
          en: "Since $\\triangle BCE = \\triangle BCD + \\triangle CDE + \\triangle BDE$, everything hinges on $\\mathrm{Area}(\\triangle BDE)$! Once we have it, $\\triangle BCE$ and $\\triangle ABE$ follow immediately!",
        },
        needsLabel: {
          "zh-HK": "用平行線 $AE \\parallel BD$ 搬面積求 $\\triangle BDE$",
          en: "Use $AE \\parallel BD$ to find $\\triangle BDE$",
        },
        reasoning: {
          from: { "zh-HK": "共頂點 E、底邊比 AB : BC = 3 : 2，且 △BCE = △BCD + △CDE + △BDE", en: "Common vertex E, AB : BC = 3 : 2 & △BCE = △BCD + △CDE + △BDE" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, ratio of bases)", en: "Triangles with equal heights (ratio of bases)" },
          to: { "zh-HK": "由 △BDE 推出 △BCE，再按 3 : 2 推出 △ABE", en: "△BDE determines △BCE, scaling 3 : 2 to △ABE" },
        },
        highlightId: "h-fwd-14q17-2",
        reasonChips: [
          {
            id: "rc-14q17-l1",
            label: { "zh-HK": "同高三角形面積比 (3:2)", en: "equal heights (3:2)" },
            highlightId: "h-fwd-14q17-2",
          },
        ],
      },
      {
        id: "14q17-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：$AE \\parallel BD \\implies \\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD) = \\frac{3}{2}\\mathrm{Area}(\\triangle BCD)$",
          en: "Reaches givens: $AE \\parallel BD \\implies \\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD) = \\frac{3}{2}\\mathrm{Area}(\\triangle BCD)$",
        },
        questionPrompt: {
          "zh-HK": "平行線 $AE \\parallel BD$ 讓 $\\triangle BDE$ 等於哪個以 $AB$ 為底的三角形？它與 $\\triangle BCD = 4$ 的面積比是多少？",
          en: "Which triangle on base $AB$ has the same area as $\\triangle BDE$ via $AE \\parallel BD$?",
        },
        move: {
          "zh-HK": "共底 $BD$ 夾於平行線 $AE \\parallel BD$，故 $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$！又 $\\triangle ABD$ 與已知 $\\triangle BCD$（$4\\,\\mathrm{cm}^{2}$）同高且底邊比 $3:2$，全鏈至此接通已知！",
          en: "Sharing base $BD$ between $AE \\parallel BD$, $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$, which scales $3:2$ from given $\\mathrm{Area}(\\triangle BCD) = 4\\,\\mathrm{cm}^{2}$!",
        },
        reasoning: {
          from: { "zh-HK": "AE // BD、AB : BC = 3 : 2 及已知 Area(△BCD) = 4 cm²", en: "AE // BD, AB : BC = 3 : 2 & given Area(△BCD) = 4 cm²" },
          theorem: { "zh-HK": "同高三角形面積比 + 平行線同底等高 (equal heights + same base & height)", en: "Equal-height ratio + same base between parallel lines" },
          to: { "zh-HK": "Area(△BDE) = Area(△ABD)", en: "Area(△BDE) = Area(△ABD)" },
        },
        highlightId: "h-fwd-14q17-1",
        reasonChips: [
          {
            id: "rc-14q17-l2",
            label: { "zh-HK": "平行線同底等高＋同高比 (3:2)", en: "parallel equal area + equal heights (3:2)" },
            highlightId: "h-fwd-14q17-1",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-14q17-1",
        title: {
          "zh-HK": "沿直線 $AC$ 建立底邊比例尺 $AB : BC = 3 : 2$",
          en: "Set base ratio $AB : BC = 3 : 2$ along line $AC$",
        },
        formula: {
          "zh-HK": "AB : BC = 3 : 2 ⟹ Area(△ABD) : Area(△BCD) = 3 : 2，且 Area(△ABE) : Area(△BCE) = 3 : 2",
          en: "AB : BC = 3 : 2 ⟹ Area(△ABD) : Area(△BCD) = 3 : 2, and Area(△ABE) : Area(△BCE) = 3 : 2",
        },
        detail: {
          "zh-HK": "點 $B$ 落在直線 $AC$ 上且 $AB : BC = 3 : 2$。共頂點且底邊在同一直線上的三角形同高，因此不論對頂點 $D$（$\\triangle ABD$ 與 $\\triangle BCD$）還是對頂點 $E$（$\\triangle ABE$ 與 $\\triangle BCE$），同高三角形面積比皆等於底邊比 $3 : 2$。",
          en: "Since $B$ lies on $AC$ with $AB : BC = 3 : 2$, triangles sharing a vertex on bases $AB$ and $BC$ have equal heights—giving equal-height area ratio $3 : 2$ both to vertex $D$ ($\\triangle ABD$ vs $\\triangle BCD$) and to vertex $E$ ($\\triangle ABE$ vs $\\triangle BCE$).",
        },
        figureAction: {
          "zh-HK": "核對底邊比例 $AB : BC = 3 : 2$，辨認對頂點 $D$ 與對頂點 $E$ 兩組同高三角形",
          en: "Check base ratio $AB : BC = 3 : 2$ for the equal-height triangle pairs to vertex $D$ and vertex $E$",
        },
        highlightId: "h-rs-14q17-1",
        calloutLabel: { "zh-HK": "同高・底比 3:2", en: "equal heights (3:2)" },
        reasonChips: [
          {
            id: "rc-14q17-rs1",
            label: { "zh-HK": "同高三角形面積比 (AB:BC = 3:2)", en: "equal heights (AB:BC = 3:2)" },
            highlightId: "h-rs-14q17-1",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        id: "rs-14q17-2",
        title: {
          "zh-HK": "連輔助線 $BE$：平行線 $AE // BD$ 同底等高並拆解梯形 $ABDE$",
          en: "Join aux diagonal $BE$: $AE // BD$ equal area & split trapezium $ABDE$",
        },
        formula: {
          "zh-HK": "連 BE；AE // BD ⟹ Area(△BDE) = Area(△ABD)；Area(ABDE) = Area(△ABE) + Area(△BDE)",
          en: "Join BE; AE // BD ⟹ Area(△BDE) = Area(△ABD); Area(ABDE) = Area(△ABE) + Area(△BDE)",
        },
        detail: {
          "zh-HK": "連接輔助對角線 $BE$，把目標梯形 $ABDE$ 切成 $\\triangle ABE$ 與 $\\triangle BDE$。由於 $AE // BD$，$\\triangle ABD$ 與 $\\triangle BDE$ 共底 $BD$ 且夾在同一對平行線之間（同底等高），故 $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$，同時把右側 $\\triangle BCE$ 無縫分成三塊三角形。",
          en: "Draw auxiliary diagonal $BE$ to partition trapezium $ABDE$ into $\\triangle ABE$ and $\\triangle BDE$. Since $AE // BD$, $\\triangle ABD$ and $\\triangle BDE$ share base $BD$ between the parallel lines (equal base & height), so $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$, completing the three-piece split of $\\triangle BCE$.",
        },
        figureAction: {
          "zh-HK": "連出輔助線 $BE$，標亮平行線 $AE // BD$ 之間同底 $BD$ 的 $\\triangle ABD$ 與 $\\triangle BDE$",
          en: "Draw aux line $BE$ and highlight $\\triangle ABD$ & $\\triangle BDE$ on shared base $BD$ between $AE // BD$",
        },
        unlockAuxOps: [
          { op: "addSegment", a: "B", b: "E", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-rs-14q17-2",
        calloutLabel: { "zh-HK": "平行線同底等高", en: "same base between // lines" },
        reasonChips: [
          {
            id: "rc-14q17-rs2",
            label: { "zh-HK": "添輔助線 BE ＋ 平行線同底等高", en: "aux line BE + same base between // lines" },
            highlightId: "h-rs-14q17-2",
          },
        ],
        proofReasons: [
          { id: "parallel-equal-area", zh: "平行線同底等高", en: "same base & equal height (// lines)" },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "沿底邊 $AC$ 用同高面積比求 $\\mathrm{Area}(\\triangle ABD) = 6\\,\\mathrm{cm}^{2}$", en: "Equal heights along $AC$ give $\\mathrm{Area}(\\triangle ABD) = 6\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(\\triangle ABD) = \\mathrm{Area}(\\triangle BCD) \\times \\dfrac{AB}{BC} = 4 \\times \\dfrac{3}{2} = 6\\,\\mathrm{cm}^{2} \\quad (\\text{同高三角形面積比})",
        explanation: {
          "zh-HK": "$\\triangle ABD$ 與 $\\triangle BCD$ 共頂點 $D$、底邊在同一直線 $AC$ 上，高相同，故面積比等於底邊比 $AB:BC = 3:2$，立得 $\\mathrm{Area}(\\triangle ABD) = 6\\,\\mathrm{cm}^{2}$。",
          en: "$\\triangle ABD$ and $\\triangle BCD$ share vertex $D$ on line $AC$, so equal heights give $\\mathrm{Area}(\\triangle ABD) = 4 \\times \\frac{3}{2} = 6\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-14q17-1a",
        calloutLabel: { "zh-HK": "同高・底比 3:2", en: "equal heights (3:2)" },
        reasonChips: [
          {
            id: "rc-14q17-f1a",
            label: { "zh-HK": "同高三角形面積比 (△ABD = 6)", en: "equal heights (△ABD = 6)" },
            highlightId: "h-fwd-14q17-1a",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "D"], tone: "derived", strokeHidden: true, label: "△ABD = 6", labelOffset: [16, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連輔助線 $BE$，由平行線同底等高得 $\\mathrm{Area}(\\triangle BDE) = 6\\,\\mathrm{cm}^{2}$", en: "Join $BE$: parallel lines $AE // BD$ give $\\mathrm{Area}(\\triangle BDE) = 6\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD) = 6\\,\\mathrm{cm}^{2} \\quad (\\text{同底 } BD\\text{，}AE // BD)",
        explanation: {
          "zh-HK": "連輔助線 $BE$。$\\triangle BDE$ 與 $\\triangle ABD$ 共底 $BD$，且頂點 $E, A$ 同在平行線 $AE // BD$ 上（同底等高），故面積相等同為 $6\\,\\mathrm{cm}^{2}$。",
          en: "Join $BE$. Sharing base $BD$ between parallel lines $AE // BD$ (equal base & height), $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD) = 6\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-14q17-1b",
        calloutLabel: { "zh-HK": "平行線同底等高", en: "same base between // lines" },
        reasonChips: [
          {
            id: "rc-14q17-f1b",
            label: { "zh-HK": "平行線同底等高 (△BDE = 6)", en: "parallel equal area (△BDE = 6)" },
            highlightId: "h-fwd-14q17-1b",
            derivedOverlay: {
              polygons: [
                { points: ["B", "D", "E"], tone: "derived", strokeHidden: true, label: "6", labelOffset: [2, 16] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "三塊相加求 $\\mathrm{Area}(\\triangle BCE) = 18\\,\\mathrm{cm}^{2}$", en: "Sum three triangles to get $\\mathrm{Area}(\\triangle BCE) = 18\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(\\triangle BCE) = 4 + 8 + 6 = 18\\,\\mathrm{cm}^{2}",
        explanation: {
          "zh-HK": "$\\triangle BCE$ 由 $\\triangle BCD (4)$、$\\triangle CDE (8)$ 與 $\\triangle BDE (6)$ 三塊組成，合共 $18\\,\\mathrm{cm}^{2}$。",
          en: "Adding the three triangles inside $\\triangle BCE$ gives $4 + 8 + 6 = 18\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-14q17-2",
        calloutLabel: { "zh-HK": "合併面積", en: "sum of areas" },
        reasonChips: [
          {
            id: "rc-14q17-f2",
            label: { "zh-HK": "△BCE = 4 + 8 + 6 = 18", en: "△BCE = 18" },
            highlightId: "h-fwd-14q17-2",
            derivedOverlay: {
              polygons: [
                { points: ["B", "C", "E"], tone: "derived", strokeHidden: true },
              ],
              segments: [
                { a: "B", b: "E", tone: "derived", strokeHidden: true, label: "△BCE = 18", labelOffset: [58, -48] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "再由同高三角形面積比求 $\\mathrm{Area}(\\triangle ABE) = 27\\,\\mathrm{cm}^{2}$", en: "Equal-height ratio along $AC$ gives $\\mathrm{Area}(\\triangle ABE) = 27\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(\\triangle ABE) = \\mathrm{Area}(\\triangle BCE) \\times \\dfrac{AB}{BC} = 18 \\times \\dfrac{3}{2} = 27\\,\\mathrm{cm}^{2} \\quad (\\text{同高三角形面積比})",
        explanation: {
          "zh-HK": "$\\triangle ABE$ 與 $\\triangle BCE$ 共頂點 $E$ 且底邊比 $AB:BC = 3:2$，由同高三角形面積比得 $27\\,\\mathrm{cm}^{2}$。",
          en: "Sharing vertex $E$ along $AC$ ($3:2$), $\\mathrm{Area}(\\triangle ABE) = 18 \\times \\frac{3}{2} = 27\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-14q17-3",
        calloutLabel: { "zh-HK": "同高・底比 3:2", en: "equal heights (3:2)" },
        reasonChips: [
          {
            id: "rc-14q17-f3",
            label: { "zh-HK": "同高三角形面積比 (27)", en: "equal heights (27)" },
            highlightId: "h-fwd-14q17-3",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "E"], tone: "derived", strokeHidden: true, label: "27" },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "合併兩塊三角形得出梯形面積 $33\\,\\mathrm{cm}^{2}$", en: "Add both pieces for $\\mathrm{Area}(ABDE) = 33\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(ABDE) = \\mathrm{Area}(\\triangle ABE) + \\mathrm{Area}(\\triangle BDE) = 27 + 6 = 33\\,\\mathrm{cm}^{2} \\quad (\\text{選 D})",
        explanation: {
          "zh-HK": "把 $\\triangle ABE (27)$ 與 $\\triangle BDE (6)$ 相加，即得梯形 $ABDE$ 面積為 $33\\,\\mathrm{cm}^{2}$（選 D）。",
          en: "Summing $\\triangle ABE$ ($27$) and $\\triangle BDE$ ($6$) yields $33\\,\\mathrm{cm}^{2}$ (Option D).",
        },
        highlightId: "h-fwd-14q17-4",
        calloutLabel: { "zh-HK": "合併面積", en: "sum of areas" },
        reasonChips: [
          {
            id: "rc-14q17-f4",
            label: { "zh-HK": "27 + 6 = 33 cm²", en: "27 + 6 = 33 cm²" },
            highlightId: "h-fwd-14q17-4",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "D", "E"], tone: "target", strokeHidden: true, label: "33 cm²", labelOffset: [-26, 36] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "遇到「平行線 $AE \\parallel BD$ ＋ 共線底邊比 $AB:BC$」求面積，先由同高比算 $\\triangle ABD = 6$，再連 $BE$ 用『平行線同底等高（拉窗簾法）』搬成 $\\triangle BDE = 6$，零方程五步秒出 $33\\,\\mathrm{cm}^{2}$！",
      en: "With parallel sides and a collinear base ratio, find $\\triangle ABD = 6$ first, then draw $BE$ and slide vertex $A$ to $E$ along $AE \\parallel BD$ to crack the area in five integer steps!",
    },
    commonTrap: {
      "zh-HK": "忘記把 $\\triangle BDE = 6$ 算進 $\\triangle BCE$，只拿 $4 + 8 = 12$ 乘以 $\\frac{3}{2}$ 得 $18$（選 A）！或算到 $\\triangle ABE = 27$ 就漏加 $6$（選 C）！",
      en: "Forgetting $\\triangle BDE = 6$ inside $\\triangle BCE$ (picks A: $18$), or stopping at $\\triangle ABE = 27$ (picks C)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "漏加 $\\triangle BDE = 6$，誤算 $(4+8)\\times\\frac{3}{2} = 18$。", en: "Omitted $\\triangle BDE = 6$ and computed $12 \\times \\frac{3}{2} = 18$." },
        check: { "zh-HK": "$\\triangle BCE = 4 + 8 + 6 = 18$，故梯形面積為 $27 + 6 = 33\\,\\mathrm{cm}^{2}$。", en: "$\\triangle BCE = 18 \\implies ABDE = 33\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "錯把 $4 + 8$ 加上 $9$ 得 $21$。", en: "Incorrect ratio giving $21$." },
        check: { "zh-HK": "$\\triangle ABE = 27$、$\\triangle BDE = 6$，合計 $33\\,\\mathrm{cm}^{2}$。", en: "$27 + 6 = 33\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "算出 $\\mathrm{Area}(\\triangle ABE) = 27$ 就停手，漏加了 $\\triangle BDE = 6$。", en: "Stopped at $\\triangle ABE = 27$, forgetting $+ 6$." },
        check: { "zh-HK": "梯形 $ABDE = \\triangle ABE + \\triangle BDE = 27 + 6 = 33\\,\\mathrm{cm}^{2}$。", en: "$27 + 6 = 33\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$33\\,\\mathrm{cm}^{2}$。", en: "Correct: $33\\,\\mathrm{cm}^{2}$." },
        check: { "zh-HK": "驗算整塊 $\\triangle ACE = 27 + 18 = 45$，減去 $\\triangle BCD (4)$ 與 $\\triangle CDE (8)$ 得 $45 - 12 = 33\\,\\mathrm{cm}^{2}$！", en: "Check: $\\triangle ACE - 4 - 8 = 45 - 12 = 33\\,\\mathrm{cm}^{2}$!" },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：梯形 $ABDE$ 面積", en: "Target: $\\mathrm{Area}(ABDE)$" },
        polygons: [{ points: ["A", "B", "D", "E"], tone: "target", label: "?", labelOffset: [-26, 36] }],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$AB : BC = 3 : 2$", en: "Direct stem data: $AB : BC = 3 : 2$" },
        segments: [
          { a: "A", b: "B", tone: "primary", label: "3", labelOffset: [0, 18] },
          { a: "B", b: "C", tone: "primary", label: "2", labelOffset: [0, 18] },
        ],
      },
      "h-given-par": {
        id: "h-given-par",
        caption: { "zh-HK": "題幹直接資料：$AE // BD$", en: "Direct stem data: $AE // BD$" },
        segments: [
          { a: "A", b: "E", tone: "primary", parallelCount: 1, parallelPos: 0.45 },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
        ],
      },
      "h-given-areas": {
        id: "h-given-areas",
        caption: { "zh-HK": "題幹直接資料：$\\triangle BCD = 4$、$\\triangle CDE = 8$", en: "Direct stem data: $4$ and $8$" },
        polygons: [
          { points: ["B", "C", "D"], tone: "primary", label: "4", labelOffset: [0, 4] },
          { points: ["C", "D", "E"], tone: "primary", label: "8", labelOffset: [-6, 0] },
        ],
      },
      "h-rs-14q17-1": {
        id: "h-rs-14q17-1",
        caption: {
          "zh-HK": "沿 $AC$ 底邊比例尺：$AB : BC = 3 : 2$（對頂點 $D$ 與 $E$ 皆成同高比 $3 : 2$）",
          en: "Base ratio along $AC$: $AB : BC = 3 : 2$ (equal-height ratio $3 : 2$ from both $D$ and $E$)",
        },
        segments: [
          { a: "A", b: "B", tone: "primary", label: "3", labelOffset: [0, 18] },
          { a: "B", b: "C", tone: "primary", label: "2", labelOffset: [0, 18] },
        ],
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary" },
          { points: ["B", "C", "D"], tone: "primary" },
        ],
      },
      "h-rs-14q17-2": {
        id: "h-rs-14q17-2",
        caption: {
          "zh-HK": "連輔助線 $BE$：$AE // BD$ 同底 $BD$ 等高 $\\implies \\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$",
          en: "Aux diagonal $BE$: $AE // BD$ on base $BD \\implies \\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD)$",
        },
        segments: [
          { a: "B", b: "E", tone: "auxiliary", dashed: true },
          { a: "A", b: "E", tone: "primary", parallelCount: 1, parallelPos: 0.45 },
          { a: "B", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
        ],
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "auxiliary" },
        ],
      },
      "h-t-bde": {
        id: "h-t-bde",
        caption: { "zh-HK": "預覽 $BE$：$\\triangle BDE = \\triangle ABD = 4 \\times \\frac{3}{2} = 6$", en: "Preview $BE$: $\\triangle BDE = \\triangle ABD = 6$" },
        segments: [{ a: "B", b: "E", tone: "secondary", dashed: true }],
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "derived", label: "6", labelOffset: [2, 16] },
        ],
      },
      "h-fwd-14q17-1": {
        id: "h-fwd-14q17-1",
        caption: { "zh-HK": "同高比與平行線等積：$\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD) = 6$", en: "$\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD) = 6$" },
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "derived", label: "6", labelOffset: [2, 16] },
        ],
      },
      "h-fwd-14q17-1a": {
        id: "h-fwd-14q17-1a",
        caption: { "zh-HK": "同高三角形面積比（$AB:BC = 3:2$）：$\\mathrm{Area}(\\triangle ABD) = 6$", en: "Equal heights ($3:2$): $\\mathrm{Area}(\\triangle ABD) = 6$" },
        polygons: [
          { points: ["B", "C", "D"], tone: "secondary" },
          { points: ["A", "B", "D"], tone: "derived", label: "△ABD = 6", labelOffset: [16, 4] },
        ],
      },
      "h-fwd-14q17-1b": {
        id: "h-fwd-14q17-1b",
        caption: { "zh-HK": "平行線 $AE // BD$ 同底等高：$\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD) = 6$", en: "Parallel $AE // BD$: $\\mathrm{Area}(\\triangle BDE) = \\mathrm{Area}(\\triangle ABD) = 6$" },
        segments: [
          { a: "A", b: "E", tone: "secondary", parallelCount: 1, parallelPos: 0.45 },
          { a: "B", b: "D", tone: "secondary", parallelCount: 1, parallelPos: 0.5 },
        ],
        polygons: [
          { points: ["A", "B", "D"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "derived", label: "6", labelOffset: [2, 16] },
        ],
      },
      "h-fwd-14q17-2": {
        id: "h-fwd-14q17-2",
        caption: { "zh-HK": "三塊相加：$\\mathrm{Area}(\\triangle BCE) = 4 + 8 + 6 = 18$", en: "$\\mathrm{Area}(\\triangle BCE) = 18$" },
        polygons: [{ points: ["B", "C", "E"], tone: "secondary" }],
        segments: [{ a: "B", b: "E", tone: "derived", label: "△BCE = 18", labelOffset: [58, -48] }],
      },
      "h-fwd-14q17-3": {
        id: "h-fwd-14q17-3",
        caption: { "zh-HK": "同高面積比 $3:2$：$\\mathrm{Area}(\\triangle ABE) = 18 \\times \\frac{3}{2} = 27$", en: "$\\mathrm{Area}(\\triangle ABE) = 27$" },
        polygons: [
          { points: ["B", "C", "E"], tone: "secondary" },
          { points: ["A", "B", "E"], tone: "derived", label: "27" },
        ],
      },
      "h-fwd-14q17-4": {
        id: "h-fwd-14q17-4",
        caption: { "zh-HK": "梯形 $ABDE = 27 + 6 = 33\\,\\mathrm{cm}^{2}$", en: "$\\mathrm{Area}(ABDE) = 33\\,\\mathrm{cm}^{2}$" },
        polygons: [
          { points: ["A", "B", "E"], tone: "secondary", label: "27" },
          { points: ["B", "D", "E"], tone: "derived", label: "6", labelOffset: [2, 16] },
          { points: ["A", "B", "D", "E"], tone: "target", fillHidden: true, label: "33 cm²", labelOffset: [-26, 36] },
        ],
      },
    },
  },
  {
    id: "dse-2014-p2-q16",
    questionId: "dse-2014-p2-q16",
    wave: 7,
    topicIds: ["jr-22", "jr-23"],
    badge: {
      "zh-HK": "Wave 7 · 正方形半角經典！雙 SAS 全等秒殺（Section A）",
      en: "Wave 7 · Classic Square 45° Double-SAS Congruence (Section A)",
    },
    title: {
      "zh-HK": "2014 P2 Q16 · 雙重 SAS 全等：$\\triangle ADE \\cong \\triangle CDG \\to \\triangle DEF \\cong \\triangle DGF \\implies 70^{\\circ}$",
      en: "2014 P2 Q16 · Double SAS Congruence: $\\triangle ADE \\cong \\triangle CDG \\to \\triangle DEF \\cong \\triangle DGF \\implies 70^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "jr-22 / jr-23 全等三角形與正方形 · 雙重 SAS 旋轉全等模型",
      en: "jr-22 / jr-23 Congruent Triangles & Square · Double-SAS Model",
    },
    summary: {
      "zh-HK":
        "這題是香港 DSE 幾何最著名的「正方形半角旋轉全等」名題，完全不需三角函數或計算機！第一步由正方形 $AD = CD$、直角 $90^{\\circ}$ 與已知 $AE = CG$，立刻證出第一對全等 $\\triangle ADE \\cong \\triangle CDG$（SAS），送來 $DE = DG$ 及 $\\angle ADE = 25^{\\circ}$。第二步一減一加發現神奇的 $45^{\\circ}$：$\\angle EDF = 90^{\\circ} - 25^{\\circ} - 20^{\\circ} = 45^{\\circ}$，而 $\\angle GDF = 20^{\\circ} + 25^{\\circ} = 45^{\\circ}$！第三步立刻證出第二對全等 $\\triangle DEF \\cong \\triangle DGF$（SAS），所以目標 $\\angle DFE = \\angle DFG = \\angle DFC = 90^{\\circ} - 20^{\\circ} = 70^{\\circ}$！",
      en: "A legendary HKDSE double-SAS congruence classic—zero trigonometry needed! First, square sides $AD = CD$, right angles $90^{\\circ}$, and $AE = CG$ give $\\triangle ADE \\cong \\triangle CDG$ (SAS), so $DE = DG$ and $\\angle ADE = 25^{\\circ}$. Next, $\\angle EDF = 90^{\\circ} - 25^{\\circ} - 20^{\\circ} = 45^{\\circ}$ matches $\\angle GDF = 20^{\\circ} + 25^{\\circ} = 45^{\\circ}$! Thus $\\triangle DEF \\cong \\triangle DGF$ (SAS), giving $\\angle DFE = \\angle DFC = 90^{\\circ} - 20^{\\circ} = 70^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 為一正方形。把 $BC$ 延長至 $G$ 使得 $\\angle CDG = 25^{\\circ}$。$E$ 為 $AB$ 上的一點使得 $AE = CG$", en: "$ABCD$ is a square. $BC$ is produced to $G$ such that $\\angle CDG = 25^{\\circ}$. $E$ is a point lying on $AB$ such that $AE = CG$" },
        translationId: "t-sas-1",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$F$ 為 $BC$ 上的一點使得 $\\angle CDF = 20^{\\circ}$", en: "$F$ is a point lying on $BC$ such that $\\angle CDF = 20^{\\circ}$" },
        translationId: "t-sas-2",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle DFE =$", en: "$\\angle DFE =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q16-14-eq",
        kind: "equal",
        kindLabel: { "zh-HK": "相等線段", en: "Equal segments" },
        stemFact: { "zh-HK": "$AE = CG$ 且 $AD = CD$（正方形）", en: "$AE = CG$ and $AD = CD$ (square)" },
        markNote: {
          "zh-HK": "在 $AE, CG$ 標單等號，在正方形邊 $AD, CD$ 標雙等號與直角",
          en: "Mark equal ticks on $AE = CG$ and $AD = CD$",
        },
        highlightId: "h-given-eq",
        persistentOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "C", b: "G", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "A", b: "D", tone: "primary", tickCount: 2, strokeHidden: true, tickPos: 0.45 },
            { a: "C", b: "D", tone: "primary", tickCount: 2, strokeHidden: true, tickPos: 0.42 },
          ],
          angles: [
            { vertex: "A", arm1: "D", arm2: "E", tone: "primary", rightAngle: true, radius: 13 },
            { vertex: "C", arm1: "D", arm2: "G", tone: "primary", rightAngle: true, radius: 13 },
          ],
        },
      },
      {
        id: "dm-q16-14-angles",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angles" },
        stemFact: { "zh-HK": "$\\angle CDG = 25^{\\circ}$，$\\angle CDF = 20^{\\circ}$", en: "$\\angle CDG = 25^{\\circ}$, $\\angle CDF = 20^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂點 $D$ 下側標出 $20^{\\circ}$ 與右側 $25^{\\circ}$",
          en: "Mark $\\angle CDF = 20^{\\circ}$ and $\\angle CDG = 25^{\\circ}$ at $D$",
        },
        highlightId: "h-given-angles",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "C", arm2: "F", tone: "primary", label: "20°", radius: 74, labelOffset: [0, -8] },
            { vertex: "D", arm1: "C", arm2: "G", tone: "primary", label: "25°", radius: 52 },
          ],
        },
      },
      {
        id: "dm-q16-14-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle DFE$", en: "Find $\\angle DFE$" },
        markNote: {
          "zh-HK": "在底部頂點 $F$ 左上方標上紅色「?」",
          en: "Mark target $\\angle DFE$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "F", arm1: "D", arm2: "E", tone: "target", label: "?", radius: 26 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-sas-1",
        cue: {
          "zh-HK": "第一對全等 $\\triangle ADE \\cong \\triangle CDG$（SAS）$\\implies DE = DG$ 且 $\\angle ADE = 25^{\\circ}$",
          en: "First SAS congruence $\\triangle ADE \\cong \\triangle CDG \\implies DE = DG$ and $\\angle ADE = 25^{\\circ}$",
        },
        translation: {
          "zh-HK": "正方形四邊相等且四角為 $90^{\\circ}$，所以 $AD = CD$、$\\angle DAE = \\angle DCG = 90^{\\circ}$，配合題目 $AE = CG$ 立刻證得 $\\triangle ADE \\cong \\triangle CDG$（SAS）！對應邊 $DE = DG$，對應角 $\\angle ADE = 25^{\\circ}$。",
          en: "Square properties give $AD = CD$ and $\\angle DAE = \\angle DCG = 90^{\\circ}$; with $AE = CG$, $\\triangle ADE \\cong \\triangle CDG$ (SAS), yielding $DE = DG$ and $\\angle ADE = 25^{\\circ}$.",
        },
        figureAction: {
          "zh-HK": "把 $\\triangle ADE$ 與 $\\triangle CDG$ 配對標亮，標出 $\\angle ADE = 25^{\\circ}$",
          en: "Highlight $\\triangle ADE \\cong \\triangle CDG$ and mark $\\angle ADE = 25^{\\circ}$",
        },
        highlightId: "h-fwd-14q16-1",
        reasonChips: [
          {
            id: "rc-14q16-t1",
            label: { "zh-HK": "全等三角形 (SAS) → 25°", en: "SAS → 25°" },
            highlightId: "h-fwd-14q16-1",
          },
        ],
      },
      {
        id: "t-sas-2",
        cue: {
          "zh-HK": "比對夾角 $\\angle EDF$ 與 $\\angle GDF$ 啟動第二對全等 $\\triangle DEF \\cong \\triangle DGF$（SAS）$\\implies \\angle DFE = \\angle DFC$",
          en: "Matching included angles $\\angle EDF = \\angle GDF$ triggers second SAS $\\triangle DEF \\cong \\triangle DGF \\implies \\angle DFE = \\angle DFC$",
        },
        translation: {
          "zh-HK": "比較頂點 $D$ 旁的兩隻夾角：$\\angle EDF = 90^{\\circ} - \\angle ADE - \\angle CDF$，而 $\\angle GDF = \\angle CDF + \\angle CDG$——代入已知 $25^{\\circ}$ 與 $20^{\\circ}$ 會發現兩隻夾角完全相等！加上 $DE = DG$ 與公共邊 $DF$，由 SAS 得 $\\triangle DEF \\cong \\triangle DGF$，故目標 $\\angle DFE = \\angle DFC$，在直角 $\\triangle CDF$ 中即可一步求出！",
          en: "Compare the two included angles at $D$: $\\angle EDF = 90^{\\circ} - \\angle ADE - \\angle CDF$ and $\\angle GDF = \\angle CDF + \\angle CDG$—both are equal! With $DE = DG$ and shared $DF$, $\\triangle DEF \\cong \\triangle DGF$ (SAS), so $\\angle DFE = \\angle DFC$, found directly in right $\\triangle CDF$!",
        },
        figureAction: {
          "zh-HK": "標亮對稱全等的 $\\triangle DEF$ 與 $\\triangle DGF$，把 $\\angle DFC$ 搬到目標 $\\angle DFE$",
          en: "Highlight $\\triangle DEF \\cong \\triangle DGF$ and transfer $\\angle DFC$ to $\\angle DFE$",
        },
        highlightId: "h-fwd-14q16-3",
        reasonChips: [
          {
            id: "rc-14q16-t2",
            label: { "zh-HK": "第二次全等 (SAS) → ∠DFE = ∠DFC", en: "Second SAS → ∠DFE = ∠DFC" },
            highlightId: "h-fwd-14q16-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "14q16-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把 $\\angle DFE$ 透過全等 $\\triangle DEF \\cong \\triangle DGF$ 搬到容易算的 $\\angle DFC$",
          en: "Goal: copy $\\angle DFE$ to $\\angle DFC$ via congruence $\\triangle DEF \\cong \\triangle DGF$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle CDF$ 已經是直角三角形（已知 $\\angle CDF = 20^{\\circ}$），$\\angle DFC$ 垂手可得——怎樣證明 $\\angle DFE = \\angle DFG$？",
          en: "In right $\\triangle CDF$ (given $\\angle CDF = 20^{\\circ}$), $\\angle DFC$ is immediate—how do we show $\\angle DFE = \\angle DFG$?",
        },
        move: {
          "zh-HK": "只要證明 $\\triangle DEF \\cong \\triangle DGF$（SAS）！兩者已經共用公共邊 $DF$，只差證明 $DE = DG$ 和夾角 $\\angle EDF = \\angle GDF$！",
          en: "Prove $\\triangle DEF \\cong \\triangle DGF$ (SAS)! Sharing side $DF$, we just need $DE = DG$ and $\\angle EDF = \\angle GDF$!",
        },
        needsLabel: {
          "zh-HK": "先證 $DE = DG$ 與夾角 $\\angle EDF = \\angle GDF$",
          en: "Prove $DE = DG$ and included angles $\\angle EDF = \\angle GDF$",
        },
        reasoning: {
          from: { "zh-HK": "DE = DG、∠EDF = ∠GDF、公共邊 DF 及直角 △CDF（∠CDF = 20°）", en: "DE = DG, ∠EDF = ∠GDF, shared DF & right △CDF (∠CDF = 20°)" },
          theorem: { "zh-HK": "全等三角形 (SAS) + 全等三角形對應角 + 三角形內角和", en: "Congruent triangles (SAS) + corr. ∠s + ∠ sum of △" },
          to: { "zh-HK": "目標角 ∠DFE = ∠DFG = ∠DFC", en: "Target ∠DFE = ∠DFG = ∠DFC" },
        },
        highlightId: "h-fwd-14q16-3",
        reasonChips: [
          {
            id: "rc-14q16-l0",
            label: { "zh-HK": "目標鎖定 △DEF ≅ △DGF (SAS)", en: "Target △DEF ≅ △DGF (SAS)" },
            highlightId: "h-fwd-14q16-3",
          },
        ],
      },
      {
        id: "14q16-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：先證 $\\triangle ADE \\cong \\triangle CDG$（SAS），一次送出 $DE = DG$ 與 $25^{\\circ}$",
          en: "Reaches givens: $\\triangle ADE \\cong \\triangle CDG$ (SAS) gives $DE = DG$ and $\\angle ADE = 25^{\\circ}$",
        },
        questionPrompt: {
          "zh-HK": "把 $\\triangle ADE$ 繞頂點 $D$ 逆時針轉 $90^{\\circ}$ 會與哪個三角形完全重合？需要甚麼條件？",
          en: "Rotating $\\triangle ADE$ by $90^{\\circ}$ about $D$ matches which triangle by SAS?",
        },
        move: {
          "zh-HK": "正方形性質給出 $AD = CD$ 與兩個 $90^{\\circ}$，配已知 $AE = CG$ 立證 $\\triangle ADE \\cong \\triangle CDG$（SAS），同時給出 $DE = DG$ 及 $\\angle ADE = \\angle CDG = 25^{\\circ}$，從而驗出夾角 $\\angle EDF = 90^{\\circ} - \\angle ADE - \\angle CDF$ 與 $\\angle GDF = \\angle CDF + \\angle CDG$ 相等！",
          en: "By SAS ($AD = CD$, $90^{\\circ}$, $AE = CG$), $\\triangle ADE \\cong \\triangle CDG$, yielding $DE = DG$ and $\\angle ADE = 25^{\\circ}$, which confirms $\\angle EDF = 90^{\\circ} - \\angle ADE - \\angle CDF$ equals $\\angle GDF = \\angle CDF + \\angle CDG$!",
        },
        reasoning: {
          from: { "zh-HK": "正方形 AD = CD、∠DAE = ∠DCG = 90° 及已知 AE = CG、∠CDG = 25°", en: "Square AD = CD, ∠DAE = ∠DCG = 90°, given AE = CG & ∠CDG = 25°" },
          theorem: { "zh-HK": "正方形性質 + 全等三角形 (SAS)", en: "Properties of square + congruent triangles (SAS)" },
          to: { "zh-HK": "DE = DG 及 ∠ADE = 25°（進而 ∠EDF = ∠GDF）", en: "DE = DG & ∠ADE = 25° (confirming ∠EDF = ∠GDF)" },
        },
        highlightId: "h-fwd-14q16-1",
        reasonChips: [
          {
            id: "rc-14q16-l1",
            label: { "zh-HK": "全等三角形 (SAS) ＋ 正方形性質", en: "SAS + prop. of square" },
            highlightId: "h-fwd-14q16-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由 SAS 證 $\\triangle ADE \\cong \\triangle CDG$，得 $DE = DG$ 與 $\\angle ADE = 25^{\\circ}$", en: "SAS gives $\\triangle ADE \\cong \\triangle CDG \\implies DE = DG$ and $\\angle ADE = 25^{\\circ}$" },
        latex: [
          "AD = CD,\\; \\angle DAE = \\angle DCG = 90^{\\circ},\\; AE = CG \\implies \\triangle ADE \\cong \\triangle CDG \\; (\\text{SAS})",
          "\\therefore DE = DG \\; (\\text{全等}\\triangle\\text{對應邊}),\\quad \\angle ADE = \\angle CDG = 25^{\\circ} \\; (\\text{全等}\\triangle\\text{對應角})",
        ],
        explanation: {
          "zh-HK": "由正方形性質與已知 $AE = CG$ 證得第一對全等三角形（SAS），取得 $DE = DG$ 及 $\\angle ADE = 25^{\\circ}$。",
          en: "By square properties and $AE = CG$, $\\triangle ADE \\cong \\triangle CDG$ (SAS), giving $DE = DG$ and $\\angle ADE = 25^{\\circ}$.",
        },
        highlightId: "h-fwd-14q16-1",
        reasonChips: [
          {
            id: "rc-14q16-f1",
            label: { "zh-HK": "全等三角形 (SAS) → 25°", en: "SAS → 25°" },
            highlightId: "h-fwd-14q16-1",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "E", tone: "derived", label: "25°", radius: 52 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "算出夾角 $\\angle EDF = \\angle GDF = 45^{\\circ}$", en: "Verify equal included angles $\\angle EDF = \\angle GDF = 45^{\\circ}$" },
        latex: [
          "\\angle EDF = 90^{\\circ} - 25^{\\circ} - 20^{\\circ} = 45^{\\circ} \\quad (\\text{正方形性質})",
          "\\angle GDF = \\angle CDF + \\angle CDG = 20^{\\circ} + 25^{\\circ} = 45^{\\circ}",
        ],
        explanation: {
          "zh-HK": "由正方形內角 $90^{\\circ}$ 減去 $25^{\\circ}$ 和 $20^{\\circ}$ 得 $\\angle EDF = 45^{\\circ}$，剛好等於 $\\angle GDF = 20^{\\circ} + 25^{\\circ} = 45^{\\circ}$。",
          en: "Both $\\angle EDF = 90^{\\circ} - 25^{\\circ} - 20^{\\circ} = 45^{\\circ}$ and $\\angle GDF = 20^{\\circ} + 25^{\\circ} = 45^{\\circ}$.",
        },
        highlightId: "h-fwd-14q16-2",
        reasonChips: [
          {
            id: "rc-14q16-f2",
            label: { "zh-HK": "正方形性質 (∠EDF = 45°)", en: "prop. of square (45°)" },
            highlightId: "h-fwd-14q16-2",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "E", arm2: "F", tone: "derived", label: "45°", radius: 34 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "再由 SAS 證 $\\triangle DEF \\cong \\triangle DGF$，求 $\\angle DFE = 70^{\\circ}$", en: "Second SAS gives $\\triangle DEF \\cong \\triangle DGF$ and $\\angle DFE = 70^{\\circ}$" },
        latex: [
          "DE = DG,\\; \\angle EDF = \\angle GDF = 45^{\\circ},\\; DF = DF \\implies \\triangle DEF \\cong \\triangle DGF \\; (\\text{SAS})",
          "\\therefore \\angle DFE = \\angle DFC = 90^{\\circ} - 20^{\\circ} = 70^{\\circ} \\quad (\\text{全等}\\triangle\\text{對應角、}\\triangle\\text{內角和，選 C})",
        ],
        explanation: {
          "zh-HK": "證得 $\\triangle DEF \\cong \\triangle DGF$（SAS）後，由全等三角形對應角與直角 $\\triangle CDF$ 內角和直接得出 $\\angle DFE = \\angle DFC = 70^{\\circ}$（選 C）。",
          en: "By SAS, $\\triangle DEF \\cong \\triangle DGF$, so $\\angle DFE = \\angle DFC = 90^{\\circ} - 20^{\\circ} = 70^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-14q16-3",
        reasonChips: [
          {
            id: "rc-14q16-f3",
            label: { "zh-HK": "全等 (SAS) ＋ △內角和 (70°)", en: "SAS + ∠ sum of △ (70°)" },
            highlightId: "h-fwd-14q16-3",
            derivedOverlay: {
              angles: [
                { vertex: "F", arm1: "D", arm2: "C", tone: "derived", label: "70°", radius: 24 },
                { vertex: "F", arm1: "D", arm2: "E", tone: "target", label: "70°", radius: 26 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "見到正方形內夾 $45^{\\circ}$ 角配上邊上延長段相等（$AE = CG$），必定是「雙重 SAS 全等」旋轉模型：先轉一塊證等邊，再以 $45^{\\circ}$ 夾角證第二對全等！",
      en: "A square with $AE = CG$ and a $45^{\\circ}$ angle at $D$ is always the classic double-SAS rotation model—zero calculator needed!",
    },
    commonTrap: {
      "zh-HK": "錯用 $90^{\\circ} - 25^{\\circ} = 65^{\\circ}$（選 B）當作 $\\angle DFE$，忘記對應的是 $\\triangle CDF$ 裡的 $\\angle DFC = 90^{\\circ} - 20^{\\circ} = 70^{\\circ}$！",
      en: "Subtracting $25^{\\circ}$ instead of $20^{\\circ}$ from $90^{\\circ}$ picks B ($65^{\\circ}$) instead of C ($70^{\\circ}$)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "憑視覺猜測 $60^{\\circ}$。", en: "Visual guess ($60^{\\circ}$)." },
        check: { "zh-HK": "$\\angle DFE = \\angle DFC = 90^{\\circ} - 20^{\\circ} = 70^{\\circ}$。", en: "$90^{\\circ} - 20^{\\circ} = 70^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤將 $\\angle DFE$ 配成 $\\angle DGC = 90^{\\circ} - 25^{\\circ} = 65^{\\circ}$。", en: "Used $90^{\\circ} - 25^{\\circ} = 65^{\\circ}$ instead of $90^{\\circ} - 20^{\\circ}$." },
        check: { "zh-HK": "$\\angle DFE$ 對應的是 $\\angle DFG = \\angle DFC = 70^{\\circ}$。", en: "$\\angle DFE = \\angle DFC = 70^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$70^{\\circ}$。", en: "Correct: $70^{\\circ}$." },
        check: { "zh-HK": "驗算 $\\triangle DEF$：$\\angle DEF = 180^{\\circ} - 45^{\\circ} - 70^{\\circ} = 65^{\\circ} = \\angle DGC$，兩對角完全對應！", en: "Check: $\\angle DEF = 65^{\\circ} = \\angle DGC$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "亂設邊長做計算機近似誤差選 D。", en: "Approximation error yielding $73^{\\circ}$." },
        check: { "zh-HK": "雙重 SAS 精確解得 $70^{\\circ}$。", en: "Exact value by SAS is $70^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle DFE$", en: "Target: $\\angle DFE$" },
        angles: [{ vertex: "F", arm1: "D", arm2: "E", tone: "target", label: "?", radius: 26 }],
      },
      "h-given-eq": {
        id: "h-given-eq",
        caption: { "zh-HK": "題幹直接資料：正方形 $AD = CD$、直角與 $AE = CG$", en: "Direct stem data: $AD = CD$, $90^{\\circ}$, $AE = CG$" },
        segments: [
          { a: "A", b: "E", tone: "primary", tickCount: 1 },
          { a: "C", b: "G", tone: "primary", tickCount: 1 },
          { a: "A", b: "D", tone: "primary", tickCount: 2, tickPos: 0.45 },
          { a: "C", b: "D", tone: "primary", tickCount: 2, tickPos: 0.42 },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "C", arm1: "D", arm2: "G", tone: "primary", rightAngle: true, radius: 13 },
        ],
      },
      "h-given-angles": {
        id: "h-given-angles",
        caption: { "zh-HK": "題幹直接資料：$\\angle CDF = 20^{\\circ}$、$\\angle CDG = 25^{\\circ}$", en: "Direct stem data: $20^{\\circ}$ and $25^{\\circ}$" },
        angles: [
          { vertex: "D", arm1: "C", arm2: "F", tone: "primary", label: "20°", radius: 74, labelOffset: [0, -8] },
          { vertex: "D", arm1: "C", arm2: "G", tone: "primary", label: "25°", radius: 52 },
        ],
      },
      "h-fwd-14q16-1": {
        id: "h-fwd-14q16-1",
        caption: { "zh-HK": "第一對全等 $\\triangle ADE \\cong \\triangle CDG$（SAS）$\\implies \\angle ADE = 25^{\\circ}$", en: "$\\triangle ADE \\cong \\triangle CDG$ (SAS) $\\implies \\angle ADE = 25^{\\circ}$" },
        polygons: [
          { points: ["A", "D", "E"], tone: "derived" },
          { points: ["C", "D", "G"], tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", label: "25°", radius: 52 },
          { vertex: "D", arm1: "C", arm2: "G", tone: "secondary", label: "25°", radius: 52 },
        ],
      },
      "h-fwd-14q16-2": {
        id: "h-fwd-14q16-2",
        caption: { "zh-HK": "正方形內角相減得 $\\angle EDF = 45^{\\circ} = \\angle GDF$", en: "$\\angle EDF = 45^{\\circ} = \\angle GDF$" },
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", label: "25°", radius: 52 },
          { vertex: "D", arm1: "E", arm2: "F", tone: "derived", label: "45°", radius: 34 },
        ],
      },
      "h-fwd-14q16-3": {
        id: "h-fwd-14q16-3",
        caption: { "zh-HK": "第二對全等 $\\triangle DEF \\cong \\triangle DGF$（SAS）$\\implies \\angle DFE = \\angle DFC = 70^{\\circ}$", en: "$\\triangle DEF \\cong \\triangle DGF$ (SAS) $\\implies 70^{\\circ}$" },
        polygons: [
          { points: ["D", "E", "F"], tone: "derived" },
          { points: ["D", "G", "F"], tone: "secondary" },
        ],
        angles: [
          { vertex: "F", arm1: "D", arm2: "C", tone: "secondary", label: "70°", radius: 24 },
          { vertex: "F", arm1: "D", arm2: "E", tone: "target", label: "70°", radius: 26 },
        ],
      },
    },
  },
];
