import type { LabPrototype } from "../types.ts";

export const WAVE_6_2016: LabPrototype[] = [
  {
    id: "dse-2016-p2-q40",
    questionId: "dse-2016-p2-q40",
    wave: 6,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 6 · 雙切線、直徑直角與交錯弓形（Section B）",
      en: "Wave 6 · Double Tangents, Diameter 90° & Alt. Segment (Section B)",
    },
    title: {
      "zh-HK": "2016 P2 Q40 · 連 $BD$ 得等腰切線 $56^{\\circ}$ 搬至 $\\angle BAD$，直徑直角一減得 $34^{\\circ}$",
      en: "2016 P2 Q40 · Join $BD$: Tangent Base $56^{\\circ} \\to \\angle BAD$, Diameter $90^{\\circ} \\implies \\angle AQB = 34^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 切線性質、交錯弓形的圓周角與半圓上的圓周角",
      en: "cp-11 Circle Properties · Tangent Properties, Alt. Segment & Semi-circle",
    },
    summary: {
      "zh-HK":
        "這題只需連一條輔助弦 $BD$ 即可四步收工！由圓外一點 $P$ 的切線性質知 $PB = PD$，在等腰 $\\triangle PBD$ 算出底角 $\\angle PBD = (180^{\\circ} - 68^{\\circ}) \\div 2 = 56^{\\circ}$；再由交錯弓形的圓周角直接把 $56^{\\circ}$ 搬到 $\\angle BAD = 56^{\\circ}$。最後看直徑 $AC$：由半圓上的圓周角得 $\\angle ABC = 90^{\\circ}$（即 $\\angle ABQ = 90^{\\circ}$），在直角 $\\triangle ABQ$ 用內角和立即算出 $\\angle AQB = 90^{\\circ} - 56^{\\circ} = 34^{\\circ}$！",
      en: "Just one auxiliary chord $BD$ unlocks the entire question! By tangent properties, $PB = PD$, so isosceles $\\triangle PBD$ gives $\\angle PBD = (180^{\\circ} - 68^{\\circ})/2 = 56^{\\circ}$. By $\\angle$ in alt. segment, $\\angle BAD = 56^{\\circ}$. Since $AC$ is a diameter, $\\angle ABQ = \\angle ABC = 90^{\\circ}$ ($\\angle$ in semi-circle), giving $\\angle AQB = 90^{\\circ} - 56^{\\circ} = 34^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AC$ 是圓 $ABCD$ 的直徑", en: "$AC$ is a diameter of the circle $ABCD$" },
        translationId: "t-diam-abq",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$PB$ 及 $PD$ 是該圓的切線", en: "$PB$ and $PD$ are tangents to the circle" },
        translationId: "t-tan-isos",
      },
      { text: { "zh-HK": "。$AD$ 的延長線與 $BC$ 的延長線相交於 $Q$。若 ", en: ". $AD$ produced and $BC$ produced meet at $Q$. If " } },
      {
        text: { "zh-HK": "$\\angle BPD = 68^{\\circ}$", en: "$\\angle BPD = 68^{\\circ}$" },
        translationId: "t-alt-bad",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle AQB =$", en: "$\\angle AQB =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q40-16-bpd",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BPD = 68^{\\circ}$", en: "$\\angle BPD = 68^{\\circ}$" },
        markNote: {
          "zh-HK": "在右下切線交點 $P$ 標出 $\\angle BPD = 68^{\\circ}$",
          en: "Mark $\\angle BPD = 68^{\\circ}$ at tangent intersection $P$",
        },
        highlightId: "h-given-bpd",
        persistentOverlay: {
          angles: [
            { vertex: "P", arm1: "D", arm2: "B", tone: "primary", label: "68°", radius: 28 },
          ],
        },
      },
      {
        id: "dm-q40-16-tan",
        kind: "equal",
        kindLabel: { "zh-HK": "雙切線等長", en: "Equal tangents" },
        stemFact: { "zh-HK": "$PB = PD$（切線性質）", en: "$PB = PD$ (tangent properties)" },
        markNote: {
          "zh-HK": "在兩條切線 $PB$ 與 $PD$ 上加上單等號記號",
          en: "Mark single ticks on equal tangents $PB$ and $PD$",
        },
        highlightId: "h-given-tan",
        persistentOverlay: {
          segments: [
            { a: "P", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "P", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q40-16-diam",
        kind: "parallel",
        kindLabel: { "zh-HK": "圓的直徑", en: "Diameter" },
        stemFact: { "zh-HK": "$AC$ 為直徑", en: "$AC$ is a diameter" },
        markNote: {
          "zh-HK": "在直徑 $AC$ 旁標註「直徑」",
          en: "Label $AC$ as diameter",
        },
        highlightId: "h-given-diam",
        persistentOverlay: {
          segments: [
            { a: "A", b: "C", tone: "primary", strokeHidden: true, label: "直徑", labelOffset: [-34, -14] },
          ],
        },
      },
      {
        id: "dm-q40-16-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle AQB$", en: "Find $\\angle AQB$" },
        markNote: {
          "zh-HK": "在最右尖角 $Q$ 標上紅色「?」",
          en: "Mark target $\\angle AQB$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "Q", arm1: "A", arm2: "B", tone: "target", label: "?", radius: 34 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-tan-isos",
        cue: {
          "zh-HK": "雙切線 $PB, PD$ 配 $\\angle BPD = 68^{\\circ}$：連弦 $BD$ 構造等腰 $\\triangle PBD$",
          en: "Tangents $PB = PD$ + $\\angle BPD = 68^{\\circ}$: join $BD$ to form isosceles $\\triangle PBD$",
        },
        translation: {
          "zh-HK": "看到圓外一點 $P$ 引出兩條切線 $PB, PD$，立刻連輔助弦 $BD$！由切線性質得 $PB = PD$，配合等腰三角形底角與內角和即可由頂角 $\\angle BPD = 68^{\\circ}$ 求出底角 $\\angle PBD$！",
          en: "Join chord $BD$. Tangent properties give $PB = PD$, so base angles of isosceles $\\triangle PBD$ together with $\\angle BPD = 68^{\\circ}$ determine $\\angle PBD$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $BD$，在等腰 $\\triangle PBD$ 標出等底角 $\\angle PBD = \\angle PDB$",
          en: "Join chord $BD$ and mark equal base angles $\\angle PBD = \\angle PDB$",
        },
        highlightId: "h-fwd-16q40-1",
        reasonChips: [
          {
            id: "rc-16q40-t1",
            label: { "zh-HK": "切線性質＋等腰底角 (求 ∠PBD)", en: "tangent prop. + isos. △ (find ∠PBD)" },
            highlightId: "h-fwd-16q40-1",
          },
        ],
      },
      {
        id: "t-alt-bad",
        cue: {
          "zh-HK": "交錯弓形的圓周角將 $\\angle PBD$ 搬到左側頂點 $\\angle BAD$",
          en: "Angle in alternate segment transfers $\\angle PBD$ to $\\angle BAD$",
        },
        translation: {
          "zh-HK": "切線 $PB$ 與弦 $BD$ 夾出 $\\angle PBD$，它對面弓形的圓周角正是 $\\angle BAD$！由交錯弓形的圓周角直接建立 $\\angle BAD = \\angle PBD$。",
          en: "By $\\angle$ in alt. segment for tangent $PB$ and chord $BD$, we immediately get $\\angle BAD = \\angle PBD$!",
        },
        figureAction: {
          "zh-HK": "透過交錯弓形的圓周角把 $\\angle PBD$ 搬至左側 $\\angle BAD$",
          en: "Transfer $\\angle PBD$ to $\\angle BAD$ via alt. segment",
        },
        highlightId: "h-t-alt-bad",
        reasonChips: [
          {
            id: "rc-16q40-t2",
            label: { "zh-HK": "交錯弓形的圓周角 (∠BAD = ∠PBD)", en: "∠ in alt. segment (∠BAD = ∠PBD)" },
            highlightId: "h-t-alt-bad",
          },
        ],
      },
      {
        id: "t-diam-abq",
        cue: {
          "zh-HK": "直徑 $AC$ 送來直角 $\\angle ABQ = 90^{\\circ}$，直接鎖死 $\\triangle ABQ$",
          en: "Diameter $AC$ gives $\\angle ABQ = 90^{\\circ}$ right inside $\\triangle ABQ$",
        },
        translation: {
          "zh-HK": "$AC$ 為直徑，由半圓上的圓周角得 $\\angle ABC = 90^{\\circ}$，即大三角形 $\\triangle ABQ$ 是直角三角形！配合 $\\angle BAQ$（即 $\\angle BAD$），由內角和即可求得 $\\angle AQB = 90^{\\circ} - \\angle BAD$！",
          en: "Diameter $AC$ gives $\\angle ABC = 90^{\\circ}$ ($\\angle$ in semi-circle), making $\\triangle ABQ$ right-angled so $\\angle AQB = 90^{\\circ} - \\angle BAD$!",
        },
        figureAction: {
          "zh-HK": "在 $B$ 點標出直角 $90^{\\circ}$，把目標 $\\angle AQB$ 鎖在直角 $\\triangle ABQ$ 內",
          en: "Mark $90^{\\circ}$ at $B$ and lock target $\\angle AQB$ inside right $\\triangle ABQ$",
        },
        highlightId: "h-fwd-16q40-3",
        reasonChips: [
          {
            id: "rc-16q40-t3",
            label: { "zh-HK": "半圓上的圓周角 (∠ABQ = 90°)", en: "∠ in semi-circle (∠ABQ = 90°)" },
            highlightId: "h-fwd-16q40-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "16q40-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把 $\\angle AQB$ 放進大三角形 $\\triangle ABQ$ 用內角和求",
          en: "Goal: find $\\angle AQB$ using angle sum of $\\triangle ABQ$",
        },
        questionPrompt: {
          "zh-HK": "$\\angle AQB$ 所在的大三角形 $\\triangle ABQ$ 中，我們需要先找哪兩隻內角？",
          en: "Inside $\\triangle ABQ$, which two angles determine $\\angle AQB$?",
        },
        move: {
          "zh-HK": "只要找到 $\\angle ABQ$（支線 A）與 $\\angle BAQ$（支線 B），用 $180^{\\circ}$ 一減就立刻算出 $\\angle AQB$！",
          en: "Find $\\angle ABQ$ (Branch A) and $\\angle BAQ$ (Branch B); then $\\angle AQB = 180^{\\circ} - \\angle ABQ - \\angle BAQ$!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\angle ABQ$ 與 $\\angle BAQ$",
          en: "Find $\\angle ABQ$ (A) and $\\angle BAQ$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "△ABQ 內的 ∠ABQ 與 ∠BAQ", en: "∠ABQ & ∠BAQ in △ABQ" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "Angle sum of triangle (∠ sum of △)" },
          to: { "zh-HK": "目標角 ∠AQB", en: "Target ∠AQB" },
        },
        highlightId: "h-fwd-16q40-4",
        reasonChips: [
          {
            id: "rc-16q40-l0",
            label: { "zh-HK": "鎖定 △ABQ 內角和", en: "∠ sum of △ABQ" },
            highlightId: "h-fwd-16q40-4",
          },
        ],
      },
      {
        id: "16q40-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由直徑 $AC$ 得半圓直角 $\\angle ABQ = \\angle ABC = 90^{\\circ}$",
          en: "Branch A reaches givens: diameter $AC \\implies \\angle ABQ = 90^{\\circ}$",
        },
        questionPrompt: {
          "zh-HK": "$AC$ 是直徑、$B$-$C$-$Q$ 共線，所以 $\\angle ABQ$ 等於多少度？",
          en: "Since $AC$ is a diameter and $BCQ$ is straight, what is $\\angle ABQ$?",
        },
        move: {
          "zh-HK": "半圓上的圓周角直接給出 $\\angle ABC = 90^{\\circ}$，亦即 $\\angle ABQ = 90^{\\circ}$！",
          en: "Angle in semi-circle immediately gives $\\angle ABQ = \\angle ABC = 90^{\\circ}$!",
        },
        reasoning: {
          from: { "zh-HK": "直徑 AC 及直線 BCQ", en: "Diameter AC & straight line BCQ" },
          theorem: { "zh-HK": "半圓上的圓周角 (∠ in semi-circle)", en: "Angle in semi-circle (∠ in semi-circle)" },
          to: { "zh-HK": "∠ABQ = ∠ABC = 90°", en: "∠ABQ = ∠ABC = 90°" },
        },
        highlightId: "h-fwd-16q40-3",
        reasonChips: [
          {
            id: "rc-16q40-l1a",
            label: { "zh-HK": "半圓上的圓周角 (90°)", en: "∠ in semi-circle (90°)" },
            highlightId: "h-fwd-16q40-3",
          },
        ],
      },
      {
        id: "16q40-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 B：連輔助弦 $BD$，用交錯弓形的圓周角把 $\\angle BAD$ 轉成求 $\\angle PBD$",
          en: "Branch B: join $BD$ and redirect $\\angle BAD$ to $\\angle PBD$ via alt. segment",
        },
        questionPrompt: {
          "zh-HK": "已知角度 $\\angle BPD = 68^{\\circ}$ 在切點 $B, D$ 外側——連哪條弦就能用交錯弓形的圓周角把 $\\angle BAD$ 連到切線 $PB$？",
          en: "Which chord connects $\\angle BAD$ directly to tangent $PB$ via the alternate segment theorem?",
        },
        move: {
          "zh-HK": "連輔助弦 $BD$！由交錯弓形的圓周角得 $\\angle BAD = \\angle PBD$，只要先在切線三角形 $\\triangle PBD$ 求底角 $\\angle PBD$！",
          en: "Join chord $BD$! By $\\angle$ in alt. segment, $\\angle BAD = \\angle PBD$—so find $\\angle PBD$ in $\\triangle PBD$!",
        },
        needsLabel: {
          "zh-HK": "在等腰 $\\triangle PBD$ 求出底角 $\\angle PBD$",
          en: "Find base $\\angle PBD$ in isosceles $\\triangle PBD$",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 BD；切線 PB 與夾角 ∠PBD", en: "Join chord BD; tangent PB & ∠PBD" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment)", en: "Angle in alternate segment (∠ in alt. segment)" },
          to: { "zh-HK": "∠BAQ (= ∠BAD) = ∠PBD", en: "∠BAQ (= ∠BAD) = ∠PBD" },
        },
        highlightId: "h-fwd-16q40-2",
        unlockAuxOps: [
          { op: "addSegment", a: "B", b: "D", role: "solution", solutionStep: 1 },
        ],
        reasonChips: [
          {
            id: "rc-16q40-l1b",
            label: { "zh-HK": "連 BD＋交錯弓形的圓周角", en: "Join BD + ∠ in alt. segment" },
            highlightId: "h-fwd-16q40-2",
          },
        ],
      },
      {
        id: "16q40-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由切線性質 $PB = PD$ 配合頂角 $\\angle BPD = 68^{\\circ}$ 求底角 $\\angle PBD$",
          en: "Branch B reaches givens: $PB = PD$ and $\\angle BPD = 68^{\\circ}$ determine base $\\angle PBD$",
        },
        questionPrompt: {
          "zh-HK": "已知頂角 $\\angle BPD = 68^{\\circ}$ 且 $PB = PD$，怎樣在等腰 $\\triangle PBD$ 表示底角 $\\angle PBD$？",
          en: "With $PB = PD$ and $\\angle BPD = 68^{\\circ}$, how is base angle $\\angle PBD$ determined in isosceles $\\triangle PBD$?",
        },
        move: {
          "zh-HK": "由等腰三角形底角與內角和得 $\\angle PBD = (180^{\\circ} - \\angle BPD) \\div 2$，再搬到 $\\angle BAD$ 並代回直角 $\\triangle ABQ$，整條推理鏈貫通！",
          en: "Base angles of isosceles $\\triangle PBD$ give $\\angle PBD = (180^{\\circ} - \\angle BPD)/2$, which transfers to $\\angle BAD$ and completes right $\\triangle ABQ$!",
        },
        reasoning: {
          from: { "zh-HK": "切線 PB = PD 及已知 ∠BPD = 68°", en: "Tangents PB = PD & given ∠BPD = 68°" },
          theorem: { "zh-HK": "切線性質 + 等腰三角形底角 (tangent prop. + base ∠s, isos. △)", en: "Tangent properties + base ∠s, isos. △" },
          to: { "zh-HK": "底角 ∠PBD = (180° − ∠BPD) ÷ 2", en: "Base ∠PBD = (180° − ∠BPD) ÷ 2" },
        },
        highlightId: "h-fwd-16q40-1",
        reasonChips: [
          {
            id: "rc-16q40-l2b",
            label: { "zh-HK": "切線性質＋等腰底角 (鎖定 ∠PBD)", en: "tangent prop. + isos. △ (find ∠PBD)" },
            highlightId: "h-fwd-16q40-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助弦 $BD$，由切線性質得等腰底角 $\\angle PBD = 56^{\\circ}$", en: "Join $BD$: tangent properties give base $\\angle PBD = 56^{\\circ}$" },
        latex: [
          "PB = PD \\quad (\\text{切線性質})",
          "\\angle PBD = \\angle PDB = \\dfrac{180^{\\circ} - 68^{\\circ}}{2} = 56^{\\circ} \\quad (\\text{等腰三角形底角及 } \\triangle\\text{內角和})",
        ],
        explanation: {
          "zh-HK": "連弦 $BD$。由圓外一點切線等長得 $PB = PD$，在等腰 $\\triangle PBD$ 算出底角 $\\angle PBD = 56^{\\circ}$。",
          en: "Join $BD$. Tangent properties give $PB = PD$, so base angles of isosceles $\\triangle PBD$ give $\\angle PBD = 56^{\\circ}$.",
        },
        highlightId: "h-fwd-16q40-1",
        reasonChips: [
          {
            id: "rc-16q40-f1",
            label: { "zh-HK": "切線性質＋等腰底角 (56°)", en: "tangent prop. + isos. △ (56°)" },
            highlightId: "h-fwd-16q40-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "D", arm2: "P", tone: "derived", label: "56°", radius: 34 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由交錯弓形的圓周角得 $\\angle BAD = 56^{\\circ}$", en: "Angle in alternate segment gives $\\angle BAD = 56^{\\circ}$" },
        latex: "\\angle BAD = \\angle PBD = 56^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "切線 $PB$ 與弦 $BD$ 的夾角等於對面弓形的圓周角，故 $\\angle BAD = 56^{\\circ}$（即 $\\angle BAQ = 56^{\\circ}$）。",
          en: "By $\\angle$ in alt. segment for tangent $PB$ and chord $BD$, $\\angle BAQ = \\angle BAD = 56^{\\circ}$.",
        },
        highlightId: "h-fwd-16q40-2",
        reasonChips: [
          {
            id: "rc-16q40-f2",
            label: { "zh-HK": "交錯弓形的圓周角 (56°)", en: "∠ in alt. segment (56°)" },
            highlightId: "h-fwd-16q40-2",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "D", arm2: "B", tone: "derived", label: "56°", radius: 32 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由直徑 $AC$ 得半圓直角 $\\angle ABQ = 90^{\\circ}$", en: "Diameter $AC$ gives right angle $\\angle ABQ = 90^{\\circ}$" },
        latex: "\\angle ABQ = \\angle ABC = 90^{\\circ} \\quad (\\text{半圓上的圓周角})",
        explanation: {
          "zh-HK": "因為 $AC$ 為直徑且 $B$-$C$-$Q$ 共線，由半圓上的圓周角得 $\\angle ABQ = 90^{\\circ}$。",
          en: "Since $AC$ is a diameter and $BCQ$ is a straight line, $\\angle ABQ = \\angle ABC = 90^{\\circ}$ ($\\angle$ in semi-circle).",
        },
        highlightId: "h-fwd-16q40-3",
        reasonChips: [
          {
            id: "rc-16q40-f3",
            label: { "zh-HK": "半圓上的圓周角 (90°)", en: "∠ in semi-circle (90°)" },
            highlightId: "h-fwd-16q40-3",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在直角 $\\triangle ABQ$ 算出 $\\angle AQB = 34^{\\circ}$", en: "Angle sum of right $\\triangle ABQ$ concludes $\\angle AQB = 34^{\\circ}$" },
        latex: "\\angle AQB = 180^{\\circ} - 90^{\\circ} - 56^{\\circ} = 34^{\\circ} \\quad (\\triangle\\text{內角和，選 D})",
        explanation: {
          "zh-HK": "在 $\\triangle ABQ$ 用三角形內角和，立得 $\\angle AQB = 90^{\\circ} - 56^{\\circ} = 34^{\\circ}$（選 D）。",
          en: "By angle sum of $\\triangle ABQ$, $\\angle AQB = 90^{\\circ} - 56^{\\circ} = 34^{\\circ}$ (Option D).",
        },
        highlightId: "h-fwd-16q40-4",
        reasonChips: [
          {
            id: "rc-16q40-f4",
            label: { "zh-HK": "△ABQ 內角和 (34°)", en: "∠ sum of △ABQ (34°)" },
            highlightId: "h-fwd-16q40-4",
            derivedOverlay: {
              angles: [
                { vertex: "Q", arm1: "A", arm2: "B", tone: "target", label: "34°", radius: 34 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "看到「圓外雙切線 $PB, PD$＋直徑 $AC$」，連切點弦 $BD$ 後用「等腰底角 $\\to$ 交錯弓形的圓周角 $\\to$ 半圓直角」四行秒殺！（且巧合地 $\\angle AQB = \\frac{1}{2}\\angle BPD$。）",
      en: "With double tangents $PB, PD$ and diameter $AC$, joining chord $BD$ chains isosceles base $\\to$ alt. segment $\\to$ semi-circle $90^{\\circ}$ cleanly (notice $\\angle AQB = \\frac{1}{2}\\angle BPD$)!",
    },
    commonTrap: {
      "zh-HK": "用 $90^{\\circ} - 68^{\\circ} = 22^{\\circ}$（選 A），忘記 $68^{\\circ}$ 是切線夾角 $\\angle BPD$，須先求底角 $56^{\\circ}$！",
      en: "Computing $90^{\\circ} - 68^{\\circ} = 22^{\\circ}$ (Option A) forgets to first find the base angle $56^{\\circ}$!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "直接拿 $90^{\\circ} - 68^{\\circ} = 22^{\\circ}$，把 $\\angle BPD$ 錯當成 $\\angle BAD$。", en: "Subtracted $90^{\\circ} - 68^{\\circ} = 22^{\\circ}$ directly." },
        check: { "zh-HK": "$\\angle BAD = (180^{\\circ} - 68^{\\circ}) \\div 2 = 56^{\\circ}$，故 $\\angle AQB = 90^{\\circ} - 56^{\\circ} = 34^{\\circ}$。", en: "$\\angle BAD = 56^{\\circ}$, so $\\angle AQB = 34^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "把 $56^{\\circ}$ 誤除以 $2$ 得 $28^{\\circ}$。", en: "Halved $56^{\\circ}$ to get $28^{\\circ}$." },
        check: { "zh-HK": "$\\triangle ABQ$ 內角和給 $90^{\\circ} - 56^{\\circ} = 34^{\\circ}$。", en: "$90^{\\circ} - 56^{\\circ} = 34^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "心算偏差錯把 $90^{\\circ} - 56^{\\circ}$ 算成 $32^{\\circ}$。", en: "Arithmetic slip ($32^{\\circ}$)." },
        check: { "zh-HK": "$90^{\\circ} - 56^{\\circ} = 34^{\\circ}$。", en: "$90^{\\circ} - 56^{\\circ} = 34^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$34^{\\circ}$。", en: "Correct: $34^{\\circ}$." },
        check: { "zh-HK": "另法驗算：連圓心 $OB, OD$ 得 $\\angle BOD = 180^{\\circ} - 68^{\\circ} = 112^{\\circ} \\implies \\angle BAD = 56^{\\circ} \\implies \\angle AQB = 34^{\\circ}$！", en: "Alt check: $\\angle BOD = 112^{\\circ} \\implies \\angle BAD = 56^{\\circ} \\implies \\angle AQB = 34^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle AQB$", en: "Target: $\\angle AQB$" },
        angles: [{ vertex: "Q", arm1: "A", arm2: "B", tone: "target", label: "?", radius: 34 }],
      },
      "h-given-bpd": {
        id: "h-given-bpd",
        caption: { "zh-HK": "題幹直接資料：$\\angle BPD = 68^{\\circ}$", en: "Direct stem data: $\\angle BPD = 68^{\\circ}$" },
        angles: [{ vertex: "P", arm1: "D", arm2: "B", tone: "primary", label: "68°", radius: 28 }],
      },
      "h-given-tan": {
        id: "h-given-tan",
        caption: { "zh-HK": "題幹直接資料：切線性質 $PB = PD$", en: "Direct stem data: equal tangents $PB = PD$" },
        segments: [
          { a: "P", b: "B", tone: "primary", tickCount: 1 },
          { a: "P", b: "D", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-diam": {
        id: "h-given-diam",
        caption: { "zh-HK": "題幹直接資料：直徑 $AC$", en: "Direct stem data: diameter $AC$" },
        segments: [{ a: "A", b: "C", tone: "primary", label: "直徑", labelOffset: [-34, -14] }],
      },
      "h-fwd-16q40-1": {
        id: "h-fwd-16q40-1",
        caption: { "zh-HK": "連 $BD$：等腰 $\\triangle PBD$ 底角 $\\angle PBD = 56^{\\circ}$", en: "Isosceles $\\triangle PBD$: $\\angle PBD = 56^{\\circ}$" },
        polygons: [{ points: ["P", "B", "D"], tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "D", arm2: "P", tone: "derived", label: "56°", radius: 34 },
        ],
      },
      "h-t-alt-bad": {
        id: "h-t-alt-bad",
        caption: { "zh-HK": "預覽輔助弦 $BD$：交錯弓形的圓周角得 $\\angle BAD = \\angle PBD = 56^{\\circ}$", en: "Preview chord $BD$: $\\angle$ in alt. segment gives $\\angle BAD = 56^{\\circ}$" },
        segments: [{ a: "B", b: "D", tone: "secondary", dashed: true }],
        angles: [
          { vertex: "B", arm1: "D", arm2: "P", tone: "secondary", label: "56°", radius: 34 },
          { vertex: "A", arm1: "D", arm2: "B", tone: "derived", label: "56°", radius: 32 },
        ],
      },
      "h-fwd-16q40-2": {
        id: "h-fwd-16q40-2",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle BAD = \\angle PBD = 56^{\\circ}$", en: "$\\angle$ in alt. segment: $\\angle BAD = 56^{\\circ}$" },
        angles: [
          { vertex: "B", arm1: "D", arm2: "P", tone: "secondary", label: "56°", radius: 34 },
          { vertex: "A", arm1: "D", arm2: "B", tone: "derived", label: "56°", radius: 32 },
        ],
      },
      "h-fwd-16q40-3": {
        id: "h-fwd-16q40-3",
        caption: { "zh-HK": "直徑 $AC$ 得半圓上的圓周角 $\\angle ABQ = 90^{\\circ}$", en: "$\\angle$ in semi-circle: $\\angle ABQ = 90^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
        ],
      },
      "h-fwd-16q40-4": {
        id: "h-fwd-16q40-4",
        caption: { "zh-HK": "直角 $\\triangle ABQ$ 內角和：$\\angle AQB = 90^{\\circ} - 56^{\\circ} = 34^{\\circ}$", en: "$\\angle$ sum of $\\triangle ABQ$: $34^{\\circ}$" },
        polygons: [{ points: ["A", "B", "Q"], tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "A", arm1: "D", arm2: "B", tone: "secondary", label: "56°", radius: 32 },
          { vertex: "Q", arm1: "A", arm2: "B", tone: "target", label: "34°", radius: 34 },
        ],
      },
    },
  },
  {
    id: "dse-2016-p2-q22",
    questionId: "dse-2016-p2-q22",
    wave: 6,
    topicIds: ["cp-11", "jr-23"],
    badge: {
      "zh-HK": "Wave 6 · 菱形配圓心角兩倍於圓周角（Section A）",
      en: "Wave 6 · Rhombus + Angle at Centre Twice Circumference (Section A)",
    },
    title: {
      "zh-HK": "2016 P2 Q22 · 零輔助線！菱形同旁內角得圓心角 $62^{\\circ} \\to$ 圓周角 $31^{\\circ} \\to \\angle DFE = 87^{\\circ}$",
      en: "2016 P2 Q22 · Zero Aux Lines: Centre $\\angle BCD = 62^{\\circ} \\to \\angle BED = 31^{\\circ} \\implies \\angle DFE = 87^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 / jr-23 圓與菱形 · 圓心角兩倍於圓周角與菱形性質",
      en: "cp-11 / jr-23 Circles & Rhombus · Angle at Centre & Prop. of Rhombus",
    },
    summary: {
      "zh-HK":
        "完全不需加輔助線！直接盯緊目標角所在的 $\\triangle DEF$：先由直線 $ADE$ 上的鄰角得 $\\angle EDF = 180^{\\circ} - 118^{\\circ} = 62^{\\circ}$；再由菱形平行邊 $AD \\parallel BC$ 的同旁內角得圓心角 $\\angle BCD = 180^{\\circ} - 118^{\\circ} = 62^{\\circ}$。因為 $C$ 是圓 $BDE$ 的圓心，圓心角兩倍於圓周角立刻給出 $\\angle BED = 62^{\\circ} \\div 2 = 31^{\\circ}$！最後在 $\\triangle DEF$ 內角和得 $\\angle DFE = 180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ}$！",
      en: "Zero auxiliary lines needed! Focus straight on $\\triangle DEF$: adjacent angles on line $ADE$ give $\\angle EDF = 180^{\\circ} - 118^{\\circ} = 62^{\\circ}$. In rhombus $ABCD$, interior angles ($AD \\parallel BC$) give centre angle $\\angle BCD = 62^{\\circ}$. Since $C$ is the centre of circle $BDE$, $\\angle$ at centre twice $\\angle$ at circumference gives $\\angle BED = 62^{\\circ}/2 = 31^{\\circ}$, and in $\\triangle DEF$, $\\angle DFE = 180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是一個菱形", en: "$ABCD$ is a rhombus" },
        translationId: "t-rhom-bcd",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$C$ 是圓 $BDE$ 的圓心", en: "$C$ is the centre of the circle $BDE$" },
        translationId: "t-centre-twice",
      },
      { text: { "zh-HK": "，且 ", en: " and " } },
      {
        text: { "zh-HK": "$ADE$ 是一條直線。$BE$ 與 $CD$ 相交於 $F$。若 $\\angle ADC = 118^{\\circ}$", en: "$ADE$ is a straight line. $BE$ and $CD$ meet at $F$. If $\\angle ADC = 118^{\\circ}$" },
        translationId: "t-adj-edf",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle DFE =$", en: "$\\angle DFE =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q22-16-adc",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle ADC = 118^{\\circ}$", en: "$\\angle ADC = 118^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂點 $D$ 下側標出 $\\angle ADC = 118^{\\circ}$",
          en: "Mark $\\angle ADC = 118^{\\circ}$ below vertex $D$",
        },
        highlightId: "h-given-adc",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "C", arm2: "A", tone: "primary", label: "118°", radius: 24 },
          ],
        },
      },
      {
        id: "dm-q22-16-par",
        kind: "parallel",
        kindLabel: { "zh-HK": "菱形對邊平行", en: "Rhombus parallel sides" },
        stemFact: { "zh-HK": "$AD \\parallel BC$（菱形）", en: "$AD \\parallel BC$ (rhombus)" },
        markNote: {
          "zh-HK": "在平行對邊 $DA$ 與 $CB$ 上標出單平行箭頭",
          en: "Mark parallel chevrons on $DA$ and $CB$",
        },
        highlightId: "h-given-par",
        persistentOverlay: {
          segments: [
            { a: "D", b: "A", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.62 },
            { a: "C", b: "B", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.52 },
          ],
        },
      },
      {
        id: "dm-q22-16-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle DFE$", en: "Find $\\angle DFE$" },
        markNote: {
          "zh-HK": "在交點 $F$ 右上方標上紅色「?」",
          en: "Mark target $\\angle DFE$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "F", arm1: "E", arm2: "D", tone: "target", label: "?", radius: 16, labelOffset: [-10, -13] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-adj-edf",
        cue: {
          "zh-HK": "直線 $ADE$ 配 $\\angle ADC = 118^{\\circ}$：鄰角互補鎖定 $\\angle EDF$",
          en: "Straight line $ADE$ with $\\angle ADC = 118^{\\circ}$: adj. angles determine $\\angle EDF$",
        },
        translation: {
          "zh-HK": "由直線上的鄰角立即得到 $\\triangle DEF$ 的第一隻內角：$\\angle EDF = 180^{\\circ} - \\angle ADC$！",
          en: "Adjacent angles on straight line $ADE$ immediately determine $\\angle EDF = 180^{\\circ} - \\angle ADC$!",
        },
        figureAction: {
          "zh-HK": "在 $D$ 點上方標出補角 $\\angle EDF = 180^{\\circ} - \\angle ADC$",
          en: "Mark supplementary angle $\\angle EDF$ above vertex $D$",
        },
        highlightId: "h-fwd-16q22-1",
        reasonChips: [
          {
            id: "rc-16q22-t1",
            label: { "zh-HK": "直線上的鄰角 (求 ∠EDF)", en: "adj. ∠s on st. line (find ∠EDF)" },
            highlightId: "h-fwd-16q22-1",
          },
        ],
      },
      {
        id: "t-rhom-bcd",
        cue: {
          "zh-HK": "菱形 $AD \\parallel BC$：同旁內角互補送出圓心角 $\\angle BCD$",
          en: "Rhombus $AD \\parallel BC$: interior angles determine centre angle $\\angle BCD$",
        },
        translation: {
          "zh-HK": "菱形對邊平行 $AD \\parallel BC$，由同旁內角互補得 $\\angle BCD = 180^{\\circ} - \\angle ADC$；而 $C$ 正是圓心，所以這就是劣弧 $BD$ 所對的圓心角！",
          en: "By interior angles ($AD \\parallel BC$), $\\angle BCD = 180^{\\circ} - \\angle ADC$—which is the angle at centre $C$ subtended by minor arc $BD$!",
        },
        figureAction: {
          "zh-HK": "在圓心 $C$ 標出圓心角 $\\angle BCD$",
          en: "Mark centre angle $\\angle BCD$ at $C$",
        },
        highlightId: "h-fwd-16q22-2",
        reasonChips: [
          {
            id: "rc-16q22-t2",
            label: { "zh-HK": "菱形性質＋同旁內角 (求 ∠BCD)", en: "prop. of rhombus + int. ∠s (find ∠BCD)" },
            highlightId: "h-fwd-16q22-2",
          },
        ],
      },
      {
        id: "t-centre-twice",
        cue: {
          "zh-HK": "圓心角兩倍於圓周角：$\\angle BED = \\frac{1}{2}\\angle BCD$",
          en: "Angle at centre twice angle at circumference: $\\angle BED = \\frac{1}{2}\\angle BCD$",
        },
        translation: {
          "zh-HK": "劣弧 $BD$ 同時對著圓心角 $\\angle BCD$ 與頂端圓周角 $\\angle BED$！由圓心角兩倍於圓周角得 $\\angle BED = \\frac{1}{2}\\angle BCD$，再放進 $\\triangle DEF$ 內角和即可算出目標 $\\angle DFE$！",
          en: "Minor arc $BD$ subtends $\\angle BCD$ at centre $C$ and $\\angle BED$ at the circumference, giving $\\angle BED = \\frac{1}{2}\\angle BCD$ and completing $\\triangle DEF$ for $\\angle DFE$!",
        },
        figureAction: {
          "zh-HK": "在頂點 $E$ 鎖定圓周角 $\\angle BED = \\frac{1}{2}\\angle BCD$，於 $\\triangle DEF$ 收束至 $\\angle DFE$",
          en: "Mark inscribed angle $\\angle BED = \\frac{1}{2}\\angle BCD$ at $E$ and close in $\\triangle DEF$",
        },
        highlightId: "h-fwd-16q22-3",
        reasonChips: [
          {
            id: "rc-16q22-t3",
            label: { "zh-HK": "圓心角兩倍於圓周角 (求 ∠BED)", en: "∠ at centre twice ∠ at ⊙ce (find ∠BED)" },
            highlightId: "h-fwd-16q22-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "16q22-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：在 $\\triangle DEF$ 中用內角和求 $\\angle DFE$",
          en: "Goal: find $\\angle DFE$ by angle sum of $\\triangle DEF$",
        },
        questionPrompt: {
          "zh-HK": "目標 $\\angle DFE$ 落在 $\\triangle DEF$ 裡，先求這個三角形哪兩隻內角就能收工？",
          en: "Which two angles of $\\triangle DEF$ do we need to determine $\\angle DFE$?",
        },
        move: {
          "zh-HK": "只要算出 $\\angle EDF$（支線 A）與 $\\angle DEF$（支線 B），用 $180^{\\circ}$ 一減就得 $\\angle DFE$！",
          en: "Find $\\angle EDF$ (Branch A) and $\\angle DEF$ (Branch B); then $\\angle DFE = 180^{\\circ} - \\angle EDF - \\angle DEF$!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\angle EDF$ 與 $\\angle DEF$",
          en: "Find $\\angle EDF$ (A) and $\\angle DEF$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "△DEF 內的 ∠EDF 與 ∠DEF", en: "∠EDF & ∠DEF in △DEF" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "Angle sum of triangle (∠ sum of △)" },
          to: { "zh-HK": "目標角 ∠DFE", en: "Target ∠DFE" },
        },
        highlightId: "h-fwd-16q22-4",
        reasonChips: [
          {
            id: "rc-16q22-l0",
            label: { "zh-HK": "鎖定 △DEF 內角和", en: "∠ sum of △DEF" },
            highlightId: "h-fwd-16q22-4",
          },
        ],
      },
      {
        id: "16q22-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由直線 $ADE$ 鄰角求 $\\angle EDF = 180^{\\circ} - \\angle ADC$",
          en: "Branch A reaches givens: straight line $ADE \\implies \\angle EDF = 180^{\\circ} - \\angle ADC$",
        },
        questionPrompt: {
          "zh-HK": "因為 $ADE$ 是一條直線，$\\angle EDF$ 與已知的 $\\angle ADC = 118^{\\circ}$ 有什麼關係？",
          en: "Since $ADE$ is straight, how does $\\angle EDF$ relate to given $\\angle ADC = 118^{\\circ}$?",
        },
        move: {
          "zh-HK": "直線上的鄰角互補，直接寫出 $\\angle EDF = 180^{\\circ} - \\angle ADC$！",
          en: "Adjacent angles on a straight line are supplementary, giving $\\angle EDF = 180^{\\circ} - \\angle ADC$!",
        },
        reasoning: {
          from: { "zh-HK": "直線 ADE 及已知 ∠ADC = 118°", en: "Straight line ADE & given ∠ADC = 118°" },
          theorem: { "zh-HK": "直線上的鄰角 (adj. ∠s on st. line)", en: "Adjacent angles on straight line (adj. ∠s on st. line)" },
          to: { "zh-HK": "∠EDF = 180° − ∠ADC", en: "∠EDF = 180° − ∠ADC" },
        },
        highlightId: "h-fwd-16q22-1",
        reasonChips: [
          {
            id: "rc-16q22-l1a",
            label: { "zh-HK": "直線上的鄰角 (鎖定 ∠EDF)", en: "adj. ∠s on st. line (find ∠EDF)" },
            highlightId: "h-fwd-16q22-1",
          },
        ],
      },
      {
        id: "16q22-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 B：把圓周角 $\\angle DEF$（即 $\\angle BED$）轉成找圓心角 $\\angle BCD$",
          en: "Branch B: link inscribed angle $\\angle BED$ to centre angle $\\angle BCD$",
        },
        questionPrompt: {
          "zh-HK": "$E$ 在圓上、$C$ 是圓心——圓周角 $\\angle BED$ 與圓心角 $\\angle BCD$ 同對哪段弧？",
          en: "How does inscribed angle $\\angle BED$ relate to centre angle $\\angle BCD$ on arc $BD$?",
        },
        move: {
          "zh-HK": "同對劣弧 $BD$！由圓心角兩倍於圓周角知 $\\angle BED = \\frac{1}{2}\\angle BCD$，只差先找菱形內角 $\\angle BCD$！",
          en: "Both stand on arc $BD$, so $\\angle BED = \\frac{1}{2}\\angle BCD$ ($\\angle$ at centre twice $\\angle$ at circumference)!",
        },
        needsLabel: {
          "zh-HK": "由菱形對邊平行求圓心角 $\\angle BCD$",
          en: "Find $\\angle BCD$ from rhombus $AD \\parallel BC$",
        },
        reasoning: {
          from: { "zh-HK": "圓心 C 及劣弧 BD 所對圓心角 ∠BCD", en: "Centre C & centre angle ∠BCD on arc BD" },
          theorem: { "zh-HK": "圓心角兩倍於圓周角 (∠ at centre twice ∠ at ⊙ce)", en: "Angle at centre twice angle at circumference" },
          to: { "zh-HK": "∠DEF (= ∠BED) = ½ ∠BCD", en: "∠DEF (= ∠BED) = ½ ∠BCD" },
        },
        highlightId: "h-fwd-16q22-3",
        reasonChips: [
          {
            id: "rc-16q22-l1b",
            label: { "zh-HK": "圓心角兩倍於圓周角", en: "∠ at centre twice ∠ at ⊙ce" },
            highlightId: "h-fwd-16q22-3",
          },
        ],
      },
      {
        id: "16q22-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由菱形同旁內角求 $\\angle BCD = 180^{\\circ} - \\angle ADC$，進而鎖定 $\\angle BED$",
          en: "Branch B reaches givens: rhombus interior angles give $\\angle BCD = 180^{\\circ} - \\angle ADC$, unlocking $\\angle BED$",
        },
        questionPrompt: {
          "zh-HK": "菱形對邊 $AD \\parallel BC$ 怎樣把已知的 $\\angle ADC = 118^{\\circ}$ 連到圓心角 $\\angle BCD$？",
          en: "How does rhombus $AD \\parallel BC$ connect given $\\angle ADC = 118^{\\circ}$ to centre angle $\\angle BCD$?",
        },
        move: {
          "zh-HK": "同旁內角互補給出 $\\angle BCD = 180^{\\circ} - \\angle ADC$，除以 $2$ 得 $\\angle BED$，與支線 A 匯合於 $\\triangle DEF$ 內角和即貫通！",
          en: "Interior angles give $\\angle BCD = 180^{\\circ} - \\angle ADC$; halving yields $\\angle BED$, which joins Branch A in $\\triangle DEF$!",
        },
        reasoning: {
          from: { "zh-HK": "菱形對邊 AD // BC 及已知 ∠ADC = 118°", en: "Rhombus AD // BC & given ∠ADC = 118°" },
          theorem: { "zh-HK": "同旁內角 (int. ∠s, AD // BC)", en: "Interior angles (int. ∠s, AD // BC)" },
          to: { "zh-HK": "圓心角 ∠BCD = 180° − ∠ADC", en: "Centre angle ∠BCD = 180° − ∠ADC" },
        },
        highlightId: "h-fwd-16q22-2",
        reasonChips: [
          {
            id: "rc-16q22-l2b",
            label: { "zh-HK": "同旁內角 → 圓心角減半 → ∠DFE", en: "int. ∠s → halve centre ∠ → ∠DFE" },
            highlightId: "h-fwd-16q22-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由直線 $ADE$ 鄰角求 $\\angle EDF = 62^{\\circ}$", en: "Adjacent angles on line $ADE$ give $\\angle EDF = 62^{\\circ}$" },
        latex: "\\angle EDF = 180^{\\circ} - \\angle ADC = 180^{\\circ} - 118^{\\circ} = 62^{\\circ} \\quad (\\text{直線上的鄰角})",
        explanation: {
          "zh-HK": "$A$-$D$-$E$ 共線，所以 $\\angle EDF$ 與 $118^{\\circ}$ 互補，得 $62^{\\circ}$。",
          en: "Since $ADE$ is a straight line, $\\angle EDF = 180^{\\circ} - 118^{\\circ} = 62^{\\circ}$.",
        },
        highlightId: "h-fwd-16q22-1",
        reasonChips: [
          {
            id: "rc-16q22-f1",
            label: { "zh-HK": "直線上的鄰角 (62°)", en: "adj. ∠s on st. line (62°)" },
            highlightId: "h-fwd-16q22-1",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "E", arm2: "F", tone: "derived", label: "62°", radius: 16, labelOffset: [7, 5] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由菱形對邊平行求圓心角 $\\angle BCD = 62^{\\circ}$", en: "Rhombus parallel sides give centre angle $\\angle BCD = 62^{\\circ}$" },
        latex: "\\angle BCD = 180^{\\circ} - \\angle ADC = 180^{\\circ} - 118^{\\circ} = 62^{\\circ} \\quad (\\text{同旁內角，} AD \\parallel BC)",
        explanation: {
          "zh-HK": "菱形對邊平行 $AD \\parallel BC$，由同旁內角互補得圓心角 $\\angle BCD = 62^{\\circ}$。",
          en: "By interior angles ($AD \\parallel BC$) in rhombus $ABCD$, centre angle $\\angle BCD = 62^{\\circ}$.",
        },
        highlightId: "h-fwd-16q22-2",
        reasonChips: [
          {
            id: "rc-16q22-f2",
            label: { "zh-HK": "同旁內角 (∠BCD = 62°)", en: "int. ∠s, // lines (62°)" },
            highlightId: "h-fwd-16q22-2",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "D", arm2: "B", tone: "derived", label: "62°", radius: 28 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由圓心角兩倍於圓周角求 $\\angle BED = 31^{\\circ}$", en: "Angle at centre twice angle at circumference gives $\\angle BED = 31^{\\circ}$" },
        latex: "\\angle BED = \\dfrac{1}{2}\\angle BCD = \\dfrac{62^{\\circ}}{2} = 31^{\\circ} \\quad (\\text{圓心角兩倍於圓周角})",
        explanation: {
          "zh-HK": "$C$ 是圓心，劣弧 $BD$ 所對圓周角 $\\angle BED$ 等於圓心角 $\\angle BCD$ 的一半，得 $31^{\\circ}$。",
          en: "With centre $C$, arc $BD$ gives $\\angle BED = \\frac{1}{2}\\angle BCD = 31^{\\circ}$.",
        },
        highlightId: "h-fwd-16q22-3",
        reasonChips: [
          {
            id: "rc-16q22-f3",
            label: { "zh-HK": "圓心角兩倍於圓周角 (31°)", en: "∠ at centre twice ∠ at ⊙ce (31°)" },
            highlightId: "h-fwd-16q22-3",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "F", arm2: "D", tone: "derived", label: "31°", radius: 34 },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle DEF$ 內角和算出 $\\angle DFE = 87^{\\circ}$", en: "Angle sum of $\\triangle DEF$ concludes $\\angle DFE = 87^{\\circ}$" },
        latex: "\\angle DFE = 180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ} \\quad (\\triangle\\text{內角和，選 D})",
        explanation: {
          "zh-HK": "在 $\\triangle DEF$ 用三角形內角和，得出 $\\angle DFE = 180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ}$（選 D）。",
          en: "By angle sum of $\\triangle DEF$, $\\angle DFE = 180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ}$ (Option D).",
        },
        highlightId: "h-fwd-16q22-4",
        reasonChips: [
          {
            id: "rc-16q22-f4",
            label: { "zh-HK": "△DEF 內角和 (87°)", en: "∠ sum of △DEF (87°)" },
            highlightId: "h-fwd-16q22-4",
            derivedOverlay: {
              angles: [
                { vertex: "F", arm1: "E", arm2: "D", tone: "target", label: "87°", radius: 16, labelOffset: [-10, -13] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "「菱形頂點 $C$ 兼任圓心」時，菱形的兩條邊 $CB, CD$ 直接就是圓的兩條半徑，內角 $\\angle BCD$ 就是圓心角！直接對半送給圓周角 $\\angle BED$，零輔助線秒殺！",
      en: "When rhombus vertex $C$ is the circle's centre, rhombus sides $CB$ and $CD$ are radii—so $\\angle BCD$ is the angle at centre and halves straight into $\\angle BED$!",
    },
    commonTrap: {
      "zh-HK": "把 $\\angle ADC = 118^{\\circ}$ 除以 $2$ 當作圓周角（得 $59^{\\circ}$ 選 A），或直接把 $62^{\\circ}$ 當作答案（選 B）！",
      en: "Halving $118^{\\circ}$ gives $59^{\\circ}$ (Option A), and stopping at $62^{\\circ}$ picks B!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "把已知 $\\angle ADC = 118^{\\circ}$ 直接除以 $2$ 得 $59^{\\circ}$。", en: "Halved $118^{\\circ}$ to $59^{\\circ}$." },
        check: { "zh-HK": "$D$ 不是圓心；圓心角是 $\\angle BCD = 62^{\\circ}$，圓周角為 $31^{\\circ}$，故 $\\angle DFE = 87^{\\circ}$。", en: "Centre angle is $\\angle BCD = 62^{\\circ}$, giving $\\angle DFE = 87^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "停在算出的補角 $62^{\\circ}$。", en: "Stopped at $62^{\\circ}$." },
        check: { "zh-HK": "還須配合 $\\angle BED = 31^{\\circ}$ 在 $\\triangle DEF$ 算得 $180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ}$。", en: "$180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "誤算 $\\angle BED = 40^{\\circ}$ 附近而得 $78^{\\circ}$。", en: "Miscalculated inscribed angle ($78^{\\circ}$)." },
        check: { "zh-HK": "$\\angle BED = 62^{\\circ} \\div 2 = 31^{\\circ}$，故 $\\angle DFE = 87^{\\circ}$。", en: "$\\angle BED = 31^{\\circ} \\implies \\angle DFE = 87^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$87^{\\circ}$。", en: "Correct: $87^{\\circ}$." },
        check: { "zh-HK": "驗算 $\\triangle BCF$：連 $CE$ 得 $\\angle BCE = 118^{\\circ} \\implies \\angle CBF = 31^{\\circ}$，故 $\\angle BFC = 180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ} = \\angle DFE$！", en: "Check $\\triangle BCF$: $180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle DFE$", en: "Target: $\\angle DFE$" },
        angles: [{ vertex: "F", arm1: "E", arm2: "D", tone: "target", label: "?", radius: 16, labelOffset: [-10, -13] }],
      },
      "h-given-adc": {
        id: "h-given-adc",
        caption: { "zh-HK": "題幹直接資料：$\\angle ADC = 118^{\\circ}$", en: "Direct stem data: $\\angle ADC = 118^{\\circ}$" },
        angles: [{ vertex: "D", arm1: "C", arm2: "A", tone: "primary", label: "118°", radius: 24 }],
      },
      "h-given-par": {
        id: "h-given-par",
        caption: { "zh-HK": "題幹直接資料：菱形對邊 $AD \\parallel BC$", en: "Direct stem data: rhombus $AD \\parallel BC$" },
        segments: [
          { a: "D", b: "A", tone: "primary", parallelCount: 1, parallelPos: 0.62 },
          { a: "C", b: "B", tone: "primary", parallelCount: 1, parallelPos: 0.52 },
        ],
      },
      "h-fwd-16q22-1": {
        id: "h-fwd-16q22-1",
        caption: { "zh-HK": "直線 $ADE$ 鄰角：$\\angle EDF = 180^{\\circ} - 118^{\\circ} = 62^{\\circ}$", en: "Adj. $\\angle$s on line $ADE$: $\\angle EDF = 62^{\\circ}$" },
        angles: [
          { vertex: "D", arm1: "E", arm2: "F", tone: "derived", label: "62°", radius: 16, labelOffset: [7, 5] },
        ],
      },
      "h-fwd-16q22-2": {
        id: "h-fwd-16q22-2",
        caption: { "zh-HK": "菱形 $AD \\parallel BC$ 同旁內角得圓心角 $\\angle BCD = 62^{\\circ}$", en: "Interior angles give centre $\\angle BCD = 62^{\\circ}$" },
        angles: [
          { vertex: "C", arm1: "D", arm2: "B", tone: "derived", label: "62°", radius: 28 },
        ],
      },
      "h-fwd-16q22-3": {
        id: "h-fwd-16q22-3",
        caption: { "zh-HK": "圓心角兩倍於圓周角：$\\angle BED = 62^{\\circ} \\div 2 = 31^{\\circ}$", en: "$\\angle$ at centre twice $\\angle$ at $\\odot$ce: $31^{\\circ}$" },
        angles: [
          { vertex: "C", arm1: "D", arm2: "B", tone: "secondary", label: "62°", radius: 28 },
          { vertex: "E", arm1: "F", arm2: "D", tone: "derived", label: "31°", radius: 34 },
        ],
      },
      "h-fwd-16q22-4": {
        id: "h-fwd-16q22-4",
        caption: { "zh-HK": "$\\triangle DEF$ 內角和：$\\angle DFE = 180^{\\circ} - 62^{\\circ} - 31^{\\circ} = 87^{\\circ}$", en: "$\\angle$ sum of $\\triangle DEF$: $87^{\\circ}$" },
        polygons: [{ points: ["D", "E", "F"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "E", arm2: "F", tone: "secondary", label: "62°", radius: 16, labelOffset: [7, 5] },
          { vertex: "E", arm1: "F", arm2: "D", tone: "secondary", label: "31°", radius: 34 },
          { vertex: "F", arm1: "E", arm2: "D", tone: "target", label: "87°", radius: 16, labelOffset: [-10, -13] },
        ],
      },
    },
  },
  {
    id: "dse-2016-p2-q20",
    questionId: "dse-2016-p2-q20",
    wave: 6,
    topicIds: ["jr-22", "jr-23"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 6 · 三並排正方形：設面積 $m$ 的母子相似比（Section A）",
      en: "Wave 6 · Three Adjacent Squares: Unit-Area $m$ Ratio (Section A)",
    },
    title: {
      "zh-HK": "2016 P2 Q20 · 設小角 $\\triangle ADP = m$：母子 $1:4:9$ 切出 $DEQP = 3m$、$ABCP = 5m \\implies 3:5$",
      en: "2016 P2 Q20 · Let $\\mathrm{Area}(\\triangle ADP) = m$: $1:4:9$ Gives $DEQP = 3m$ & $ABCP = 5m \\implies 3:5$",
    },
    topicTag: {
      "zh-HK": "jr-22 / jr-23 相似與正方形 · 相似三角形面積比與正方形面積拆解",
      en: "jr-22 / jr-23 Similarity & Squares · Similar Area Ratios & Square Dissection",
    },
    summary: {
      "zh-HK":
        "三個並排正方形共邊相等，頂邊自然分成 $AD : AE : AH = 1 : 2 : 3$！設左上角小三角形 $\\mathrm{Area}(\\triangle ADP) = m$，由正方形豎邊平行得三層母子相似 $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$（邊比 $1:2:3 \\implies$ 面積比 $1:4:9$）：立刻得出 $DEQP = 4m - m = 3m$！又整個大長方形 $ABGH = 2 \\times \\triangle AHG = 18m$，平分給三個相等正方形知每個正方形面積為 $6m$，故 $ABCP = 6m - m = 5m$，面積比立即得 $3m : 5m = 3 : 5$！",
      en: "The three congruent squares divide $AH$ into $1:2:3$. Let $\\mathrm{Area}(\\triangle ADP) = m$. Vertical parallel sides give $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$ with side ratio $1:2:3$ and area ratio $1:4:9$, so $\\mathrm{Area}(DEQP) = 4m - m = 3m$. Rectangle $ABGH = 2 \\times 9m = 18m$, so each square has area $6m$ and $\\mathrm{Area}(ABCP) = 6m - m = 5m$, yielding $3:5$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$、$CDEF$ 及 $EFGH$ 都是正方形", en: "$ABCD$, $CDEF$ and $EFGH$ are squares" },
        translationId: "t-three-sq",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$AG$ 分別截 $CD$ 及 $EF$ 於 $P$ 及 $Q$", en: "$AG$ cuts $CD$ and $EF$ at $P$ and $Q$ respectively" },
        translationId: "t-nested-149",
      },
      { text: { "zh-HK": "。", en: ". " } },
      { text: { "zh-HK": "四邊形 $DEQP$ 的面積與四邊形 $ABCP$ 的面積之比是", en: "The ratio of the area of quadrilateral $DEQP$ to the area of quadrilateral $ABCP$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-16-eq",
        kind: "equal",
        kindLabel: { "zh-HK": "三等分頂邊", en: "Three equal segments" },
        stemFact: { "zh-HK": "$AD = DE = EH$（三並排全等正方形）", en: "$AD = DE = EH$ (3 congruent squares)" },
        markNote: {
          "zh-HK": "在頂邊三段 $AD, DE, EH$ 標上單等號與 $1, 1, 1$",
          en: "Mark equal lengths $1, 1, 1$ along $AD, DE, EH$",
        },
        highlightId: "h-given-eq",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "1", labelOffset: [0, -14] },
            { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "1", labelOffset: [0, -14] },
            { a: "E", b: "H", tone: "primary", strokeHidden: true, label: "1", labelOffset: [0, -14] },
          ],
        },
      },
      {
        id: "dm-q20-16-par",
        kind: "parallel",
        kindLabel: { "zh-HK": "豎直平行邊", en: "Vertical parallel sides" },
        stemFact: { "zh-HK": "$CD \\parallel EF \\parallel GH$（正方形性質）", en: "$CD \\parallel EF \\parallel GH$ (squares)" },
        markNote: {
          "zh-HK": "在三條豎直邊 $CD, EF, GH$ 標出平行箭頭",
          en: "Mark parallel chevrons on $CD, EF, GH$",
        },
        highlightId: "h-given-par",
        persistentOverlay: {
          segments: [
            { a: "C", b: "D", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.25 },
            { a: "F", b: "E", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.18 },
            { a: "G", b: "H", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.5 },
          ],
        },
      },
      {
        id: "dm-q20-16-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積比", en: "Target ratio" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP)$", en: "Find $\\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP)$" },
        markNote: {
          "zh-HK": "標亮兩塊目標四邊形 $DEQP$ 與 $ABCP$",
          en: "Highlight target quadrilaterals $DEQP$ and $ABCP$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["D", "E", "Q", "P"], tone: "target", strokeHidden: true, label: "?" },
            { points: ["A", "B", "C", "P"], tone: "secondary", strokeHidden: true, label: "?" },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-three-sq",
        cue: {
          "zh-HK": "三個正方形共享豎邊 $CD, EF \\implies$ 三個正方形完全全等",
          en: "Shared vertical sides $CD, EF \\implies$ all three squares are congruent",
        },
        translation: {
          "zh-HK": "因為相鄰正方形共用邊長（$CD = EF$），所以三個正方形邊長完全相同！頂邊分成三等段（$AD = DE = EH$，故 $AD : AE : AH = 1 : 2 : 3$），且每個正方形的面積都等於大長方形 $ABGH$ 的 $\\frac{1}{3}$。",
          en: "Shared sides mean all three squares are congruent, dividing the top edge into three equal parts ($AD : AE : AH = 1 : 2 : 3$) with each square having $\\frac{1}{3}$ the area of rectangle $ABGH$.",
        },
        figureAction: {
          "zh-HK": "記下頂邊三等分 $AD : AE : AH = 1 : 2 : 3$ 與三正方形等面積",
          en: "Note top edge ratio $AD : AE : AH = 1 : 2 : 3$ and equal square areas",
        },
        highlightId: "h-fwd-16q20-1",
        reasonChips: [
          {
            id: "rc-16q20-t1",
            label: { "zh-HK": "正方形性質 (三等分頂邊)", en: "prop. of square (equal sides)" },
            highlightId: "h-fwd-16q20-1",
          },
        ],
      },
      {
        id: "t-nested-149",
        cue: {
          "zh-HK": "設最小角 $\\mathrm{Area}(\\triangle ADP) = m$，由三層母子相似連結各塊面積",
          en: "Let $\\mathrm{Area}(\\triangle ADP) = m$: nested similarity links all regions",
        },
        translation: {
          "zh-HK": "由 $DP \\parallel EQ \\parallel HG$ 得三層母子相似 $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$（AAA），面積比等於對應邊長比的平方！設 $\\mathrm{Area}(\\triangle ADP) = m$，即可用 $m$ 依序表示 $\\triangle AEQ$、四邊形 $DEQP$ 與大直角 $\\triangle AHG$！",
          en: "Since $DP \\parallel EQ \\parallel HG$, $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$ (AAA), so their area ratio equals the square of their side ratio! Letting $\\mathrm{Area}(\\triangle ADP) = m$ expresses $\\triangle AEQ$, $DEQP$, and $\\triangle AHG$ all in terms of $m$!",
        },
        figureAction: {
          "zh-HK": "設 $\\triangle ADP = m$，用母子相似面積比推算 $DEQP$ 與單個正方形面積",
          en: "Set $\\triangle ADP = m$, then link $DEQP$ and one square via similarity",
        },
        highlightId: "h-fwd-16q20-2",
        reasonChips: [
          {
            id: "rc-16q20-t2",
            label: { "zh-HK": "相似三角形面積比 (邊比平方)", en: "ratio of areas of similar △s" },
            highlightId: "h-fwd-16q20-2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "16q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：設 $\\mathrm{Area}(\\triangle ADP) = m$，分別用 $m$ 表示 $DEQP$ 與 $ABCP$",
          en: "Goal: let $\\mathrm{Area}(\\triangle ADP) = m$ and express both $DEQP$ and $ABCP$ in $m$",
        },
        questionPrompt: {
          "zh-HK": "題目沒給任何實際邊長，最聰明的做法是把哪塊最小三角形設作單位面積 $m$？",
          en: "With no side lengths given, which smallest corner triangle should we set as unit area $m$?",
        },
        move: {
          "zh-HK": "設 $\\mathrm{Area}(\\triangle ADP) = m$！支線 A 用 $m$ 表示 $\\mathrm{Area}(DEQP)$，支線 B 用單個正方形面積減去 $m$ 表示 $\\mathrm{Area}(ABCP)$，兩者取比就能約去 $m$！",
          en: "Let $\\mathrm{Area}(\\triangle ADP) = m$: Branch A expresses $\\mathrm{Area}(DEQP)$ in $m$, and Branch B expresses $\\mathrm{Area}(ABCP) = \\text{square} - m$, so taking their ratio cancels $m$!",
        },
        needsLabel: {
          "zh-HK": "分兩支用 $m$ 表示 $DEQP$ 與 $ABCP$",
          en: "Express $DEQP$ (A) and $ABCP$ (B) in terms of $m$",
        },
        reasoning: {
          from: { "zh-HK": "以單位面積 m 表示的 Area(DEQP) 與 Area(ABCP)", en: "Area(DEQP) & Area(ABCP) in terms of unit area m" },
          theorem: { "zh-HK": "面積比約去單位變數 m (ratio of areas)", en: "Cancel common area unit m (area ratio)" },
          to: { "zh-HK": "目標面積比 Area(DEQP) : Area(ABCP)", en: "Target ratio Area(DEQP) : Area(ABCP)" },
        },
        highlightId: "h-fwd-16q20-1",
        reasonChips: [
          {
            id: "rc-16q20-l0",
            label: { "zh-HK": "設單位面積 △ADP = m", en: "Set Area(△ADP) = m" },
            highlightId: "h-fwd-16q20-1",
          },
        ],
      },
      {
        id: "16q20-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由母子相似 $\\triangle ADP \\sim \\triangle AEQ$ 扣出 $\\mathrm{Area}(DEQP)$",
          en: "Branch A reaches givens: $\\triangle ADP \\sim \\triangle AEQ$ determines $\\mathrm{Area}(DEQP)$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle ADP \\sim \\triangle AEQ$ 的對應邊比為 $AD : AE = 1 : 2$，如何由面積比推算 $\\mathrm{Area}(\\triangle AEQ)$ 再扣出 $\\mathrm{Area}(DEQP)$？",
          en: "With side ratio $AD : AE = 1 : 2$ in $\\triangle ADP \\sim \\triangle AEQ$, how do we get $\\mathrm{Area}(\\triangle AEQ)$ and then $\\mathrm{Area}(DEQP)$?",
        },
        move: {
          "zh-HK": "相似三角形面積比等於邊長比平方 $(AD:AE)^2$，先用 $m$ 表示 $\\mathrm{Area}(\\triangle AEQ)$，再減去 $\\mathrm{Area}(\\triangle ADP) = m$ 即得 $\\mathrm{Area}(DEQP)$！",
          en: "Ratio of areas equals $(AD:AE)^2$, giving $\\mathrm{Area}(\\triangle AEQ)$ in terms of $m$; subtracting $\\mathrm{Area}(\\triangle ADP) = m$ yields $\\mathrm{Area}(DEQP)$!",
        },
        reasoning: {
          from: { "zh-HK": "DP // EQ、AD : AE = 1 : 2 及 Area(△ADP) = m", en: "DP // EQ, AD : AE = 1 : 2 & Area(△ADP) = m" },
          theorem: { "zh-HK": "相似三角形面積比 (AAA) + 面積相減", en: "Ratio of areas of similar △s (AAA) + subtraction" },
          to: { "zh-HK": "Area(DEQP) = Area(△AEQ) − m", en: "Area(DEQP) = Area(△AEQ) − m" },
        },
        highlightId: "h-fwd-16q20-2",
        reasonChips: [
          {
            id: "rc-16q20-l1a",
            label: { "zh-HK": "相似面積比＋面積相減 (求 DEQP)", en: "ratio of areas + subtraction (DEQP)" },
            highlightId: "h-fwd-16q20-2",
          },
        ],
      },
      {
        id: "16q20-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 B：寫出 $\\mathrm{Area}(ABCP) = \\mathrm{Area}(ABCD) - m$，先找單個正方形面積",
          en: "Branch B: write $\\mathrm{Area}(ABCP) = \\mathrm{Area}(ABCD) - m$—find one square's area in $m$",
        },
        questionPrompt: {
          "zh-HK": "怎樣用對角線 $AG$ 切出的最大三角形 $\\triangle AHG$，回推出單個正方形 $ABCD$ 的面積？",
          en: "How does the largest triangle $\\triangle AHG$ give us the area of one square $ABCD$ in terms of $m$?",
        },
        move: {
          "zh-HK": "對角線 $AG$ 把三個全等正方形拼成的大長方形 $ABGH$ 平分成兩個全等直角三角形！只要先求大三角形 $\\mathrm{Area}(\\triangle AHG)$，乘以 $2$ 得整個長方形，再平分成 $3$ 份即得單個正方形面積！",
          en: "Diagonal $AG$ halves the 3-square rectangle $ABGH$! Once we find $\\mathrm{Area}(\\triangle AHG)$, doubling for rectangle $ABGH$ and dividing by $3$ gives one square's area!",
        },
        needsLabel: {
          "zh-HK": "由 $\\triangle ADP \\sim \\triangle AHG$ 求 $\\mathrm{Area}(\\triangle AHG)$，進而推算單個正方形面積",
          en: "Use $\\triangle ADP \\sim \\triangle AHG$ to find $\\mathrm{Area}(\\triangle AHG)$ and one square's area",
        },
        reasoning: {
          from: { "zh-HK": "大長方形 ABGH = 2 × Area(△AHG) 及三等分正方形", en: "Rectangle ABGH = 2 × Area(△AHG) & 3 equal squares" },
          theorem: { "zh-HK": "矩形對角線平分面積 + 正方形全等 (prop. of square)", en: "Diagonal halves rectangle + congruent squares" },
          to: { "zh-HK": "單個正方形 Area(ABCD) = (2/3) Area(△AHG)", en: "One square Area(ABCD) = (2/3) Area(△AHG)" },
        },
        highlightId: "h-fwd-16q20-3",
        reasonChips: [
          {
            id: "rc-16q20-l1b",
            label: { "zh-HK": "對角線平分大長方形 → 單個正方形", en: "diagonal halves rectangle → 1 square" },
            highlightId: "h-fwd-16q20-3",
          },
        ],
      },
      {
        id: "16q20-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由 $\\triangle ADP \\sim \\triangle AHG$ 鎖定正方形面積並扣出 $\\mathrm{Area}(ABCP)$",
          en: "Branch B reaches givens: $\\triangle ADP \\sim \\triangle AHG$ gives square area and $\\mathrm{Area}(ABCP)$",
        },
        questionPrompt: {
          "zh-HK": "求出 $\\mathrm{Area}(\\triangle AHG)$ 與單個正方形 $\\mathrm{Area}(ABCD)$ 後，怎樣扣出 $\\mathrm{Area}(ABCP)$ 並完成面積比？",
          en: "Once we express $\\mathrm{Area}(ABCD)$ in $m$, how do we get $\\mathrm{Area}(ABCP)$ and finish the ratio?",
        },
        move: {
          "zh-HK": "用單個正方形面積減去左上小角 $\\mathrm{Area}(\\triangle ADP) = m$ 即得 $\\mathrm{Area}(ABCP)$，再與支線 A 的 $\\mathrm{Area}(DEQP)$ 取比並約去 $m$，整條推理鏈貫通！",
          en: "Subtracting $\\mathrm{Area}(\\triangle ADP) = m$ from one square gives $\\mathrm{Area}(ABCP)$; taking the ratio with Branch A's $\\mathrm{Area}(DEQP)$ cancels $m$!",
        },
        reasoning: {
          from: { "zh-HK": "DP // HG、AD : AH = 1 : 3 及 Area(△ADP) = m", en: "DP // HG, AD : AH = 1 : 3 & Area(△ADP) = m" },
          theorem: { "zh-HK": "相似三角形面積比 (AAA) + 面積相減", en: "Ratio of areas of similar △s (AAA) + subtraction" },
          to: { "zh-HK": "Area(△AHG) → Area(ABCD) → Area(ABCP)", en: "Area(△AHG) → Area(ABCD) → Area(ABCP)" },
        },
        highlightId: "h-fwd-16q20-4",
        reasonChips: [
          {
            id: "rc-16q20-l2b",
            label: { "zh-HK": "相似面積比 → 正方形減 m → 面積比", en: "similar areas → square − m → ratio" },
            highlightId: "h-fwd-16q20-4",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-16q20-1",
        title: {
          "zh-HK": "三全等正方形三等分頂邊：$AD : AE : AH = 1 : 2 : 3$",
          en: "Three congruent squares divide top edge: $AD : AE : AH = 1 : 2 : 3$",
        },
        formula: {
          "zh-HK": "AD = DE = EH ⟹ AD : AE : AH = 1 : 2 : 3",
          en: "AD = DE = EH ⟹ AD : AE : AH = 1 : 2 : 3",
        },
        detail: {
          "zh-HK":
            "相鄰正方形共享豎直邊 $CD$ 與 $EF$，故三個正方形完全全等、邊長相同，直接把頂邊三等分為 $AD = DE = EH$，鎖定累積頂邊比 $AD : AE : AH = 1 : 2 : 3$。",
          en: "Adjacent squares share vertical sides $CD$ and $EF$, so all three squares are congruent with equal side lengths $AD = DE = EH$, locking top-edge ratio $AD : AE : AH = 1 : 2 : 3$.",
        },
        figureAction: {
          "zh-HK": "在頂邊三段 $AD, DE, EH$ 標出等份 $1, 1, 1$，鎖定 $AD : AE : AH = 1 : 2 : 3$",
          en: "Label equal parts $1, 1, 1$ along $AD, DE, EH$ to lock $AD : AE : AH = 1 : 2 : 3$",
        },
        highlightId: "h-rs-16q20-1",
        scaleOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "1", labelOffset: [0, -14] },
            { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "1", labelOffset: [0, -14] },
            { a: "E", b: "H", tone: "primary", strokeHidden: true, label: "1", labelOffset: [0, -14] },
          ],
        },
        proofReasons: [
          { id: "prop-square", zh: "正方形性質", en: "prop. of square" },
        ],
        reasonChips: [
          {
            id: "rc-16q20-rs1",
            label: { "zh-HK": "正方形性質 (AD : AE : AH = 1 : 2 : 3)", en: "prop. of square (AD : AE : AH = 1 : 2 : 3)" },
            highlightId: "h-rs-16q20-1",
          },
        ],
      },
      {
        id: "rs-16q20-2",
        title: {
          "zh-HK": "母子相似 $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$（AAA）得 $DP : EQ : HG = 1 : 2 : 3$",
          en: "Nested $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$ (AAA) gives $DP : EQ : HG = 1 : 2 : 3$",
        },
        formula: {
          "zh-HK": "DP // EQ // HG ⟹ △ADP ∼ △AEQ ∼ △AHG (AAA) ⟹ DP : EQ : HG = AD : AE : AH = 1 : 2 : 3",
          en: "DP // EQ // HG ⟹ △ADP ∼ △AEQ ∼ △AHG (AAA) ⟹ DP : EQ : HG = AD : AE : AH = 1 : 2 : 3",
        },
        detail: {
          "zh-HK":
            "由正方形豎直邊平行 $DP // EQ // HG$，構成三層母子相似 $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$（AAA）。由相似三角形對應邊比例，豎直截段比等於頂邊累積比 $DP : EQ : HG = AD : AE : AH = 1 : 2 : 3$。",
          en: "Since vertical sides are parallel ($DP // EQ // HG$), nested triangles $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$ (AAA) share vertex $A$. By corresponding sides of similar triangles, $DP : EQ : HG = AD : AE : AH = 1 : 2 : 3$.",
        },
        figureAction: {
          "zh-HK": "框出三層母子相似三角形，並在豎直邊 $DP, EQ, HG$ 旁標出對應邊比 $1 : 2 : 3$",
          en: "Frame the nested similar triangles and mark vertical ratio $DP : EQ : HG = 1 : 2 : 3$",
        },
        highlightId: "h-rs-16q20-2",
        scaleOverlay: {
          segments: [
            { a: "D", b: "P", tone: "auxiliary", strokeHidden: true, label: "1", labelOffset: [16, 0] },
            { a: "E", b: "Q", tone: "auxiliary", strokeHidden: true, label: "2", labelOffset: [-16, 0] },
            { a: "H", b: "G", tone: "auxiliary", strokeHidden: true, label: "3", labelOffset: [18, 0] },
          ],
        },
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        reasonChips: [
          {
            id: "rc-16q20-rs2",
            label: { "zh-HK": "母子相似 (AAA)：DP : EQ : HG = 1 : 2 : 3", en: "nested AAA (DP : EQ : HG = 1 : 2 : 3)" },
            highlightId: "h-rs-16q20-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "設 $\\mathrm{Area}(\\triangle ADP) = m$，由母子相似得面積比 $1:4:9$", en: "Let $\\mathrm{Area}(\\triangle ADP) = m$; nested similarity gives $1:4:9$" },
        latex: [
          "\\text{設 } \\mathrm{Area}(\\triangle ADP) = m,\\quad AD : AE : AH = 1 : 2 : 3 \\quad (\\text{正方形性質})",
          "\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG \\; (\\text{AAA}) \\implies \\text{面積比 } = 1 : 4 : 9",
        ],
        explanation: {
          "zh-HK": "三個全等正方形（正方形性質）給出頂邊比 $1:2:3$ 且豎邊平行，三層母子相似（AAA）面積比等於邊比平方 $1:4:9$。",
          en: "Three congruent squares give $AD:AE:AH = 1:2:3$ and AAA similarity, so areas are $m$, $4m$, and $9m$.",
        },
        highlightId: "h-fwd-16q20-1",
        calloutOffset: [-47, -118],
        reasonChips: [
          {
            id: "rc-16q20-f1",
            label: { "zh-HK": "設 △ADP = m，相似面積比 1:4:9", en: "Area(△ADP) = m (1:4:9)" },
            highlightId: "h-fwd-16q20-1",
            derivedOverlay: {
              polygons: [
                { points: ["A", "D", "P"], tone: "derived", strokeHidden: true, label: "m" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "相減求出 $\\mathrm{Area}(DEQP) = 3m$", en: "Subtract to get $\\mathrm{Area}(DEQP) = 3m$" },
        latex: "\\mathrm{Area}(DEQP) = \\mathrm{Area}(\\triangle AEQ) - \\mathrm{Area}(\\triangle ADP) = 4m - m = 3m",
        explanation: {
          "zh-HK": "由 $\\triangle AEQ = 4m$ 扣掉左上小三角形 $\\triangle ADP = m$，立得 $\\mathrm{Area}(DEQP) = 3m$。",
          en: "Subtracting $\\triangle ADP = m$ from $\\triangle AEQ = 4m$ leaves $\\mathrm{Area}(DEQP) = 3m$.",
        },
        highlightId: "h-fwd-16q20-2",
        calloutOffset: [128, -141],
        reasonChips: [
          {
            id: "rc-16q20-f2",
            label: { "zh-HK": "DEQP = 4m − m = 3m", en: "DEQP = 3m" },
            highlightId: "h-fwd-16q20-2",
            derivedOverlay: {
              polygons: [
                { points: ["D", "E", "Q", "P"], tone: "target", strokeHidden: true, label: "3m" },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由 $\\triangle ADP \\sim \\triangle AHG$（邊比 $1:3$）求出 $\\mathrm{Area}(\\triangle AHG) = 9m$", en: "From $\\triangle ADP \\sim \\triangle AHG$ ($1:3$), find $\\mathrm{Area}(\\triangle AHG) = 9m$" },
        latex: [
          "\\dfrac{\\mathrm{Area}(\\triangle AHG)}{\\mathrm{Area}(\\triangle ADP)} = \\left(\\dfrac{AH}{AD}\\right)^2 = \\left(\\dfrac{3}{1}\\right)^2 = 9 \\quad (\\text{相似三角形面積比})",
          "\\therefore \\mathrm{Area}(\\triangle AHG) = 9 \\times \\mathrm{Area}(\\triangle ADP) = 9m",
        ],
        explanation: {
          "zh-HK": "在母子相似 $\\triangle ADP \\sim \\triangle AHG$ 中，對應邊比 $AD : AH = 1 : 3$，故面積比等於邊比平方 $1 : 9$，立得大直角三角形 $\\mathrm{Area}(\\triangle AHG) = 9m$。",
          en: "Since $\\triangle ADP \\sim \\triangle AHG$ with side ratio $AD : AH = 1 : 3$, the ratio of areas is $1^2 : 3^2 = 1 : 9$, giving $\\mathrm{Area}(\\triangle AHG) = 9m$.",
        },
        highlightId: "h-fwd-16q20-ahg",
        proofReasons: [
          { id: "area-ratio-sim", zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        ],
        reasonChips: [
          {
            id: "rc-16q20-f3a",
            label: { "zh-HK": "相似三角形面積比 (△AHG = 9m)", en: "ratio of areas (△AHG = 9m)" },
            highlightId: "h-fwd-16q20-ahg",
            derivedOverlay: {
              polygons: [
                { points: ["A", "H", "G"], tone: "derived", strokeHidden: true, fillHidden: true, label: "△AHG = 9m", labelOffset: [85, -14] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由 $\\triangle AHG = 9m$ 推算每個正方形面積為 $6m$", en: "$\\mathrm{Area}(\\triangle AHG) = 9m$ gives each square area $= 6m$" },
        latex: [
          "\\mathrm{Area}(ABGH) = 2 \\times \\mathrm{Area}(\\triangle AHG) = 2 \\times 9m = 18m",
          "\\mathrm{Area}(ABCD) = \\dfrac{18m}{3} = 6m",
        ],
        explanation: {
          "zh-HK": "大長方形 $ABGH$ 是 $\\triangle AHG$ 的兩倍（$18m$），由三個全等正方形（正方形性質）平分，故每個正方形面積均為 $6m$。",
          en: "Rectangle $ABGH$ has area $2 \\times 9m = 18m$, split equally among 3 squares, so each square has area $6m$.",
        },
        highlightId: "h-fwd-16q20-3",
        reasonChips: [
          {
            id: "rc-16q20-f3",
            label: { "zh-HK": "單個正方形 = 6m", en: "1 square = 6m" },
            highlightId: "h-fwd-16q20-3",
            derivedOverlay: {
              polygons: [
                { points: ["E", "F", "G", "H"], tone: "derived", strokeHidden: true, fillHidden: true, label: "正方形 = 6m", labelOffset: [0, 32] },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "求出 $\\mathrm{Area}(ABCP) = 5m$ 並寫出面積比 $3 : 5$", en: "Find $\\mathrm{Area}(ABCP) = 5m$ and conclude $3 : 5$" },
        latex: [
          "\\mathrm{Area}(ABCP) = \\mathrm{Area}(ABCD) - \\mathrm{Area}(\\triangle ADP) = 6m - m = 5m",
          "\\therefore \\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP) = 3m : 5m = 3 : 5 \\quad (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "首個正方形 $6m$ 減去左上小角 $m$ 得 $ABCP = 5m$，故所求比值為 $3m : 5m = 3 : 5$（選 C）。",
          en: "Subtracting $m$ from $6m$ leaves $\\mathrm{Area}(ABCP) = 5m$, giving ratio $3m : 5m = 3 : 5$ (Option C).",
        },
        highlightId: "h-fwd-16q20-4",
        calloutOffset: [10, -5],
        reasonChips: [
          {
            id: "rc-16q20-f4",
            label: { "zh-HK": "3m : 5m = 3 : 5", en: "3 : 5" },
            highlightId: "h-fwd-16q20-4",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "C", "P"], tone: "secondary", strokeHidden: true, label: "5m" },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "遇到多格並排全等正方形配斜對角線求面積比，把最小直角三角形設為 $m$，馬上寫出 $1:4:9$ 面積網格，連梯形公式都不用背！",
      en: "For congruent squares cut by a main diagonal, setting the corner triangle to $m$ turns the whole grid into simple integers ($m$, $3m$, $5m$)!",
    },
    commonTrap: {
      "zh-HK": "忘記正方形面積是 $6m$（錯把 $\\triangle AHG = 9m$ 當成三個正方形總面積，算出每格 $3m \\implies ABCP = 2m$ 誤選 $3:2$ 或 $1:2$），或直接寫平方比 $4:9$（選 D）！",
      en: "Forgetting to double $\\triangle AHG = 9m$ for rectangle $ABGH = 18m$, or blindly picking the squared ratio $4:9$ (Option D)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把邊比當面積比而猜 $1:2$。", en: "Confused linear ratio with area ratio ($1:2$)." },
        check: { "zh-HK": "面積比是 $3m : 5m = 3 : 5$。", en: "Area ratio is $3m : 5m = 3 : 5$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "用線段比 $2:3$ 直接作答。", en: "Picked segment ratio $2:3$ directly." },
        check: { "zh-HK": "可用梯形公式驗算：設邊長 $3$，得 $\\frac{(1+2)\\times 3}{2} : \\frac{(2+3)\\times 3}{2} = 3 : 5$。", en: "Trapezium check: $(1+2):(2+3) = 3:5$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$3:5$。", en: "Correct: $3:5$." },
        check: { "zh-HK": "梯形高相同（皆為正方形邊長），故面積比等於（上底＋下底）之比 $(1+2) : (2+3) = 3 : 5$！", en: "Equal-height trapezia give $(1+2):(2+3) = 3:5$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤選了 $\\triangle AEQ : \\triangle AHG = 4:9$，沒有扣掉 $\\triangle ADP$ 也看錯比較對象。", en: "Picked $\\mathrm{Area}(\\triangle AEQ):\\mathrm{Area}(\\triangle AHG) = 4:9$." },
        check: { "zh-HK": "題目比的是 $DEQP$（$3m$）與 $ABCP$（$5m$），為 $3:5$。", en: "Comparing $DEQP$ ($3m$) and $ABCP$ ($5m$) gives $3:5$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP)$", en: "Target: $\\mathrm{Area}(DEQP) : \\mathrm{Area}(ABCP)$" },
        polygons: [
          { points: ["D", "E", "Q", "P"], tone: "target", label: "?" },
          { points: ["A", "B", "C", "P"], tone: "secondary", label: "?" },
        ],
      },
      "h-given-eq": {
        id: "h-given-eq",
        caption: { "zh-HK": "題幹直接資料：三個全等正方形給出 $AD : DE : EH = 1 : 1 : 1$", en: "Direct stem data: $AD:DE:EH = 1:1:1$" },
        segments: [
          { a: "A", b: "D", tone: "primary", label: "1", labelOffset: [0, -14] },
          { a: "D", b: "E", tone: "primary", label: "1", labelOffset: [0, -14] },
          { a: "E", b: "H", tone: "primary", label: "1", labelOffset: [0, -14] },
        ],
      },
      "h-given-par": {
        id: "h-given-par",
        caption: { "zh-HK": "題幹直接資料：正方形豎直邊平行 $CD // EF // GH$", en: "Direct stem data: $CD // EF // GH$" },
        segments: [
          { a: "C", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.25 },
          { a: "F", b: "E", tone: "primary", parallelCount: 1, parallelPos: 0.18 },
          { a: "G", b: "H", tone: "primary", parallelCount: 1, parallelPos: 0.5 },
        ],
      },
      "h-rs-16q20-1": {
        id: "h-rs-16q20-1",
        caption: { "zh-HK": "三全等正方形：$AD = DE = EH \\implies AD : AE : AH = 1 : 2 : 3$", en: "Three congruent squares: $AD = DE = EH \\implies AD : AE : AH = 1 : 2 : 3$" },
        segments: [
          { a: "A", b: "D", tone: "primary", label: "1", labelOffset: [0, -14] },
          { a: "D", b: "E", tone: "primary", label: "1", labelOffset: [0, -14] },
          { a: "E", b: "H", tone: "primary", label: "1", labelOffset: [0, -14] },
        ],
      },
      "h-rs-16q20-2": {
        id: "h-rs-16q20-2",
        caption: { "zh-HK": "母子相似 $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$（AAA）：$DP : EQ : HG = 1 : 2 : 3$", en: "Nested $\\triangle ADP \\sim \\triangle AEQ \\sim \\triangle AHG$ (AAA): $DP : EQ : HG = 1 : 2 : 3$" },
        polygons: [
          { points: ["A", "D", "P"], tone: "primary" },
          { points: ["A", "E", "Q"], tone: "secondary" },
          { points: ["A", "H", "G"], tone: "auxiliary", dashed: true },
        ],
        segments: [
          { a: "D", b: "P", tone: "auxiliary", parallelCount: 1, label: "1", labelOffset: [16, 0] },
          { a: "E", b: "Q", tone: "auxiliary", parallelCount: 1, label: "2", labelOffset: [-16, 0] },
          { a: "H", b: "G", tone: "auxiliary", parallelCount: 1, label: "3", labelOffset: [18, 0] },
        ],
      },
      "h-fwd-16q20-1": {
        id: "h-fwd-16q20-1",
        caption: { "zh-HK": "設 $\\mathrm{Area}(\\triangle ADP) = m$，三層母子相似面積比 $1:4:9$", en: "Let $\\mathrm{Area}(\\triangle ADP) = m$ ($1:4:9$)" },
        polygons: [
          { points: ["A", "D", "P"], tone: "derived", label: "m" },
        ],
      },
      "h-fwd-16q20-2": {
        id: "h-fwd-16q20-2",
        caption: { "zh-HK": "$\\mathrm{Area}(DEQP) = \\mathrm{Area}(\\triangle AEQ) - m = 4m - m = 3m$", en: "$\\mathrm{Area}(DEQP) = 4m - m = 3m$" },
        polygons: [
          { points: ["A", "D", "P"], tone: "secondary", label: "m" },
          { points: ["D", "E", "Q", "P"], tone: "target", label: "3m" },
        ],
      },
      "h-fwd-16q20-ahg": {
        id: "h-fwd-16q20-ahg",
        caption: { "zh-HK": "$\\triangle ADP \\sim \\triangle AHG$（邊比 $1:3$）$\\implies \\mathrm{Area}(\\triangle AHG) = 9m$", en: "$\\triangle ADP \\sim \\triangle AHG$ ($1:3$) $\\implies \\mathrm{Area}(\\triangle AHG) = 9m$" },
        polygons: [
          { points: ["A", "H", "G"], tone: "derived", label: "△AHG = 9m", labelOffset: [85, -14] },
        ],
      },
      "h-fwd-16q20-3": {
        id: "h-fwd-16q20-3",
        caption: { "zh-HK": "$\\triangle AHG = 9m \\implies$ 大長方形 $18m \\implies$ 每個正方形 $= 6m$", en: "$\\triangle AHG = 9m \\implies$ each square $= 6m$" },
        polygons: [
          { points: ["A", "H", "G"], tone: "secondary" },
          { points: ["E", "F", "G", "H"], tone: "derived", label: "正方形 = 6m", labelOffset: [0, 32] },
        ],
      },
      "h-fwd-16q20-4": {
        id: "h-fwd-16q20-4",
        caption: { "zh-HK": "$\\mathrm{Area}(ABCP) = 6m - m = 5m \\implies 3m : 5m = 3 : 5$", en: "$\\mathrm{Area}(ABCP) = 5m \\implies 3:5$" },
        polygons: [
          { points: ["D", "E", "Q", "P"], tone: "target", label: "3m" },
          { points: ["A", "B", "C", "P"], tone: "secondary", label: "5m" },
        ],
      },
    },
  },
  {
    id: "dse-2016-p2-q16",
    questionId: "dse-2016-p2-q16",
    wave: 6,
    topicIds: ["jr-25", "jr-22"],
    badge: {
      "zh-HK": "Wave 6 · 畢氏定理逆定理證直角再求邊（Section A）",
      en: "Wave 6 · Converse of Pythagoras + Pythagoras (Section A)",
    },
    title: {
      "zh-HK": "2016 P2 Q16 · 先驗 $24^2 + 32^2 = 40^2$ 證直角，再由 $8\\text{-}15\\text{-}17$ 得 $BC = 60\\text{ cm}$",
      en: "2016 P2 Q16 · Converse of Pythagoras ($24^2 + 32^2 = 40^2$) → Right $\\triangle BCD \\implies BC = 60\\text{ cm}$",
    },
    topicTag: {
      "zh-HK": "jr-25 / jr-22 畢氏定理 · 畢氏定理的逆定理與常見畢氏數組",
      en: "jr-25 / jr-22 Pythagoras · Converse of Pyth. Theorem & Pythagorean Triples",
    },
    summary: {
      "zh-HK":
        "圖中沒有標任何直角符號，但 $\\triangle ABD$ 給足三條邊 $24, 32, 40$（正是 $8 \\times (3, 4, 5)$）！先用畢氏定理的逆定理驗證 $24^2 + 32^2 = 1600 = 40^2$，證得 $\\angle ABD = 90^{\\circ}$；再由直線 $ABC$ 上的鄰角得 $\\angle CBD = 90^{\\circ}$。最後在直角 $\\triangle BCD$ 用畢氏定理算出 $BC = \\sqrt{68^2 - 32^2} = \\sqrt{3600} = 60\\text{ cm}$（正是 $4 \\times (8, 15, 17)$）！",
      en: "No right angle is marked, but $\\triangle ABD$ has sides $24, 32, 40 = 8(3, 4, 5)$! By the converse of Pyth. theorem, $24^2 + 32^2 = 40^2 \\implies \\angle ABD = 90^{\\circ}$. Adjacent angles on straight line $ABC$ give $\\angle CBD = 90^{\\circ}$, and Pyth. theorem in $\\triangle BCD$ yields $BC = \\sqrt{68^2 - 32^2} = 60\\text{ cm}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABC$ 是一條直線", en: "$ABC$ is a straight line" },
        translationId: "t-st-line-90",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$AB = 24\\,\\mathrm{cm}$、$AD = 40\\,\\mathrm{cm}$、$BD = 32\\,\\mathrm{cm}$", en: "$AB = 24\\,\\mathrm{cm}$, $AD = 40\\,\\mathrm{cm}$, $BD = 32\\,\\mathrm{cm}$" },
        translationId: "t-conv-pyth",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$CD = 68\\,\\mathrm{cm}$", en: "$CD = 68\\,\\mathrm{cm}$" },
        translationId: "t-pyth-bc",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$BC =$", en: "$BC =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q16-16-abd",
        kind: "ratio",
        kindLabel: { "zh-HK": "三邊齊備", en: "Three given sides" },
        stemFact: { "zh-HK": "$AB = 24$，$BD = 32$，$AD = 40$", en: "$AB = 24$, $BD = 32$, $AD = 40$" },
        markNote: {
          "zh-HK": "在 $\\triangle ABD$ 三邊分別標上 $24$、$32$、$40$",
          en: "Label $24$, $32$, $40$ on the sides of $\\triangle ABD$",
        },
        highlightId: "h-given-abd",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "24", labelOffset: [10, -14] },
            { a: "B", b: "D", tone: "primary", strokeHidden: true, label: "32", labelOffset: [16, 10] },
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "40", labelOffset: [-22, 0] },
          ],
        },
      },
      {
        id: "dm-q16-16-cd",
        kind: "ratio",
        kindLabel: { "zh-HK": "斜邊長度", en: "Given hypotenuse" },
        stemFact: { "zh-HK": "$CD = 68\\text{ cm}$", en: "$CD = 68\\text{ cm}$" },
        markNote: {
          "zh-HK": "在底邊 $CD$ 下方標上 $68$",
          en: "Label $68$ below segment $CD$",
        },
        highlightId: "h-given-cd",
        persistentOverlay: {
          segments: [
            { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "68", labelOffset: [0, 18] },
          ],
        },
      },
      {
        id: "dm-q16-16-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $BC$", en: "Find $BC$" },
        markNote: {
          "zh-HK": "在右上線段 $BC$ 標上紅色「?」",
          en: "Mark target segment $BC$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "B", b: "C", tone: "target", dashed: true, label: "?", labelOffset: [10, -14] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-conv-pyth",
        cue: {
          "zh-HK": "$\\triangle ABD$ 給齊三邊 $24, 32, 40$：用畢氏定理的逆定理檢驗直角",
          en: "All three sides $24, 32, 40$ of $\\triangle ABD$ given: test for $90^{\\circ}$ via converse of Pyth.",
        },
        translation: {
          "zh-HK": "題目給齊 $\\triangle ABD$ 的三邊（$AB = 24, BD = 32, AD = 40$）卻沒給角度，馬上驗證兩短邊平方和 $AB^2 + BD^2$ 是否等於最長邊 $AD^2$！由畢氏定理的逆定理即可證得 $\\angle ABD = 90^{\\circ}$！",
          en: "With all three sides of $\\triangle ABD$ given ($24, 32, 40$) and no angle marked, check whether $AB^2 + BD^2 = AD^2$! By the converse of Pyth. theorem, this proves $\\angle ABD = 90^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "驗證 $AB^2 + BD^2 = AD^2$ 後，在 $B$ 點左側標出直角 $\\angle ABD = 90^{\\circ}$",
          en: "Verify $AB^2 + BD^2 = AD^2$ and mark right angle $\\angle ABD = 90^{\\circ}$ at $B$",
        },
        highlightId: "h-fwd-16q16-1",
        reasonChips: [
          {
            id: "rc-16q16-t1",
            label: { "zh-HK": "畢氏定理的逆定理 (∠ABD = 90°)", en: "converse of Pyth. theorem" },
            highlightId: "h-fwd-16q16-1",
          },
        ],
      },
      {
        id: "t-st-line-90",
        cue: {
          "zh-HK": "直線 $ABC$ 鄰角將直角過渡到 $\\angle CBD = 90^{\\circ}$",
          en: "Straight line $ABC$ transfers the right angle to $\\angle CBD = 90^{\\circ}$",
        },
        translation: {
          "zh-HK": "因為 $ABC$ 是一條直線，由直線上的鄰角得 $\\angle CBD = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$，於是右側 $\\triangle BCD$ 也是直角三角形！",
          en: "Since $ABC$ is straight, adj. $\\angle$s on st. line give $\\angle CBD = 90^{\\circ}$, making $\\triangle BCD$ right-angled!",
        },
        figureAction: {
          "zh-HK": "在 $B$ 點右側標出直角 $\\angle CBD = 90^{\\circ}$",
          en: "Mark right angle $\\angle CBD = 90^{\\circ}$",
        },
        highlightId: "h-fwd-16q16-2",
        reasonChips: [
          {
            id: "rc-16q16-t2",
            label: { "zh-HK": "直線上的鄰角 (∠CBD = 90°)", en: "adj. ∠s on st. line (90°)" },
            highlightId: "h-fwd-16q16-2",
          },
        ],
      },
      {
        id: "t-pyth-bc",
        cue: {
          "zh-HK": "直角 $\\triangle BCD$（已知 $BD = 32, CD = 68$）用畢氏定理求 $BC$",
          en: "Pythagoras in right $\\triangle BCD$ ($BD = 32, CD = 68$) finds $BC$",
        },
        translation: {
          "zh-HK": "證得 $\\angle CBD = 90^{\\circ}$ 後，在直角 $\\triangle BCD$ 中已知斜邊 $CD = 68\\text{ cm}$ 與直角邊 $BD = 32\\text{ cm}$，由畢氏定理立得 $BC = \\sqrt{CD^2 - BD^2}$！",
          en: "Once $\\angle CBD = 90^{\\circ}$ is proved, Pyth. theorem in $\\triangle BCD$ with $CD = 68\\text{ cm}$ and $BD = 32\\text{ cm}$ gives $BC = \\sqrt{CD^2 - BD^2}$!",
        },
        figureAction: {
          "zh-HK": "鎖定直角 $\\triangle BCD$，以畢氏定理 $BC = \\sqrt{CD^2 - BD^2}$ 求解",
          en: "Apply $BC = \\sqrt{CD^2 - BD^2}$ in right $\\triangle BCD$",
        },
        highlightId: "h-fwd-16q16-3",
        reasonChips: [
          {
            id: "rc-16q16-t3",
            label: { "zh-HK": "畢氏定理 (求 BC)", en: "Pyth. theorem (find BC)" },
            highlightId: "h-fwd-16q16-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "16q16-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：在 $\\triangle BCD$ 用畢氏定理求 $BC$ —— 必須先證 $\\angle CBD = 90^{\\circ}$",
          en: "Goal: find $BC$ via Pythagoras in $\\triangle BCD$—prove $\\angle CBD = 90^{\\circ}$ first",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle BCD$ 已知兩邊 $BD = 32$ 與 $CD = 68$，要合法使用畢氏定理求 $BC$，還缺什麼關鍵證明？",
          en: "Before applying Pythagoras to $BD = 32$ and $CD = 68$ in $\\triangle BCD$, what must we verify first?",
        },
        move: {
          "zh-HK": "必須先證明 $\\angle CBD = 90^{\\circ}$！只要證明鄰角 $\\angle ABD = 90^{\\circ}$，直線 $ABC$ 立刻把直角傳過來！",
          en: "We must prove $\\angle CBD = 90^{\\circ}$! Proving $\\angle ABD = 90^{\\circ}$ transfers $90^{\\circ}$ across straight line $ABC$!",
        },
        needsLabel: {
          "zh-HK": "在左側 $\\triangle ABD$ 證明 $\\angle ABD = 90^{\\circ}$",
          en: "Prove $\\angle ABD = 90^{\\circ}$ in $\\triangle ABD$",
        },
        reasoning: {
          from: { "zh-HK": "已知 BD = 32、CD = 68，及先證 ∠CBD = 90°", en: "Given BD = 32, CD = 68 & proved ∠CBD = 90°" },
          theorem: { "zh-HK": "直線上的鄰角 + 畢氏定理 (adj. ∠s on st. line + Pyth. theorem)", en: "Adj. ∠s on st. line + Pyth. theorem" },
          to: { "zh-HK": "目標邊長 BC = √(CD² − BD²)", en: "Target length BC = √(CD² − BD²)" },
        },
        highlightId: "h-fwd-16q16-2",
        reasonChips: [
          {
            id: "rc-16q16-l0",
            label: { "zh-HK": "先證 ∠CBD = 90° 再用畢氏定理", en: "Prove 90° → Pyth. theorem" },
            highlightId: "h-fwd-16q16-2",
          },
        ],
      },
      {
        id: "16q16-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：檢驗 $AB^2 + BD^2 = AD^2$（畢氏定理的逆定理）證得 $\\angle ABD = 90^{\\circ}$",
          en: "Reaches givens: checking $AB^2 + BD^2 = AD^2$ proves $\\angle ABD = 90^{\\circ}$ (converse of Pyth.)",
        },
        questionPrompt: {
          "zh-HK": "已知 $AB = 24$、$BD = 32$、$AD = 40$，用哪條定理可證明 $\\angle ABD = 90^{\\circ}$ 並打通右側 $\\triangle BCD$？",
          en: "With $AB = 24$, $BD = 32$, $AD = 40$, which theorem proves $\\angle ABD = 90^{\\circ}$ and unlocks right $\\triangle BCD$?",
        },
        move: {
          "zh-HK": "利用已知三邊 $AB$、$BD$、$AD$ 驗證 $AB^2 + BD^2 = AD^2$，由畢氏定理的逆定理即可證得 $\\angle ABD = 90^{\\circ}$！",
          en: "Verify $AB^2 + BD^2 = AD^2$ from the three given sides of $\\triangle ABD$; by the converse of Pyth. theorem, this proves $\\angle ABD = 90^{\\circ}$!",
        },
        reasoning: {
          from: { "zh-HK": "△ABD 三邊 AB = 24、BD = 32、AD = 40", en: "Three sides of △ABD: AB = 24, BD = 32, AD = 40" },
          theorem: { "zh-HK": "畢氏定理的逆定理 (converse of Pyth. theorem)", en: "Converse of Pythagoras' theorem (converse of Pyth. theorem)" },
          to: { "zh-HK": "∠ABD = 90° → ∠CBD = 90°", en: "∠ABD = 90° → ∠CBD = 90°" },
        },
        highlightId: "h-fwd-16q16-1",
        reasonChips: [
          {
            id: "rc-16q16-l1",
            label: { "zh-HK": "畢氏定理的逆定理 → ∠ABD = 90°", en: "converse of Pyth. → ∠ABD = 90°" },
            highlightId: "h-fwd-16q16-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由畢氏定理的逆定理證明 $\\angle ABD = 90^{\\circ}$", en: "Converse of Pythagoras proves $\\angle ABD = 90^{\\circ}$" },
        latex: [
          "AB^2 + BD^2 = 24^2 + 32^2 = 576 + 1024 = 1600 = 40^2 = AD^2",
          "\\therefore \\angle ABD = 90^{\\circ} \\quad (\\text{畢氏定理的逆定理})",
        ],
        explanation: {
          "zh-HK": "檢驗兩短邊平方和剛好等於最長邊平方，由畢氏定理的逆定理得 $\\angle ABD = 90^{\\circ}$。",
          en: "Since $AB^2 + BD^2 = 1600 = AD^2$, the converse of Pyth. theorem gives $\\angle ABD = 90^{\\circ}$.",
        },
        highlightId: "h-fwd-16q16-1",
        reasonChips: [
          {
            id: "rc-16q16-f1",
            label: { "zh-HK": "畢氏定理的逆定理 (∠ABD = 90°)", en: "converse of Pyth. theorem" },
            highlightId: "h-fwd-16q16-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由直線 $ABC$ 上的鄰角得 $\\angle CBD = 90^{\\circ}$", en: "Adjacent angles on line $ABC$ give $\\angle CBD = 90^{\\circ}$" },
        latex: "\\angle CBD = 180^{\\circ} - \\angle ABD = 180^{\\circ} - 90^{\\circ} = 90^{\\circ} \\quad (\\text{直線上的鄰角})",
        explanation: {
          "zh-HK": "因為 $ABC$ 是一條直線，鄰補角給出 $\\angle CBD = 90^{\\circ}$。",
          en: "Since $ABC$ is straight, adj. $\\angle$s on st. line give $\\angle CBD = 90^{\\circ}$.",
        },
        highlightId: "h-fwd-16q16-2",
        reasonChips: [
          {
            id: "rc-16q16-f2",
            label: { "zh-HK": "直線上的鄰角 (∠CBD = 90°)", en: "adj. ∠s on st. line" },
            highlightId: "h-fwd-16q16-2",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "C", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在直角 $\\triangle BCD$ 用畢氏定理求 $BC = 60\\text{ cm}$", en: "Pythagoras in right $\\triangle BCD$ concludes $BC = 60\\text{ cm}$" },
        latex: [
          "BC = \\sqrt{CD^2 - BD^2} = \\sqrt{68^2 - 32^2} \\quad (\\text{畢氏定理})",
          "= \\sqrt{(68 - 32)(68 + 32)} = \\sqrt{36 \\times 100} = 60\\text{ cm} \\quad (\\text{選 D})",
        ],
        explanation: {
          "zh-HK": "利用平方差速算 $\\sqrt{36 \\times 100} = 6 \\times 10 = 60\\text{ cm}$（選 D）。",
          en: "Using difference of squares, $BC = \\sqrt{36 \\times 100} = 60\\text{ cm}$ (Option D).",
        },
        highlightId: "h-fwd-16q16-3",
        reasonChips: [
          {
            id: "rc-16q16-f3",
            label: { "zh-HK": "畢氏定理 (BC = 60 cm)", en: "Pyth. theorem (60 cm)" },
            highlightId: "h-fwd-16q16-3",
            derivedOverlay: {
              segments: [
                { a: "B", b: "C", tone: "target", strokeHidden: true, label: "60 cm", labelOffset: [14, -14] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "題目沒畫直角卻給齊三條整數邊（如 $24, 32, 40 = 8 \\times (3,4,5)$），第一時間用「畢氏定理的逆定理」驗直角；算 $\\sqrt{68^2 - 32^2}$ 用平方差 $(68-32)(68+32) = 3600$ 更不易按錯！",
      en: "Three integer sides with no right angle shown always hint at the converse of Pythagoras; compute $\\sqrt{68^2 - 32^2}$ cleanly via $(68-32)(68+32) = 36 \\times 100 = 60^2$!",
    },
    commonTrap: {
      "zh-HK": "直接用相似猜比例 $24 : 40 = BC : 68$（會算出非整數），或誤把 $68 - 32 = 36$ 亂湊。",
      en: "Assuming $\\triangle ABD \\sim \\triangle CBD$ or subtracting $68 - 32$ directly instead of applying Pythagoras!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤算成 $43\\text{ cm}$。", en: "Incorrect estimate ($43\\text{ cm}$)." },
        check: { "zh-HK": "$\\sqrt{68^2 - 32^2} = \\sqrt{3600} = 60\\text{ cm}$。", en: "$\\sqrt{68^2 - 32^2} = 60\\text{ cm}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "用錯邊長代進畢氏定理得到 $54\\text{ cm}$。", en: "Used wrong sides ($54\\text{ cm}$)." },
        check: { "zh-HK": "斜邊是 $CD = 68$、直角邊是 $BD = 32$，故 $BC = 60\\text{ cm}$。", en: "$\\sqrt{68^2 - 32^2} = 60\\text{ cm}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "開方心算誤差（$55\\text{ cm}$）。", en: "Square-root slip ($55\\text{ cm}$)." },
        check: { "zh-HK": "$32^2 + 60^2 = 1024 + 3600 = 4624 = 68^2$。", en: "$32^2 + 60^2 = 4624 = 68^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$60\\text{ cm}$。", en: "Correct: $60\\text{ cm}$." },
        check: { "zh-HK": "驗算畢氏數組：$32 : 60 : 68 = 4 \\times (8 : 15 : 17)$，精確吻合！", en: "Check triple: $32 : 60 : 68 = 4(8 : 15 : 17)$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：線段 $BC$ 的長度", en: "Target: length of $BC$" },
        segments: [{ a: "B", b: "C", tone: "target", dashed: true, label: "?", labelOffset: [10, -14] }],
      },
      "h-given-abd": {
        id: "h-given-abd",
        caption: { "zh-HK": "題幹直接資料：$AB = 24$，$BD = 32$，$AD = 40$", en: "Direct stem data: $24, 32, 40$" },
        polygons: [{ points: ["A", "B", "D"], tone: "primary" }],
      },
      "h-given-cd": {
        id: "h-given-cd",
        caption: { "zh-HK": "題幹直接資料：$CD = 68\\text{ cm}$", en: "Direct stem data: $CD = 68\\text{ cm}$" },
        segments: [{ a: "C", b: "D", tone: "primary", label: "68", labelOffset: [0, 18] }],
      },
      "h-fwd-16q16-1": {
        id: "h-fwd-16q16-1",
        caption: { "zh-HK": "畢氏定理的逆定理：$24^2 + 32^2 = 40^2 \\implies \\angle ABD = 90^{\\circ}$", en: "Converse of Pyth.: $\\angle ABD = 90^{\\circ}$" },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
        ],
      },
      "h-fwd-16q16-2": {
        id: "h-fwd-16q16-2",
        caption: { "zh-HK": "直線 $ABC$ 鄰角：$\\angle CBD = 90^{\\circ}$", en: "Adj. $\\angle$s on line $ABC$: $\\angle CBD = 90^{\\circ}$" },
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", rightAngle: true, radius: 13 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
        ],
      },
      "h-fwd-16q16-3": {
        id: "h-fwd-16q16-3",
        caption: { "zh-HK": "直角 $\\triangle BCD$ 畢氏定理：$BC = \\sqrt{68^2 - 32^2} = 60\\text{ cm}$", en: "Pyth. theorem in $\\triangle BCD$: $BC = 60\\text{ cm}$" },
        polygons: [{ points: ["B", "C", "D"], tone: "secondary" }],
        segments: [
          { a: "B", b: "C", tone: "target", dashed: true, label: "60 cm", labelOffset: [14, -14] },
        ],
      },
    },
  },
];
