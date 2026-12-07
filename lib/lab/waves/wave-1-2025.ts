import type { LabPrototype } from "../types";

export const WAVE_1_2025: LabPrototype[] = [
  {
    id: "dse-2025-p2-q38",
    questionId: "dse-2025-p2-q38",
    wave: 1,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 1 · 直徑與切線（Section B）",
      en: "Wave 1 · Diameter & Tangent (Section B)",
    },
    title: {
      "zh-HK": "2025 P2 Q38 · 直徑連出一隻直角：$\\angle ADC=90^{\\circ}$ 切開所求角",
      en: "2025 P2 Q38 · Diameter Gives Right Angle: Split Target via ∠ADC = 90°",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 半圓上的圓周角與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · Semi-circle & Alternate Segment",
    },
    summary: {
      "zh-HK":
        "看到直徑 $AC$ 與切線 $TD$ 時，關鍵一步是連輔助弦 $AD$：半圓上的圓周角立即造出 $\\angle ADC=90^{\\circ}$ 把 $\\angle CDE$ 連進 $\\triangle ADE$，切線條件又把 $41^{\\circ}$ 送到 $\\angle CAD$，一條線同時打開兩道鎖。",
      en: "With diameter $AC$ and tangent $TD$, drawing chord $AD$ creates $\\angle ADC=90^{\\circ}$ (angle in a semi-circle) and feeds $\\angle CAD = \\angle CDT = 41^{\\circ}$ directly into $\\triangle ADE$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AC$ 為圓 $ABCD$ 的一條直徑", en: "$AC$ is a diameter of the circle $ABCD$" },
        translationId: "t-diameter",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "把 $AC$ 與 $BD$ 的交點記為 $E$", en: "Denote the point of intersection of $AC$ and $BD$ by $E$" },
        translationId: "t-vert",
      },
      { text: { "zh-HK": "。已知 ", en: ". It is given that " } },
      {
        text: { "zh-HK": "$TD$ 為該圓在 $D$ 處的切線", en: "$TD$ is the tangent to the circle at $D$" },
        translationId: "t-tangent",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: {
          "zh-HK": "$\\angle BEC=96^{\\circ}$ 及 $\\angle CDT=41^{\\circ}$",
          en: "$\\angle BEC=96^{\\circ}$ and $\\angle CDT=41^{\\circ}$",
        },
        translationId: "t-angles",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\angle CDE=$", en: "$\\angle CDE=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q38-25-dia",
        kind: "equal",
        kindLabel: { "zh-HK": "圓的直徑", en: "Diameter" },
        stemFact: { "zh-HK": "$AC$ 為圓的直徑", en: "$AC$ is a diameter" },
        markNote: {
          "zh-HK": "標出直徑 $AC$ 上的圓心符號 $O$",
          en: "Mark circle centre $O$ along diameter $AC$",
        },
        highlightId: "h-given-dia",
        persistentOverlay: {
          segments: [{ a: "A", b: "C", tone: "primary", strokeHidden: true, label: "直徑 AC", labelOffset: [-52, -32] }],
          points: [{ id: "O", tone: "primary" }],
        },
      },
      {
        id: "dm-q38-25-bec",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BEC = 96^{\\circ}$", en: "$\\angle BEC = 96^{\\circ}$" },
        markNote: {
          "zh-HK": "在交點 $E$ 下方標出藍色角扇與 $96^{\\circ}$",
          en: "Mark blue angle wedge and $96^{\\circ}$ at $E$",
        },
        highlightId: "h-given-bec",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "B", arm2: "C", tone: "primary", radius: 22, label: "96°", labelOffset: [4, 4] },
          ],
        },
      },
      {
        id: "dm-q38-25-cdt",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle CDT = 41^{\\circ}$", en: "$\\angle CDT = 41^{\\circ}$" },
        markNote: {
          "zh-HK": "在切點 $D$ 右側標出藍色角扇與 $41^{\\circ}$",
          en: "Mark blue angle wedge and $41^{\\circ}$ at $D$",
        },
        highlightId: "h-given-cdt",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "C", arm2: "T", tone: "primary", radius: 34, label: "41°", labelOffset: [10, 6] },
          ],
        },
      },
      {
        id: "dm-q38-25-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle CDE$", en: "Find $\\angle CDE$" },
        markNote: {
          "zh-HK": "在頂點 $D$ 標出紅色目標扇與「?」",
          en: "Mark target '?' at $\\angle CDE$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 28, label: "?", labelOffset: [-6, 12] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-diameter",
        cue: {
          "zh-HK": "$AC$ 為圓的一條直徑",
          en: "$AC$ is a diameter of the circle",
        },
        translation: {
          "zh-HK": "直徑對出的圓周角一定是 $90^{\\circ}$：只要連輔助弦 $AD$，就有直角 $\\angle ADC = 90^{\\circ}$，剛好把所求角 $\\angle CDE$ 與 $\\angle ADE$ 互餘！",
          en: "An angle subtended by diameter $AC$ is $90^{\\circ}$: drawing chord $AD$ creates right angle $\\angle ADC = 90^{\\circ}$, pairing $\\angle CDE$ with $\\angle ADE$!",
        },
        figureAction: {
          "zh-HK": "補連弦 $AD$，立刻在點 $D$ 標出直角方格 $\\angle ADC = 90^{\\circ}$",
          en: "Draw chord $AD$ to unlock right angle $\\angle ADC = 90^{\\circ}$ at $D$",
        },
        highlightId: "h-semicircle",
        calloutOffset: [32, -7],
        reasonChips: [
          {
            id: "rc-q38-25-t1",
            label: { "zh-HK": "補連 AD 與半圓上的圓周角 90°", en: "Chord AD & ∠ in semi-circle" },
            highlightId: "h-semicircle",
          },
        ],
      },
      {
        id: "t-vert",
        cue: {
          "zh-HK": "$AC$ 與 $BD$ 相交於點 $E$（已知 $\\angle BEC=96^{\\circ}$）",
          en: "$AC$ and $BD$ intersect at $E$ ($\\angle BEC=96^{\\circ}$)",
        },
        translation: {
          "zh-HK": "兩直線交叉出對頂角相等：$\\angle AED = \\angle BEC = 96^{\\circ}$，直接把數值送進上面的 $\\triangle ADE$！",
          en: "Intersecting lines give vertically opposite angles $\\angle AED = \\angle BEC = 96^{\\circ}$ right inside $\\triangle ADE$!",
        },
        figureAction: {
          "zh-HK": "將對頂的 $96^{\\circ}$ 直接翻進 $\\triangle ADE$ 頂角 $\\angle AED$",
          en: "Flip $96^{\\circ}$ across $E$ into $\\triangle ADE$",
        },
        highlightId: "h-vert-opp",
        reasonChips: [
          {
            id: "rc-q38-25-t2",
            label: { "zh-HK": "對頂角 / vert. opp. ∠s", en: "vert. opp. ∠s" },
            highlightId: "h-vert-opp",
          },
        ],
      },
      {
        id: "t-tangent",
        cue: {
          "zh-HK": "$TD$ 為該圓在 $D$ 處的切線，且 $\\angle CDT = 41^{\\circ}$",
          en: "$TD$ is tangent at $D$ with $\\angle CDT = 41^{\\circ}$",
        },
        translation: {
          "zh-HK": "切線 $TD$ 接弦 $CD$ 夾出 $\\angle CDT = 41^{\\circ}$，連 $AD$ 後對着同一交錯弓形的圓周角 $\\angle CAD = 41^{\\circ}$！",
          en: "Tangent $TD$ meeting chord $CD$ gives angle in the alternate segment $\\angle CAD = \\angle CDT = 41^{\\circ}$ once $AD$ is drawn!",
        },
        figureAction: {
          "zh-HK": "連 $AD$ 後，把切線旁 $41^{\\circ}$ 搬到 $\\angle CAD$，湊齊 $\\triangle ADE$ 兩隻角",
          en: "Draw $AD$ to transfer $41^{\\circ}$ to $\\angle CAD$ in $\\triangle ADE$",
        },
        highlightId: "h-alt-seg",
        reasonChips: [
          {
            id: "rc-q38-25-t3",
            label: { "zh-HK": "交錯弓形的圓周角 ∠CAD = 41°", en: "∠ in alt. segment = 41°" },
            highlightId: "h-alt-seg",
          },
        ],
      },
      {
        id: "t-angles",
        cue: {
          "zh-HK": "$\\angle BEC = 96^{\\circ}$ 與 $\\angle CDT = 41^{\\circ}$ 匯合於 $\\triangle ADE$",
          en: "$\\angle BEC = 96^{\\circ}$ & $\\angle CDT = 41^{\\circ}$ converge in $\\triangle ADE$",
        },
        translation: {
          "zh-HK": "在 $\\triangle ADE$ 裡已有 $\\angle AED = 96^{\\circ}$ 與 $\\angle DAE = 41^{\\circ}$，用內角和即可鎖定 $\\angle ADE$，再從直徑直角 $90^{\\circ}$ 減去即得所求 $\\angle CDE$。",
          en: "Inside $\\triangle ADE$, $\\angle AED = 96^{\\circ}$ and $\\angle DAE = 41^{\\circ}$ determine $\\angle ADE$ by angle sum, and subtracting it from $90^{\\circ}$ gives $\\angle CDE$.",
        },
        figureAction: {
          "zh-HK": "在 $\\triangle ADE$ 用內角和鎖定 $\\angle ADE$，再由 $90^{\\circ}$ 減去即得 $\\angle CDE$",
          en: "Use angle sum of $\\triangle ADE$ for $\\angle ADE$, then subtract from $90^{\\circ}$",
        },
        highlightId: "h-s2-tri-ade",
        reasonChips: [
          {
            id: "rc-q38-25-t4",
            label: { "zh-HK": "△ADE 內角和與餘角", en: "∠ sum of △ADE & complement" },
            highlightId: "h-s2-tri-ade",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q38-25-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle CDE$", en: "Goal: find $\\angle CDE$" },
        questionPrompt: {
          "zh-HK": "切線 $TD$ 的 $41^{\\circ}$ 在右外方，對頂角在左上方，如何把直徑條件接回點 $D$？",
          en: "How do we tie diameter $AC$ directly to vertex $D$ and $\\angle CDE$?",
        },
        move: {
          "zh-HK": "連輔助弦 $AD$！因為 $AC$ 是直徑，半圓上的圓周角 $\\angle ADC = 90^{\\circ}$，於是 $\\angle CDE = 90^{\\circ} - \\angle ADE$。",
          en: "Draw chord $AD$! Diameter $AC$ yields $\\angle ADC = 90^{\\circ}$, turning the goal into $\\angle CDE = 90^{\\circ} - \\angle ADE$.",
        },
        needsLabel: {
          "zh-HK": "轉化目標：先求隔壁的 $\\angle ADE$",
          en: "Shifted goal: find adjacent angle $\\angle ADE$",
        },
        reasoning: {
          from: { "zh-HK": "直徑 AC，連輔助弦 AD", en: "Diameter AC with auxiliary chord AD" },
          theorem: { "zh-HK": "半圓上的圓周角 (∠ in semi-circle)", en: "∠ in semi-circle" },
          to: { "zh-HK": "∠ADC = 90° ⇒ ∠CDE = 90° − ∠ADE", en: "∠ADC = 90° ⇒ ∠CDE = 90° − ∠ADE" },
        },
        highlightId: "h-s3-q38-l0",
        reasonChips: [
          {
            id: "rc-q38-25-l0",
            label: { "zh-HK": "半圓上的圓周角 / ∠ in semi-circle", en: "∠ in semi-circle (AD drawn)" },
            highlightId: "h-s3-q38-l0",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "D", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "q38-25-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "鎖定 $\\triangle ADE$：求 $\\angle DAE$ 與 $\\angle AED$",
          en: "Focus on $\\triangle ADE$: need $\\angle DAE$ and $\\angle AED$",
        },
        questionPrompt: {
          "zh-HK": "連出 $AD$ 後出現漂亮的 $\\triangle ADE$，內角和是 $180^{\\circ}$，只差這兩個內角！",
          en: "Drawing $AD$ closes $\\triangle ADE$, whose angles sum to $180^{\\circ}$. We just need its other two angles!",
        },
        move: {
          "zh-HK": "拆成兩條支線：支線 A 找 $\\angle CAD$（即 $\\angle DAE$），支線 B 找交點角 $\\angle AED$。",
          en: "Split into two branches: Branch A finds $\\angle CAD$, Branch B finds $\\angle AED$.",
        },
        needsLabel: {
          "zh-HK": "兩隻角分別直接對接切線與對頂角",
          en: "Both link straight to tangent and intersection givens",
        },
        reasoning: {
          from: { "zh-HK": "△ADE 中另外兩隻內角 ∠DAE 與 ∠AED", en: "Other two angles ∠DAE & ∠AED in △ADE" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △ADE)", en: "∠ sum of △ADE" },
          to: { "zh-HK": "∠ADE = 180° − ∠DAE − ∠AED", en: "∠ADE = 180° − ∠DAE − ∠AED" },
        },
        highlightId: "h-s2-tri-ade",
        reasonChips: [
          {
            id: "rc-q38-25-l1",
            label: { "zh-HK": "三角形內角和 / ∠ sum of △ADE", en: "∠ sum of △ADE" },
            highlightId: "h-s2-tri-ade",
          },
        ],
      },
      {
        id: "q38-25-l2a",
        layer: 2,
        branch: "A",
        kind: "given",
        targetExpr: { "zh-HK": "支線 A：求 $\\angle CAD$", en: "Branch A: find $\\angle CAD$" },
        questionPrompt: {
          "zh-HK": "$TD$ 切圓於 $D$，弦 $CD$ 與切線夾角為 $41^{\\circ}$，它跟剛連出的 $AD$ 所夾 $\\angle CAD$ 有何關係？",
          en: "$TD$ is tangent at $D$ with $\\angle CDT = 41^{\\circ}$; how does it relate to $\\angle CAD$?",
        },
        move: {
          "zh-HK": "用「交錯弓形的圓周角」：$\\angle CAD = \\angle CDT = 41^{\\circ}$，立刻搞定！",
          en: "By angle in the alternate segment: $\\angle CAD = \\angle CDT = 41^{\\circ}$!",
        },
        reasoning: {
          from: { "zh-HK": "切線 TD 於 D、弦 CD 與輔助弦 AD；∠CDT = 41°", en: "Tangent TD at D, chord CD & AD; ∠CDT = 41°" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment)", en: "∠ in alt. segment" },
          to: { "zh-HK": "∠CAD = ∠CDT = 41°", en: "∠CAD = ∠CDT = 41°" },
        },
        highlightId: "h-alt-seg",
        reasonChips: [
          {
            id: "rc-q38-25-l2a",
            label: { "zh-HK": "交錯弓形的圓周角 / ∠ in alt. segment", en: "∠ in alt. segment" },
            highlightId: "h-alt-seg",
          },
        ],
      },
      {
        id: "q38-25-l2b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: { "zh-HK": "支線 B：求 $\\angle AED$", en: "Branch B: find $\\angle AED$" },
        questionPrompt: {
          "zh-HK": "直線 $AC$ 與直線 $BD$ 在 $E$ 點相交，已知下方 $\\angle BEC = 96^{\\circ}$，那對面的角呢？",
          en: "Lines $AC$ and $BD$ cross at $E$ with $\\angle BEC = 96^{\\circ}$. What about opposite $\\angle AED$?",
        },
        move: {
          "zh-HK": "對頂角相等：$\\angle AED = \\angle BEC = 96^{\\circ}$，兩支線全部閉合！",
          en: "Vertically opposite angles: $\\angle AED = \\angle BEC = 96^{\\circ}$!",
        },
        reasoning: {
          from: { "zh-HK": "直線 AC 與 BD 相交於 E；∠BEC = 96°", en: "Lines AC & BD intersect at E; ∠BEC = 96°" },
          theorem: { "zh-HK": "對頂角 (vert. opp. ∠s)", en: "vert. opp. ∠s" },
          to: { "zh-HK": "∠AED = ∠BEC = 96°", en: "∠AED = ∠BEC = 96°" },
        },
        highlightId: "h-vert-opp",
        reasonChips: [
          {
            id: "rc-q38-25-l2b",
            label: { "zh-HK": "對頂角 / vert. opp. ∠s", en: "vert. opp. ∠s" },
            highlightId: "h-vert-opp",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連弦 $AD$，標出直徑對直角", en: "Draw $AD$ for semi-circle right angle" },
        latex: "\\angle ADC = 90^{\\circ}",
        explanation: {
          "zh-HK": "$AC$ 為直徑，由半圓上的圓周角得 $\\angle ADC = 90^{\\circ}$。",
          en: "Since $AC$ is a diameter, $\\angle ADC = 90^{\\circ}$ ($\\angle$ in semi-circle).",
        },
        highlightId: "h-semicircle",
        reasonChips: [
          {
            id: "rc-q38-25-f1",
            label: { "zh-HK": "半圓上的圓周角 / ∠ in semi-circle", en: "∠ in semi-circle" },
            highlightId: "h-semicircle",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14, label: "90°", labelOffset: [-8, -34] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "交錯弓形的圓周角算出 $\\angle CAD$", en: "Find $\\angle CAD$ via alternate segment" },
        latex: "\\angle CAD = \\angle CDT = 41^{\\circ}",
        explanation: {
          "zh-HK": "切線 $TD$ 與弦 $CD$ 所夾角等於交錯弓形的圓周角 $\\angle CAD$。",
          en: "By angle in the alternate segment, $\\angle CAD = \\angle CDT = 41^{\\circ}$.",
        },
        highlightId: "h-alt-seg",
        reasonChips: [
          {
            id: "rc-q38-25-f2",
            label: { "zh-HK": "交錯弓形的圓周角 / ∠ in alt. segment", en: "∠ in alt. segment" },
            highlightId: "h-alt-seg",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "D", arm2: "C", tone: "derived", radius: 36, label: "41°", labelOffset: [16, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "用對頂角與 $\\triangle ADE$ 內角和求 $\\angle ADE$", en: "Find $\\angle AED$ & $\\angle ADE$" },
        latex: [
          "\\angle AED = \\angle BEC = 96^{\\circ}",
          "\\angle ADE = 180^{\\circ} - 96^{\\circ} - 41^{\\circ} = 43^{\\circ}",
        ],
        explanation: {
          "zh-HK": "先將 $96^{\\circ}$ 以對頂角送入 $\\triangle ADE$，再扣去 $\\angle DAE = 41^{\\circ}$ 得 $\\angle ADE = 43^{\\circ}$。",
          en: "Vertically opposite angles give $\\angle AED = 96^{\\circ}$, so $\\angle ADE = 180^{\\circ} - 96^{\\circ} - 41^{\\circ} = 43^{\\circ}$.",
        },
        highlightId: "h-tri-ade",
        reasonChips: [
          {
            id: "rc-q38-25-f3a",
            label: { "zh-HK": "對頂角 / vert. opp. ∠s", en: "vert. opp. ∠s" },
            highlightId: "h-vert-opp",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "A", arm2: "D", tone: "derived", radius: 26, label: "96°", labelOffset: [4, -18] },
              ],
            },
          },
          {
            id: "rc-q38-25-f3b",
            label: { "zh-HK": "三角形內角和 / ∠ sum of △ADE", en: "∠ sum of △ADE" },
            highlightId: "h-tri-ade",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "E", tone: "derived", radius: 32, label: "43°", labelOffset: [-14, 2] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由直徑直角減去即得所求 $\\angle CDE$", en: "Subtract from $90^{\\circ}$ for $\\angle CDE$" },
        latex: "\\angle CDE = 90^{\\circ} - 43^{\\circ} = 47^{\\circ}\\quad (\\text{選 A})",
        explanation: {
          "zh-HK": "直角 $\\angle ADC = 90^{\\circ}$ 減去剛算出的 $\\angle ADE = 43^{\\circ}$，得 $\\angle CDE = 47^{\\circ}$（選 A）。",
          en: "Subtracting $43^{\\circ}$ from right angle $\\angle ADC = 90^{\\circ}$ gives $\\angle CDE = 47^{\\circ}$ (Option A).",
        },
        highlightId: "h-fwd-q38-25-final",
        reasonChips: [
          {
            id: "rc-q38-25-f4",
            label: { "zh-HK": "互餘計算 / 90° − 43° = 47°", en: "90° − 43° = 47°" },
            highlightId: "h-fwd-q38-25-final",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 42, label: "47°", labelOffset: [2, 16] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "當題幹同時出現「直徑」和「過端點或圓周某點的切線」時，連起該點到直徑另一端點的弦，能同時啟動半圓直角與交錯弓形的圓周角。",
      en: "When a problem gives both a diameter and a tangent, joining the tangent point to the other end of the diameter unlocks both the $90^{\\circ}$ semi-circle angle and the alternate segment theorem.",
    },
    commonTrap: {
      "zh-HK": "未連 $AD$ 硬猜 $90^{\\circ}-41^{\\circ}=49^{\\circ}$（接近選項 B 的 $48^{\\circ}$），或停在中間角 $\\angle ADE=43^{\\circ}$。",
      en: "Guessing $90^{\\circ}-41^{\\circ}=49^{\\circ}$ (near B $48^{\\circ}$) or picking an incorrect tangent difference without using $AD$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "正確答案：$\\angle CDE = 90^{\\circ} - 43^{\\circ} = 47^{\\circ}$。", en: "Correct: $90^{\\circ} - 43^{\\circ} = 47^{\\circ}$." },
        check: { "zh-HK": "半圓直角 $90^{\\circ}$、交錯弓形的圓周角 $41^{\\circ}$、對頂角 $96^{\\circ}$ 全部閉合得 $47^{\\circ}$。", en: "All conditions combine cleanly to $47^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤把 $\\angle BEC=96^{\\circ}$ 折半得 $48^{\\circ}$。", en: "Halves $96^{\\circ}$ to $48^{\\circ}$." },
        check: { "zh-HK": "$E$ 不是圓心，圓心角兩倍關係不能套在交點 $E$ 上。", en: "$E$ is not the centre of the circle!" },
      },
      {
        choice: "C",
        why: { "zh-HK": "將對頂角算錯為鄰補角減去 $41^{\\circ}$ 或誤湊 $52^{\\circ}$。", en: "Misapplies angles near $E$ and $T$, getting $52^{\\circ}$." },
        check: { "zh-HK": "連出 $AD$ 後是 $90^{\\circ} - (180^{\\circ}-96^{\\circ}-41^{\\circ}) = 47^{\\circ}$。", en: "Check $90^{\\circ} - (180^{\\circ} - 96^{\\circ} - 41^{\\circ}) = 47^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤將 $96^{\\circ} - 41^{\\circ} = 55^{\\circ}$ 直接當答案。", en: "Computes $96^{\\circ} - 41^{\\circ} = 55^{\\circ}$." },
        check: { "zh-HK": "$96^{\\circ} - 41^{\\circ}$ 忽略了半圓直角 $90^{\\circ}$ 與內角和 $180^{\\circ}$ 的關係。", en: "Ignores $\\angle ADC = 90^{\\circ}$ and $\\triangle ADE$ angle sum." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle CDE$", en: "Target: $\\angle CDE$" },
        segments: [
          { a: "C", b: "D", tone: "target" },
          { a: "D", b: "E", tone: "target" },
        ],
        angles: [{ vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 28, label: "?", labelOffset: [-6, 12] }],
      },
      "h-given-dia": {
        id: "h-given-dia",
        caption: { "zh-HK": "題幹直接資料：$AC$ 為圓的直徑", en: "Direct stem data: $AC$ is a diameter" },
        segments: [{ a: "A", b: "C", tone: "primary", label: "直徑 AC", labelOffset: [-52, -32] }],
        points: [{ id: "O", tone: "primary" }],
      },
      "h-given-bec": {
        id: "h-given-bec",
        caption: { "zh-HK": "題幹直接資料：$\\angle BEC = 96^{\\circ}$", en: "Direct stem data: $\\angle BEC = 96^{\\circ}$" },
        segments: [
          { a: "B", b: "E", tone: "primary" },
          { a: "E", b: "C", tone: "primary" },
        ],
        angles: [{ vertex: "E", arm1: "B", arm2: "C", tone: "primary", radius: 22, label: "96°", labelOffset: [4, 4] }],
      },
      "h-given-cdt": {
        id: "h-given-cdt",
        caption: { "zh-HK": "題幹直接資料：$\\angle CDT = 41^{\\circ}$", en: "Direct stem data: $\\angle CDT = 41^{\\circ}$" },
        segments: [
          { a: "C", b: "D", tone: "primary" },
          { a: "D", b: "T", tone: "primary" },
        ],
        angles: [{ vertex: "D", arm1: "C", arm2: "T", tone: "primary", radius: 34, label: "41°", labelOffset: [10, 6] }],
      },
      "h-semicircle": {
        id: "h-semicircle",
        caption: {
          "zh-HK": "連弦 $AD$：$AC$ 為直徑 $\\implies$ 半圓上的圓周角 $\\angle ADC = 90^{\\circ}$",
          en: "Draw $AD$: diameter $AC \\implies \\angle ADC = 90^{\\circ}$",
        },
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true, label: "連 AD" },
          { a: "D", b: "C", tone: "derived" },
        ],
        angles: [{ vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14, label: "90°", labelOffset: [-8, -34] }],
      },
      "h-s3-q38-l0": {
        id: "h-s3-q38-l0",
        caption: {
          "zh-HK": "連弦 $AD$：$\\angle ADC = 90^{\\circ}$，故把目標 $\\angle CDE$ 轉化為求 $\\angle ADE$",
          en: "Draw $AD$: $\\angle ADC = 90^{\\circ}$ turns goal $\\angle CDE$ into finding $\\angle ADE$",
        },
        segments: [
          { a: "A", b: "C", tone: "secondary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true, label: "連 AD" },
          { a: "D", b: "C", tone: "target" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 14, label: "90°", labelOffset: [-8, -34] },
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 32, label: "∠ADE", labelOffset: [-24, 4] },
          { vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 42, label: "?", labelOffset: [2, 16] },
        ],
      },
      "h-vert-opp": {
        id: "h-vert-opp",
        caption: {
          "zh-HK": "對頂角相等：$\\angle AED = \\angle BEC = 96^{\\circ}$",
          en: "Vertically opposite angles: $\\angle AED = \\angle BEC = 96^{\\circ}$",
        },
        segments: [
          { a: "A", b: "C", tone: "derived" },
          { a: "B", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "E", arm1: "B", arm2: "C", tone: "secondary", radius: 22, label: "96°", labelOffset: [4, 4] },
          { vertex: "E", arm1: "A", arm2: "D", tone: "derived", radius: 26, label: "96°", labelOffset: [4, -18] },
        ],
      },
      "h-alt-seg": {
        id: "h-alt-seg",
        caption: {
          "zh-HK": "交錯弓形的圓周角：切線 $TD$ 與弦 $CD \\implies \\angle CAD = \\angle CDT = 41^{\\circ}$",
          en: "Alternate segment theorem: tangent $TD$ and chord $CD \\implies \\angle CAD = 41^{\\circ}$",
        },
        segments: [
          { a: "D", b: "T", tone: "derived", label: "切線", labelOffset: [28, 22] },
          { a: "C", b: "D", tone: "derived" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "T", tone: "secondary", radius: 34, label: "41°", labelOffset: [10, 6] },
          { vertex: "A", arm1: "D", arm2: "C", tone: "derived", radius: 36, label: "41°", labelOffset: [16, 4] },
        ],
      },
      "h-s2-tri-ade": {
        id: "h-s2-tri-ade",
        caption: {
          "zh-HK": "在 $\\triangle ADE$ 中已齊集 $41^{\\circ}$ 與 $96^{\\circ}$，可由此求 $\\angle ADE$",
          en: "Inside $\\triangle ADE$, $41^{\\circ}$ and $96^{\\circ}$ determine $\\angle ADE$",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "secondary", radius: 36, label: "41°", labelOffset: [16, 4] },
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", radius: 26, label: "96°", labelOffset: [4, -18] },
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", radius: 32, label: "∠ADE", labelOffset: [-24, 4] },
        ],
      },
      "h-tri-ade": {
        id: "h-tri-ade",
        caption: {
          "zh-HK": "在 $\\triangle ADE$ 中：$\\angle ADE = 180^{\\circ} - 96^{\\circ} - 41^{\\circ} = 43^{\\circ}$",
          en: "In $\\triangle ADE$: $\\angle ADE = 180^{\\circ} - 96^{\\circ} - 41^{\\circ} = 43^{\\circ}$",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "secondary", radius: 36, label: "41°", labelOffset: [16, 4] },
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", radius: 26, label: "96°", labelOffset: [4, -18] },
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", radius: 32, label: "43°", labelOffset: [-14, 2] },
        ],
      },
      "h-fwd-q38-25-final": {
        id: "h-fwd-q38-25-final",
        caption: {
          "zh-HK": "$\\angle CDE = 90^{\\circ} - 43^{\\circ} = 47^{\\circ}$",
          en: "$\\angle CDE = 90^{\\circ} - 43^{\\circ} = 47^{\\circ}$",
        },
        segments: [
          { a: "A", b: "D", tone: "auxiliary", dashed: true },
          { a: "C", b: "D", tone: "target" },
          { a: "D", b: "E", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", radius: 32, label: "43°", labelOffset: [-14, 2] },
          { vertex: "D", arm1: "C", arm2: "E", tone: "target", radius: 42, label: "47°", labelOffset: [2, 16] },
        ],
      },
    },
  },
  {
    id: "dse-2025-p2-q22",
    questionId: "dse-2025-p2-q22",
    wave: 1,
    topicIds: ["cp-11", "jr-19"],
    badge: {
      "zh-HK": "Wave 1 · 平行線、角平分線與圓內接四邊形（Section A）",
      en: "Wave 1 · Parallel, Bisector & Cyclic Quad (Section A)",
    },
    title: {
      "zh-HK": "2025 P2 Q22 · 設 $\\angle VTR = x$ 搬角：連弦 $TV$ 接通圓內接四邊形",
      en: "2025 P2 Q22 · Let ∠VTR = x: Join TV to Close Cyclic Quad RSTU",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 圓內接四邊形對角與同弓形圓周角",
      en: "cp-11 Basic Properties of Circles · Cyclic Quad & Same Segment",
    },
    summary: {
      "zh-HK":
        "先用三角形內角和盯緊目標 $\\angle RUT$ 所在的 $\\triangle URT$；連輔助弦 $TV$ 設 $\\angle VTR = x$，由同弓形圓周角得 $\\angle VTU = 33^{\\circ}$ 與 $\\angle VUR = x$，再用平行線內錯角與角平分線把 $x$ 搬成 $\\angle URT = \\angle SRT = x$，最後以圓內接四邊形 $RSTU$ 對角互補解出 $x = 38^{\\circ}$！",
      en: "Start from $\\angle RUT$ in $\\triangle URT$: join $TV$ and let $\\angle VTR = x$ so same-segment angles give $\\angle VTU = 33^{\\circ}$ and $\\angle VUR = x$. Parallel alternate angles and the bisector yield $\\angle URT = \\angle SRT = x$, closing $2x + (x + 66^{\\circ}) = 180^{\\circ}$ on cyclic quad $RSTU$!",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，$RSTUV$ 為一圓。已知 ", en: "In the figure, $RSTUV$ is a circle. It is given that " } },
      {
        text: { "zh-HK": "$RT \\parallel VU$", en: "$RT\\parallel VU$" },
        translationId: "t-parallel",
      },
      { text: { "zh-HK": "，且 ", en: " and " } },
      {
        text: { "zh-HK": "$RT$ 為 $\\angle SRU$ 的角平分線", en: "$RT$ is the angle bisector of $\\angle SRU$" },
        translationId: "t-bisector",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle RTS=\\angle URV=33^{\\circ}$", en: "$\\angle RTS=\\angle URV=33^{\\circ}$" },
        translationId: "t-angles",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\angle RUT=$", en: "$\\angle RUT=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q22-25-parallel",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行標記", en: "Parallel" },
        stemFact: { "zh-HK": "$RT \\parallel VU$", en: "$RT \\parallel VU$" },
        markNote: {
          "zh-HK": "在弦 $RT$ 與 $VU$ 標出藍色平行單箭號（//）",
          en: "Mark blue parallel arrows on $RT$ and $VU$",
        },
        highlightId: "h-given-parallel",
        persistentOverlay: {
          segments: [
            { a: "T", b: "R", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "U", b: "V", tone: "primary", parallelCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q22-25-bisect",
        kind: "equal",
        kindLabel: { "zh-HK": "角平分線", en: "Angle bisector" },
        stemFact: { "zh-HK": "$RT$ 平分 $\\angle SRU$", en: "$RT$ bisects $\\angle SRU$" },
        markNote: {
          "zh-HK": "在頂點 $R$ 兩側標出藍色雙弧等角記號",
          en: "Mark equal blue double arcs at $\\angle SRT$ and $\\angle URT$",
        },
        highlightId: "h-given-bisect",
        persistentOverlay: {
          angles: [
            { vertex: "R", arm1: "S", arm2: "T", tone: "primary", radius: 22, doubleArc: true },
            { vertex: "R", arm1: "T", arm2: "U", tone: "primary", radius: 22, doubleArc: true },
          ],
        },
      },
      {
        id: "dm-q22-25-33",
        kind: "angle",
        kindLabel: { "zh-HK": "已知等角", en: "Given angles" },
        stemFact: { "zh-HK": "$\\angle RTS = \\angle URV = 33^{\\circ}$", en: "$\\angle RTS = \\angle URV = 33^{\\circ}$" },
        markNote: {
          "zh-HK": "分別在 $T$ 與 $R$ 標出藍色 $33^{\\circ}$",
          en: "Mark blue $33^{\\circ}$ at $\\angle RTS$ and $\\angle URV$",
        },
        highlightId: "h-given-33",
        persistentOverlay: {
          angles: [
            { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 44, label: "33°", labelOffset: [8, -2] },
            { vertex: "R", arm1: "U", arm2: "V", tone: "primary", radius: 40, label: "33°", labelOffset: [-4, -4] },
          ],
        },
      },
      {
        id: "dm-q22-25-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle RUT$", en: "Find $\\angle RUT$" },
        markNote: {
          "zh-HK": "在頂點 $U$ 標出紅色角扇與「?」",
          en: "Mark target '?' at $\\angle RUT$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 28, label: "?", labelOffset: [8, 4] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-bisector",
        cue: {
          "zh-HK": "$RT$ 為 $\\angle SRU$ 的角平分線",
          en: "$RT$ bisects $\\angle SRU$",
        },
        translation: {
          "zh-HK": "兩隻等角暫未知道數值，但一旦用代數將 $x$ 搬進 $\\angle URT$，角平分線就立刻給出 $\\angle SRT = \\angle URT = x$，令整隻對角 $\\angle SRU = 2x$！",
          en: "Once $x$ reaches $\\angle URT$, the bisector forces $\\angle SRT = \\angle URT = x$, making opposite angle $\\angle SRU = 2x$!",
        },
        figureAction: {
          "zh-HK": "見頂點 $R$ 雙弧平分角：兩半相等 $\\angle SRT = \\angle URT = x$",
          en: "Equal bisected halves at $R$: $\\angle SRT = \\angle URT = x$",
        },
        highlightId: "h-let-x",
        reasonChips: [
          {
            id: "rc-q22-25-t1",
            label: { "zh-HK": "角平分線 (∠SRT = ∠URT = x)", en: "Angle bisector (∠SRT = ∠URT = x)" },
            highlightId: "h-let-x",
          },
        ],
      },
      {
        id: "t-parallel",
        cue: {
          "zh-HK": "$RT \\parallel VU$",
          en: "$RT \\parallel VU$",
        },
        translation: {
          "zh-HK": "平行弦配截線 $UR$ 截出 Z 形內錯角：$\\angle URT = \\angle VUR$！這條通道正好把同弓形搬到 $\\angle VUR$ 的 $x$ 送進 $\\triangle URT$ 的頂點 $R$！",
          en: "Parallel chords cut by $UR$ form alternate angles $\\angle URT = \\angle VUR = x$, sending $x$ straight into $\\triangle URT$!",
        },
        figureAction: {
          "zh-HK": "沿截線 $UR$ 看 Z 形內錯角：$\\angle VUR = x \\implies \\angle URT = x$",
          en: "Alternate angles along $UR$: $\\angle VUR = x \\implies \\angle URT = x$",
        },
        highlightId: "h-alt-x",
        reasonChips: [
          {
            id: "rc-q22-25-t2",
            label: { "zh-HK": "平行線內錯角 / alt. ∠s, RT // VU", en: "alt. ∠s, RT // VU" },
            highlightId: "h-alt-x",
          },
        ],
      },
      {
        id: "t-angles",
        cue: {
          "zh-HK": "$\\angle RTS = \\angle URV = 33^{\\circ}$（連弦 $TV$ 設 $\\angle VTR = x$ 收角於四邊形 $RSTU$）",
          en: "$\\angle RTS = \\angle URV = 33^{\\circ}$ (join $TV$, let $\\angle VTR = x$)",
        },
        translation: {
          "zh-HK": "連輔助弦 $TV$ 並設 $\\angle VTR = x$：同弓形圓周角得 $\\angle VTU = \\angle URV = 33^{\\circ}$ 與 $\\angle VUR = \\angle VTR = x$，再用內錯角與角平分線得 $\\angle URT = \\angle SRT = x$，令圓內接四邊形 $RSTU$ 兩隻對角 $\\angle SRU = 2x$ 與 $\\angle STU = 33^{\\circ} + x + 33^{\\circ}$ 立即互補！",
          en: "Join $TV$ and let $\\angle VTR = x$: same-segment angles give $\\angle VTU = 33^{\\circ}$ and $\\angle VUR = x$, then parallel chords + bisector yield $\\angle URT = \\angle SRT = x$, so opposite angles $\\angle SRU = 2x$ and $\\angle STU = 33^{\\circ} + x + 33^{\\circ}$ in cyclic quad $RSTU$ sum to $180^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "連弦 $TV$，配對圓內接四邊形 $RSTU$ 的一對對角 $\\angle SRU$（$2x$）與 $\\angle STU$",
          en: "Join $TV$ and pair opposite angles $\\angle SRU$ ($2x$) and $\\angle STU$ in cyclic quad $RSTU$",
        },
        highlightId: "h-s2-cyclic-rstu",
        reasonChips: [
          {
            id: "rc-q22-25-t3",
            label: { "zh-HK": "連弦 TV 與圓內接四邊形對角互補", en: "Chord TV & opp. ∠s, cyclic quad" },
            highlightId: "h-s2-cyclic-rstu",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q22-25-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：求 $\\angle RUT$（先用 $\\triangle URT$ 內角和）",
          en: "Goal: find $\\angle RUT$ (via angle sum of $\\triangle URT$)",
        },
        questionPrompt: {
          "zh-HK": "所求角 $\\angle RUT$ 位於 $\\triangle URT$ 內。如果用「三角形內角和」表示 $\\angle RUT = 180^{\\circ} - \\angle RTU - \\angle URT$，我們需要找出哪兩隻角？",
          en: "Target $\\angle RUT$ sits inside $\\triangle URT$. Using angle sum $\\angle RUT = 180^{\\circ} - \\angle RTU - \\angle URT$, which two angles do we need?",
        },
        move: {
          "zh-HK": "先鎖定 $\\triangle URT$ 另外兩隻內角 $\\angle RTU$ 與 $\\angle URT$；只要把它們都用未知數表示並求出數值，就能用三角形內角和算出 $\\angle RUT$！",
          en: "Focus on the other two angles $\\angle RTU$ and $\\angle URT$ in $\\triangle URT$; once we express and solve them, angle sum gives $\\angle RUT$!",
        },
        needsLabel: {
          "zh-HK": "需要先解構頂點 $T$ 的 $\\angle RTU$ 與頂點 $R$ 的 $\\angle URT$",
          en: "Express $\\angle RTU$ at $T$ and $\\angle URT$ at $R$",
        },
        reasoning: {
          from: { "zh-HK": "△URT 的另外兩隻內角 ∠RTU 與 ∠URT", en: "Other two angles ∠RTU & ∠URT in △URT" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △URT)", en: "∠ sum of △URT" },
          to: { "zh-HK": "∠RUT = 180° − ∠RTU − ∠URT", en: "∠RUT = 180° − ∠RTU − ∠URT" },
        },
        highlightId: "h-s3-q22-l0",
        reasonChips: [
          {
            id: "rc-q22-25-l0",
            label: { "zh-HK": "三角形內角和 / ∠ sum of △URT", en: "∠ sum of △URT" },
            highlightId: "h-s3-q22-l0",
          },
        ],
      },
      {
        id: "q22-25-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "連弦 $TV$ 並設 $\\angle VTR = x$，拆出 $\\angle RTU = x + 33^{\\circ}$",
          en: "Join $TV$, let $\\angle VTR = x$ so $\\angle RTU = x + 33^{\\circ}$",
        },
        questionPrompt: {
          "zh-HK": "頂點 $T$ 的 $\\angle RTU$ 暫時沒有角度，試連輔助弦 $TV$ 把它拆成 $\\angle VTR + \\angle VTU$，會有什麼發現？",
          en: "$\\angle RTU$ at vertex $T$ lacks an angle — if we draw chord $TV$ to split it into $\\angle VTR + \\angle VTU$, what appears?",
        },
        move: {
          "zh-HK": "設 $\\angle VTR = x$；同時由「同弓形內的圓周角」（同對弧 $UV$）得 $\\angle VTU = \\angle URV = 33^{\\circ}$，於是 $\\angle RTU = x + 33^{\\circ}$！",
          en: "Let $\\angle VTR = x$; angles in the same segment on arc $UV$ give $\\angle VTU = \\angle URV = 33^{\\circ}$, so $\\angle RTU = x + 33^{\\circ}$!",
        },
        needsLabel: {
          "zh-HK": "已將 $\\angle RTU$ 表示成 $x + 33^{\\circ}$，接著把 $x$ 搬往 $\\angle URT$",
          en: "Now $\\angle RTU = x + 33^{\\circ}$; transfer $x$ toward $\\angle URT$",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 TV，設 ∠VTR = x；同弧 UV 上 ∠URV = 33°", en: "Join TV, let ∠VTR = x; ∠URV = 33° on arc UV" },
          theorem: { "zh-HK": "同弓形內的圓周角 (∠s in the same segment)", en: "∠s in the same segment" },
          to: { "zh-HK": "∠VTU = 33° ⇒ ∠RTU = x + 33°", en: "∠VTU = 33° ⇒ ∠RTU = x + 33°" },
        },
        highlightId: "h-same-seg-tv",
        reasonChips: [
          {
            id: "rc-q22-25-l1a",
            label: { "zh-HK": "連弦 TV，設 ∠VTR = x", en: "Join TV, let ∠VTR = x" },
            highlightId: "h-same-seg-tv",
          },
          {
            id: "rc-q22-25-l1b",
            label: { "zh-HK": "同弓形內的圓周角 (∠VTU = 33°)", en: "∠s in same segment (∠VTU = 33°)" },
            highlightId: "h-s3-q22-vtu",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "T", b: "V", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "q22-25-l2",
        layer: 2,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "補齊第 0 層缺的 $\\angle URT$：用平行線與同弓形角以 $x$ 表示",
          en: "Express L0's missing $\\angle URT$ in $x$ via parallels & same segment",
        },
        questionPrompt: {
          "zh-HK": "第 0 層還缺 $\\angle URT$！如何借助平行弦 $RT \\parallel VU$ 把 $\\angle URT$ 連回剛設的 $\\angle VTR = x$？",
          en: "L0 still needs $\\angle URT$! How does $RT \\parallel VU$ link $\\angle URT$ back to $\\angle VTR = x$?",
        },
        move: {
          "zh-HK": "由「平行線內錯角」（$RT \\parallel VU$）得 $\\angle URT = \\angle VUR$；再由「同弓形內的圓周角」（同對弧 $VR$）得 $\\angle VUR = \\angle VTR = x$，故 $\\angle URT = x$！",
          en: "Alternate angles ($RT \\parallel VU$) give $\\angle URT = \\angle VUR$, and angles in the same segment (arc $VR$) give $\\angle VUR = \\angle VTR = x$, so $\\angle URT = x$!",
        },
        needsLabel: {
          "zh-HK": "兩隻缺角已表成 $x + 33^{\\circ}$ 與 $x$，只差列方程解出 $x$",
          en: "Both missing angles are in terms of $x$; now form an equation to solve $x$",
        },
        reasoning: {
          from: { "zh-HK": "待求 ∠URT；平行弦 RT // VU 與同對弧 VR 的 ∠VTR = x", en: "Needed ∠URT; RT // VU & ∠VTR = x on arc VR" },
          theorem: { "zh-HK": "平行線內錯角 + 同弓形內的圓周角 (alt. ∠s, // lines + ∠s in the same segment)", en: "alt. ∠s, // lines + ∠s in the same segment" },
          to: { "zh-HK": "∠URT = ∠VUR = ∠VTR = x", en: "∠URT = ∠VUR = ∠VTR = x" },
        },
        highlightId: "h-s3-q22-vur",
        reasonChips: [
          {
            id: "rc-q22-25-l2a",
            label: { "zh-HK": "平行線內錯角 (∠URT = ∠VUR)", en: "alt. ∠s (∠URT = ∠VUR)" },
            highlightId: "h-alt-x",
          },
          {
            id: "rc-q22-25-l2b",
            label: { "zh-HK": "同弓形內的圓周角 (∠VUR = x)", en: "∠s in same segment (∠VUR = x)" },
            highlightId: "h-s3-q22-vur",
          },
        ],
      },
      {
        id: "q22-25-l3",
        layer: 3,
        kind: "given",
        targetExpr: {
          "zh-HK": "閉合方程：用角平分線與圓內接四邊形 $RSTU$ 解出 $x$",
          en: "Close equation: solve $x$ via bisector & cyclic quad $RSTU$",
        },
        questionPrompt: {
          "zh-HK": "如何為 $x$ 列出方程？把角平分線 $RT$ 與圓內接四邊形 $RSTU$ 的對角配在一起看看！",
          en: "How do we form an equation for $x$ using bisector $RT$ and cyclic quad $RSTU$?",
        },
        move: {
          "zh-HK": "由角平分線得 $\\angle SRU = 2\\angle URT = 2x$，對角 $\\angle STU = \\angle RTS + \\angle VTR + \\angle VTU = 33^{\\circ} + x + 33^{\\circ}$；由「圓內接四邊形對角」列方程 $\\angle SRU + \\angle STU = 180^{\\circ}$ 即可唯一解出 $x$，全部接通已知！",
          en: "Angle bisector gives $\\angle SRU = 2\\angle URT = 2x$, opposite $\\angle STU = 33^{\\circ} + x + 33^{\\circ}$; opposite angles of cyclic quad $RSTU$ sum to $180^{\\circ}$, uniquely solving $x$!",
        },
        reasoning: {
          from: { "zh-HK": "角平分線 RT 與圓內接四邊形 RSTU（∠SRU = 2x、∠STU = ∠RTS + ∠RTU）", en: "Bisector RT & cyclic quad RSTU (∠SRU = 2x, ∠STU = ∠RTS + ∠RTU)" },
          theorem: { "zh-HK": "圓內接四邊形對角 + 角平分線 (opp. ∠s, cyclic quad. + angle bisector)", en: "opp. ∠s, cyclic quad. + angle bisector" },
          to: { "zh-HK": "∠SRU + ∠STU = 180° 鎖定 x", en: "∠SRU + ∠STU = 180° solves x" },
        },
        highlightId: "h-s2-cyclic-rstu",
        reasonChips: [
          {
            id: "rc-q22-25-l3a",
            label: { "zh-HK": "角平分線 (∠SRU = 2x)", en: "angle bisector (∠SRU = 2x)" },
            highlightId: "h-let-x",
          },
          {
            id: "rc-q22-25-l3b",
            label: { "zh-HK": "圓內接四邊形對角 / opp. ∠s, cyclic quad", en: "opp. ∠s, cyclic quad RSTU" },
            highlightId: "h-s2-cyclic-rstu",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: {
          "zh-HK": "連弦 $TV$，設 $\\angle VTR = x$，由同弓形圓周角得 $\\angle VTU = 33^{\\circ}$ 與 $\\angle VUR = x$",
          en: "Join $TV$, let $\\angle VTR = x$, and find $\\angle VTU = 33^{\\circ}$ & $\\angle VUR = x$",
        },
        latex: [
          "\\text{連 } TV\\text{，設 } \\angle VTR = x",
          "\\angle VTU = \\angle URV = 33^{\\circ},\\quad \\angle VUR = \\angle VTR = x\\ (\\text{同弓形內的圓周角})",
        ],
        explanation: {
          "zh-HK": "連輔助弦 $TV$ 並設 $\\angle VTR = x$，利用同弓形內的圓周角先取得 $\\angle VTU = 33^{\\circ}$ 與 $\\angle VUR = x$。",
          en: "Join chord $TV$ and let $\\angle VTR = x$; angles in the same segment give $\\angle VTU = 33^{\\circ}$ and $\\angle VUR = x$.",
        },
        highlightId: "h-fwd-q22-25-step1",
        calloutOffset: [-22, -22],
        reasonChips: [
          {
            id: "rc-q22-25-f1a",
            label: { "zh-HK": "同弓形內的圓周角 (∠VTU = 33°)", en: "∠s in same segment (∠VTU = 33°)" },
            highlightId: "h-s3-q22-vtu",
            derivedOverlay: {
              angles: [
                { vertex: "T", arm1: "V", arm2: "U", tone: "derived", radius: 50, label: "33°", labelOffset: [0, -2] },
              ],
            },
          },
          {
            id: "rc-q22-25-f1b",
            label: { "zh-HK": "同弓形內的圓周角 (∠VUR = ∠VTR = x)", en: "∠s in same segment (∠VUR = x)" },
            highlightId: "h-s3-q22-vur",
            derivedOverlay: {
              angles: [
                { vertex: "T", arm1: "R", arm2: "V", tone: "derived", radius: 36, label: "x", labelOffset: [8, 2] },
                { vertex: "U", arm1: "V", arm2: "R", tone: "derived", radius: 24, label: "x", labelOffset: [8, -4] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: {
          "zh-HK": "由平行線內錯角與角平分線得 $\\angle URT = \\angle SRT = x$",
          en: "Get $\\angle URT = \\angle SRT = x$ via alt. angles & bisector",
        },
        latex: [
          "\\angle URT = \\angle VUR = x\\ (\\text{內錯角},\\ RT \\parallel VU)",
          "\\angle SRT = \\angle URT = x\\ (\\text{角平分線}) \\implies \\angle SRU = 2x",
        ],
        explanation: {
          "zh-HK": "將 $\\angle VUR = x$ 經平行線內錯角送到 $\\angle URT = x$，再由角平分線得 $\\angle SRT = x$，合併出對角 $\\angle SRU = 2x$。",
          en: "Alternate angles carry $x$ to $\\angle URT$, and the angle bisector gives $\\angle SRT = x$, so $\\angle SRU = 2x$.",
        },
        highlightId: "h-s3-q22-urt-srt",
        reasonChips: [
          {
            id: "rc-q22-25-f2a",
            label: { "zh-HK": "平行線內錯角 (∠URT = x)", en: "alt. ∠s (∠URT = x)" },
            highlightId: "h-alt-x",
            derivedOverlay: {
              angles: [
                { vertex: "R", arm1: "T", arm2: "U", tone: "derived", radius: 26, label: "x", labelOffset: [-8, 2] },
              ],
            },
          },
          {
            id: "rc-q22-25-f2b",
            label: { "zh-HK": "角平分線 (∠SRT = x)", en: "bisector (∠SRT = x)" },
            highlightId: "h-let-x",
            derivedOverlay: {
              angles: [
                { vertex: "R", arm1: "S", arm2: "T", tone: "derived", radius: 26, doubleArc: true, label: "x", labelOffset: [2, 10] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: {
          "zh-HK": "由圓內接四邊形 $RSTU$ 對角互補解出 $x = 38^{\\circ}$",
          en: "Solve $x = 38^{\\circ}$ from cyclic quad $RSTU$",
        },
        latex: [
          "\\angle STU = 33^{\\circ} + x + 33^{\\circ} = x + 66^{\\circ}",
          "2x + (x + 66^{\\circ}) = 180^{\\circ} \\implies 3x = 114^{\\circ} \\implies x = 38^{\\circ}",
        ],
        explanation: {
          "zh-HK": "在圓內接四邊形 $RSTU$ 中，對角 $\\angle SRU = 2x$ 與 $\\angle STU = x + 66^{\\circ}$ 互補，解得 $x = 38^{\\circ}$。",
          en: "In cyclic quad $RSTU$, opposite angles $\\angle SRU = 2x$ and $\\angle STU = x + 66^{\\circ}$ sum to $180^{\\circ}$, yielding $x = 38^{\\circ}$.",
        },
        highlightId: "h-cyclic-rstu",
        reasonChips: [
          {
            id: "rc-q22-25-f3",
            label: { "zh-HK": "圓內接四邊形對角互補 → x = 38°", en: "opp. ∠s, cyclic quad → x = 38°" },
            highlightId: "h-cyclic-rstu",
            derivedOverlay: {
              angles: [
                { vertex: "T", arm1: "R", arm2: "V", tone: "derived", radius: 36, label: "38°", labelOffset: [10, 2] },
                { vertex: "U", arm1: "V", arm2: "R", tone: "derived", radius: 24, label: "38°", labelOffset: [8, -4] },
                { vertex: "R", arm1: "T", arm2: "U", tone: "derived", radius: 26, label: "38°", labelOffset: [-10, 2] },
                { vertex: "R", arm1: "S", arm2: "T", tone: "derived", radius: 26, label: "38°", labelOffset: [2, 14] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "算出 $\\angle RTU = 71^{\\circ}$", en: "Compute $\\angle RTU = 71^{\\circ}$" },
        latex: "\\angle RTU = \\angle VTR + \\angle VTU = 38^{\\circ} + 33^{\\circ} = 71^{\\circ}",
        explanation: {
          "zh-HK": "把頂點 $T$ 處的 $\\angle VTR = 38^{\\circ}$ 與 $\\angle VTU = 33^{\\circ}$ 相加，得 $\\angle RTU = 71^{\\circ}$。",
          en: "Sum the two pieces at vertex $T$ ($38^{\\circ} + 33^{\\circ}$) to get $\\angle RTU = 71^{\\circ}$.",
        },
        highlightId: "h-fwd-q22-25-rtu",
        reasonChips: [
          {
            id: "rc-q22-25-f4",
            label: { "zh-HK": "合成角度 38° + 33° = 71°", en: "∠RTU = 38° + 33° = 71°" },
            highlightId: "h-fwd-q22-25-rtu",
            derivedOverlay: {
              angles: [
                { vertex: "T", arm1: "R", arm2: "U", tone: "derived", radius: 74, label: "71°", labelOffset: [16, -12] },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "在 $\\triangle URT$ 由三角形內角和求得 $\\angle RUT = 71^{\\circ}$", en: "Solve $\\angle RUT = 71^{\\circ}$ in $\\triangle URT$" },
        latex: "\\angle RUT = 180^{\\circ} - 38^{\\circ} - 71^{\\circ} = 71^{\\circ}\\quad (\\text{選 D})",
        explanation: {
          "zh-HK": "最後回到 $\\triangle URT$ 用三角形內角和，扣去 $\\angle URT = 38^{\\circ}$ 與 $\\angle RTU = 71^{\\circ}$，得 $\\angle RUT = 71^{\\circ}$（選 D）。",
          en: "By angle sum of $\\triangle URT$, $\\angle RUT = 180^{\\circ} - 38^{\\circ} - 71^{\\circ} = 71^{\\circ}$ (Option D).",
        },
        highlightId: "h-fwd-q22-25-final",
        reasonChips: [
          {
            id: "rc-q22-25-f5",
            label: { "zh-HK": "三角形內角和 / ∠ sum of △URT", en: "∠ sum of △URT" },
            highlightId: "h-fwd-q22-25-final",
            derivedOverlay: {
              angles: [
                { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 28, label: "71°", labelOffset: [8, 4] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "目標角在三角內卻缺角時，先盯緊所需的兩隻內角，再連輔助弦設其中一小角為 $x$，利用同弓形、平行線與角平分線把 $x$ 串到圓內接四邊形對角列方程！",
      en: "When the target angle sits inside a triangle with missing pieces, join an auxiliary chord to let one wedge be $x$, chase $x$ via same-segment/alternate/bisector angles, and close the equation with a cyclic quadrilateral.",
    },
    commonTrap: {
      "zh-HK": "以為 $x = 38^{\\circ}$ 後只加 $33^{\\circ}$ 而漏了一步計算，錯將中途數當成 $36^{\\circ}$、$49^{\\circ}$ 或把半個 $2x$ 誤當答案。",
      en: "Confusing intermediate steps ($x=38^{\\circ}$ or $66^{\\circ}-17^{\\circ}=49^{\\circ}$) with the final triangle sum $180^{\\circ}-38^{\\circ}-71^{\\circ}=71^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤算成接近 $x$ 的補差數值 $36^{\\circ}$。", en: "Errors when forming the linear equation for $x$ ($36^{\\circ}$)." },
        check: { "zh-HK": "對角合計為 $2x + (x+66^{\\circ}) = 180^{\\circ}$，正確認真展開是 $3x=114^{\\circ}$。", en: "Check $2x + (x+66^{\\circ}) = 180^{\\circ} \\implies x = 38^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "漏加其中一隻 $33^{\\circ}$ 或對頂誤減得 $49^{\\circ}$。", en: "Omits one $33^{\\circ}$ piece ($49^{\\circ}$)." },
        check: { "zh-HK": "$\\angle STU$ 同時包含 $\\angle STR=33^{\\circ}$、$\\angle RTV=x$ 與 $\\angle VTU=33^{\\circ}$。", en: "$\\angle STU$ includes BOTH $33^{\\circ}$ angles plus $x$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "誤以為四邊形對角算成 $x + 2x = 180^{\\circ}$ 之類而偏離至 $65^{\\circ}$。", en: "Misreads opposite angles of $RSTU$ as $65^{\\circ}$." },
        check: { "zh-HK": "完整順推：$\\angle URT=38^{\\circ},\\ \\angle RTU=71^{\\circ} \\implies \\angle RUT = 71^{\\circ}$。", en: "In $\\triangle URT$, $180^{\\circ} - 38^{\\circ} - 71^{\\circ} = 71^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$\\angle RUT = 180^{\\circ} - 38^{\\circ} - 71^{\\circ} = 71^{\\circ}$。", en: "Correct: $180^{\\circ} - 38^{\\circ} - 71^{\\circ} = 71^{\\circ}$." },
        check: { "zh-HK": "$3x=114^{\\circ} \\implies x=38^{\\circ}$，進而 $\\angle RTU=71^{\\circ},\\ \\angle RUT=71^{\\circ}$。", en: "$x=38^{\\circ} \\implies \\angle RTU=71^{\\circ} \\implies \\angle RUT=71^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle RUT$", en: "Target: $\\angle RUT$" },
        segments: [
          { a: "U", b: "R", tone: "target" },
          { a: "U", b: "T", tone: "target" },
        ],
        angles: [{ vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 28, label: "?", labelOffset: [8, 4] }],
      },
      "h-given-parallel": {
        id: "h-given-parallel",
        caption: { "zh-HK": "題幹直接資料：平行弦 $RT \\parallel VU$", en: "Direct stem data: $RT \\parallel VU$" },
        segments: [
          { a: "T", b: "R", tone: "primary", parallelCount: 1 },
          { a: "U", b: "V", tone: "primary", parallelCount: 1 },
        ],
      },
      "h-given-bisect": {
        id: "h-given-bisect",
        caption: { "zh-HK": "題幹直接資料：$RT$ 平分 $\\angle SRU$", en: "Direct stem data: $RT$ bisects $\\angle SRU$" },
        angles: [
          { vertex: "R", arm1: "S", arm2: "T", tone: "primary", radius: 22, doubleArc: true },
          { vertex: "R", arm1: "T", arm2: "U", tone: "primary", radius: 22, doubleArc: true },
        ],
      },
      "h-given-33": {
        id: "h-given-33",
        caption: { "zh-HK": "題幹直接資料：$\\angle RTS = \\angle URV = 33^{\\circ}$", en: "Direct stem data: $\\angle RTS = \\angle URV = 33^{\\circ}$" },
        angles: [
          { vertex: "T", arm1: "R", arm2: "S", tone: "primary", radius: 44, label: "33°", labelOffset: [8, -2] },
          { vertex: "R", arm1: "U", arm2: "V", tone: "primary", radius: 40, label: "33°", labelOffset: [-4, -4] },
        ],
      },
      "h-let-x": {
        id: "h-let-x",
        caption: { "zh-HK": "角平分線：$RT$ 平分 $\\angle SRU$ 且 $\\angle URT = x \\implies \\angle SRT = x$", en: "Bisector gives $\\angle SRT = \\angle URT = x$" },
        segments: [
          { a: "R", b: "S", tone: "derived" },
          { a: "R", b: "T", tone: "derived" },
          { a: "R", b: "U", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "S", arm2: "T", tone: "derived", radius: 26, doubleArc: true, label: "x", labelOffset: [2, 10] },
          { vertex: "R", arm1: "T", arm2: "U", tone: "secondary", radius: 26, doubleArc: true, label: "x", labelOffset: [-8, 2] },
        ],
      },
      "h-alt-x": {
        id: "h-alt-x",
        caption: { "zh-HK": "平行線內錯角：$RT \\parallel VU \\implies \\angle URT = \\angle VUR = x$", en: "Alternate angles ($RT \\parallel VU$): $\\angle URT = \\angle VUR = x$" },
        segments: [
          { a: "T", b: "R", tone: "derived", parallelCount: 1 },
          { a: "U", b: "V", tone: "derived", parallelCount: 1 },
          { a: "R", b: "U", tone: "secondary", dashed: true },
        ],
        angles: [
          { vertex: "U", arm1: "V", arm2: "R", tone: "secondary", radius: 24, label: "x", labelOffset: [8, -4] },
          { vertex: "R", arm1: "T", arm2: "U", tone: "derived", radius: 26, label: "x", labelOffset: [-8, 2] },
        ],
      },
      "h-s3-q22-l0": {
        id: "h-s3-q22-l0",
        caption: {
          "zh-HK": "在 $\\triangle URT$ 中，由內角和知求出 $\\angle RTU$ 與 $\\angle URT$ 即可得 $\\angle RUT$",
          en: "In $\\triangle URT$, finding $\\angle RTU$ and $\\angle URT$ unlocks $\\angle RUT$",
        },
        polygons: [{ points: ["U", "R", "T"], tone: "derived" }],
        angles: [
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 28, label: "?", labelOffset: [8, 4] },
          { vertex: "T", arm1: "R", arm2: "U", tone: "secondary", radius: 38, label: "∠RTU", labelOffset: [12, -10] },
          { vertex: "R", arm1: "T", arm2: "U", tone: "secondary", radius: 28, label: "∠URT", labelOffset: [-16, 4] },
        ],
      },
      "h-same-seg-tv": {
        id: "h-same-seg-tv",
        caption: {
          "zh-HK": "連輔助弦 $TV$ 設 $\\angle VTR = x$，並由同弓形圓周角得 $\\angle VTU = 33^{\\circ}$",
          en: "Join chord $TV$, let $\\angle VTR = x$, and get $\\angle VTU = 33^{\\circ}$",
        },
        segments: [
          { a: "T", b: "V", tone: "auxiliary", dashed: true, label: "連 TV", labelOffset: [16, -24] },
          { a: "R", b: "T", tone: "derived" },
          { a: "U", b: "T", tone: "target" },
        ],
        angles: [
          { vertex: "T", arm1: "R", arm2: "V", tone: "derived", radius: 36, label: "x", labelOffset: [8, 2] },
          { vertex: "T", arm1: "V", arm2: "U", tone: "secondary", radius: 50, label: "33°", labelOffset: [0, -2] },
        ],
      },
      "h-s3-q22-vtu": {
        id: "h-s3-q22-vtu",
        caption: {
          "zh-HK": "對同弧 $UV$ 的圓周角：$\\angle VTU = \\angle URV = 33^{\\circ}$",
          en: "Angles in the same segment (arc $UV$): $\\angle VTU = \\angle URV = 33^{\\circ}$",
        },
        circleArcs: [{ centerId: "O", from: "U", to: "V", tone: "secondary", label: "同弧 UV", labelOffset: [-14, -10] }],
        segments: [
          { a: "T", b: "V", tone: "auxiliary", dashed: true },
          { a: "R", b: "U", tone: "secondary" },
          { a: "R", b: "V", tone: "secondary" },
          { a: "U", b: "T", tone: "derived" },
        ],
        angles: [
          { vertex: "R", arm1: "U", arm2: "V", tone: "secondary", radius: 40, label: "33°", labelOffset: [-4, -4] },
          { vertex: "T", arm1: "V", arm2: "U", tone: "derived", radius: 50, label: "33°", labelOffset: [0, -2] },
        ],
      },
      "h-s3-q22-vur": {
        id: "h-s3-q22-vur",
        caption: {
          "zh-HK": "對同弧 $VR$ 的圓周角：$\\angle VUR = \\angle VTR = x$",
          en: "Angles in the same segment (arc $VR$): $\\angle VUR = \\angle VTR = x$",
        },
        circleArcs: [{ centerId: "O", from: "V", to: "R", tone: "secondary", label: "同弧 VR", labelOffset: [12, -12] }],
        segments: [
          { a: "T", b: "V", tone: "auxiliary", dashed: true },
          { a: "T", b: "R", tone: "secondary" },
          { a: "U", b: "V", tone: "derived" },
          { a: "U", b: "R", tone: "derived" },
        ],
        angles: [
          { vertex: "T", arm1: "R", arm2: "V", tone: "secondary", radius: 36, label: "x", labelOffset: [8, 2] },
          { vertex: "U", arm1: "V", arm2: "R", tone: "derived", radius: 24, label: "x", labelOffset: [8, -4] },
        ],
      },
      "h-s3-q22-urt-srt": {
        id: "h-s3-q22-urt-srt",
        caption: {
          "zh-HK": "由 $RT \\parallel VU$ 內錯角得 $\\angle URT = x$，再由角平分線得 $\\angle SRT = x$",
          en: "Alternate angles ($RT \\parallel VU$) and bisector give $\\angle URT = \\angle SRT = x$",
        },
        segments: [
          { a: "T", b: "R", tone: "derived", parallelCount: 1 },
          { a: "U", b: "V", tone: "derived", parallelCount: 1 },
          { a: "R", b: "U", tone: "secondary", dashed: true },
          { a: "R", b: "S", tone: "derived" },
        ],
        angles: [
          { vertex: "U", arm1: "V", arm2: "R", tone: "secondary", radius: 24, label: "x", labelOffset: [8, -4] },
          { vertex: "R", arm1: "T", arm2: "U", tone: "derived", radius: 26, doubleArc: true, label: "x", labelOffset: [-8, 2] },
          { vertex: "R", arm1: "S", arm2: "T", tone: "derived", radius: 26, doubleArc: true, label: "x", labelOffset: [2, 10] },
        ],
      },
      "h-fwd-q22-25-step1": {
        id: "h-fwd-q22-25-step1",
        caption: {
          "zh-HK": "連弦 $TV$ 設 $\\angle VTR = x$，同弓形圓周角得 $\\angle VTU = 33^{\\circ}$ 與 $\\angle VUR = x$",
          en: "Join $TV$, let $\\angle VTR = x$, and find $\\angle VTU = 33^{\\circ}$ and $\\angle VUR = x$",
        },
        segments: [
          { a: "T", b: "V", tone: "auxiliary", dashed: true, label: "連 TV", labelOffset: [16, -24] },
          { a: "T", b: "R", tone: "secondary" },
          { a: "U", b: "T", tone: "derived" },
          { a: "U", b: "V", tone: "derived" },
        ],
        angles: [
          { vertex: "T", arm1: "V", arm2: "U", tone: "derived", radius: 50, label: "33°", labelOffset: [0, -2] },
          { vertex: "T", arm1: "R", arm2: "V", tone: "derived", radius: 36, label: "x", labelOffset: [8, 2] },
          { vertex: "U", arm1: "V", arm2: "R", tone: "derived", radius: 24, label: "x", labelOffset: [8, -4] },
        ],
      },
      "h-s2-cyclic-rstu": {
        id: "h-s2-cyclic-rstu",
        caption: {
          "zh-HK": "連輔助弦 $TV$：圓內接四邊形 $RSTU$ 對角為 $2x$ 與 $x + 66^{\\circ}$",
          en: "Join $TV$: opposite angles of cyclic quad $RSTU$ are $2x$ and $x + 66^{\\circ}$",
        },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "derived", dashed: true }],
        segments: [{ a: "T", b: "V", tone: "auxiliary", dashed: true }],
        angles: [
          { vertex: "R", arm1: "S", arm2: "U", tone: "secondary", radius: 28, label: "2x", labelOffset: [-14, 2] },
          { vertex: "T", arm1: "S", arm2: "U", tone: "derived", radius: 38, label: "x+66°", labelOffset: [12, -16] },
        ],
      },
      "h-cyclic-rstu": {
        id: "h-cyclic-rstu",
        caption: {
          "zh-HK": "圓內接四邊形 $RSTU$ 對角互補：$2x + (33^{\\circ}+x+33^{\\circ}) = 180^{\\circ} \\implies x=38^{\\circ}$",
          en: "Cyclic quad $RSTU$: $2x + (x+66^{\\circ}) = 180^{\\circ} \\implies x = 38^{\\circ}$",
        },
        polygons: [{ points: ["R", "S", "T", "U"], tone: "derived", dashed: true }],
        segments: [{ a: "T", b: "V", tone: "auxiliary", dashed: true }],
        angles: [
          { vertex: "T", arm1: "R", arm2: "V", tone: "derived", radius: 36, label: "38°", labelOffset: [10, 2] },
          { vertex: "U", arm1: "V", arm2: "R", tone: "secondary", radius: 24, label: "38°", labelOffset: [8, -4] },
          { vertex: "R", arm1: "T", arm2: "U", tone: "derived", radius: 26, label: "38°", labelOffset: [-10, 2] },
          { vertex: "R", arm1: "S", arm2: "T", tone: "derived", radius: 26, label: "38°", labelOffset: [2, 14] },
        ],
      },
      "h-fwd-q22-25-rtu": {
        id: "h-fwd-q22-25-rtu",
        caption: { "zh-HK": "$\\angle RTU = 38^{\\circ} + 33^{\\circ} = 71^{\\circ}$", en: "$\\angle RTU = 71^{\\circ}$" },
        segments: [
          { a: "T", b: "R", tone: "derived" },
          { a: "T", b: "U", tone: "derived" },
          { a: "T", b: "V", tone: "auxiliary", dashed: true },
        ],
        angles: [{ vertex: "T", arm1: "R", arm2: "U", tone: "derived", radius: 74, label: "71°", labelOffset: [16, -12] }],
      },
      "h-fwd-q22-25-final": {
        id: "h-fwd-q22-25-final",
        caption: { "zh-HK": "在 $\\triangle URT$ 中：$\\angle RUT = 180^{\\circ} - 38^{\\circ} - 71^{\\circ} = 71^{\\circ}$", en: "$\\angle RUT = 71^{\\circ}$" },
        polygons: [{ points: ["U", "R", "T"], tone: "derived" }],
        angles: [
          { vertex: "R", arm1: "T", arm2: "U", tone: "secondary", radius: 26, label: "38°", labelOffset: [-10, 2] },
          { vertex: "T", arm1: "R", arm2: "U", tone: "secondary", radius: 74, label: "71°", labelOffset: [16, -12] },
          { vertex: "U", arm1: "R", arm2: "T", tone: "target", radius: 28, label: "71°", labelOffset: [8, 4] },
        ],
      },
    },
  },
  {
    id: "dse-2025-p2-q21",
    questionId: "dse-2025-p2-q21",
    wave: 1,
    topicIds: ["jr-23", "jr-19"],
    badge: {
      "zh-HK": "Wave 1 · 長方形內高線與相似（Section A）",
      en: "Wave 1 · Perpendicular Distance & Similarity (Section A)",
    },
    title: {
      "zh-HK": "2025 P2 Q21 · 從 $E$ 作垂線到 $CD$：先算斜邊 $AD=25$ 再切入相似 $\\triangle EGD$",
      en: "2025 P2 Q21 · Drop EG ⊥ CD: Solve AD = 25 Then Use Right Similarity",
    },
    topicTag: {
      "zh-HK": "jr-23 平面圖形求積 · 面積倒推邊長與相似三角形",
      en: "jr-23 Mensuration · Area & Right Triangle Similarity",
    },
    summary: {
      "zh-HK":
        "看到「$E$ 到 $CD$ 的垂直距離」要先畫出垂足 $G$（$EG \\perp CD$）。由 $\\triangle ADE$ 的面積 $150$ 與 $AE=20$ 先解出 $DE=15$ 和 $AD=25$，長方形角 $\\angle ADC=90^{\\circ}$ 立即互餘出 $\\triangle EGD \\sim \\triangle DEA$，一口氣求得 $EG=9$。",
      en: "Drop perpendicular $EG \\perp CD$. Using $\\mathrm{Area}(\\triangle ADE) = 150$ and $AE = 20$ gives $DE = 15$ and $AD = 25$. Complementary angles at $D$ give $\\triangle EGD \\sim \\triangle DEA$ (AAA), yielding $EG = 9$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 為一長方形", en: "$ABCD$ is a rectangle" },
        translationId: "t-rect",
      },
      { text: { "zh-HK": "。已知 ", en: ". It is given that " } },
      {
        text: { "zh-HK": "$AE=20\\text{ cm}$ 及 $\\angle AED=90^{\\circ}$", en: "$AE=20\\text{ cm}$ and $\\angle AED=90^{\\circ}$" },
        translationId: "t-right",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\triangle ADE$ 的面積為 $150\\text{ cm}^2$", en: "the area of $\\triangle ADE$ is $150\\text{ cm}^2$" },
        translationId: "t-area",
      },
      { text: { "zh-HK": "，則", en: ", then " } },
      {
        text: { "zh-HK": "由 $E$ 至 $CD$ 的垂直距離為", en: "the perpendicular distance from $E$ to $CD$ is" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q21-25-rect",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "長方形直角", en: "Rectangle angle" },
        stemFact: { "zh-HK": "$ABCD$ 為長方形 ($\\angle ADC = 90^{\\circ}$)", en: "Rectangle ($\\angle ADC = 90^{\\circ}$)" },
        markNote: {
          "zh-HK": "在角落 $D$ 標出長方形直角 $\\angle ADC = 90^{\\circ}$",
          en: "Mark right angle $\\angle ADC = 90^{\\circ}$ at corner $D$",
        },
        highlightId: "h-given-rect",
        persistentOverlay: {
          angles: [{ vertex: "D", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 }],
        },
      },
      {
        id: "dm-q21-25-tri",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "已知直角與邊長", en: "Leg & 90°" },
        stemFact: { "zh-HK": "$AE = 20\\text{ cm},\\ \\angle AED = 90^{\\circ}$", en: "$AE = 20\\text{ cm},\\ \\angle AED = 90^{\\circ}$" },
        markNote: {
          "zh-HK": "標出 $AE = 20$ 與直角記號 $\\angle AED = 90^{\\circ}$",
          en: "Label $AE = 20$ and right angle at $E$",
        },
        highlightId: "h-given-tri",
        persistentOverlay: {
          segments: [{ a: "A", b: "E", tone: "primary", strokeHidden: true, label: "20", labelOffset: [-14, -10] }],
          angles: [{ vertex: "E", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 14 }],
        },
      },
      {
        id: "dm-q21-25-area",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle ADE) = 150\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle ADE) = 150\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在 $\\triangle ADE$ 內部標上藍色 $150\\text{ cm}^2$",
          en: "Label blue $150\\text{ cm}^2$ inside $\\triangle ADE$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [{ points: ["A", "D", "E"], tone: "primary", strokeHidden: true, fillHidden: true, label: "150 cm²", labelOffset: [-10, 14] }],
        },
      },
      {
        id: "dm-q21-25-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求距離", en: "Target" },
        stemFact: { "zh-HK": "由 $E$ 至 $CD$ 的垂直距離", en: "Perp. distance from $E$ to $CD$" },
        markNote: {
          "zh-HK": "從 $E$ 水平向右畫垂線落點標「?」（往 $CD$ 距離）",
          en: "Indicate horizontal perpendicular distance from $E$ to $CD$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [{ a: "E", b: "G", tone: "target", dashed: true, label: "?", labelOffset: [0, -14] }],
          angles: [{ vertex: "G", arm1: "E", arm2: "D", tone: "target", rightAngle: true, radius: 13 }],
          points: [{ id: "G", tone: "target", label: "G", labelOffset: [16, 4], dotHidden: true }],
        },
      },
    ],
    translations: [
      {
        id: "t-area",
        cue: {
          "zh-HK": "$\\triangle ADE$ 面積 $= 150\\text{ cm}^2$（配 $\\angle AED = 90^{\\circ}$ 與 $AE = 20$）",
          en: "$\\mathrm{Area}(\\triangle ADE) = 150\\text{ cm}^2$ (with $\\angle AED = 90^{\\circ}$ and $AE = 20$)",
        },
        translation: {
          "zh-HK": "直角三角形面積就是兩直角邊乘積的一半！由 $\\frac{1}{2}(AE)(DE) = 150$ 與已知 $AE = 20$ 即可解出另一直角邊 $DE$，再由畢氏定理求出斜邊 $AD$！",
          en: "Area of a right triangle equals $\\frac{1}{2} \\times \\text{leg}_1 \\times \\text{leg}_2$: combining $\\frac{1}{2}(AE)(DE) = 150$ with $AE = 20$ unlocks leg $DE$, and Pythagoras then yields hypotenuse $AD$!",
        },
        figureAction: {
          "zh-HK": "由面積 $150$ 與 $AE = 20$ 順勢解出 $\\triangle ADE$ 其餘兩邊 $DE$ 與斜邊 $AD$",
          en: "Use Area $= 150$ and $AE = 20$ to unlock the remaining sides $DE$ and $AD$ of right $\\triangle ADE$",
        },
        highlightId: "h-s2-area",
        reasonChips: [
          {
            id: "rc-q21-25-t1",
            label: { "zh-HK": "直角 △ 面積與畢氏定理（求 DE 與 AD）", en: "Right △ area & Pyth. theorem (DE, AD)" },
            highlightId: "h-s2-area",
          },
        ],
      },
      {
        id: "t-right",
        cue: { "zh-HK": "$AE=20$ 且 $\\angle AED=90^{\\circ}$", en: "$AE=20$ and $\\angle AED=90^{\\circ}$" },
        translation: {
          "zh-HK": "直角頂點為 $E$（不是 $D$），畫出過 $E$ 的 $CD$ 垂線 $EG$ 後，$\\angle EGD = 90^{\\circ}$ 與 $\\angle AED = 90^{\\circ}$ 對應！",
          en: "The right angle sits at $E$; dropping $EG \\perp CD$ matches $\\angle EGD = 90^{\\circ}$ with $\\angle AED = 90^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "觀察相似直角三角形 $\\triangle EGD \\sim \\triangle DEA$",
          en: "Compare right $\\triangle EGD$ and $\\triangle AED$",
        },
        highlightId: "h-s2-right",
        reasonChips: [
          {
            id: "rc-q21-25-t2",
            label: { "zh-HK": "作垂線 EG ⊥ CD 得相似 △", en: "Drop EG ⊥ CD → similar △s" },
            highlightId: "h-s2-right",
          },
        ],
      },
      {
        id: "t-rect",
        cue: { "zh-HK": "$ABCD$ 為一長方形 ($\\angle ADC = 90^{\\circ}$)", en: "$ABCD$ is a rectangle ($\\angle ADC = 90^{\\circ}$)" },
        translation: {
          "zh-HK": "在頂點 $D$ 處 $\\angle ADE + \\angle EDG = 90^{\\circ}$，而直角 $\\triangle ADE$ 裡 $\\angle ADE + \\angle EAD = 90^{\\circ}$，於是 $\\angle EDG = \\angle EAD$，立刻證出 $\\triangle EGD \\sim \\triangle DEA$（AAA）！",
          en: "At corner $D$, $\\angle ADE + \\angle EDG = 90^{\\circ} = \\angle ADE + \\angle EAD$, so $\\angle EDG = \\angle EAD$ and $\\triangle EGD \\sim \\triangle DEA$ (AAA)!",
        },
        figureAction: {
          "zh-HK": "對比直角旁的互餘角 $\\angle EDG = \\angle EAD$，接通相似比",
          en: "Match complementary angles $\\angle EDG = \\angle EAD$",
        },
        highlightId: "h-s2-rect-comp",
        reasonChips: [
          {
            id: "rc-q21-25-t3",
            label: { "zh-HK": "長方形角落互餘得 AAA 相似", en: "Complementary ∠s at D → AAA" },
            highlightId: "h-s2-rect-comp",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q21-25-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $E$ 至 $CD$ 的垂直距離 $EG$", en: "Goal: find perpendicular $EG$" },
        questionPrompt: {
          "zh-HK": "題目問「垂直距離」，但圖上還沒畫出這條垂線！先設點 $G$ 在 $CD$ 上且 $EG \\perp CD$。",
          en: "The perpendicular line isn't drawn yet! Drop point $G$ onto $CD$ so $EG \\perp CD$.",
        },
        move: {
          "zh-HK": "作垂線 $EG \\perp CD$，我們便清楚目標是直角 $\\triangle EGD$ 的直角邊 $EG$。",
          en: "Draw auxiliary segment $EG \\perp CD$ — now we clearly want leg $EG$ of right $\\triangle EGD$.",
        },
        needsLabel: {
          "zh-HK": "怎樣用大三角形 $\\triangle AED$ 來求小直角邊 $EG$？",
          en: "Link $\\triangle EGD$ to $\\triangle AED$ via similarity",
        },
        reasoning: {
          from: { "zh-HK": "點 E 到邊 CD 的垂直距離（作垂足 G）", en: "Perp. distance from E to CD (drop foot G)" },
          theorem: { "zh-HK": "作垂線構造直角三角形 (EG ⊥ CD)", en: "Construct perpendicular EG ⊥ CD" },
          to: { "zh-HK": "轉化目標：求直角 △EGD 的直角邊 EG", en: "Goal becomes leg EG of right △EGD" },
        },
        highlightId: "h-draw-eg",
        calloutOffset: [20, -98],
        reasonChips: [
          {
            id: "rc-q21-25-l0",
            label: { "zh-HK": "作垂線 EG ⊥ CD", en: "Draw perpendicular EG ⊥ CD" },
            highlightId: "h-draw-eg",
          },
        ],
        unlockAuxOps: [
          { op: "addPoint", id: "G", x: 460, y: 201 },
          { op: "addLabel", pointId: "G", text: "G", ox: 12, oy: 4 },
          { op: "addSegment", a: "E", b: "G", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "q21-25-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "相似比例 $\\dfrac{EG}{DE} = \\dfrac{DE}{AD}$：求 $DE$ 與 $AD$",
          en: "Ratio $\\frac{EG}{DE} = \\frac{DE}{AD}$: find $DE$ and $AD$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle EGD$ 與 $\\triangle AED$ 同為直角三角形且在頂點 $D$ 互餘（$\\angle EDG = \\angle EAD$），所以相似！",
          en: "Right triangles $\\triangle EGD$ and $\\triangle AED$ share complementary acute angles at $D$, so $\\triangle EGD \\sim \\triangle DEA$ (AAA)!",
        },
        move: {
          "zh-HK": "寫出對應邊比：$\\dfrac{EG}{DE} = \\dfrac{DE}{AD} \\implies EG = \\dfrac{DE^2}{AD}$，所以只要算出 $\\triangle ADE$ 的另兩邊 $DE$ 與 $AD$！",
          en: "Corresponding sides give $\\frac{EG}{DE} = \\frac{DE}{AD} \\implies EG = \\frac{DE^2}{AD}$. Just find $DE$ and $AD$!",
        },
        needsLabel: {
          "zh-HK": "從面積 $150$ 與 $AE=20$ 推出 $DE$ 與 $AD$",
          en: "Compute $DE$ and $AD$ from Area $= 150$",
        },
        reasoning: {
          from: { "zh-HK": "∠EGD = ∠AED = 90°；長方形角 D 互餘得 ∠EDG = ∠EAD", en: "∠EGD = ∠AED = 90°; ∠EDG = ∠EAD at corner D" },
          theorem: { "zh-HK": "相似三角形 + 對應邊成比例 (AAA + corr. sides, ∼ △s)", en: "AAA + corr. sides, ∼ △s" },
          to: { "zh-HK": "EG / DE = DE / AD（轉求 DE 與 AD）", en: "EG / DE = DE / AD (need DE & AD)" },
        },
        highlightId: "h-s3-sim-egd",
        reasonChips: [
          {
            id: "rc-q21-25-l1",
            label: { "zh-HK": "相似三角形對應邊比例", en: "corr. sides, △EGD ~ △DEA" },
            highlightId: "h-s3-sim-egd",
          },
        ],
      },
      {
        id: "q21-25-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "由已知鎖定直角 $\\triangle ADE$ 的 $DE$ 與 $AD$", en: "Determine $DE$ and $AD$ in right $\\triangle ADE$" },
        questionPrompt: {
          "zh-HK": "題目給了直角邊 $AE=20$ 及面積 $150$，如何算出另一直角邊 $DE$ 與斜邊 $AD$？",
          en: "With leg $AE=20$ and area $150$, how do we get leg $DE$ and hypotenuse $AD$?",
        },
        move: {
          "zh-HK": "先由直角三角形面積 $\\frac{1}{2}(AE)(DE) = 150$（$AE = 20$）解出 $DE$，再於直角 $\\triangle ADE$ 套畢氏定理 $AD = \\sqrt{AE^2 + DE^2}$，即可回頂層代入 $EG = \\frac{DE^2}{AD}$ 完成全題！",
          en: "Use right-triangle area $\\frac{1}{2}(AE)(DE) = 150$ ($AE = 20$) to unlock $DE$, then apply Pythagoras $AD = \\sqrt{AE^2 + DE^2}$ — everything needed for $EG = \\frac{DE^2}{AD}$ is now closed!",
        },
        reasoning: {
          from: { "zh-HK": "直角 △ADE 中 AE = 20、∠AED = 90° 且面積 = 150 cm²", en: "Right △ADE with AE = 20, ∠AED = 90° & Area = 150 cm²" },
          theorem: { "zh-HK": "三角形面積公式 + 畢氏定理 (Area of △ + Pyth. theorem)", en: "Area of △ + Pyth. theorem" },
          to: { "zh-HK": "先鎖定 DE 再求出斜邊 AD", en: "Determine leg DE, then hypotenuse AD" },
        },
        highlightId: "h-tri-ade-sides",
        calloutOffset: [-89, -74],
        reasonChips: [
          {
            id: "rc-q21-25-l2",
            label: { "zh-HK": "三角形面積與畢氏定理", en: "Triangle area & Pyth. theorem" },
            highlightId: "h-tri-ade-sides",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由 $\\triangle ADE$ 面積求出 $DE$", en: "Find $DE$ from Area($\\triangle ADE$)" },
        latex: "\\dfrac{1}{2}(20)(DE) = 150 \\implies DE = 15\\text{ cm}",
        explanation: {
          "zh-HK": "利用直角 $\\triangle ADE$ 兩直角邊 $AE=20$ 與 $DE$ 的乘積一半等於 $150$，解得 $DE=15$。",
          en: "Using $\\angle AED = 90^{\\circ}$, $\\frac{1}{2}(20)(DE)=150$ gives $DE = 15\\text{ cm}$.",
        },
        highlightId: "h-fwd-q21-1",
        reasonChips: [
          {
            id: "rc-q21-25-f1",
            label: { "zh-HK": "三角形面積公式 / Area = ½bh", en: "Area of △ = ½bh" },
            highlightId: "h-fwd-q21-1",
            derivedOverlay: {
              segments: [{ a: "D", b: "E", tone: "derived", strokeHidden: true, label: "15", labelOffset: [16, -6] }],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "用畢氏定理求長方形底邊 $AD$", en: "Find hypotenuse $AD$ via Pythagoras" },
        latex: "AD = \\sqrt{20^{2} + 15^{2}} = 25\\text{ cm}",
        explanation: {
          "zh-HK": "$15, 20, 25$ 正是 $3\\text{-}4\\text{-}5$ 直角三角形的 $5$ 倍，算得斜邊 $AD = 25\\text{ cm}$。",
          en: "$AD = \\sqrt{20^2 + 15^2} = 25\\text{ cm}$ ($3\\text{-}4\\text{-}5$ scaled by $5$).",
        },
        highlightId: "h-fwd-q21-2",
        reasonChips: [
          {
            id: "rc-q21-25-f2",
            label: { "zh-HK": "畢氏定理 / Pyth. theorem", en: "Pythagoras' theorem" },
            highlightId: "h-fwd-q21-2",
            derivedOverlay: {
              segments: [{ a: "A", b: "D", tone: "derived", strokeHidden: true, label: "25", labelOffset: [0, 18] }],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "作垂線 $EG \\perp CD$ 並由相似三角形出 $EG$", en: "Solve $EG$ via similar triangles" },
        latex: [
          "\\triangle EGD \\sim \\triangle DEA \\quad (\\text{AAA})",
          "\\dfrac{EG}{DE} = \\dfrac{DE}{AD} \\implies EG = \\dfrac{15^{2}}{25} = 9\\text{ cm}\\quad (\\text{選 B})",
        ],
        explanation: {
          "zh-HK": "在 $D$ 處 $\\angle EDG = 90^{\\circ} - \\angle ADE = \\angle EAD$，得相似比算出 $EG = 9\\text{ cm}$（選 B）。",
          en: "Since $\\angle EDG = \\angle EAD$, $\\triangle EGD \\sim \\triangle DEA$ (AAA), yielding $EG = 9\\text{ cm}$ (Option B).",
        },
        highlightId: "h-sim-egd",
        calloutOffset: [98, 89],
        reasonChips: [
          {
            id: "rc-q21-25-f3",
            label: { "zh-HK": "相似三角形對應邊比例 / EG = 9", en: "corr. sides ratio → EG = 9" },
            highlightId: "h-sim-egd",
            derivedOverlay: {
              segments: [{ a: "E", b: "G", tone: "target", strokeHidden: true, label: "9", labelOffset: [0, -14] }],
              angles: [{ vertex: "G", arm1: "E", arm2: "D", tone: "target", rightAngle: true, radius: 13 }],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "長方形內直角頂點貼近邊角（例如 $E$ 在長方形內而 $\\angle AED=90^{\\circ}$）時，引垂線往相鄰長方形邊，必然借助「長方形角 $90^{\\circ}$ 互餘」做出 AAA 相似。",
      en: "Inside a rectangle, a right triangle anchored on one side pairs cleanly with a perpendicular dropped to the adjacent side via complementary angles at the corner ($90^{\\circ}$).",
    },
    commonTrap: {
      "zh-HK": "錯用底面積比誤求 $E$ 到 $AD$ 的高（$12\\text{ cm}$，誤選 C），或者把 $DE=15\\text{ cm}$ 當成垂直距離（誤選 D）。",
      en: "Finding the perpendicular from $E$ to $AD$ ($12\\text{ cm}$, C) instead of $CD$, or stopping at $DE=15\\text{ cm}$ (D).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "將對角分比或相似比例對應邊倒轉拼湊成 $8$。", en: "Mismatches corresponding sides to get $8$." },
        check: { "zh-HK": "由對應邊看 $\\frac{EG}{DE} = \\frac{DE}{AD}$，不是比 $AE=20$。", en: "Check matching hypotenuse: $DE$ in $\\triangle EGD$ corresponds to $AD$ in $\\triangle AED$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$EG = \\frac{15^2}{25} = 9\\text{ cm}$。", en: "Correct: $EG = \\frac{15^2}{25} = 9\\text{ cm}$." },
        check: { "zh-HK": "$DE=15,\\ AD=25$，由 $\\triangle EGD \\sim \\triangle DEA$ 得 $EG = 9$。", en: "$DE=15, AD=25 \\implies EG = 9$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "算出 $12$ 是「從 $E$ 至 $AD$」的高度，看錯邊名！", en: "$12$ is the perpendicular distance from $E$ to $AD$, not $CD$!" },
        check: { "zh-HK": "題目問「由 $E$ 至 $CD$」的水平垂距（$= 9\\text{ cm}$），不是至底邊 $AD$。", en: "Read carefully: distance from $E$ to $CD$, not $AD$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "把斜段 $DE = 15\\text{ cm}$ 當成至 $CD$ 的垂直距離。", en: "Mistakes $DE=15\\text{ cm}$ for perpendicular distance to $CD$." },
        check: { "zh-HK": "$DE$ 傾斜著連往 $D$，垂直距離要更短（$9 < 15$）。", en: "$DE$ is oblique to $CD$; the perpendicular distance $EG = 9 < 15$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：由 $E$ 至 $CD$ 的垂直距離 $EG$", en: "Target: perpendicular distance $EG$ to $CD$" },
        segments: [
          { a: "E", b: "G", tone: "target", dashed: true, label: "EG = ?", labelOffset: [0, -14] },
          { a: "C", b: "D", tone: "secondary" },
        ],
        angles: [{ vertex: "G", arm1: "E", arm2: "D", tone: "target", rightAngle: true, radius: 13 }],
        points: [{ id: "G", tone: "target", label: "G", labelOffset: [16, 4], dotHidden: true }],
      },
      "h-given-rect": {
        id: "h-given-rect",
        caption: { "zh-HK": "題幹直接資料：長方形直角 $\\angle ADC = 90^{\\circ}$", en: "Direct stem data: right corner $\\angle ADC = 90^{\\circ}$" },
        angles: [{ vertex: "D", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 }],
      },
      "h-given-tri": {
        id: "h-given-tri",
        caption: { "zh-HK": "題幹直接資料：$AE = 20\\text{ cm}$ 與 $\\angle AED = 90^{\\circ}$", en: "Direct stem data: $AE = 20\\text{ cm}$ and $\\angle AED = 90^{\\circ}$" },
        segments: [{ a: "A", b: "E", tone: "primary", label: "20", labelOffset: [-14, -10] }],
        angles: [{ vertex: "E", arm1: "A", arm2: "D", tone: "primary", rightAngle: true, radius: 14 }],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle ADE) = 150\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle ADE) = 150\\text{ cm}^2$" },
        polygons: [{ points: ["A", "D", "E"], tone: "primary", label: "150 cm²", labelOffset: [-10, 14] }],
      },
      "h-draw-eg": {
        id: "h-draw-eg",
        caption: { "zh-HK": "作垂線 $EG \\perp CD$ 於點 $G$，鎖定所求邊 $EG$", en: "Drop $EG \\perp CD$ at $G$" },
        segments: [{ a: "E", b: "G", tone: "auxiliary", dashed: true, label: "作垂線 EG", labelOffset: [0, -14] }],
        angles: [{ vertex: "G", arm1: "E", arm2: "D", tone: "auxiliary", rightAngle: true, radius: 13 }],
      },
      "h-s2-area": {
        id: "h-s2-area",
        caption: {
          "zh-HK": "直角 $\\triangle ADE$ 面積 $= \\frac{1}{2}(AE)(DE) = 150$，可求 $DE$ 再由畢氏定理求 $AD$",
          en: "Right $\\triangle ADE$ has area $\\frac{1}{2}(AE)(DE)=150$, unlocking $DE$ and hypotenuse $AD$",
        },
        polygons: [{ points: ["A", "D", "E"], tone: "derived", label: "150 cm²", labelOffset: [-10, 14] }],
        segments: [
          { a: "A", b: "E", tone: "secondary", label: "20", labelOffset: [-14, -10] },
          { a: "D", b: "E", tone: "derived", dashed: true, label: "DE?", labelOffset: [18, -6] },
        ],
        angles: [{ vertex: "E", arm1: "A", arm2: "D", tone: "secondary", rightAngle: true, radius: 14 }],
      },
      "h-s2-right": {
        id: "h-s2-right",
        caption: {
          "zh-HK": "過 $E$ 作垂線 $EG \\perp CD$，配齊 $\\angle EGD = \\angle AED = 90^{\\circ}$",
          en: "Drop $EG \\perp CD$ to pair $\\angle EGD = 90^{\\circ}$ with $\\angle AED = 90^{\\circ}$",
        },
        polygons: [
          { points: ["E", "G", "D"], tone: "derived" },
          { points: ["A", "D", "E"], tone: "secondary", dashed: true },
        ],
        segments: [{ a: "E", b: "G", tone: "auxiliary", dashed: true, label: "EG ⊥ CD", labelOffset: [0, -14] }],
        angles: [
          { vertex: "G", arm1: "E", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", rightAngle: true, radius: 14 },
        ],
        points: [{ id: "G", tone: "auxiliary", label: "G", labelOffset: [16, 4], dotHidden: true }],
      },
      "h-s2-rect-comp": {
        id: "h-s2-rect-comp",
        caption: {
          "zh-HK": "長方形角落 $\\angle ADC = 90^{\\circ}$：互餘得 $\\angle EDG = \\angle EAD$",
          en: "Right corner $\\angle ADC = 90^{\\circ}$: complementary angles $\\angle EDG = \\angle EAD$",
        },
        polygons: [
          { points: ["E", "G", "D"], tone: "derived" },
          { points: ["A", "D", "E"], tone: "secondary", dashed: true },
        ],
        segments: [{ a: "E", b: "G", tone: "auxiliary", dashed: true }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 14 },
          { vertex: "D", arm1: "E", arm2: "G", tone: "derived", radius: 26, doubleArc: true },
          { vertex: "A", arm1: "D", arm2: "E", tone: "derived", radius: 26, doubleArc: true },
        ],
        points: [{ id: "G", tone: "auxiliary", label: "G", labelOffset: [16, 4], dotHidden: true }],
      },
      "h-s3-sim-egd": {
        id: "h-s3-sim-egd",
        caption: {
          "zh-HK": "$\\triangle EGD \\sim \\triangle DEA$（AAA）：對應邊 $\\frac{EG}{DE} = \\frac{DE}{AD}$",
          en: "$\\triangle EGD \\sim \\triangle DEA$ (AAA): $\\frac{EG}{DE} = \\frac{DE}{AD}$",
        },
        polygons: [
          { points: ["E", "G", "D"], tone: "derived", label: "△EDG", labelOffset: [9, 0] },
          { points: ["A", "D", "E"], tone: "secondary", dashed: true, label: "△ADE", labelOffset: [10, 4] },
        ],
        segments: [
          { a: "E", b: "G", tone: "target", dashed: true, label: "EG = ?", labelOffset: [0, -14] },
          { a: "D", b: "E", tone: "derived", label: "DE", labelOffset: [-18, 0] },
          { a: "A", b: "D", tone: "secondary", label: "AD", labelOffset: [0, 18] },
        ],
        angles: [
          { vertex: "G", arm1: "E", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", rightAngle: true, radius: 14 },
        ],
      },
      "h-fwd-q21-1": {
        id: "h-fwd-q21-1",
        caption: { "zh-HK": "在 $\\triangle ADE$ 中，由面積 $150 = \\frac{1}{2}(20)(DE)$ 得 $DE = 15$", en: "Area($\\triangle ADE$) $= 150 \\implies DE = 15$" },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "E", tone: "secondary", label: "20", labelOffset: [-14, -10] },
          { a: "D", b: "E", tone: "derived", label: "15", labelOffset: [16, -6] },
        ],
        angles: [{ vertex: "E", arm1: "A", arm2: "D", tone: "secondary", rightAngle: true, radius: 14 }],
      },
      "h-fwd-q21-2": {
        id: "h-fwd-q21-2",
        caption: { "zh-HK": "在直角 $\\triangle ADE$ 中，畢氏定理得 $AD = \\sqrt{20^2 + 15^2} = 25$", en: "In right $\\triangle ADE$, Pythagoras gives $AD = 25$" },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "E", tone: "secondary", label: "20", labelOffset: [-14, -10] },
          { a: "D", b: "E", tone: "secondary", label: "15", labelOffset: [16, -6] },
          { a: "A", b: "D", tone: "derived", label: "25", labelOffset: [0, 18] },
        ],
        angles: [{ vertex: "E", arm1: "A", arm2: "D", tone: "secondary", rightAngle: true, radius: 14 }],
      },
      "h-tri-ade-sides": {
        id: "h-tri-ade-sides",
        caption: { "zh-HK": "在 $\\triangle ADE$ 中，由面積得 $DE = 15$，畢氏定理得 $AD = 25$", en: "In $\\triangle ADE$: area gives $DE = 15$, Pythagoras gives $AD = 25$" },
        polygons: [{ points: ["A", "D", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "E", tone: "secondary", label: "20", labelOffset: [-14, -10] },
          { a: "D", b: "E", tone: "derived", label: "15", labelOffset: [16, -6] },
          { a: "A", b: "D", tone: "derived", label: "25", labelOffset: [0, 18] },
        ],
        angles: [{ vertex: "E", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 14 }],
      },
      "h-sim-egd": {
        id: "h-sim-egd",
        caption: {
          "zh-HK": "互餘角使 $\\triangle EGD \\sim \\triangle DEA$（AAA）：$\\frac{EG}{DE} = \\frac{DE}{AD} \\implies EG = 9$",
          en: "Complementary angles give $\\triangle EGD \\sim \\triangle DEA$: $EG = 9$",
        },
        polygons: [
          { points: ["E", "G", "D"], tone: "derived", label: "△EDG", labelOffset: [9, 0] },
          { points: ["A", "D", "E"], tone: "secondary", dashed: true, label: "△ADE", labelOffset: [10, 4] },
        ],
        segments: [
          { a: "E", b: "G", tone: "target", dashed: true, label: "EG = 9", labelOffset: [0, -14] },
          { a: "D", b: "E", tone: "derived", label: "15", labelOffset: [-18, 0] },
          { a: "A", b: "D", tone: "secondary", label: "25", labelOffset: [0, 18] },
        ],
        angles: [
          { vertex: "G", arm1: "E", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", rightAngle: true, radius: 14 },
        ],
      },
    },
  },
  {
    id: "dse-2025-p2-q18",
    questionId: "dse-2025-p2-q18",
    wave: 1,
    topicIds: ["jr-22", "jr-19"],
    badge: {
      "zh-HK": "Wave 1 · 畢氏逆定理與雙重相似（Section A）",
      en: "Wave 1 · Converse of Pythagoras & Similarity (Section A)",
    },
    title: {
      "zh-HK": "2025 P2 Q18 · 兩重隱藏直角：$25\\text{-}60\\text{-}65$ ＋ 比例相似推出大直角",
      en: "2025 P2 Q18 · Two Hidden Right Angles: Converse of Pythagoras + Similarity",
    },
    topicTag: {
      "zh-HK": "jr-22 畢氏定理的逆定理 · 兩邊成比例且夾角相等",
      en: "jr-22 Converse of Pythagoras · SAS Similarity",
    },
    summary: {
      "zh-HK":
        "這題沒有標出任何一個直角，全靠兩條線索自己解鎖兩個直角：一邊用 $25^2+60^2=65^2$ 判出 $XZ \\perp WY$；另一邊用 $WY:XY=XY:YZ$ 證出 $\\triangle WXY \\sim \\triangle XZY$ 把直角送到大頂角 $\\angle WXY$，子母直角三角形一次求得 $XY=156$。",
      en: "No right angles are printed! First unlock $\\angle XZW = 90^{\\circ}$ from $25^2 + 60^2 = 65^2$, then unlock $\\angle WXY = 90^{\\circ}$ from $\\triangle WXY \\sim \\triangle XZY$ (SAS). Both unlock $\\triangle WXZ \\sim \\triangle XYZ$ to give $XY=156$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中所示為三角形 $WXY$。令 $Z$ 為位於 $WY$ 上的一點，使得 ", en: "The figure shows the triangle $WXY$. Let $Z$ be a point lying on $WY$ such that " } },
      {
        text: { "zh-HK": "$WY:XY=XY:YZ$", en: "$WY:XY=XY:YZ$" },
        translationId: "t-ratio",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: {
          "zh-HK": "$WX=65\\text{ cm}$、$WZ=25\\text{ cm}$ 及 $XZ=60\\text{ cm}$",
          en: "$WX=65\\text{ cm}$, $WZ=25\\text{ cm}$ and $XZ=60\\text{ cm}$",
        },
        translationId: "t-sides",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$XY=$", en: "$XY=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q18-25-sides",
        kind: "equal",
        kindLabel: { "zh-HK": "三邊長度", en: "Three lengths" },
        stemFact: { "zh-HK": "$WX=65,\\ WZ=25,\\ XZ=60$", en: "$WX=65,\\ WZ=25,\\ XZ=60$" },
        markNote: {
          "zh-HK": "把 $\\triangle WXZ$ 的三邊標上藍色長度 $65, 25, 60$",
          en: "Label blue lengths $65, 25, 60$ on $\\triangle WXZ$",
        },
        highlightId: "h-given-sides",
        persistentOverlay: {
          segments: [
            { a: "W", b: "X", tone: "primary", strokeHidden: true, label: "65", labelOffset: [-16, -12] },
            { a: "W", b: "Z", tone: "primary", strokeHidden: true, label: "25", labelOffset: [0, 18] },
            { a: "X", b: "Z", tone: "primary", strokeHidden: true, label: "60", labelOffset: [16, 0] },
          ],
        },
      },
      {
        id: "dm-q18-25-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "邊長比例", en: "Side ratio" },
        stemFact: { "zh-HK": "$WY:XY = XY:YZ$", en: "$WY:XY = XY:YZ$" },
        markNote: {
          "zh-HK": "記號公共角 $\\angle Y$ 夾著大三角形與右小三角形",
          en: "Mark shared angle $\\angle Y$ between $\\triangle WXY$ and $\\triangle XZY$",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          angles: [{ vertex: "Y", arm1: "X", arm2: "Z", tone: "primary", radius: 24 }],
        },
      },
      {
        id: "dm-q18-25-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $XY$", en: "Find $XY$" },
        markNote: {
          "zh-HK": "在右斜邊 $XY$ 標出紅色目標「XY = ?」",
          en: "Mark target 'XY = ?' on segment $XY$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [{ a: "X", b: "Y", tone: "target", strokeHidden: true, label: "XY = ?", labelOffset: [22, -16] }],
        },
      },
    ],
    translations: [
      {
        id: "t-sides",
        cue: {
          "zh-HK": "$WX=65,\\ WZ=25,\\ XZ=60$",
          en: "$WX=65,\\ WZ=25,\\ XZ=60$",
        },
        translation: {
          "zh-HK": "$\\triangle WXZ$ 已知全部三邊 $WZ = 25,\\ XZ = 60,\\ WX = 65$，檢驗兩短邊平方和是否等於最長邊平方（$WZ^2 + XZ^2 = WX^2$），由「畢氏定理的逆定理」得 $\\angle XZW = 90^{\\circ}$，再由「直線上的鄰角」得 $\\angle XZY = 90^{\\circ}$！",
          en: "With all three sides $WZ = 25,\\ XZ = 60,\\ WX = 65$ of $\\triangle WXZ$ given, checking $WZ^2 + XZ^2 = WX^2$ via the converse of Pythagoras' theorem yields $\\angle XZW = 90^{\\circ}$, and adjacent angles on straight line $WZY$ give $\\angle XZY = 90^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "在點 $Z$ 兩側亮出隱藏直角 $\\angle XZW = \\angle XZY = 90^{\\circ}$",
          en: "Reveal hidden right angles at $Z$",
        },
        highlightId: "h-converse",
        reasonChips: [
          {
            id: "rc-q18-25-t1",
            label: { "zh-HK": "畢氏定理的逆定理 + 直線上的鄰角 → ∠XZY = 90°", en: "Converse of Pyth. + adj. ∠s → 90° at Z" },
            highlightId: "h-converse",
          },
        ],
      },
      {
        id: "t-ratio",
        cue: {
          "zh-HK": "$WY:XY = XY:YZ$",
          en: "$WY:XY = XY:YZ$",
        },
        translation: {
          "zh-HK": "比例寫成 $\\frac{WY}{XY}=\\frac{XY}{ZY}$ 再配公共角 $\\angle Y$，由「兩邊成比例且夾角相等」直接證出 $\\triangle WXY \\sim \\triangle XZY$，故對應角 $\\angle WXY = \\angle XZY$（配合 $\\angle XZY = 90^{\\circ}$ 即得大直角）！",
          en: "$\\frac{WY}{XY}=\\frac{XY}{ZY}$ plus common angle $\\angle Y$ directly proves $\\triangle WXY \\sim \\triangle XZY$ (ratio of 2 sides, inc. ∠), so $\\angle WXY = \\angle XZY$!",
        },
        figureAction: {
          "zh-HK": "以兩邊成比例且夾角相等證出 $\\triangle WXY \\sim \\triangle XZY$，推出 $\\angle WXY = \\angle XZY$",
          en: "Show $\\triangle WXY \\sim \\triangle XZY$ (ratio of 2 sides, inc. ∠) so $\\angle WXY = \\angle XZY$",
        },
        highlightId: "h-sas-sim",
        reasonChips: [
          {
            id: "rc-q18-25-t2",
            label: { "zh-HK": "兩邊成比例且夾角相等 → △WXY ∼ △XZY", en: "ratio of 2 sides, inc. ∠ → △WXY ∼ △XZY" },
            highlightId: "h-sas-sim",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "q18-25-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $XY$", en: "Goal: find $XY$" },
        questionPrompt: {
          "zh-HK": "$XY$ 位於右側 $\\triangle XZY$，如何與左側已知三邊的 $\\triangle WXZ$ 透過相似三角形對應邊比例掛鉤？",
          en: "$XY$ lies in right-side $\\triangle XZY$. How can we link it to left-side $\\triangle WXZ$ via corresponding sides?",
        },
        move: {
          "zh-HK": "若能證明 $\\angle XZW = \\angle XZY = 90^{\\circ}$ 與大角 $\\angle WXY = 90^{\\circ}$，便得子母相似 $\\triangle WXZ \\sim \\triangle XYZ$，由「相似三角形對應邊」直接列出 $\\frac{XY}{WX} = \\frac{XZ}{WZ}$ 鎖定 $XY$！",
          en: "Once both $\\angle XZY = 90^{\\circ}$ and $\\angle WXY = 90^{\\circ}$ are proved, $\\triangle WXZ \\sim \\triangle XYZ$ gives corresponding-sides ratio $\\frac{XY}{WX} = \\frac{XZ}{WZ}$ to determine $XY$!",
        },
        needsLabel: {
          "zh-HK": "尚欠證明兩個隱藏直角：先證 $\\angle WXY = \\angle XZY$，再證 $\\angle XZY = 90^{\\circ}$",
          en: "Still need both right angles: first prove $\\angle WXY = \\angle XZY$, then $\\angle XZY = 90^{\\circ}$",
        },
        proofReasons: [
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        reasoning: {
          from: { "zh-HK": "目標 XY 連回已知三邊 △WXZ（待證 ∠XZY = 90° 與 ∠WXY = 90°）", en: "Link target XY to known △WXZ (need ∠XZY = 90° & ∠WXY = 90°)" },
          theorem: { "zh-HK": "相似三角形對應邊 (corr. sides, ∼ △s)", en: "corr. sides, ∼ △s" },
          to: { "zh-HK": "XY / WX = XZ / WZ（鎖定 XY）", en: "XY / WX = XZ / WZ (solve XY)" },
        },
        highlightId: "h-s3-q18-l0",
        reasonChips: [
          {
            id: "rc-q18-25-l0",
            label: { "zh-HK": "相似三角形對應邊比例 (XY / WX = XZ / WZ)", en: "corr. sides, ~ △s (XY / WX = XZ / WZ)" },
            highlightId: "h-s3-q18-l0",
          },
        ],
      },
      {
        id: "q18-25-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "先證明 $\\triangle WXY \\sim \\triangle XZY$，把兩隻角連成 $\\angle WXY = \\angle XZY$", en: "Prove $\\triangle WXY \\sim \\triangle XZY$ so $\\angle WXY = \\angle XZY$" },
        questionPrompt: {
          "zh-HK": "題幹給出 $WY:XY = XY:YZ$，這組連比配公共角 $\\angle Y$ 能直接證出哪兩個三角形相似？",
          en: "Given $WY:XY = XY:YZ$ with common angle $\\angle Y$, which two triangles are similar?",
        },
        move: {
          "zh-HK": "由 $\\frac{WY}{XY} = \\frac{XY}{ZY}$ 與公共角 $\\angle Y$，「兩邊成比例且夾角相等」直接證出 $\\triangle WXY \\sim \\triangle XZY$，故對應角 $\\angle WXY = \\angle XZY$！如此兩隻隱藏直角全部收斂成只需證明 $\\angle XZY = 90^{\\circ}$。",
          en: "By $\\frac{WY}{XY} = \\frac{XY}{ZY}$ and common $\\angle Y$, ratio of 2 sides, inc. $\\angle$ directly proves $\\triangle WXY \\sim \\triangle XZY$, so $\\angle WXY = \\angle XZY$ — reducing both right angles to proving $\\angle XZY = 90^{\\circ}$!",
        },
        needsLabel: {
          "zh-HK": "兩角已連通，最後只需從 $\\triangle WXZ$ 三邊證明 $\\angle XZY = 90^{\\circ}$",
          en: "Both angles linked; now only need to prove $\\angle XZY = 90^{\\circ}$ from $\\triangle WXZ$",
        },
        proofReasons: [
          { id: "similar-2sides", zh: "兩邊成比例且夾角相等", en: "ratio of 2 sides, inc. ∠" },
        ],
        reasoning: {
          from: { "zh-HK": "WY : XY = XY : YZ 與公共角 ∠Y", en: "WY : XY = XY : YZ & common ∠Y" },
          theorem: { "zh-HK": "兩邊成比例且夾角相等 (ratio of 2 sides, inc. ∠)", en: "ratio of 2 sides, inc. ∠" },
          to: { "zh-HK": "△WXY ∼ △XZY ⟹ ∠WXY = ∠XZY", en: "△WXY ∼ △XZY ⟹ ∠WXY = ∠XZY" },
        },
        highlightId: "h-sas-sim",
        reasonChips: [
          {
            id: "rc-q18-25-l1",
            label: { "zh-HK": "兩邊成比例且夾角相等 (△WXY ∼ △XZY)", en: "ratio of 2 sides, inc. ∠ (△WXY ∼ △XZY)" },
            highlightId: "h-sas-sim",
          },
        ],
      },
      {
        id: "q18-25-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "接通已知：證明 $\\angle XZW = 90^{\\circ}$ 及鄰角 $\\angle XZY = 90^{\\circ}$", en: "Reach givens: prove $\\angle XZW = 90^{\\circ}$ & $\\angle XZY = 90^{\\circ}$" },
        questionPrompt: {
          "zh-HK": "左邊 $\\triangle WXZ$ 已知全部三邊 $25, 60, 65$，如何證明 $XZ \\perp WY$？",
          en: "Left $\\triangle WXZ$ has all three sides $25, 60, 65$. How do we prove $XZ \\perp WY$?",
        },
        move: {
          "zh-HK": "檢驗 $WZ^2 + XZ^2 = WX^2$，由「畢氏定理的逆定理」得 $\\angle XZW = 90^{\\circ}$；再由直線 $WZY$ 上的鄰角得 $\\angle XZY = 90^{\\circ}$，立即令上層 $\\angle WXY = \\angle XZY = 90^{\\circ}$ 一併成立！",
          en: "Check $WZ^2 + XZ^2 = WX^2$: converse of Pythagoras' theorem confirms $\\angle XZW = 90^{\\circ}$, and adjacent angles on straight line $WZY$ give $\\angle XZY = 90^{\\circ}$, unlocking $\\angle WXY = 90^{\\circ}$ above!",
        },
        proofReasons: [
          { id: "converse-pyth", zh: "畢氏定理的逆定理", en: "converse of Pyth. theorem" },
          { id: "adj-st-line", zh: "直線上的鄰角", en: "adj. ∠s on st. line" },
        ],
        reasoning: {
          from: { "zh-HK": "△WXZ 三邊 WZ = 25、XZ = 60、WX = 65 與直線 WZY", en: "Sides WZ = 25, XZ = 60, WX = 65 of △WXZ & line WZY" },
          theorem: { "zh-HK": "畢氏定理的逆定理 + 直線上的鄰角 (converse of Pyth. theorem + adj. ∠s on st. line)", en: "converse of Pyth. theorem + adj. ∠s on st. line" },
          to: { "zh-HK": "∠XZW = 90° ⟹ ∠XZY = 90°", en: "∠XZW = 90° ⟹ ∠XZY = 90°" },
        },
        highlightId: "h-converse",
        reasonChips: [
          {
            id: "rc-q18-25-l2",
            label: { "zh-HK": "畢氏定理的逆定理 + 直線上的鄰角", en: "converse of Pyth. theorem + adj. ∠s" },
            highlightId: "h-converse",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "畢氏定理逆定理＋鄰角定出底部直角", en: "Prove $XZ \\perp WY$ via converse of Pythagoras & adj. ∠s" },
        latex: [
          "WZ^{2} + XZ^{2} = 25^{2} + 60^{2} = 4225 = 65^{2} = WX^{2}",
          "\\therefore \\angle XZW = 90^{\\circ}\\ (\\text{畢氏定理的逆定理}),\\quad \\angle XZY = 180^{\\circ}-90^{\\circ}=90^{\\circ}\\ (\\text{直線上的鄰角})",
        ],
        explanation: {
          "zh-HK": "驗證兩短邊平方和等於最長邊平方得 $\\angle XZW = 90^{\\circ}$，再由直線 $WZY$ 上的鄰角確認 $\\angle XZY = 90^{\\circ}$。",
          en: "Checking $25^2 + 60^2 = 65^2$ confirms $\\angle XZW = 90^{\\circ}$ (converse of Pyth. theorem), and adjacent angles on straight line $WZY$ give $\\angle XZY = 90^{\\circ}$.",
        },
        highlightId: "h-converse",
        calloutOffset: [138, 96],
        reasonChips: [
          {
            id: "rc-q18-25-f1",
            label: { "zh-HK": "畢氏定理的逆定理 + 直線上的鄰角", en: "converse of Pyth. + adj. ∠s on st. line" },
            highlightId: "h-converse",
            derivedOverlay: {
              angles: [
                { vertex: "Z", arm1: "W", arm2: "X", tone: "derived", rightAngle: true, radius: 14 },
                { vertex: "Z", arm1: "X", arm2: "Y", tone: "derived", rightAngle: true, radius: 14 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由比例相似證出大角 $\\angle WXY = 90^{\\circ}$", en: "Show $\\angle WXY = 90^{\\circ}$ via SAS similarity" },
        latex: [
          "\\dfrac{WY}{XY} = \\dfrac{XY}{ZY} \\text{ 且 } \\angle WYX = \\angle XYZ",
          "\\therefore \\triangle WXY \\sim \\triangle XZY\\ (\\text{兩邊成比例且夾角相等}) \\implies \\angle WXY = \\angle XZY = 90^{\\circ}",
        ],
        explanation: {
          "zh-HK": "題幹比例配合公共角 $\\angle Y$（兩邊成比例且夾角相等），把第 1 步已證的 $\\angle XZY = 90^{\\circ}$ 對應到大頂角 $\\angle WXY$。",
          en: "Side proportion plus shared $\\angle Y$ shows $\\triangle WXY \\sim \\triangle XZY$ (ratio of 2 sides, inc. ∠), transferring Step 1's $\\angle XZY = 90^{\\circ}$ to $\\angle WXY = 90^{\\circ}$.",
        },
        highlightId: "h-sas-sim",
        calloutOffset: [263, -22],
        reasonChips: [
          {
            id: "rc-q18-25-f2",
            label: { "zh-HK": "兩邊成比例且夾角相等", en: "ratio of 2 sides, inc. ∠" },
            highlightId: "h-sas-sim",
            derivedOverlay: {
              angles: [{ vertex: "X", arm1: "W", arm2: "Y", tone: "derived", rightAngle: true, radius: 16 }],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "利用已證雙直角推出相似三角形並算出 $XY$", en: "Compute $XY$ via $\\triangle WXZ \\sim \\triangle XYZ$" },
        latex: [
          "\\angle WXZ + \\angle ZXY = 90^{\\circ} = \\angle ZXY + \\angle Y \\implies \\triangle WXZ \\sim \\triangle XYZ \\quad (\\text{AAA})",
          "\\dfrac{XY}{WX} = \\dfrac{XZ}{WZ} \\implies XY = 65 \\times \\dfrac{60}{25} = 156\\text{ cm}\\quad (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "由第 1、2 步已證的兩隻直角互餘得三對角相等（$\\triangle WXZ \\sim \\triangle XYZ$，AAA），再由相似三角形對應邊成比例立出 $XY = 156\\text{ cm}$（選 C）。",
          en: "Using both proved right angles from Steps 1–2, complementary acute angles give $\\triangle WXZ \\sim \\triangle XYZ$ (AAA), and corresponding sides yield $XY = 65 \\times \\frac{60}{25} = 156\\text{ cm}$ (Option C).",
        },
        highlightId: "h-mother-child",
        calloutOffset: [11, 29],
        reasonChips: [
          {
            id: "rc-q18-25-f3",
            label: { "zh-HK": "相似三角形對應邊比例 / XY = 156", en: "corr. sides, AAA → XY = 156" },
            highlightId: "h-mother-child",
            derivedOverlay: {
              segments: [{ a: "X", b: "Y", tone: "target", strokeHidden: true, label: "156", labelOffset: [16, -14] }],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "題目若出現「一串邊長 + $WY:XY=XY:YZ$」卻沒畫直角，多半要先驗勾股數開啟垂線直角，再用「兩邊成比例且夾角相等」開啟頂點直角！",
      en: "When no right angles are drawn but Pythagorean triples ($25\\text{-}60\\text{-}65$) meet a continued proportion $WY:XY = XY:YZ$, unlock both right angles first before reading off the length ratio.",
    },
    commonTrap: {
      "zh-HK": "算出 $YZ = \\frac{60^2}{25} = 144$ 後就停手選了 B，或者最後誤把整條底邊 $WY = 25 + 144 = 169$ 當成 $XY$（選 D）。",
      en: "Stopping halfway at $YZ = 144$ (Option B) or finding full hypotenuse $WY = 25 + 144 = 169$ (Option D) instead of $XY = 156$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算錯 $YZ$ 或把 $144 - 13 = 131$ 拼湊成 A。", en: "Arithmetic error near $144$ yielding $131$." },
        check: { "zh-HK": "相似比 $\\frac{XY}{65} = \\frac{60}{25} = \\frac{12}{5}$，必出 $13 \\times 12 = 156$。", en: "$XY = 65 \\times \\frac{12}{5} = 156$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "算出的 $144$ 是底邊右側段 $YZ$ 的長度，不是斜邊 $XY$！", en: "$144$ is $YZ$, not $XY$!" },
        check: { "zh-HK": "還要在直角 $\\triangle XZY$ 用 $XY = \\sqrt{60^2 + 144^2} = 156$（或直接由相似比 $\\frac{XY}{65} = \\frac{60}{25} = \\frac{12}{5}$ 得 $XY = 156$）。", en: "Use $XY = \\sqrt{60^2+144^2} = 156$ or $\\frac{XY}{65} = \\frac{60}{25}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$XY = 65 \\times \\frac{60}{25} = 156\\text{ cm}$。", en: "Correct: $XY = 156\\text{ cm}$." },
        check: { "zh-HK": "兩處隱藏直角確認後，由相似比 $\\frac{XY}{65} = \\frac{60}{25}$ 立即算出 $XY = 156$。", en: "Confirmed both right angles; $\\frac{XY}{65} = \\frac{60}{25}$ yields $156$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "算出的 $169$ 是整條大底邊 $WY = 25 + 144 = 169$。", en: "$169$ is full base $WY = 25 + 144$, not $XY$." },
        check: { "zh-HK": "$169$ 是最長邊 $WY$，而題目問較短的大股 $XY$（$156$）。", en: "$WY = 169$ is the hypotenuse; $XY = 156$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：邊長 $XY$", en: "Target segment: $XY$" },
        segments: [{ a: "X", b: "Y", tone: "target", label: "XY = ?", labelOffset: [22, -16] }],
      },
      "h-given-sides": {
        id: "h-given-sides",
        caption: { "zh-HK": "題幹直接資料：$\\triangle WXZ$ 三邊 $WX=65,\\ WZ=25,\\ XZ=60$", en: "Direct stem data: $WX=65,\\ WZ=25,\\ XZ=60$" },
        polygons: [{ points: ["W", "X", "Z"], tone: "primary" }],
        segments: [
          { a: "W", b: "X", tone: "primary", label: "65", labelOffset: [-16, -12] },
          { a: "W", b: "Z", tone: "primary", label: "25", labelOffset: [0, 18] },
          { a: "X", b: "Z", tone: "primary", label: "60", labelOffset: [16, 0] },
        ],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$WY:XY = XY:YZ$（於公共角 $\\angle Y$ 兩旁）", en: "Direct stem data: $WY:XY = XY:YZ$ around shared $\\angle Y$" },
        segments: [
          { a: "W", b: "Y", tone: "primary" },
          { a: "X", b: "Y", tone: "primary" },
          { a: "Z", b: "Y", tone: "primary" },
        ],
        angles: [{ vertex: "Y", arm1: "X", arm2: "Z", tone: "primary", radius: 24 }],
      },
      "h-converse": {
        id: "h-converse",
        caption: { "zh-HK": "$25^2 + 60^2 = 65^2 \\implies \\angle XZW = 90^{\\circ}$ 與 $\\angle XZY = 90^{\\circ}$", en: "$25^2 + 60^2 = 65^2 \\implies \\angle XZW = \\angle XZY = 90^{\\circ}$" },
        polygons: [{ points: ["W", "X", "Z"], tone: "derived" }],
        angles: [
          { vertex: "Z", arm1: "W", arm2: "X", tone: "derived", rightAngle: true, radius: 14 },
          { vertex: "Z", arm1: "X", arm2: "Y", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
      "h-sas-sim": {
        id: "h-sas-sim",
        caption: { "zh-HK": "$\\triangle WXY \\sim \\triangle XZY$（SAS）$\\implies \\angle WXY = \\angle XZY = 90^{\\circ}$", en: "$\\triangle WXY \\sim \\triangle XZY$ (SAS) $\\implies \\angle WXY = 90^{\\circ}$" },
        polygons: [
          { points: ["W", "X", "Y"], tone: "secondary", dashed: true },
          { points: ["X", "Z", "Y"], tone: "derived" },
        ],
        angles: [
          { vertex: "Y", arm1: "X", arm2: "Z", tone: "secondary", radius: 24, label: "公共角", labelOffset: [-18, -14] },
          { vertex: "X", arm1: "W", arm2: "Y", tone: "derived", rightAngle: true, radius: 16 },
          { vertex: "Z", arm1: "X", arm2: "Y", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
      "h-s3-q18-l0": {
        id: "h-s3-q18-l0",
        caption: {
          "zh-HK": "若能確認 $\\angle XZW = 90^{\\circ}$ 與 $\\angle WXY = 90^{\\circ}$，便得子母相似 $\\triangle WXZ \\sim \\triangle XYZ$",
          en: "Once $\\angle XZW = 90^{\\circ}$ and $\\angle WXY = 90^{\\circ}$ hold, $\\triangle WXZ \\sim \\triangle XYZ$ (AAA) yields $XY$",
        },
        polygons: [
          { points: ["W", "X", "Z"], tone: "secondary", dashed: true },
          { points: ["X", "Z", "Y"], tone: "derived" },
        ],
        segments: [{ a: "X", b: "Y", tone: "target", label: "XY = ?", labelOffset: [22, -16] }],
        angles: [
          { vertex: "Z", arm1: "X", arm2: "Y", tone: "secondary", rightAngle: true, radius: 14 },
          { vertex: "X", arm1: "W", arm2: "Y", tone: "derived", rightAngle: true, radius: 16 },
        ],
      },
      "h-mother-child": {
        id: "h-mother-child",
        caption: {
          "zh-HK": "子母直角 $\\triangle WXZ \\sim \\triangle XYZ$（AAA）：對應邊 $\\frac{XY}{65} = \\frac{60}{25} \\implies XY = 156$",
          en: "Right similarity $\\triangle WXZ \\sim \\triangle XYZ$ (AAA): $\\frac{XY}{65} = \\frac{60}{25} \\implies XY = 156$",
        },
        polygons: [
          { points: ["W", "X", "Z"], tone: "secondary", label: "△WXZ", labelOffset: [-3, 10] },
          { points: ["X", "Z", "Y"], tone: "derived", label: "XY/65 = 60/25", labelOffset: [41, -134] },
        ],
        segments: [{ a: "X", b: "Y", tone: "target", label: "156", labelOffset: [16, -14] }],
        angles: [
          { vertex: "Z", arm1: "W", arm2: "X", tone: "secondary", rightAngle: true, radius: 14 },
          { vertex: "Z", arm1: "X", arm2: "Y", tone: "derived", rightAngle: true, radius: 14 },
          { vertex: "W", arm1: "X", arm2: "Z", tone: "secondary", radius: 26 },
          { vertex: "X", arm1: "Z", arm2: "Y", tone: "secondary", radius: 34 },
          { vertex: "X", arm1: "W", arm2: "Z", tone: "derived", radius: 36, doubleArc: true },
          { vertex: "Y", arm1: "X", arm2: "Z", tone: "derived", radius: 28, doubleArc: true },
        ],
      },
    },
  },
];
