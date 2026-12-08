import type { LabPrototype } from "../types";

export const WAVE_3_2021: LabPrototype[] = [
  {
    id: "dse-2021-p2-q39",
    questionId: "dse-2021-p2-q39",
    wave: 3,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 3 · 直徑圓周角、切線與平行線（Section B）",
      en: "Wave 3 · Diameter, Tangent & Parallel Lines (Section B)",
    },
    title: {
      "zh-HK": "2021 P2 Q39 · 連輔助弦 $AD$ 開雙鎖：半圓直角減出 $\\angle ACD$ 再配內錯角求 $\\angle ACB$",
      en: "2021 P2 Q39 · Draw Chord AD: Pair Right Semicircle & Alt. Segment With Parallel Lines",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 半圓上的圓周角與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · Angle in Semicircle & Alternate Segment",
    },
    summary: {
      "zh-HK":
        "直徑 $AC$ 與平行線 $AB \\parallel EC$ 把目標角鎖在直角 $\\triangle ABC$ 裡（$\\angle ACB = 90^{\\circ} - \\angle BAC$，而 $\\angle BAC = \\angle ACE$）。外頭切線 $FD$ 與 $\\triangle CDE$ 的外角先算出細角 $\\angle DCE = 49^{\\circ} - 31^{\\circ} = 18^{\\circ}$；再連輔助弦 $AD$，同時用上「半圓上的圓周角」$\\angle ADC = 90^{\\circ}$ 與「交錯弓形的圓周角」$\\angle CAD = 49^{\\circ}$，求得整角 $\\angle ACD = 41^{\\circ}$，相減得 $\\angle ACE = 23^{\\circ}$，最終 $\\angle ACB = 67^{\\circ}$。",
      en: "Diameter $AC$ puts target $\\angle ACB$ inside right $\\triangle ABC$ ($\\angle ACB = 90^{\\circ} - \\angle BAC$), and $AB \\parallel EC$ equates $\\angle BAC = \\angle ACE$. Outside, exterior angle of $\\triangle CDE$ gives $\\angle DCE = 49^{\\circ} - 31^{\\circ} = 18^{\\circ}$; joining chord $AD$ yields $\\angle ADC = 90^{\\circ}$ and alternate-segment $\\angle CAD = 49^{\\circ}$, so $\\angle ACD = 41^{\\circ}$, leaving $\\angle ACE = 23^{\\circ}$ and $\\angle ACB = 67^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AC$ 是圓 $ABCD$ 的直徑", en: "$AC$ is a diameter of the circle $ABCD$" },
        translationId: "t-diameter",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$EF$ 是該圓在 $D$ 的切線", en: "$EF$ is the tangent to the circle at $D$" },
        translationId: "t-tangent",
      },
      { text: { "zh-HK": "，且 ", en: " such that " } },
      {
        text: { "zh-HK": "$AB \\parallel EC$", en: "$AB // EC$" },
        translationId: "t-parallel",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle CDF=49^{\\circ}$ 及 $\\angle CED=31^{\\circ}$", en: "$\\angle CDF=49^{\\circ}$ and $\\angle CED=31^{\\circ}$" },
        translationId: "t-ext-cde",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\angle ACB=$", en: "$\\angle ACB=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q39-21-parallel",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行線記號", en: "Parallel lines" },
        stemFact: { "zh-HK": "$AB \\parallel EC$", en: "$AB \\parallel EC$" },
        markNote: {
          "zh-HK": "在弦 $AB$ 與斜線 $EC$ 上加上藍色單箭號",
          en: "Mark parallel chevrons on $AB$ and $EC$",
        },
        highlightId: "h-given-parallel",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "E", b: "C", tone: "primary", parallelCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q39-21-cdf",
        kind: "angle",
        kindLabel: { "zh-HK": "切線夾角", en: "Tangent angle" },
        stemFact: { "zh-HK": "$\\angle CDF = 49^{\\circ}$", en: "$\\angle CDF = 49^{\\circ}$" },
        markNote: {
          "zh-HK": "在切點 $D$ 左下側標出藍色角扇與 $49^{\\circ}$",
          en: "Mark blue angle wedge and $49^{\\circ}$ at tangent point $D$",
        },
        highlightId: "h-given-cdf",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "C", arm2: "F", tone: "primary", radius: 34, label: "49°", labelOffset: [-6, 2] },
          ],
        },
      },
      {
        id: "dm-q39-21-ced",
        kind: "angle",
        kindLabel: { "zh-HK": "外角夾角", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle CED = 31^{\\circ}$", en: "$\\angle CED = 31^{\\circ}$" },
        markNote: {
          "zh-HK": "在右上交點 $E$ 標出藍色角扇與 $31^{\\circ}$",
          en: "Mark blue angle wedge and $31^{\\circ}$ at top-right vertex $E$",
        },
        highlightId: "h-given-ced",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "C", arm2: "D", tone: "primary", radius: 44, label: "31°", labelOffset: [-6, 2] },
          ],
        },
      },
      {
        id: "dm-q39-21-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ACB$", en: "Find $\\angle ACB$" },
        markNote: {
          "zh-HK": "在直徑左端 $C$ 下方標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' below $CA$ at $C$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 30, label: "?", labelOffset: [4, 4] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-diameter",
        cue: {
          "zh-HK": "$AC$ 是圓 $ABCD$ 的直徑（一次開出兩個直角）",
          en: "$AC$ is a diameter of circle $ABCD$ (unlocks two right angles)",
        },
        translation: {
          "zh-HK": "見到「直徑」立刻檢查對著它的圓周角！原圖下方已經有 $\\angle ABC = 90^{\\circ}$，把所求 $\\angle ACB$ 鎖進直角 $\\triangle ABC$；一旦連上輔助弦 $AD$，上方也會再多出一隻直角 $\\angle ADC = 90^{\\circ}$！",
          en: "A diameter guarantees right angles in the semicircle! Below $AC$ we already get $\\angle ABC = 90^{\\circ}$, putting target $\\angle ACB$ inside right $\\triangle ABC$; joining $AD$ also unlocks $\\angle ADC = 90^{\\circ}$ above!",
        },
        figureAction: {
          "zh-HK": "標出下直角 $\\angle ABC = 90^{\\circ}$；點右膠囊看連 $AD$ 後的上方直角 $\\angle ADC$",
          en: "Mark $\\angle ABC = 90^{\\circ}$, then check the chip for $\\angle ADC = 90^{\\circ}$",
        },
        highlightId: "h-t-diam-abc",
        reasonChips: [
          {
            id: "rc-21q39-t1a",
            label: { "zh-HK": "半圓上的圓周角 (∠ABC = 90°)", en: "∠ in semicircle (∠ABC = 90°)" },
            highlightId: "h-t-diam-abc",
          },
          {
            id: "rc-21q39-t1b",
            label: { "zh-HK": "連 AD 出上方直角 (∠ADC = 90°)", en: "Chord AD gives ∠ADC = 90°" },
            highlightId: "h-t-diam-adc",
          },
        ],
      },
      {
        id: "t-tangent",
        cue: {
          "zh-HK": "$EF$ 是圓於點 $D$ 的切線（配弦 $CD$ 與 $\\angle CDF = 49^{\\circ}$）",
          en: "$EF$ is tangent at $D$ with chord $CD$ and $\\angle CDF = 49^{\\circ}$",
        },
        translation: {
          "zh-HK": "切線 $DF$ 與弦 $CD$ 夾住劣弧 $CD$！只要連接切點與直徑端點形成輔助弦 $AD$，由「交錯弓形的圓周角」立刻得 $\\angle CAD = \\angle CDF$——配合直徑直角 $\\angle ADC = 90^{\\circ}$，便能鎖定整隻角 $\\angle ACD = 90^{\\circ} - \\angle CAD$！",
          en: "Tangent $DF$ and chord $CD$ enclose minor arc $CD$! Joining $AD$ lets「angle in the alternate segment」give $\\angle CAD = \\angle CDF$; paired with semicircle $\\angle ADC = 90^{\\circ}$, this fixes $\\angle ACD = 90^{\\circ} - \\angle CAD$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $AD$，對比橙弧 $CD$ 所對的交錯弓形圓周角：$\\angle CAD = \\angle CDF$",
          en: "Draw $AD$ to equate $\\angle CAD = \\angle CDF$ via alternate segment",
        },
        highlightId: "h-t-altseg",
        reasonChips: [
          {
            id: "rc-21q39-t2",
            label: { "zh-HK": "交錯弓形的圓周角 (∠CAD = ∠CDF)", en: "∠ in alt. segment (∠CAD = ∠CDF)" },
            highlightId: "h-t-altseg",
          },
        ],
      },
      {
        id: "t-ext-cde",
        cue: {
          "zh-HK": "$\\angle CDF = 49^{\\circ}$ 及 $\\angle CED = 31^{\\circ}$（沿切線 $F-D-E$ 看 $\\triangle CDE$）",
          en: "$\\angle CDF = 49^{\\circ}$ & $\\angle CED = 31^{\\circ}$ along tangent $F-D-E$",
        },
        translation: {
          "zh-HK": "因為 $F-D-E$ 是同一條切線直線，$\\angle CDF$ 正好就是外側 $\\triangle CDE$ 的外角！由「三角形外角 $=$ 兩內對角之和」立刻得 $\\angle DCE = \\angle CDF - \\angle CED$！",
          en: "Since $F-D-E$ is one straight tangent line, $\\angle CDF$ is the exterior angle of $\\triangle CDE$! Thus「exterior angle of triangle」immediately gives $\\angle DCE = \\angle CDF - \\angle CED$!",
        },
        figureAction: {
          "zh-HK": "框出上方 $\\triangle CDE$，由外角關係表出小角 $\\angle DCE = \\angle CDF - \\angle CED$",
          en: "Focus on $\\triangle CDE$: exterior angle gives $\\angle DCE = \\angle CDF - \\angle CED$",
        },
        highlightId: "h-t-cde",
        reasonChips: [
          {
            id: "rc-21q39-t3",
            label: { "zh-HK": "△CDE 外角 (∠DCE = ∠CDF − ∠CED)", en: "ext. ∠ of △CDE (∠DCE = ∠CDF − ∠CED)" },
            highlightId: "h-t-cde",
          },
        ],
      },
      {
        id: "t-parallel",
        cue: {
          "zh-HK": "$AB \\parallel EC$（以直徑 $AC$ 作截線）",
          en: "$AB \\parallel EC$ crossed by transversal $AC$",
        },
        translation: {
          "zh-HK": "平行線 $AB \\parallel EC$ 被直徑 $AC$ 一穿而過，立刻形成 Z 字「內錯角」：$\\angle BAC = \\angle ACE$！這道橋樑直接把 $C$ 點上方（$\\angle ACE$）送進下方直角 $\\triangle ABC$ 的 $\\angle BAC$！",
          en: "Parallel lines $AB \\parallel EC$ cut by diameter $AC$ give Z-shaped alternate angles: $\\angle BAC = \\angle ACE$—bridging upper corner $C$ straight into right $\\triangle ABC$!",
        },
        figureAction: {
          "zh-HK": "沿 Z 字形內錯角對比 $\\angle ACE = \\angle BAC$",
          en: "Trace alternate angles $\\angle ACE = \\angle BAC$",
        },
        highlightId: "h-t-parallel",
        reasonChips: [
          {
            id: "rc-21q39-t4",
            label: { "zh-HK": "內錯角相等 (∠BAC = ∠ACE)", en: "alt. ∠s, AB // EC" },
            highlightId: "h-t-parallel",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "21q39-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：在直角 $\\triangle ABC$（$\\angle ABC = 90^{\\circ}$）將 $\\angle ACB$ 換成找 $\\angle BAC$", en: "Goal: use right $\\triangle ABC$ to shift $\\angle ACB$ to $\\angle BAC$" },
        questionPrompt: {
          "zh-HK": "所求角 $\\angle ACB$ 在直徑 $AC$ 下方的 $\\triangle ABC$ 內。由於 $AC$ 是直徑，$\\angle ABC$ 已經定死是多少？還缺哪一隻銳角？",
          en: "Target $\\angle ACB$ lies below diameter $AC$ inside $\\triangle ABC$. What is $\\angle ABC$ from semicircle properties, leaving which single angle to find?",
        },
        move: {
          "zh-HK": "由半圓上的圓周角得 $\\angle ABC = 90^{\\circ}$，因此 $\\angle ACB = 90^{\\circ} - \\angle BAC$！目標直接換成求 $\\angle BAC$！",
          en: "Angle in semicircle gives $\\angle ABC = 90^{\\circ}$, so $\\angle ACB = 90^{\\circ} - \\angle BAC$! Reduce the goal to finding $\\angle BAC$!",
        },
        needsLabel: {
          "zh-HK": "利用平行線把下方 $\\angle BAC$ 往上方搬家",
          en: "Carry $\\angle BAC$ upward via $AB \\parallel EC$",
        },
        reasoning: {
          from: { "zh-HK": "直徑 AC 對應半圓直角 ∠ABC = 90° 及銳角 ∠BAC", en: "Diameter AC giving semicircle ∠ABC = 90° & acute ∠BAC" },
          theorem: { "zh-HK": "半圓上的圓周角 + 三角形內角和 (∠ in semicircle + ∠ sum of △)", en: "∠ in semicircle + ∠ sum of △" },
          to: { "zh-HK": "∠ACB = 90° − ∠BAC", en: "∠ACB = 90° − ∠BAC" },
        },
        highlightId: "h-b-21q39-l0",
        reasonChips: [
          {
            id: "rc-21q39-l0",
            label: { "zh-HK": "半圓直角得目標 = 90° − ∠BAC", en: "90° in semicircle" },
            highlightId: "h-b-21q39-l0",
          },
        ],
      },
      {
        id: "21q39-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "過橋：由 $AB \\parallel EC$（內錯角）將目標換為找 $\\angle ACE$", en: "Bridge: alt. angles ($AB \\parallel EC$) shift goal to $\\angle ACE$" },
        questionPrompt: {
          "zh-HK": "圓下方沒有其他已知數值——如何利用平行條件 $AB \\parallel EC$，把 $\\angle BAC$ 搬到接近已知 $49^{\\circ}$ 和 $31^{\\circ}$ 的上半區？",
          en: "No numbers lie below $AC$. How does $AB \\parallel EC$ transfer $\\angle BAC$ up toward the $49^{\\circ}$ and $31^{\\circ}$ region?",
        },
        move: {
          "zh-HK": "由 $AB \\parallel EC$ 的內錯角得 $\\angle BAC = \\angle ACE$！現在目標完全集中到直徑 $CA$ 與斜線 $CE$ 所夾的 $\\angle ACE$ 上！",
          en: "Alternate angles ($AB \\parallel EC$) give $\\angle BAC = \\angle ACE$, moving the goal cleanly to $\\angle ACE$!",
        },
        needsLabel: {
          "zh-HK": "觀察 $CE$ 正好穿過 $\\angle ACD$ 內部：拆寫成兩角之差",
          en: "Split $\\angle ACE = \\angle ACD - \\angle DCE$ at vertex $C$",
        },
        reasoning: {
          from: { "zh-HK": "平行線 AB // EC 與截線 AC 上的 ∠ACE", en: "Parallel lines AB // EC with transversal AC & ∠ACE" },
          theorem: { "zh-HK": "內錯角相等 (alt. ∠s, AB // EC)", en: "alt. ∠s, AB // EC" },
          to: { "zh-HK": "∠BAC = ∠ACE", en: "∠BAC = ∠ACE" },
        },
        highlightId: "h-t-parallel",
        reasonChips: [
          {
            id: "rc-21q39-l1",
            label: { "zh-HK": "內錯角搬角 (∠BAC = ∠ACE)", en: "alt. ∠s (∠BAC = ∠ACE)" },
            highlightId: "h-t-parallel",
          },
        ],
      },
      {
        id: "21q39-l2",
        layer: 2,
        kind: "subgoal",
        targetExpr: { "zh-HK": "在頂點 $C$ 拆角：$\\angle ACE = \\angle ACD - \\angle DCE$", en: "Split at $C$: $\\angle ACE = \\angle ACD - \\angle DCE$" },
        questionPrompt: {
          "zh-HK": "看頂點 $C$ 上方的三條射線 $CD$、$CE$、$CA$：射線 $CE$ 剛好在 $CD$ 與 $CA$ 之間，怎樣把所欠的 $\\angle ACE$ 寫成兩個好求角的差？",
          en: "Ray $CE$ sits right between $CD$ and diameter $CA$. How do we express $\\angle ACE$ cleanly?",
        },
        move: {
          "zh-HK": "寫成 $\\angle ACE = \\angle ACD - \\angle DCE$！小角 $\\angle DCE$ 可直接在 $\\triangle CDE$ 求出，而整隻 $\\angle ACD$ 只差一條輔助弦 $AD$ 就用盡直徑與切線！",
          en: "Write $\\angle ACE = \\angle ACD - \\angle DCE$! We find $\\angle DCE$ inside $\\triangle CDE$ and $\\angle ACD$ by joining chord $AD$!",
        },
        needsLabel: {
          "zh-HK": "分兩支求出小角 $\\angle DCE$ 與整角 $\\angle ACD$",
          en: "Solve small $\\angle DCE$ (Branch A) and full $\\angle ACD$ (Branch B)",
        },
        reasoning: {
          from: { "zh-HK": "頂點 C 處整角 ∠ACD 與上方小角 ∠DCE", en: "Full angle ∠ACD and upper small angle ∠DCE at C" },
          theorem: { "zh-HK": "相鄰角相減 (angle splitting at C)", en: "Angle splitting at vertex C" },
          to: { "zh-HK": "∠ACE = ∠ACD − ∠DCE", en: "∠ACE = ∠ACD − ∠DCE" },
        },
        highlightId: "h-b-21q39-l2",
        reasonChips: [
          {
            id: "rc-21q39-l2",
            label: { "zh-HK": "拆角：∠ACE = ∠ACD − ∠DCE", en: "Split: ∠ACE = ∠ACD − ∠DCE" },
            highlightId: "h-b-21q39-l2",
          },
        ],
      },
      {
        id: "21q39-l3-a",
        layer: 3,
        branch: "A",
        kind: "given",
        targetExpr: { "zh-HK": "支線 A：在 $\\triangle CDE$ 用外角鎖定 $\\angle DCE = \\angle CDF - \\angle CED$", en: "Branch A: exterior angle of $\\triangle CDE$ gives $\\angle DCE = \\angle CDF - \\angle CED$" },
        questionPrompt: {
          "zh-HK": "切線 $F-D-E$ 是直線，已知外角 $\\angle CDF = 49^{\\circ}$ 與 $\\angle CED = 31^{\\circ}$。怎樣由外角定理表出 $\\angle DCE$？",
          en: "Tangent $F-D-E$ is straight, with $\\angle CDF = 49^{\\circ}$ and $\\angle CED = 31^{\\circ}$. How does the exterior angle theorem express $\\angle DCE$?",
        },
        move: {
          "zh-HK": "由 $\\triangle CDE$ 外角等於兩內對角之和，得 $\\angle DCE = \\angle CDF - \\angle CED$，直接接通題幹已知角！",
          en: "Exterior angle of $\\triangle CDE$ equals the sum of opposite interior angles, giving $\\angle DCE = \\angle CDF - \\angle CED$ directly from the givens!",
        },
        reasoning: {
          from: { "zh-HK": "直線 FDE 上的外角 ∠CDF = 49° 與內角 ∠CED = 31°", en: "Exterior ∠CDF = 49° on tangent FDE & interior ∠CED = 31°" },
          theorem: { "zh-HK": "三角形外角 (ext. ∠ of △)", en: "ext. ∠ of △" },
          to: { "zh-HK": "∠DCE = ∠CDF − ∠CED", en: "∠DCE = ∠CDF − ∠CED" },
        },
        highlightId: "h-t-cde",
        reasonChips: [
          {
            id: "rc-21q39-l3a",
            label: { "zh-HK": "△CDE 外角 (∠DCE = ∠CDF − ∠CED)", en: "ext. ∠ of △CDE (∠DCE = ∠CDF − ∠CED)" },
            highlightId: "h-t-cde",
          },
        ],
      },
      {
        id: "21q39-l3-b",
        layer: 3,
        branch: "B",
        kind: "given",
        targetExpr: { "zh-HK": "支線 B：連輔助弦 $AD$，合用半圓直角與交錯弓形鎖定 $\\angle ACD$", en: "Branch B: draw $AD$ → $\\angle ADC = 90^{\\circ}$ & $\\angle CAD = \\angle CDF$ lock $\\angle ACD$" },
        questionPrompt: {
          "zh-HK": "怎樣把直徑 $AC$ 與切線夾角 $\\angle CDF = 49^{\\circ}$ 同時接通到 $\\angle ACD$ 並收口完成全題？",
          en: "Which single auxiliary line bridges tangent angle $49^{\\circ}$ and diameter $AC$ to solve $\\angle ACD$ and close the entire chain?",
        },
        move: {
          "zh-HK": "連輔助弦 $AD$！交錯弓形的圓周角得 $\\angle CAD = \\angle CDF$，直徑 $AC$ 得 $\\angle ADC = 90^{\\circ}$，故 $\\angle ACD = 90^{\\circ} - \\angle CAD$；接回 $\\angle ACE = \\angle ACD - \\angle DCE = \\angle BAC$ 與 $\\angle ACB = 90^{\\circ} - \\angle BAC$，整條推理鏈全部閉合！",
          en: "Draw $AD$! Alternate segment gives $\\angle CAD = \\angle CDF$ and diameter gives $\\angle ADC = 90^{\\circ}$, locking $\\angle ACD = 90^{\\circ} - \\angle CAD$. Feeding back through $\\angle ACE = \\angle ACD - \\angle DCE = \\angle BAC$ and $\\angle ACB = 90^{\\circ} - \\angle BAC$ closes the entire chain!",
        },
        reasoning: {
          from: { "zh-HK": "連弦 AD，配直徑 AC 與切線夾角 ∠CDF = 49°", en: "Auxiliary chord AD with diameter AC & given ∠CDF = 49°" },
          theorem: { "zh-HK": "半圓上的圓周角 + 交錯弓形的圓周角 (∠ in semicircle + ∠ in alt. segment)", en: "∠ in semicircle + ∠ in alt. segment" },
          to: { "zh-HK": "∠ADC = 90° 且 ∠CAD = ∠CDF ⇒ ∠ACD = 90° − ∠CAD", en: "∠ADC = 90° & ∠CAD = ∠CDF ⇒ ∠ACD = 90° − ∠CAD" },
        },
        highlightId: "h-b-21q39-l3b",
        reasonChips: [
          {
            id: "rc-21q39-l3ba",
            label: { "zh-HK": "連 AD + 半圓直角 + 交錯弓形的圓周角", en: "Chord AD + 90° + alt. segment" },
            highlightId: "h-b-21q39-l3b",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "D", role: "solution", solutionStep: 1 },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "在 $\\triangle CDE$ 由外角求 $\\angle DCE = 18^{\\circ}$", en: "Find $\\angle DCE = 18^{\\circ}$ via exterior angle of $\\triangle CDE$" },
        latex: [
          "\\angle CDF = \\angle CED + \\angle DCE \\quad (\\triangle CDE\\text{ 外角})",
          "49^{\\circ} = 31^{\\circ} + \\angle DCE \\implies \\angle DCE = 18^{\\circ}",
        ],
        explanation: {
          "zh-HK": "由於切線 $F-D-E$ 成一直線，題設 $\\angle CDF = 49^{\\circ}$ 正好是 $\\triangle CDE$ 的外角，減去內角 $\\angle CED = 31^{\\circ}$ 得小夾角 $\\angle DCE = 18^{\\circ}$。",
          en: "Along straight tangent $F-D-E$, $\\angle CDF = 49^{\\circ}$ is the exterior angle of $\\triangle CDE$, giving $\\angle DCE = 49^{\\circ} - 31^{\\circ} = 18^{\\circ}$.",
        },
        highlightId: "h-fwd-21q39-1",
        reasonChips: [
          {
            id: "rc-21q39-f1",
            label: { "zh-HK": "△CDE 外角 (∠DCE = 18°)", en: "ext. ∠ of △CDE (18°)" },
            highlightId: "h-fwd-21q39-1",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "D", arm2: "E", tone: "derived", radius: 64, label: "18°", labelOffset: [8, -6] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連輔助弦 $AD$，合用交錯弓形的圓周角與半圓直角求 $\\angle ACD$", en: "Draw $AD$: combine alternate segment & semicircle to get $\\angle ACD = 41^{\\circ}$" },
        latex: [
          "\\text{連輔助弦 } AD",
          "\\angle CAD = \\angle CDF = 49^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
          "\\angle ADC = 90^{\\circ} \\quad (\\text{半圓上的圓周角})",
          "\\therefore \\angle ACD = 180^{\\circ} - 90^{\\circ} - 49^{\\circ} = 41^{\\circ}",
        ],
        explanation: {
          "zh-HK": "連接 $A$ 與 $D$ 後，切線 $DF$ 與弦 $CD$ 夾角對着弧 $CD$，得圓周角 $\\angle CAD = 49^{\\circ}$；再由直徑 $AC$ 所對圓周角為 $90^{\\circ}$，算出整個 $\\angle ACD = 41^{\\circ}$。",
          en: "Connect chord $AD$: alternate segment gives $\\angle CAD = 49^{\\circ}$ and semicircle diameter $AC$ gives $\\angle ADC = 90^{\\circ}$, so $\\angle ACD = 90^{\\circ} - 49^{\\circ} = 41^{\\circ}$.",
        },
        highlightId: "h-fwd-21q39-2",
        reasonChips: [
          {
            id: "rc-21q39-f2",
            label: { "zh-HK": "連 AD → 90° 與 49° → ∠ACD = 41°", en: "AD → 90°, 49° → 41°" },
            highlightId: "h-fwd-21q39-2",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13, label: "90°" },
                { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 32, label: "49°", labelOffset: [-8, -2] },
                { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 22, label: "41°", labelOffset: [-10, -8] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在頂點 $C$ 相減算出 $\\angle ACE = 23^{\\circ}$", en: "Subtract at $C$ to find $\\angle ACE = 23^{\\circ}$" },
        latex: "\\angle ACE = \\angle ACD - \\angle DCE = 41^{\\circ} - 18^{\\circ} = 23^{\\circ}",
        explanation: {
          "zh-HK": "將第 2 步整角 $\\angle ACD = 41^{\\circ}$ 減去第 1 步上方細角 $\\angle DCE = 18^{\\circ}$，得到貼在直徑上方的小角 $\\angle ACE = 23^{\\circ}$。",
          en: "Subtracting $\\angle DCE = 18^{\\circ}$ from $\\angle ACD = 41^{\\circ}$ leaves $\\angle ACE = 23^{\\circ}$.",
        },
        highlightId: "h-fwd-21q39-3",
        reasonChips: [
          {
            id: "rc-21q39-f3",
            label: { "zh-HK": "減出 ∠ACE = 23°", en: "Subtract (∠ACE = 23°)" },
            highlightId: "h-fwd-21q39-3",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "E", tone: "derived", radius: 66, label: "23°", labelOffset: [8, 6] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由 $AB \\parallel EC$ 內錯角搬出 $\\angle BAC = 23^{\\circ}$", en: "Transfer $\\angle BAC = 23^{\\circ}$ via $AB \\parallel EC$" },
        latex: "\\angle BAC = \\angle ACE = 23^{\\circ} \\quad (\\text{內錯角，} AB \\parallel EC)",
        explanation: {
          "zh-HK": "由題幹平行線 $AB \\parallel EC$ 得內錯角相等，將剛算出的 $23^{\\circ}$ 搬進下方直角三角形的 $\\angle BAC$。",
          en: "Parallel lines $AB \\parallel EC$ give alternate interior angles $\\angle BAC = \\angle ACE = 23^{\\circ}$.",
        },
        highlightId: "h-fwd-21q39-4",
        reasonChips: [
          {
            id: "rc-21q39-f4",
            label: { "zh-HK": "內錯角 (∠BAC = 23°)", en: "alt. ∠s (∠BAC = 23°)" },
            highlightId: "h-fwd-21q39-4",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 32, label: "23°", labelOffset: [-8, 6] },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "在直角 $\\triangle ABC$ 由半圓直角求得 $\\angle ACB = 67^{\\circ}$", en: "Subtract from $90^{\\circ}$ in $\\triangle ABC$ to find $\\angle ACB = 67^{\\circ}$" },
        latex: [
          "\\angle ABC = 90^{\\circ} \\quad (\\text{半圓上的圓周角})",
          "\\angle ACB = 180^{\\circ} - 90^{\\circ} - 23^{\\circ} = 67^{\\circ} \\quad (\\text{選 D})",
        ],
        explanation: {
          "zh-HK": "最後回到直徑 $AC$ 下方的 $\\triangle ABC$，因 $\\angle ABC = 90^{\\circ}$，以 $90^{\\circ}$ 減去 $\\angle BAC = 23^{\\circ}$ 即得 $\\angle ACB = 67^{\\circ}$（選 D）。",
          en: "Finally in $\\triangle ABC$, semicircle angle $\\angle ABC = 90^{\\circ}$ gives $\\angle ACB = 90^{\\circ} - 23^{\\circ} = 67^{\\circ}$ (Option D).",
        },
        highlightId: "h-fwd-21q39-5",
        reasonChips: [
          {
            id: "rc-21q39-f5",
            label: { "zh-HK": "半圓直角減得 67°", en: "90° − 23° = 67°" },
            highlightId: "h-fwd-21q39-5",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 13, label: "90°" },
                { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 30, label: "67°", labelOffset: [4, 4] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "遇到「直徑 + 切點在 $D$ 卻沒連到對端點 $A$」時，連接輔助弦 $AD$ 是黃金定式：一條線同時打開半圓上的直角（$90^{\\circ}$）與交錯弓形的圓周角，瞬間接通切線與直徑的關係！",
      en: "Whenever a diameter $AC$ and a tangent at $D$ appear without chord $AD$ drawn, draw $AD$ immediately: one chord triggers BOTH the $90^{\\circ}$ angle in a semicircle AND the alternate segment theorem!",
    },
    commonTrap: {
      "zh-HK": "算到 $\\angle ACD = 41^{\\circ}$ 後沒減去小角 $\\angle DCE = 18^{\\circ}$，或誤將 $49^{\\circ}$ / $31^{\\circ}$ 直接當作 $\\angle ACB$ 互餘角而選了 B ($57^{\\circ}$) 或 C ($59^{\\circ}$)。",
      en: "Stopping at $90^{\\circ} - 31^{\\circ} = 59^{\\circ}$ (Option C) without finding $\\angle ACE = 23^{\\circ}$, or dropping $\\angle DCE = 18^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤以為目標角等於切線夾角 $\\angle CDF = 49^{\\circ}$。", en: "Assumes target equals $\\angle CDF = 49^{\\circ}$." },
        check: { "zh-HK": "$49^{\\circ}$ 對應弧 $CD$ 給出 $\\angle CAD = 49^{\\circ}$，並非 $\\angle ACB$。", en: "$\\angle CDF = 49^{\\circ}$ gives $\\angle CAD = 49^{\\circ}$, not $\\angle ACB$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "在計算 $\\angle ACD - \\angle DCE$ 時算錯退位得 $\\angle ACE = 33^{\\circ}$ 而選出 $57^{\\circ}$。", en: "Arithmetic slip when computing $41^{\\circ} - 18^{\\circ}$ ($57^{\\circ}$)." },
        check: { "zh-HK": "核對 $41^{\\circ} - 18^{\\circ} = 23^{\\circ}$，故 $\\angle ACB = 90^{\\circ} - 23^{\\circ} = 67^{\\circ}$。", en: "Check $41^{\\circ} - 18^{\\circ} = 23^{\\circ} \\implies 90^{\\circ} - 23^{\\circ} = 67^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "誤把 $\\angle CED = 31^{\\circ}$ 當作 $\\angle ACE$，直接以 $90^{\\circ} - 31^{\\circ}$ 選出 $59^{\\circ}$。", en: "Treats $\\angle CED = 31^{\\circ}$ as $\\angle ACE$ ($90^{\\circ} - 31^{\\circ} = 59^{\\circ}$)." },
        check: { "zh-HK": "直線 $CE$ 是截線而非平行於外線；真正內錯角 $\\angle ACE = 41^{\\circ} - 18^{\\circ} = 23^{\\circ}$。", en: "Check $\\angle ACE = 41^{\\circ} - 18^{\\circ} = 23^{\\circ}$, so $\\angle ACB = 67^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$90^{\\circ} - 23^{\\circ} = 67^{\\circ}$。", en: "Correct: $90^{\\circ} - 23^{\\circ} = 67^{\\circ}$." },
        check: { "zh-HK": "$\\angle DCE=18^{\\circ},\\ \\angle ACD=41^{\\circ} \\implies \\angle BAC = \\angle ACE = 23^{\\circ} \\implies \\angle ACB = 67^{\\circ}$。", en: "$18^{\\circ}$ and $41^{\\circ}$ give $23^{\\circ}$, leaving $90^{\\circ} - 23^{\\circ} = 67^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ACB$", en: "Target: $\\angle ACB$" },
        segments: [
          { a: "C", b: "A", tone: "target" },
          { a: "C", b: "B", tone: "target" },
        ],
        angles: [{ vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 30, label: "?", labelOffset: [4, 4] }],
      },
      "h-given-parallel": {
        id: "h-given-parallel",
        caption: { "zh-HK": "題幹直接資料：平行線 $AB \\parallel EC$", en: "Direct stem data: $AB \\parallel EC$" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "E", b: "C", tone: "primary", parallelCount: 1 },
        ],
      },
      "h-given-cdf": {
        id: "h-given-cdf",
        caption: { "zh-HK": "題幹直接資料：$\\angle CDF = 49^{\\circ}$", en: "Direct stem data: $\\angle CDF = 49^{\\circ}$" },
        segments: [
          { a: "D", b: "C", tone: "primary" },
          { a: "D", b: "F", tone: "primary" },
        ],
        angles: [{ vertex: "D", arm1: "C", arm2: "F", tone: "primary", radius: 34, label: "49°", labelOffset: [-6, 2] }],
      },
      "h-given-ced": {
        id: "h-given-ced",
        caption: { "zh-HK": "題幹直接資料：$\\angle CED = 31^{\\circ}$", en: "Direct stem data: $\\angle CED = 31^{\\circ}$" },
        segments: [
          { a: "E", b: "C", tone: "primary" },
          { a: "E", b: "D", tone: "primary" },
        ],
        angles: [{ vertex: "E", arm1: "C", arm2: "D", tone: "primary", radius: 44, label: "31°", labelOffset: [-6, 2] }],
      },
      "h-t-diam-abc": {
        id: "h-t-diam-abc",
        caption: { "zh-HK": "直徑 $AC$ 下方半圓上的圓周角：$\\angle ABC = 90^{\\circ}$", en: "Angle in lower semicircle on diameter $AC$: $\\angle ABC = 90^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 }],
      },
      "h-t-diam-adc": {
        id: "h-t-diam-adc",
        caption: { "zh-HK": "連輔助弦 $AD$ 後，直徑上方也有直角：$\\angle ADC = 90^{\\circ}$", en: "Drawing $AD$ also creates right angle $\\angle ADC = 90^{\\circ}$" },
        polygons: [{ points: ["A", "D", "C"], tone: "derived" }],
        segments: [{ a: "A", b: "D", tone: "auxiliary", dashed: true, label: "連 AD" }],
        angles: [{ vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 }],
      },
      "h-t-altseg": {
        id: "h-t-altseg",
        caption: { "zh-HK": "連弦 $AD$：切線 $DF$ 與弦 $CD$ 夾劣弧 $CD$，交錯弓形的圓周角得 $\\angle CAD = 49^{\\circ}$", en: "Draw $AD$: alternate segment on arc $CD$ gives $\\angle CAD = 49^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "C", to: "D", tone: "secondary" }],
        segments: [
          { a: "D", b: "F", tone: "secondary" },
          { a: "C", b: "D", tone: "secondary" },
          { a: "A", b: "D", tone: "auxiliary", dashed: true, label: "連 AD" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "F", tone: "secondary", doubleArc: true, radius: 34, label: "49°", labelOffset: [-6, 2] },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", doubleArc: true, radius: 32, label: "49°", labelOffset: [-8, -2] },
        ],
      },
      "h-t-cde": {
        id: "h-t-cde",
        caption: { "zh-HK": "沿切線 $F-D-E$ 看 $\\triangle CDE$：外角 $49^{\\circ} = 31^{\\circ} + \\angle DCE \\implies \\angle DCE = 18^{\\circ}$", en: "Exterior angle of $\\triangle CDE$: $\\angle DCE = 49^{\\circ} - 31^{\\circ} = 18^{\\circ}$" },
        polygons: [{ points: ["C", "D", "E"], tone: "derived" }],
        segments: [{ a: "D", b: "F", tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "C", arm2: "F", tone: "secondary", radius: 34, label: "49°", labelOffset: [-6, 2] },
          { vertex: "E", arm1: "C", arm2: "D", tone: "secondary", radius: 44, label: "31°", labelOffset: [-6, 2] },
          { vertex: "C", arm1: "D", arm2: "E", tone: "derived", radius: 64, label: "18°", labelOffset: [8, -6] },
        ],
      },
      "h-t-parallel": {
        id: "h-t-parallel",
        caption: { "zh-HK": "$AB \\parallel EC$，直徑 $AC$ 為截線：內錯角 $\\angle BAC = \\angle ACE$", en: "Alternate angles ($AB \\parallel EC$): $\\angle BAC = \\angle ACE$" },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "E", b: "C", tone: "derived", parallelCount: 1 },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "E", tone: "derived", doubleArc: true, radius: 66, label: "∠ACE", labelOffset: [10, 8] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", doubleArc: true, radius: 32, label: "∠BAC", labelOffset: [-10, 6] },
        ],
      },
      "h-b-21q39-l0": {
        id: "h-b-21q39-l0",
        caption: { "zh-HK": "在直角 $\\triangle ABC$ 中，$\\angle ACB = 90^{\\circ} - \\angle BAC$", en: "In right $\\triangle ABC$: $\\angle ACB = 90^{\\circ} - \\angle BAC$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 32, label: "∠BAC", labelOffset: [-10, 6] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 30, label: "?", labelOffset: [4, 4] },
        ],
      },
      "h-b-21q39-l2": {
        id: "h-b-21q39-l2",
        caption: { "zh-HK": "在頂點 $C$ 拆角：所欠 $\\angle ACE = \\angle ACD - \\angle DCE$", en: "Split at $C$: $\\angle ACE = \\angle ACD - \\angle DCE$" },
        segments: [
          { a: "C", b: "D", tone: "secondary" },
          { a: "C", b: "E", tone: "derived" },
          { a: "C", b: "A", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "secondary", radius: 64, label: "∠DCE", labelOffset: [10, -8] },
          { vertex: "C", arm1: "A", arm2: "E", tone: "target", radius: 66, label: "∠ACE", labelOffset: [10, 8] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 22, label: "∠ACD", labelOffset: [-12, -10] },
        ],
      },
      "h-b-21q39-l3b": {
        id: "h-b-21q39-l3b",
        caption: { "zh-HK": "連弦 $AD$ 後，$\\angle ADC = 90^{\\circ}$ 與 $\\angle CAD = 49^{\\circ}$ 算出 $\\angle ACD = 41^{\\circ}$", en: "Draw $AD$: $90^{\\circ}$ & $49^{\\circ}$ give $\\angle ACD = 41^{\\circ}$" },
        polygons: [{ points: ["A", "D", "C"], tone: "derived" }],
        segments: [{ a: "A", b: "D", tone: "auxiliary", dashed: true, label: "連 AD" }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "A", arm1: "C", arm2: "D", tone: "secondary", radius: 32, label: "49°", labelOffset: [-8, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 22, label: "41°", labelOffset: [-10, -8] },
        ],
      },
      "h-fwd-21q39-1": {
        id: "h-fwd-21q39-1",
        caption: { "zh-HK": "$\\triangle CDE$ 外角：$49^{\\circ} - 31^{\\circ} = 18^{\\circ}$", en: "$\\angle DCE = 49^{\\circ} - 31^{\\circ} = 18^{\\circ}$" },
        polygons: [{ points: ["C", "D", "E"], tone: "derived" }],
        segments: [{ a: "D", b: "F", tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "C", arm2: "F", tone: "secondary", radius: 34, label: "49°", labelOffset: [-6, 2] },
          { vertex: "E", arm1: "C", arm2: "D", tone: "secondary", radius: 44, label: "31°", labelOffset: [-6, 2] },
          { vertex: "C", arm1: "D", arm2: "E", tone: "derived", radius: 64, label: "18°", labelOffset: [8, -6] },
        ],
      },
      "h-fwd-21q39-2": {
        id: "h-fwd-21q39-2",
        caption: { "zh-HK": "連 $AD$：$\\angle CAD = 49^{\\circ}$、$\\angle ADC = 90^{\\circ} \\implies \\angle ACD = 41^{\\circ}$", en: "$\\angle CAD = 49^{\\circ}$, $\\angle ADC = 90^{\\circ} \\implies \\angle ACD = 41^{\\circ}$" },
        polygons: [{ points: ["A", "D", "C"], tone: "derived" }],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", rightAngle: true, radius: 13, label: "90°" },
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 32, label: "49°", labelOffset: [-8, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 22, label: "41°", labelOffset: [-10, -8] },
        ],
      },
      "h-fwd-21q39-3": {
        id: "h-fwd-21q39-3",
        caption: { "zh-HK": "$\\angle ACE = 41^{\\circ} - 18^{\\circ} = 23^{\\circ}$", en: "$\\angle ACE = 41^{\\circ} - 18^{\\circ} = 23^{\\circ}$" },
        segments: [
          { a: "C", b: "D", tone: "secondary" },
          { a: "C", b: "E", tone: "derived" },
          { a: "C", b: "A", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 22, label: "41°", labelOffset: [-10, -8] },
          { vertex: "C", arm1: "D", arm2: "E", tone: "secondary", radius: 64, label: "18°", labelOffset: [8, -6] },
          { vertex: "C", arm1: "A", arm2: "E", tone: "derived", radius: 66, label: "23°", labelOffset: [8, 6] },
        ],
      },
      "h-fwd-21q39-4": {
        id: "h-fwd-21q39-4",
        caption: { "zh-HK": "$AB \\parallel EC$ 內錯角：$\\angle BAC = \\angle ACE = 23^{\\circ}$", en: "Alternate angles: $\\angle BAC = 23^{\\circ}$" },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "E", b: "C", tone: "secondary", parallelCount: 1 },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "E", tone: "secondary", radius: 66, label: "23°", labelOffset: [8, 6] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 32, label: "23°", labelOffset: [-8, 6] },
        ],
      },
      "h-fwd-21q39-5": {
        id: "h-fwd-21q39-5",
        caption: { "zh-HK": "直角 $\\triangle ABC$：$\\angle ACB = 90^{\\circ} - 23^{\\circ} = 67^{\\circ}$", en: "In $\\triangle ABC$: $\\angle ACB = 90^{\\circ} - 23^{\\circ} = 67^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", rightAngle: true, radius: 13, label: "90°" },
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 32, label: "23°", labelOffset: [-8, 6] },
          { vertex: "C", arm1: "A", arm2: "B", tone: "target", radius: 30, label: "67°", labelOffset: [4, 4] },
        ],
      },
    },
  },
  {
    id: "dse-2021-p2-q22",
    questionId: "dse-2021-p2-q22",
    wave: 3,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 3 · 等弦對等弧與代數解角（Section A）",
      en: "Wave 3 · Equal Chords, Equal Arcs & Algebra (Section A)",
    },
    title: {
      "zh-HK": "2021 P2 Q22 · 設所求 $\\angle CAD = x$：等弦扣公弧搬來 $\\angle ADB = x$ 解 $\\triangle ACD$",
      en: "2021 P2 Q22 · Let ∠CAD = x: Equal Chords Minus Shared Arc Unlock △ACD",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 等弦對等弧與圓內接四邊形",
      en: "cp-11 Basic Properties of Circles · Equal Chords & Cyclic Quads",
    },
    summary: {
      "zh-HK":
        "題圖不必多添任何線，直接鎖定下方大三角形 $\\triangle ACD$！先用圓內接四邊形 $ACDE$ 對角互補求得頂角 $\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}$。接著設目標 $\\angle CAD = x$：由於弦 $AC = BD$，所對整段弧 $\\overset{\\frown}{ABC} = \\overset{\\frown}{BCD}$，兩邊同時扣掉中間重疊的弧 $\\overset{\\frown}{BC}$，立刻證出 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$，故圓周角 $\\angle ADB = \\angle CAD = x$！再拼回 $\\angle ADC = x + 14^{\\circ}$，在 $\\triangle ACD$ 用內角和 $x + (x+14^{\\circ}) + 84^{\\circ} = 180^{\\circ}$ 秒出 $x = 41^{\\circ}$。",
      en: "Focus straight on $\\triangle ACD$ with zero extra lines! Cyclic $ACDE$ gives $\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}$. Letting target $\\angle CAD = x$: equal chords $AC = BD$ give equal minor arcs $ABC = BCD$; subtracting shared arc $BC$ leaves arc $AB =$ arc $CD$, so inscribed $\\angle ADB = \\angle CAD = x$. Thus $\\angle ADC = x + 14^{\\circ}$, and $\\triangle ACD$ yields $x + (x+14^{\\circ}) + 84^{\\circ} = 180^{\\circ} \\implies x = 41^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$ABCDE$ 是一圓。若 ", en: "In the figure, $ABCDE$ is a circle. If " } },
      {
        text: { "zh-HK": "$AC=BD$", en: "$AC=BD$" },
        translationId: "t-equal-chords",
      },
      { text: { "zh-HK": "、", en: ", " } },
      {
        text: { "zh-HK": "$\\angle AED=96^{\\circ}$", en: "$\\angle AED=96^{\\circ}$" },
        translationId: "t-cyclic-acde",
      },
      { text: { "zh-HK": " 及 $\\angle BDC=14^{\\circ}$，則 ", en: " and $\\angle BDC=14^{\\circ}$, then " } },
      {
        text: { "zh-HK": "$\\angle CAD=$", en: "$\\angle CAD=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q22-21-chords",
        kind: "equal",
        kindLabel: { "zh-HK": "等弦記號", en: "Equal chords" },
        stemFact: { "zh-HK": "$AC = BD$", en: "$AC = BD$" },
        markNote: {
          "zh-HK": "在交叉的長弦 $AC$ 與 $BD$ 上加上藍色單短線（等弦）",
          en: "Mark equal single ticks on chords $AC$ and $BD$",
        },
        highlightId: "h-given-chords",
        persistentOverlay: {
          segments: [
            { a: "A", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "B", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q22-21-aed",
        kind: "angle",
        kindLabel: { "zh-HK": "圓內接角", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle AED = 96^{\\circ}$", en: "$\\angle AED = 96^{\\circ}$" },
        markNote: {
          "zh-HK": "在下方頂點 $E$ 標出藍色角扇與 $96^{\\circ}$",
          en: "Mark blue angle wedge and $96^{\\circ}$ at bottom vertex $E$",
        },
        highlightId: "h-given-aed",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 26, label: "96°", labelOffset: [-2, -4] },
          ],
        },
      },
      {
        id: "dm-q22-21-bdc",
        kind: "angle",
        kindLabel: { "zh-HK": "小圓周角", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BDC = 14^{\\circ}$", en: "$\\angle BDC = 14^{\\circ}$" },
        markNote: {
          "zh-HK": "在左端頂點 $D$（邊 $DB$ 與 $DC$ 之間）標出藍色角扇與 $14^{\\circ}$",
          en: "Mark blue angle wedge and $14^{\\circ}$ between $DB$ and $DC$ at $D$",
        },
        highlightId: "h-given-bdc",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "B", arm2: "C", tone: "primary", radius: 74, label: "14°", labelOffset: [-30, 25] },
          ],
        },
      },
      {
        id: "dm-q22-21-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle CAD$", en: "Find $\\angle CAD$" },
        markNote: {
          "zh-HK": "在右端頂點 $A$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at right vertex $A$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 28, label: "?", labelOffset: [-6, -2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-cyclic-acde",
        cue: {
          "zh-HK": "底角 $\\angle AED = 96^{\\circ}$ 配圓上四點 $A, C, D, E$",
          en: "$\\angle AED = 96^{\\circ}$ inside cyclic quadrilateral $ACDE$",
        },
        translation: {
          "zh-HK": "忽略上方的 $B$ 點只看四點 $A, C, D, E$，正好形成圓內接四邊形 $ACDE$！由「圓內接四邊形對角互補」，頂上的 $\\angle ACD$ 立刻鎖定為 $180^{\\circ} - \\angle AED$！",
          en: "Look purely at cyclic quadrilateral $ACDE$ (ignoring $B$): opposite angles are supplementary, so top corner $\\angle ACD = 180^{\\circ} - \\angle AED$ right away!",
        },
        figureAction: {
          "zh-HK": "框出圓內接四邊形 $ACDE$，表出對角 $\\angle ACD = 180^{\\circ} - \\angle AED$",
          en: "Highlight cyclic $ACDE$ and express opposite $\\angle ACD = 180^{\\circ} - \\angle AED$",
        },
        highlightId: "h-t-cyclic-acde",
        reasonChips: [
          {
            id: "rc-21q22-t1",
            label: { "zh-HK": "圓內接四邊形 ACDE (∠ACD + ∠AED = 180°)", en: "opp. ∠s, ACDE (∠ACD + ∠AED = 180°)" },
            highlightId: "h-t-cyclic-acde",
          },
        ],
      },
      {
        id: "t-equal-chords",
        cue: {
          "zh-HK": "$AC = BD$（兩條等弦重疊在弧 $BC$ 上）",
          en: "$AC = BD$ (two equal chords overlapping along arc $BC$)",
        },
        translation: {
          "zh-HK": "「等弦對等弧」是圓中常見的隱蔽搬角器：$AC = BD$ 代表頂上的劣弧 $\\overset{\\frown}{ABC} =$ 劣弧 $\\overset{\\frown}{BCD}$！兩段弧剛好在中間重疊了弧 $\\overset{\\frown}{BC}$——同時減走 $\\overset{\\frown}{BC}$ 後，立刻得出 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$！再由「等弧對等角」得 $\\angle ADB = \\angle CAD$（同時設為 $x$）！",
          en: "Equal chords subtend equal minor arcs: $\\mathrm{arc\\,}ABC = \\mathrm{arc\\,}BCD$! Subtracting their shared middle arc $BC$ yields $\\mathrm{arc\\,}AB = \\mathrm{arc\\,}CD$, so equal arcs force equal inscribed angles $\\angle ADB = \\angle CAD = x$!",
        },
        figureAction: {
          "zh-HK": "先看等弦對應弧相減得 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$，點右粒看等弧搬出 $\\angle ADB = \\angle CAD = x$",
          en: "See $\\mathrm{arc\\,}AB = \\mathrm{arc\\,}CD$, then check the second chip for $\\angle ADB = x$",
        },
        highlightId: "h-t-equal-arcs",
        reasonChips: [
          {
            id: "rc-21q22-t2a",
            label: { "zh-HK": "等弦對等弧去重疊 (弧 AB = 弧 CD)", en: "Equal chords → arc AB = arc CD" },
            highlightId: "h-t-equal-arcs",
          },
          {
            id: "rc-21q22-t2b",
            label: { "zh-HK": "等弧對等圓周角 (∠ADB = ∠CAD = x)", en: "Equal arcs (∠ADB = x)" },
            highlightId: "h-t-equal-angles",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "21q22-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：設 $\\angle CAD = x$，鎖定 $\\triangle ACD$ 的三隻內角", en: "Goal: let $\\angle CAD = x$ and lock all three angles of $\\triangle ACD$" },
        questionPrompt: {
          "zh-HK": "目標角 $\\angle CAD$ 在 $\\triangle ACD$ 內，設 $\\angle CAD = x$。若想靠三角形內角和一口氣解出 $x$，我們還欠哪兩隻內角？",
          en: "Target $\\angle CAD$ sits inside $\\triangle ACD$. Letting $\\angle CAD = x$, which two other angles of $\\triangle ACD$ do we need for the angle sum?",
        },
        move: {
          "zh-HK": "我們需要頂角 $\\angle ACD$ 以及左下整隻角 $\\angle ADC$（若兩個都能寫成常數或 $x$ 的式子，列一條方程即完題）！",
          en: "We need top $\\angle ACD$ and bottom-left $\\angle ADC$—expressing both as numbers or in $x$ closes $\\triangle ACD$ cleanly!",
        },
        needsLabel: {
          "zh-HK": "分兩支求出 $\\angle ACD$ 與以 $x$ 表示的 $\\angle ADC$",
          en: "Find $\\angle ACD$ (Branch A) and $\\angle ADC$ in terms of $x$ (Branch B)",
        },
        reasoning: {
          from: { "zh-HK": "在 △ACD 中設 ∠CAD = x，並集齊 ∠ACD 與 ∠ADC", en: "In △ACD: let ∠CAD = x, with ∠ACD & ∠ADC" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "∠ sum of △" },
          to: { "zh-HK": "x + ∠ADC + ∠ACD = 180°", en: "x + ∠ADC + ∠ACD = 180°" },
        },
        highlightId: "h-b-21q22-l0",
        reasonChips: [
          {
            id: "rc-21q22-l0",
            label: { "zh-HK": "鎖定 △ACD 與設目標 = x", en: "Focus on △ACD with ∠CAD = x" },
            highlightId: "h-b-21q22-l0",
          },
        ],
      },
      {
        id: "21q22-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: { "zh-HK": "支線 A：由圓內接四邊形 $ACDE$ 鎖定 $\\angle ACD = 180^{\\circ} - \\angle AED$", en: "Branch A: cyclic $ACDE$ gives $\\angle ACD = 180^{\\circ} - \\angle AED$" },
        questionPrompt: {
          "zh-HK": "四點 $A, C, D, E$ 都在圓上，已知 $\\angle AED = 96^{\\circ}$，怎樣由對角關係表出 $\\angle ACD$？",
          en: "Points $A, C, D, E$ lie on the circle with $\\angle AED = 96^{\\circ}$. How does the cyclic property express opposite angle $\\angle ACD$?",
        },
        move: {
          "zh-HK": "由圓內接四邊形對角互補，直接得 $\\angle ACD = 180^{\\circ} - \\angle AED$，接通題幹已知角！",
          en: "Opposite angles of cyclic $ACDE$ sum to $180^{\\circ}$, directly giving $\\angle ACD = 180^{\\circ} - \\angle AED$!",
        },
        reasoning: {
          from: { "zh-HK": "圓內接四邊形 ACDE 與已知 ∠AED = 96°", en: "Cyclic quad ACDE & given ∠AED = 96°" },
          theorem: { "zh-HK": "圓內接四邊形對角 (opp. ∠s, cyclic quad)", en: "opp. ∠s, cyclic quad" },
          to: { "zh-HK": "∠ACD = 180° − ∠AED", en: "∠ACD = 180° − ∠AED" },
        },
        highlightId: "h-t-cyclic-acde",
        reasonChips: [
          {
            id: "rc-21q22-l1a",
            label: { "zh-HK": "圓內接四邊形對角 (∠ACD = 180° − ∠AED)", en: "opp. ∠s, ACDE (∠ACD = 180° − ∠AED)" },
            highlightId: "h-t-cyclic-acde",
          },
        ],
      },
      {
        id: "21q22-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: { "zh-HK": "支線 B：在 $D$ 點拆角 $\\angle ADC = \\angle ADB + 14^{\\circ}$，把重點轉為求 $\\angle ADB$", en: "Branch B: split $\\angle ADC = \\angle ADB + 14^{\\circ}$" },
        questionPrompt: {
          "zh-HK": "看左邊頂點 $D$，整隻 $\\angle ADC$ 被弦 $BD$ 分開：上方小角 $\\angle BDC = 14^{\\circ}$ 已知，還欠下方哪一隻角？",
          en: "Chord $BD$ splits $\\angle ADC$ with upper $\\angle BDC = 14^{\\circ}$ known. Which lower piece at $D$ remains?",
        },
        move: {
          "zh-HK": "還欠下方的 $\\angle ADB$（它在圓周上對着弧 $\\overset{\\frown}{AB}$，而目標 $x = \\angle CAD$ 正好對着弧 $\\overset{\\frown}{CD}$）！",
          en: "Only $\\angle ADB$ remains—standing on $\\mathrm{arc\\,}AB$, right across from $\\angle CAD = x$ standing on $\\mathrm{arc\\,}CD$!",
        },
        needsLabel: {
          "zh-HK": "用等弦條件證明 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$，從而令 $\\angle ADB = x$",
          en: "Prove $\\mathrm{arc\\,}AB = \\mathrm{arc\\,}CD$ so $\\angle ADB = x$",
        },
        reasoning: {
          from: { "zh-HK": "頂點 D 處已知 ∠BDC = 14° 與下方圓周角 ∠ADB", en: "Given ∠BDC = 14° and lower angle ∠ADB at D" },
          theorem: { "zh-HK": "相鄰角相加 (adj. ∠s at D)", en: "Adjacent angle sum at D" },
          to: { "zh-HK": "∠ADC = ∠ADB + 14°", en: "∠ADC = ∠ADB + 14°" },
        },
        highlightId: "h-b-21q22-l1b",
        reasonChips: [
          {
            id: "rc-21q22-l1b",
            label: { "zh-HK": "拆角 ∠ADC = ∠ADB + 14°", en: "Split ∠ADC = ∠ADB + 14°" },
            highlightId: "h-b-21q22-l1b",
          },
        ],
      },
      {
        id: "21q22-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: { "zh-HK": "由等弦扣公弧證 $\\angle ADB = x$，在 $\\triangle ACD$ 建立 $x$ 方程收口", en: "Close chain: $\\angle ADB = x$ & $\\angle ADC = x + 14^{\\circ}$ set up the $\\triangle ACD$ equation" },
        questionPrompt: {
          "zh-HK": "為什麼 $AC = BD$ 就能保證 $\\angle ADB = \\angle CAD = x$？代入 $\\triangle ACD$ 後可列出什麼方程？",
          en: "Why does $AC = BD$ force $\\angle ADB = x$, and what equation closes $\\triangle ACD$?",
        },
        move: {
          "zh-HK": "$AC = BD \\implies \\overset{\\frown}{ABC} = \\overset{\\frown}{BCD}$，兩邊各減公用弧 $\\overset{\\frown}{BC}$ 即得 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD} \\implies \\angle ADB = x$！於是 $\\angle ADC = x + 14^{\\circ}$，連同支線 A 的 $\\angle ACD$ 在 $\\triangle ACD$ 列出內角和方程 $x + (x + 14^{\\circ}) + \\angle ACD = 180^{\\circ}$，即可在下一步解出 $x$！",
          en: "$AC = BD \\implies \\mathrm{arc\\,}ABC = \\mathrm{arc\\,}BCD \\implies \\mathrm{arc\\,}AB = \\mathrm{arc\\,}CD \\implies \\angle ADB = x$! Hence $\\angle ADC = x + 14^{\\circ}$, forming the angle-sum equation $x + (x + 14^{\\circ}) + \\angle ACD = 180^{\\circ}$ in $\\triangle ACD$ to solve $x$ in Stage 4!",
        },
        reasoning: {
          from: { "zh-HK": "等弦 AC = BD 扣去公弧 BC，配已知 ∠BDC = 14°", en: "Equal chords AC = BD minus shared arc BC & ∠BDC = 14°" },
          theorem: { "zh-HK": "等弦對等弧 + 等弧對等角 (equal chords, equal arcs + equal arcs, equal ∠s)", en: "Equal chords → equal arcs → equal ∠s" },
          to: { "zh-HK": "∠ADB = ∠CAD = x ⇒ ∠ADC = x + 14°", en: "∠ADB = ∠CAD = x ⇒ ∠ADC = x + 14°" },
        },
        highlightId: "h-t-equal-angles",
        reasonChips: [
          {
            id: "rc-21q22-l2a",
            label: { "zh-HK": "等弦推導 ∠ADB = x", en: "Equal chords give x" },
            highlightId: "h-t-equal-angles",
          },
          {
            id: "rc-21q22-l2b",
            label: { "zh-HK": "在 △ACD 列內角和方程求 x", en: "Set up △ACD angle-sum equation" },
            highlightId: "h-b-21q22-l2b",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "在圓內接四邊形 $ACDE$ 由對角互補求 $\\angle ACD$", en: "Find $\\angle ACD = 84^{\\circ}$ via cyclic quad $ACDE$" },
        latex: [
          "\\angle ACD + \\angle AED = 180^{\\circ} \\quad (\\text{圓內接四邊形對角})",
          "\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}",
        ],
        explanation: {
          "zh-HK": "連接成圓內接四邊形 $ACDE$ 的四個頂點均在圓周上，故對角互補，從 $180^{\\circ}$ 減去已知 $\\angle AED = 96^{\\circ}$ 立即得 $\\angle ACD = 84^{\\circ}$。",
          en: "Vertices $A, C, D, E$ form cyclic quadrilateral $ACDE$, so opposite angles sum to $180^{\\circ}$, yielding $\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}$.",
        },
        highlightId: "h-fwd-21q22-1",
        reasonChips: [
          {
            id: "rc-21q22-f1",
            label: { "zh-HK": "圓內接四邊形對角 (∠ACD = 84°)", en: "opp. ∠s, ACDE (84°)" },
            highlightId: "h-fwd-21q22-1",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 28, label: "84°", labelOffset: [2, 6] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "設 $\\angle CAD = x$，由等弦對等弧證明 $\\angle ADB = x$", en: "Let $\\angle CAD = x$ and deduce $\\angle ADB = x$ from equal chords" },
        latex: [
          "\\text{設 } \\angle CAD = x",
          "AC = BD \\implies \\overset{\\frown}{ABC} = \\overset{\\frown}{BCD} \\quad (\\text{等弦對等弧})",
          "\\overset{\\frown}{ABC} - \\overset{\\frown}{BC} = \\overset{\\frown}{BCD} - \\overset{\\frown}{BC} \\implies \\overset{\\frown}{AB} = \\overset{\\frown}{CD}",
          "\\therefore \\angle ADB = \\angle CAD = x \\quad (\\text{等弧對等角})",
        ],
        explanation: {
          "zh-HK": "設目標角 $\\angle CAD = x$。等弦 $AC = BD$ 得出弧 $\\overset{\\frown}{ABC} = \\overset{\\frown}{BCD}$，同時扣去重疊的弧 $\\overset{\\frown}{BC}$ 即得弧 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$，故圓周角 $\\angle ADB = \\angle CAD = x$。",
          en: "Let $\\angle CAD = x$. Equal chords $AC = BD$ yield $\\mathrm{arc\\,}ABC = \\mathrm{arc\\,}BCD$; subtracting shared $\\mathrm{arc\\,}BC$ gives $\\mathrm{arc\\,}AB = \\mathrm{arc\\,}CD$, forcing inscribed $\\angle ADB = \\angle CAD = x$.",
        },
        highlightId: "h-fwd-21q22-2",
        reasonChips: [
          {
            id: "rc-21q22-f2",
            label: { "zh-HK": "等弦等弧搬角 (∠ADB = x)", en: "Equal chords/arcs (∠ADB = x)" },
            highlightId: "h-fwd-21q22-2",
            derivedOverlay: {
              circleArcs: [
                { centerId: "O", from: "A", to: "B", tone: "secondary" },
                { centerId: "O", from: "C", to: "D", tone: "secondary" },
              ],
              angles: [
                { vertex: "D", arm1: "A", arm2: "B", tone: "derived", radius: 44, label: "x", labelOffset: [8, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在頂點 $D$ 合併出 $\\angle ADC = x + 14^{\\circ}$", en: "Combine at $D$ to express $\\angle ADC = x + 14^{\\circ}$" },
        latex: "\\angle ADC = \\angle ADB + \\angle BDC = x + 14^{\\circ}",
        explanation: {
          "zh-HK": "把第 2 步求出的下半角 $\\angle ADB = x$ 加上題幹已知的上方小角 $\\angle BDC = 14^{\\circ}$，即以 $x + 14^{\\circ}$ 表示 $\\triangle ACD$ 的左下內角 $\\angle ADC$。",
          en: "Adding lower $\\angle ADB = x$ and given upper $\\angle BDC = 14^{\\circ}$ gives corner $\\angle ADC = x + 14^{\\circ}$ of $\\triangle ACD$.",
        },
        highlightId: "h-fwd-21q22-3",
        reasonChips: [
          {
            id: "rc-21q22-f3",
            label: { "zh-HK": "合成角 ∠ADC = x + 14°", en: "Combine (∠ADC = x + 14°)" },
            highlightId: "h-fwd-21q22-3",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "C", tone: "derived", radius: 94, label: "x+14°", labelOffset: [12, 6] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle ACD$ 用內角和方程解出 $x = 41^{\\circ}$", en: "Solve $x = 41^{\\circ}$ from angle sum of $\\triangle ACD$" },
        latex: [
          "\\angle CAD + \\angle ADC + \\angle ACD = 180^{\\circ} \\quad (\\triangle ACD\\text{ 內角和})",
          "x + (x + 14^{\\circ}) + 84^{\\circ} = 180^{\\circ}",
          "2x = 82^{\\circ} \\implies x = 41^{\\circ} \\quad (\\text{選 A})",
        ],
        explanation: {
          "zh-HK": "現在 $\\triangle ACD$ 三隻內角分別為 $x$、$x + 14^{\\circ}$ 與 $84^{\\circ}$，相加等於 $180^{\\circ}$ 解出 $2x = 82^{\\circ}$，得所求 $\\angle CAD = 41^{\\circ}$（選 A）。",
          en: "The three angles inside $\\triangle ACD$ are $x$, $x + 14^{\\circ}$, and $84^{\\circ}$, summing to $180^{\\circ}$ to give $2x = 82^{\\circ}$ and $\\angle CAD = 41^{\\circ}$ (Option A).",
        },
        highlightId: "h-fwd-21q22-4",
        reasonChips: [
          {
            id: "rc-21q22-f4",
            label: { "zh-HK": "△ACD 內角和解出 41°", en: "∠ sum of △ACD → 41°" },
            highlightId: "h-fwd-21q22-4",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 28, label: "41°", labelOffset: [-6, -2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "見到「圓中兩條等弦交錯」條件（如 $AC = BD$），別只盯著三角形全等——最省事的絕招是「等弦對等弧」並兩邊扣去重疊公用弧，直接把左邊與右邊的圓周角搬成同一個未知數 $x$！",
      en: "When two equal chords cross inside a circle ($AC = BD$), immediately use「equal chords subtend equal arcs」and subtract the overlapping arc to link both ends with a single variable $x$!",
    },
    commonTrap: {
      "zh-HK": "沒發現 $A, C, D, E$ 可直接構成圓內接四邊形求出 $84^{\\circ}$，或是算 $2x + 14^{\\circ} = 96^{\\circ}$ 後心急忘記減 $14^{\\circ}$ 而錯算 $48^{\\circ}$／$44^{\\circ}$（選 B）或錯取 $96^{\\circ}$ 本身當弧長餘角（選 C $49^{\\circ}$）。",
      en: "Forgetting to subtract $14^{\\circ}$ from $96^{\\circ}$ before dividing by $2$, or miscomputing $\\frac{82^{\\circ}}{2}$ as $44^{\\circ}$ (Option B) or $49^{\\circ}$ (Option C).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "正確答案：$\\frac{180^{\\circ} - 84^{\\circ} - 14^{\\circ}}{2} = 41^{\\circ}$。", en: "Correct: $\\frac{180^{\\circ} - 84^{\\circ} - 14^{\\circ}}{2} = 41^{\\circ}$." },
        check: { "zh-HK": "代入 $x=41^{\\circ}$：$\\angle ADC = 55^{\\circ},\\ \\angle ACD = 84^{\\circ}$，三角總和 $41+55+84 = 180^{\\circ}$。", en: "Check $41^{\\circ} + (41^{\\circ}+14^{\\circ}) + 84^{\\circ} = 180^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "錯計圓內接四邊形餘角或除以 $2$ 時加減出錯得 $44^{\\circ}$。", en: "Arithmetic slip when solving $2x + 98^{\\circ} = 180^{\\circ}$ ($44^{\\circ}$)." },
        check: { "zh-HK": "$180^{\\circ} - 98^{\\circ} = 82^{\\circ}$，除以 $2$ 得 $41^{\\circ}$。", en: "$180^{\\circ} - 98^{\\circ} = 82^{\\circ} \\implies x = 41^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "漏減 $\\angle BDC = 14^{\\circ}$ 並把鄰補角混入得出 $49^{\\circ}$。", en: "Arithmetic confusion around $96^{\\circ}$ and $14^{\\circ}$ ($49^{\\circ}$)." },
        check: { "zh-HK": "留意 $x + x + 14^{\\circ} = 96^{\\circ}$ 是因為補角相等：$180^{\\circ} - 84^{\\circ} = 96^{\\circ}$。", en: "Notice $\\angle CAD + \\angle ADC = \\angle AED = 96^{\\circ}$, so $2x + 14^{\\circ} = 96^{\\circ} \\implies x = 41^{\\circ}$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "錯將 $+14^{\\circ}$ 搬邊誤加得 $2x = 110^{\\circ} \\implies 55^{\\circ}$（其實那是整隻 $\\angle ADC$！）。", en: "Computes $\\angle ADC = 55^{\\circ}$ instead of $\\angle CAD = 41^{\\circ}$." },
        check: { "zh-HK": "$55^{\\circ}$ 是 $\\angle ADC = 41^{\\circ} + 14^{\\circ}$，題目求的是較小的 $\\angle CAD = 41^{\\circ}$。", en: "$55^{\\circ}$ is $\\angle ADC$; target $\\angle CAD$ is $41^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle CAD$", en: "Target: $\\angle CAD$" },
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "D", tone: "target" },
        ],
        angles: [{ vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 28, label: "?", labelOffset: [-6, -2] }],
      },
      "h-given-chords": {
        id: "h-given-chords",
        caption: { "zh-HK": "題幹直接資料：等弦 $AC = BD$", en: "Direct stem data: $AC = BD$" },
        segments: [
          { a: "A", b: "C", tone: "primary", tickCount: 1 },
          { a: "B", b: "D", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-aed": {
        id: "h-given-aed",
        caption: { "zh-HK": "題幹直接資料：$\\angle AED = 96^{\\circ}$", en: "Direct stem data: $\\angle AED = 96^{\\circ}$" },
        segments: [
          { a: "E", b: "A", tone: "primary" },
          { a: "E", b: "D", tone: "primary" },
        ],
        angles: [{ vertex: "E", arm1: "A", arm2: "D", tone: "primary", radius: 26, label: "96°", labelOffset: [-2, -4] }],
      },
      "h-given-bdc": {
        id: "h-given-bdc",
        caption: { "zh-HK": "題幹直接資料：$\\angle BDC = 14^{\\circ}$", en: "Direct stem data: $\\angle BDC = 14^{\\circ}$" },
        segments: [
          { a: "D", b: "B", tone: "primary" },
          { a: "D", b: "C", tone: "primary" },
        ],
        angles: [{ vertex: "D", arm1: "B", arm2: "C", tone: "primary", radius: 74, label: "14°", labelOffset: [-30, 25] }],
      },
      "h-t-cyclic-acde": {
        id: "h-t-cyclic-acde",
        caption: { "zh-HK": "圓內接四邊形 $ACDE$ 對角互補：$\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}$", en: "Cyclic quad $ACDE$: $\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}$" },
        polygons: [{ points: ["A", "C", "D", "E"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", radius: 26, label: "96°", labelOffset: [-2, -4] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 28, label: "84°", labelOffset: [2, 6] },
        ],
      },
      "h-t-equal-arcs": {
        id: "h-t-equal-arcs",
        caption: { "zh-HK": "等弦 $AC = BD \\implies \\overset{\\frown}{ABC} = \\overset{\\frown}{BCD}$，扣掉公弧 $\\overset{\\frown}{BC}$ 得 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$", en: "Equal chords minus shared arc $BC$ yield $\\mathrm{arc\\,}AB = \\mathrm{arc\\,}CD$" },
        circleArcs: [
          { centerId: "O", from: "A", to: "B", tone: "derived" },
          { centerId: "O", from: "C", to: "D", tone: "derived" },
          { centerId: "O", from: "B", to: "C", tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "C", tone: "secondary", tickCount: 1 },
          { a: "B", b: "D", tone: "secondary", tickCount: 1 },
        ],
      },
      "h-t-equal-angles": {
        id: "h-t-equal-angles",
        caption: { "zh-HK": "等弧 $\\overset{\\frown}{AB} = \\overset{\\frown}{CD}$ 所對圓周角相等：$\\angle ADB = \\angle CAD = x$", en: "Equal arcs subtend equal angles: $\\angle ADB = \\angle CAD = x$" },
        circleArcs: [
          { centerId: "O", from: "A", to: "B", tone: "secondary" },
          { centerId: "O", from: "C", to: "D", tone: "secondary" },
        ],
        segments: [
          { a: "D", b: "B", tone: "derived" },
          { a: "D", b: "A", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", doubleArc: true, radius: 28, label: "x", labelOffset: [-6, -2] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", doubleArc: true, radius: 44, label: "x", labelOffset: [8, 4] },
        ],
      },
      "h-b-21q22-l0": {
        id: "h-b-21q22-l0",
        caption: { "zh-HK": "鎖定 $\\triangle ACD$：設目標 $\\angle CAD = x$，需集齊 $\\angle ACD$ 與 $\\angle ADC$", en: "Focus on $\\triangle ACD$ with $\\angle CAD = x$" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 28, label: "x", labelOffset: [-6, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "∠ACD", labelOffset: [2, 8] },
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 94, label: "∠ADC", labelOffset: [12, 6] },
        ],
      },
      "h-b-21q22-l1b": {
        id: "h-b-21q22-l1b",
        caption: { "zh-HK": "在 $D$ 點拆角：$\\angle ADC = \\angle ADB + 14^{\\circ}$", en: "Split at $D$: $\\angle ADC = \\angle ADB + 14^{\\circ}$" },
        segments: [
          { a: "D", b: "A", tone: "secondary" },
          { a: "D", b: "B", tone: "derived" },
          { a: "D", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "B", arm2: "C", tone: "secondary", radius: 74, label: "14°", labelOffset: [-30, 25] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", radius: 44, label: "∠ADB", labelOffset: [12, 4] },
        ],
      },
      "h-b-21q22-l2b": {
        id: "h-b-21q22-l2b",
        caption: { "zh-HK": "在 $\\triangle ACD$ 集齊 $x$、$x+14^{\\circ}$ 與 $84^{\\circ}$ 解出 $x = 41^{\\circ}$", en: "In $\\triangle ACD$: $x + (x+14^{\\circ}) + 84^{\\circ} = 180^{\\circ}$" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 28, label: "41°", labelOffset: [-6, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "84°", labelOffset: [2, 6] },
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", radius: 94, label: "x+14°", labelOffset: [12, 6] },
        ],
      },
      "h-fwd-21q22-1": {
        id: "h-fwd-21q22-1",
        caption: { "zh-HK": "圓內接四邊形 $ACDE$：$\\angle ACD = 180^{\\circ} - 96^{\\circ} = 84^{\\circ}$", en: "Cyclic $ACDE$: $\\angle ACD = 84^{\\circ}$" },
        polygons: [{ points: ["A", "C", "D", "E"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "A", arm2: "D", tone: "secondary", radius: 26, label: "96°", labelOffset: [-2, -4] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 28, label: "84°", labelOffset: [2, 6] },
        ],
      },
      "h-fwd-21q22-2": {
        id: "h-fwd-21q22-2",
        caption: { "zh-HK": "設 $\\angle CAD = x$，等弦扣公弧搬來 $\\angle ADB = x$", en: "Equal chords minus shared arc give $\\angle ADB = x$" },
        circleArcs: [
          { centerId: "O", from: "A", to: "B", tone: "secondary" },
          { centerId: "O", from: "C", to: "D", tone: "secondary" },
        ],
        segments: [
          { a: "D", b: "B", tone: "derived" },
          { a: "D", b: "A", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", radius: 28, label: "x", labelOffset: [-6, -2] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "derived", radius: 44, label: "x", labelOffset: [8, 4] },
        ],
      },
      "h-fwd-21q22-3": {
        id: "h-fwd-21q22-3",
        caption: { "zh-HK": "合併頂點 $D$：$\\angle ADC = x + 14^{\\circ}$", en: "$\\angle ADC = x + 14^{\\circ}$" },
        segments: [
          { a: "D", b: "A", tone: "derived" },
          { a: "D", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "B", arm2: "C", tone: "secondary", radius: 74, label: "14°", labelOffset: [-30, 25] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "secondary", radius: 44, label: "x", labelOffset: [8, 4] },
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", radius: 94, label: "x+14°", labelOffset: [12, 6] },
        ],
      },
      "h-fwd-21q22-4": {
        id: "h-fwd-21q22-4",
        caption: { "zh-HK": "$\\triangle ACD$ 內角和解出 $x = 41^{\\circ}$（驗算：$\\angle ADC = 55^{\\circ}$，$41^{\\circ}+55^{\\circ}+84^{\\circ}=180^{\\circ}$）", en: "In $\\triangle ACD$: $x = 41^{\\circ}$ ($\\angle ADC = 55^{\\circ}$)" },
        polygons: [{ points: ["A", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 28, label: "84°", labelOffset: [2, 6] },
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 94, label: "55°", labelOffset: [12, 6] },
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 28, label: "41°", labelOffset: [-6, -2] },
        ],
      },
    },
  },
  {
    id: "dse-2021-p2-q20",
    questionId: "dse-2021-p2-q20",
    wave: 3,
    topicIds: ["jr-23"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 3 · 正方形 K 字直角相似與面積比例（Section A）",
      en: "Wave 3 · Square 'K-Frame' Similarity & Area (Section A)",
    },
    title: {
      "zh-HK": "2021 P2 Q20 · 正方形底邊 $90^{\\circ}$ 出 K 字相似：設 $BE=k$ 靠邊比 $1:4$ 秒定 $CF$",
      en: "2021 P2 Q20 · Right Angle on Square Edge: △EBF ~ △DAE (1:4) Unlocks △CDF Area",
    },
    topicTag: {
      "zh-HK": "jr-23 相似三角形 · 正方形內「一線三垂直」相似比例",
      en: "jr-23 Similar Triangles · Right-Angle Corner Similarity & Area",
    },
    summary: {
      "zh-HK":
        "方形內在邊 $AB$ 上卡了一個直角 $\\angle DEF = 90^{\\circ}$，是極標準的「一線三垂直」相似結構！設 $BE = k$，由 $AE = 3BE$ 得 $AE = 3k$、正方形邊長 $4k$，畢氏定理立刻算出 $DE = 5k$。再利用 $\\angle AED + \\angle BEF = 90^{\\circ}$ 證出 $\\triangle EBF \\sim \\triangle DAE$（相似比 $1:4$），得 $BF = \\frac{3k}{4}$、$EF = \\frac{5k}{4}$：由 $\\mathrm{Area}(\\triangle DEF) = \\frac{25}{8}k^2 = 25$ 解出 $k^2 = 8$，進而 $CF = \\frac{13k}{4}$ 算出 $\\mathrm{Area}(\\triangle CDF) = 52\\text{ cm}^2$。",
      en: "A $90^{\\circ}$ angle standing on square edge $AB$ creates the classic「three-perpendiculars-on-a-line」similarity! Let $BE = k$, so $AE = 3k$, side $= 4k$, and Pythagoras gives $DE = 5k$. Complementary angles force $\\triangle EBF \\sim \\triangle DAE$ (scale $1:4$), yielding $BF = \\frac{3k}{4}$ and $EF = \\frac{5k}{4}$. From $\\mathrm{Area}(\\triangle DEF) = \\frac{25}{8}k^2 = 25$, we get $k^2 = 8$ and $CF = \\frac{13k}{4}$, giving $\\mathrm{Area}(\\triangle CDF) = 52\\text{ cm}^2$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是一正方形", en: "$ABCD$ is a square" },
        translationId: "t-square",
      },
      { text: { "zh-HK": "。設 $E$ 及 $F$ 分別為 $AB$ 及 $BC$ 上的點，使 ", en: ". Let $E$ and $F$ be points lying on $AB$ and $BC$ respectively such that " } },
      {
        text: { "zh-HK": "$AE=3BE$", en: "$AE=3BE$" },
        translationId: "t-ratio",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$\\angle DEF=90^{\\circ}$", en: "$\\angle DEF=90^{\\circ}$" },
        translationId: "t-k-sim",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\triangle DEF$ 的面積為 $25\\text{ cm}^2$", en: "the area of $\\triangle DEF$ is $25\\text{ cm}^2$" },
        translationId: "t-area-25",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\triangle CDF$ 的面積是", en: "the area of $\\triangle CDF$ is" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-21-sq",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "正方形角", en: "Square" },
        stemFact: { "zh-HK": "$ABCD$ 為正方形（四角 $90^{\\circ}$、四邊相等）", en: "$ABCD$ is a square" },
        markNote: {
          "zh-HK": "在角 $A, B, C$ 標出藍色直角記號，四邊等長",
          en: "Mark right angles at square corners $A, B, C$",
        },
        highlightId: "h-given-sq",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
            { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 13 },
            { vertex: "C", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
          ],
        },
      },
      {
        id: "dm-q20-21-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "線段比例", en: "Edge ratio" },
        stemFact: { "zh-HK": "$AE = 3BE$", en: "$AE = 3BE$" },
        markNote: {
          "zh-HK": "在底邊兩段標上藍色比例記號：$AE = 3$ 份、$BE = 1$ 份",
          en: "Label segment parts $3$ on $AE$ and $1$ on $EB$",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, -14] },
            { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "1", labelOffset: [0, 18] },
          ],
        },
      },
      {
        id: "dm-q20-21-def90",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "直角條件", en: "Right angle" },
        stemFact: { "zh-HK": "$\\angle DEF = 90^{\\circ}$", en: "$\\angle DEF = 90^{\\circ}$" },
        markNote: {
          "zh-HK": "在底點 $E$ 夾角內標出藍色直角符號",
          en: "Mark right-angle square at $\\angle DEF$",
        },
        highlightId: "h-given-def90",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "D", arm2: "F", tone: "primary", rightAngle: true, radius: 13 },
          ],
        },
      },
      {
        id: "dm-q20-21-area",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在中央 $\\triangle DEF$ 內標上藍色 $25\\text{ cm}^2$",
          en: "Label blue $25\\text{ cm}^2$ inside $\\triangle DEF$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["D", "E", "F"], tone: "primary", strokeHidden: true, fillHidden: true, label: "25 cm²" },
          ],
        },
      },
      {
        id: "dm-q20-21-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(\\triangle CDF)$", en: "Find $\\mathrm{Area}(\\triangle CDF)$" },
        markNote: {
          "zh-HK": "在上方直角 $\\triangle CDF$ 標上紅色「?」",
          en: "Mark target '?' inside $\\triangle CDF$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["C", "D", "F"], tone: "target", strokeHidden: true, fillHidden: true, label: "?", labelOffset: [-16, -8] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-ratio",
        cue: {
          "zh-HK": "$AE = 3BE$ 配正方形 $ABCD$（設 $BE = k$ 以比例表示各邊）",
          en: "$AE = 3BE$ on square $ABCD$ (let $BE = k$ to express sides)",
        },
        translation: {
          "zh-HK": "遇到分點比例立刻設最短段為未知數：設 $BE = k$，由 $AE = 3BE$ 即可用 $k$ 表出 $AE$ 與整條正方形邊長 $AB = AD = CD = BC$！再在左邊直角 $\\triangle DAE$ 用畢氏定理，就能以 $k$ 表示斜邊 $DE$！",
          en: "Let the shortest segment $BE = k$: from $AE = 3BE$ we express $AE$ and the full square side $AB = AD = CD = BC$ in terms of $k$! Then Pythagoras in right $\\triangle DAE$ expresses hypotenuse $DE$ in terms of $k$!",
        },
        figureAction: {
          "zh-HK": "設 $BE = k$，由 $AE = 3BE$ 表示正方形四邊，再用畢氏定理表出斜邊 $DE$",
          en: "Let $BE = k$, express square sides via $AE = 3BE$, and use Pythagoras for $DE$",
        },
        highlightId: "h-t-345",
        reasonChips: [
          {
            id: "rc-21q20-t1",
            label: { "zh-HK": "設 BE = k + 畢氏定理表出 DE", en: "Let BE = k + Pythagoras for DE" },
            highlightId: "h-t-345",
          },
        ],
      },
      {
        id: "t-square",
        cue: {
          "zh-HK": "正方形三個外框直角（目標 $\\triangle CDF$ 同樣只差邊 $CF$）",
          en: "Square corners $90^{\\circ}$ (target $\\triangle CDF$ just needs length $CF$)",
        },
        translation: {
          "zh-HK": "正方形給出 $\\angle DCF = 90^{\\circ}$ 與底邊 $CD$，目標 $\\mathrm{Area}(\\triangle CDF) = \\frac{1}{2} \\cdot CD \\cdot CF$，因此只需要求出右邊小截線段 $BF$（進而得 $CF = BC - BF$）以及 $k^2$ 的數值！",
          en: "Square $ABCD$ makes $\\triangle CDF$ right-angled with base $CD$. Its area is $\\frac{1}{2} \\cdot CD \\cdot CF$, so we just need $BF$ (for $CF = BC - BF$) and the value of $k^2$!",
        },
        figureAction: {
          "zh-HK": "觀察目標直角 $\\triangle CDF$：底為正方形邊 $CD$，高為 $CF = BC - BF$",
          en: "Focus on right $\\triangle CDF$: base $CD$, height $CF = BC - BF$",
        },
        highlightId: "h-t-target-tri",
        reasonChips: [
          {
            id: "rc-21q20-t2",
            label: { "zh-HK": "目標直角 △CDF 面積 = ½ · CD · CF", en: "Area(△CDF) = ½ · CD · CF" },
            highlightId: "h-t-target-tri",
          },
        ],
      },
      {
        id: "t-k-sim",
        cue: {
          "zh-HK": "直線 $AEB$ 上出現直角 $\\angle DEF = 90^{\\circ}$（一線三垂直模型）",
          en: "$\\angle DEF = 90^{\\circ}$ standing on straight edge $AEB$ (K-frame similarity)",
        },
        translation: {
          "zh-HK": "這是 DSE 最愛考的「一線三垂直／K字形相似」！在直線 $AEB$ 上有三個直角頂於 $A, E, B$：因為 $\\angle AED + \\angle BEF = 90^{\\circ} = \\angle AED + \\angle ADE$，立刻有 $\\angle ADE = \\angle BEF$，證明 $\\triangle EBF \\sim \\triangle DAE$（AAA），邊長縮放比例就是對應邊之比 $\\frac{BE}{DA}$！",
          en: "On straight line $AEB$, $\\angle A = \\angle E = \\angle B = 90^{\\circ}$ guarantees「K-frame similarity」: complementary angles yield $\\angle ADE = \\angle BEF$, proving $\\triangle EBF \\sim \\triangle DAE$ (AAA) with scale factor $\\frac{BE}{DA}$!",
        },
        figureAction: {
          "zh-HK": "對比互餘相等的角，框出 $\\triangle EBF \\sim \\triangle DAE$（縮放比 $BE : DA$）",
          en: "Compare $\\triangle EBF \\sim \\triangle DAE$ (AAA) with scale factor $BE : DA$",
        },
        highlightId: "h-t-k-sim",
        reasonChips: [
          {
            id: "rc-21q20-t3",
            label: { "zh-HK": "K字相似 △EBF ∼ △DAE (比 BE : DA)", en: "△EBF ∼ △DAE (ratio BE : DA)" },
            highlightId: "h-t-k-sim",
          },
        ],
      },
      {
        id: "t-area-25",
        cue: {
          "zh-HK": "$\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$（利用雙直角邊 $DE, EF$ 解出 $k^2$）",
          en: "$\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$ (solves $k^2$ from legs $DE$ and $EF$)",
        },
        translation: {
          "zh-HK": "由相似比 $\\frac{BE}{DA}$ 可把斜邊 $DE$ 按比例縮放出 $EF$！加上題設 $\\angle DEF = 90^{\\circ}$，中央直角三角形面積 $\\frac{1}{2} \\cdot DE \\cdot EF = 25\\text{ cm}^2$ 就會化成只含 $k^2$ 的方程，直接解出 $k^2$ 而完全不必開方求 $k$！",
          en: "Scaling $DE$ by the similarity ratio $\\frac{BE}{DA}$ expresses $EF$ in terms of $k$! With $\\angle DEF = 90^{\\circ}$, $\\frac{1}{2} \\cdot DE \\cdot EF = 25\\text{ cm}^2$ forms an equation solely in $k^2$, solving $k^2$ cleanly without taking square roots!",
        },
        figureAction: {
          "zh-HK": "在中央直角 $\\triangle DEF$ 以兩直角邊 $DE, EF$ 對應已知面積 $25\\text{ cm}^2$，列方程求 $k^2$",
          en: "Match legs $DE$ and $EF$ in $\\triangle DEF$ to $25\\text{ cm}^2$ to solve $k^2$",
        },
        highlightId: "h-t-def-k2",
        reasonChips: [
          {
            id: "rc-21q20-t4",
            label: { "zh-HK": "△DEF 面積 = ½·DE·EF = 25 求 k²", en: "Area(△DEF) = ½·DE·EF = 25 → k²" },
            highlightId: "h-t-def-k2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "21q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：設 $BE = k$，表出直角 $\\triangle CDF$ 面積 $\\frac{1}{2} \\cdot CD \\cdot CF$", en: "Goal: let $BE = k$ and express $\\mathrm{Area}(\\triangle CDF) = \\frac{1}{2} \\cdot CD \\cdot CF$" },
        questionPrompt: {
          "zh-HK": "要求目標 $\\triangle CDF$ 的面積：既然 $\\angle C = 90^{\\circ}$ 且設 $BE = k$ 後正方形邊長可用 $k$ 表示，我們只要再確定哪兩個量就一定搞定？",
          en: "Since $\\angle C = 90^{\\circ}$ and square side $CD$ is expressible in $k$ (letting $BE = k$), which two quantities completely determine $\\mathrm{Area}(\\triangle CDF)$?",
        },
        move: {
          "zh-HK": "只要用 $k$ 表出線段 $CF$（即先求短邊 $BF$ 再用 $BC - BF$）以及算出 $k^2$ 的數值！注意我們根本不必開方解出 $k$，只需要 $k^2$ 即可！",
          en: "We only need $BF$ in terms of $k$ (giving $CF = BC - BF$) and the value of $k^2$—we don't even need a square root for $k$!",
        },
        needsLabel: {
          "zh-HK": "用 K 字相似表出 $BF, EF$，並以 $\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$ 解出 $k^2$",
          en: "Express $BF, EF$ via K-similarity and solve $k^2$ from $\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$",
        },
        reasoning: {
          from: { "zh-HK": "正方形 ∠DCF = 90°、邊長 CD = BC 及缺邊 BF", en: "Square corner ∠DCF = 90°, side CD = BC & segment BF" },
          theorem: { "zh-HK": "直角三角形面積公式 (area of right-angled △)", en: "Area of right-angled △" },
          to: { "zh-HK": "Area(△CDF) = ½ · CD · (BC − BF)（只需 BF 與 k²）", en: "Area(△CDF) = ½ · CD · (BC − BF) (needs BF & k²)" },
        },
        highlightId: "h-t-target-tri",
        reasonChips: [
          {
            id: "rc-21q20-l0",
            label: { "zh-HK": "設 BE = k，缺 BF 與 k²", en: "Let BE = k: need BF & k²" },
            highlightId: "h-t-target-tri",
          },
        ],
      },
      {
        id: "21q20-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "由 K 字相似 $\\triangle EBF \\sim \\triangle DAE$ 表出 $BF, EF$，並以 $\\frac{1}{2} \\cdot DE \\cdot EF = 25$ 解出 $k^2$", en: "Use $\\triangle EBF \\sim \\triangle DAE$ for $BF, EF$ and $\\frac{1}{2} \\cdot DE \\cdot EF = 25$ to solve $k^2$" },
        questionPrompt: {
          "zh-HK": "底邊 $AEB$ 上有三個直角，怎樣藉 K 字相似表出 $BF$ 與 $EF$，並配合已知面積 $\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$ 解出 $k^2$？還欠哪一條斜邊？",
          en: "With three right angles along $AEB$, how does K-similarity express $BF$ and $EF$ so $\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$ solves $k^2$? Which hypotenuse is still needed?",
        },
        move: {
          "zh-HK": "由 $\\angle DEF = 90^{\\circ}$ 證得 $\\triangle EBF \\sim \\triangle DAE$（AAA），由相似三角形對應邊按比例 $BE : DA$ 表出 $BF$ 與 $EF$；再代入 $\\frac{1}{2} \\cdot DE \\cdot EF = 25$ 即可解出 $k^2$——因此還欠以 $k$ 表示斜邊 $DE$！",
          en: "$\\angle DEF = 90^{\\circ}$ proves $\\triangle EBF \\sim \\triangle DAE$ (AAA), so corresponding sides ($BE : DA$) express $BF$ and $EF$ in $k$; substituting into $\\frac{1}{2} \\cdot DE \\cdot EF = 25$ solves $k^2$ once $DE$ is expressed in $k$!",
        },
        needsLabel: {
          "zh-HK": "還欠在直角 $\\triangle DAE$ 中以 $k$ 表示斜邊 $DE$",
          en: "Still need hypotenuse $DE$ in terms of $k$ from right $\\triangle DAE$",
        },
        reasoning: {
          from: { "zh-HK": "直線 AEB 上 ∠A = ∠DEF = ∠B = 90°、Area(△DEF) = 25 cm² 與待求 DE", en: "∠A = ∠DEF = ∠B = 90° on AEB, Area(△DEF) = 25 cm² & needed DE" },
          theorem: { "zh-HK": "相似三角形 (AAA) + 相似三角形對應邊 (corr. sides, ∼ △s)", en: "Similar △s (AAA) + corr. sides, ∼ △s" },
          to: { "zh-HK": "表出 BF、EF 並由 ½·DE·EF = 25 解出 k²（缺 DE）", en: "Express BF, EF & solve k² via ½·DE·EF = 25 (needs DE)" },
        },
        highlightId: "h-t-k-sim",
        reasonChips: [
          {
            id: "rc-21q20-l1",
            label: { "zh-HK": "K字相似 △EBF ∼ △DAE + △DEF 面積方程", en: "K-similarity + Area(△DEF) = 25" },
            highlightId: "h-t-k-sim",
          },
        ],
      },
      {
        id: "21q20-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "接通已知：由 $AE = 3BE$ 與正方形性質，在直角 $\\triangle DAE$ 用畢氏定理表出 $DE$", en: "Connected to givens: $AE = 3BE$, square property & Pythagoras in $\\triangle DAE$ express $DE$" },
        questionPrompt: {
          "zh-HK": "已知 $AE = 3BE$ 且 $ABCD$ 是正方形（設 $BE = k$）。怎樣用 $k$ 表出 $AE$ 與 $AD$，並求得斜邊 $DE$ 來打通全鏈？",
          en: "Given $AE = 3BE$ and square $ABCD$ (with $BE = k$), how do we express $AE$, $AD$, and hypotenuse $DE$ in terms of $k$?",
        },
        move: {
          "zh-HK": "設 $BE = k$，由 $AE = 3BE$ 與正方形四邊相等得 $AE = 3k$、$AD = AB = 4k$；在直角 $\\triangle DAE$ 由畢氏定理即得以 $k$ 表示的 $DE = \\sqrt{AD^2 + AE^2}$，整條推理鏈徹底閉合！",
          en: "Letting $BE = k$, $AE = 3BE$ and square sides give $AE = 3k$ and $AD = AB = 4k$; Pythagoras in right $\\triangle DAE$ then expresses $DE = \\sqrt{AD^2 + AE^2}$ in $k$, closing the entire chain!",
        },
        reasoning: {
          from: { "zh-HK": "已知 AE = 3BE 與正方形性質（BE = k ⇒ AE = 3k, AD = 4k）", en: "Given AE = 3BE & prop. of square (BE = k ⇒ AE = 3k, AD = 4k)" },
          theorem: { "zh-HK": "正方形性質 + 畢氏定理 (prop. of square + Pyth. theorem)", en: "prop. of square + Pyth. theorem" },
          to: { "zh-HK": "在直角 △DAE 表出斜邊 DE = √(AD² + AE²)", en: "Express DE = √(AD² + AE²) in right △DAE" },
        },
        highlightId: "h-t-345",
        reasonChips: [
          {
            id: "rc-21q20-l2",
            label: { "zh-HK": "正方形性質 + 畢氏定理表出 DE", en: "Prop. of square + Pyth. theorem for DE" },
            highlightId: "h-t-345",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-21q20-1",
        title: {
          "zh-HK": "設正方形邊長比例尺 $BE = k$，畢氏定理得 $DE = 5k$",
          en: "Set square scale $BE = k$; Pythagoras gives $DE = 5k$",
        },
        formula: {
          "zh-HK": "設 BE = k ⟹ AE = 3k，AD = CD = BC = 4k；△DAE 畢氏定理 ⟹ DE = 5k",
          en: "Let BE = k ⟹ AE = 3k, AD = CD = BC = 4k; Pyth. in △DAE ⟹ DE = 5k",
        },
        detail: {
          "zh-HK": "設最短段 $BE = k$，由題設 $AE = 3BE$ 得 $AE = 3k$；因 $ABCD$ 為正方形，四邊相等故 $AB = AD = CD = BC = 4k$。在直角 $\\triangle DAE$（$\\angle A = 90^{\\circ}$）由畢氏定理（3-4-5 比例）得斜邊 $DE = 5k$。",
          en: "Let $BE = k$. From $AE = 3BE$, $AE = 3k$, and square sides give $AB = AD = CD = BC = 4k$. By Pythagoras' theorem in right-angled $\\triangle DAE$ ($\\angle A = 90^{\\circ}$), hypotenuse $DE = 5k$.",
        },
        figureAction: {
          "zh-HK": "聚焦左側直角 $\\triangle DAE$，標出 $3k$、$4k$、$5k$",
          en: "Highlight right $\\triangle DAE$ with sides $3k$, $4k$, and $5k$",
        },
        highlightId: "h-rs-21q20-1",
        calloutLabel: { "zh-HK": "正方形・畢氏 3-4-5", en: "Square · Pyth. 3-4-5" },
        reasonChips: [
          {
            id: "rc-21q20-rs1",
            label: { "zh-HK": "正方形性質 + 畢氏定理 (3k, 4k, 5k)", en: "prop. of square + Pyth. (3k, 4k, 5k)" },
            highlightId: "h-rs-21q20-1",
          },
        ],
        proofReasons: [
          { id: "prop-square", zh: "正方形性質", en: "prop. of square" },
          { id: "pyth", zh: "畢氏定理", en: "Pyth. theorem" },
        ],
        scaleOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -14] },
            { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "k", labelOffset: [0, 18] },
            { a: "A", b: "D", tone: "secondary", strokeHidden: true, label: "4k", labelOffset: [-18, 0] },
            { a: "D", b: "E", tone: "secondary", strokeHidden: true, label: "5k", labelOffset: [-16, 12] },
          ],
        },
      },
      {
        id: "rs-21q20-2",
        title: {
          "zh-HK": "K 字一線三垂直：證 $\\triangle EBF \\sim \\triangle DAE$（AAA，比 $1 : 4$）",
          en: "K-frame AAA similarity: $\\triangle EBF \\sim \\triangle DAE$ (ratio $1 : 4$)",
        },
        formula: {
          "zh-HK": "∠B = ∠A = 90°，∠BEF + ∠AED = 90° ⟹ ∠BEF = ∠ADE ⟹ △EBF ∼ △DAE (AAA)，BE : AD = 1 : 4",
          en: "∠B = ∠A = 90°, ∠BEF + ∠AED = 90° ⟹ ∠BEF = ∠ADE ⟹ △EBF ∼ △DAE (AAA), BE : AD = 1 : 4",
        },
        detail: {
          "zh-HK": "在底邊直線 $AEB$ 上有三個直角頂於 $A, E, B$：由直線上的鄰角得 $\\angle BEF + \\angle AED = 90^{\\circ}$，而在直角 $\\triangle DAE$ 中 $\\angle ADE + \\angle AED = 90^{\\circ}$，故 $\\angle BEF = \\angle ADE$，證得 $\\triangle EBF \\sim \\triangle DAE$（AAA），相似比為 $BE : AD = k : 4k = 1 : 4$。",
          en: "Along straight line $AEB$, $\\angle B = \\angle A = \\angle DEF = 90^{\\circ}$ gives $\\angle BEF + \\angle AED = 90^{\\circ} = \\angle ADE + \\angle AED$, so $\\angle BEF = \\angle ADE$. Thus $\\triangle EBF \\sim \\triangle DAE$ (AAA) with similarity ratio $BE : AD = 1 : 4$.",
        },
        figureAction: {
          "zh-HK": "對比左右直角三角形 $\\triangle EBF$ 與 $\\triangle DAE$（相似比 $1 : 4$）",
          en: "Compare right triangles $\\triangle EBF$ and $\\triangle DAE$ (scale ratio $1 : 4$)",
        },
        highlightId: "h-rs-21q20-2",
        calloutLabel: { "zh-HK": "K 字相似・比 1:4", en: "K-similarity · 1:4" },
        reasonChips: [
          {
            id: "rc-21q20-rs2",
            label: { "zh-HK": "相似三角形 (AAA) · 比 1 : 4", en: "AAA similarity · 1 : 4" },
            highlightId: "h-rs-21q20-2",
          },
        ],
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
        ],
      },
      {
        id: "rs-21q20-3",
        title: {
          "zh-HK": "相似三角形對應邊定出 $BF, EF$ 與 $CF$",
          en: "Corresponding sides of $\\sim \\triangle$s fix $BF$, $EF$, and $CF$",
        },
        formula: {
          "zh-HK": "相似對應邊 ⟹ BF = 3k/4，EF = 5k/4；CF = BC − BF = 4k − 3k/4 = 13k/4",
          en: "corr. sides, ∼ △s ⟹ BF = 3k/4, EF = 5k/4; CF = BC − BF = 4k − 3k/4 = 13k/4",
        },
        detail: {
          "zh-HK": "按相似比 $1 : 4$ 將 $\\triangle DAE$ 的邊長 $AE = 3k$ 與 $DE = 5k$ 縮放，得 $BF = \\frac{3k}{4}$ 及 $EF = \\frac{5k}{4}$；再沿正方形右側邊相減得 $CF = BC - BF = 4k - \\frac{3k}{4} = \\frac{13k}{4}$，全圖邊長已完全統一用 $k$ 表示！",
          en: "Scaling $AE = 3k$ and $DE = 5k$ by $1 : 4$ yields $BF = \\frac{3k}{4}$ and $EF = \\frac{5k}{4}$. Subtracting along square side $BC = 4k$ gives $CF = BC - BF = \\frac{13k}{4}$, completing the entire $k$-scale.",
        },
        figureAction: {
          "zh-HK": "標出右側比例邊 $EF = 5k/4$、$BF = 3k/4$ 與 $CF = 13k/4$",
          en: "Highlight $EF = 5k/4$, $BF = 3k/4$, and $CF = 13k/4$ on the right",
        },
        highlightId: "h-rs-21q20-3",
        calloutLabel: { "zh-HK": "對應邊定比例尺", en: "corr. sides, ~ △s" },
        reasonChips: [
          {
            id: "rc-21q20-rs3",
            label: { "zh-HK": "相似三角形對應邊 (EF = 5k/4, CF = 13k/4)", en: "corr. sides, ∼ △s (EF = 5k/4, CF = 13k/4)" },
            highlightId: "h-rs-21q20-3",
          },
        ],
        proofReasons: [
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        scaleOverlay: {
          segments: [
            { a: "B", b: "F", tone: "secondary", strokeHidden: true, label: "3k/4", labelOffset: [24, 2] },
            { a: "E", b: "F", tone: "secondary", strokeHidden: true, label: "5k/4", labelOffset: [-14, -14] },
            { a: "C", b: "F", tone: "primary", strokeHidden: true, label: "13k/4", labelOffset: [26, 0] },
            { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "4k", labelOffset: [0, -14] },
          ],
        },
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "利用 $\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$ 解出 $k^2 = 8$", en: "Solve $k^2 = 8$ from $\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle DEF) = \\dfrac{1}{2} \\cdot DE \\cdot EF = \\dfrac{1}{2}(5k)\\left(\\dfrac{5k}{4}\\right) = \\dfrac{25}{8}k^2",
          "\\dfrac{25}{8}k^2 = 25 \\implies k^2 = 8",
        ],
        explanation: {
          "zh-HK": "由比例尺已得 $DE = 5k$ 與 $EF = \\frac{5k}{4}$，配合 $\\angle DEF = 90^{\\circ}$ 代入已知面積 $25\\text{ cm}^2$，直接消去 $25$ 解出 $k^2 = 8$（不必開方求 $k$）。",
          en: "With $\\angle DEF = 90^{\\circ}$ and $DE = 5k, EF = \\frac{5k}{4}$ from the scale, $\\frac{1}{2}(5k)(\\frac{5k}{4}) = \\frac{25}{8}k^2 = 25$ immediately gives $k^2 = 8$.",
        },
        highlightId: "h-fwd-21q20-4",
        calloutLabel: { "zh-HK": "已知面積求 k", en: "area given, find k" },
        reasonChips: [
          {
            id: "rc-21q20-f4",
            label: { "zh-HK": "△DEF = 25 cm² ⟹ k² = 8", en: "Area(△DEF) = 25 ⟹ k² = 8" },
            highlightId: "h-fwd-21q20-4",
            derivedOverlay: {
              polygons: [
                { points: ["D", "E", "F"], tone: "derived", strokeHidden: true, label: "25 cm²" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "代入 $k^2 = 8$ 求目標 $\\mathrm{Area}(\\triangle CDF) = 52\\text{ cm}^2$", en: "Substitute $k^2 = 8$ to conclude $\\mathrm{Area}(\\triangle CDF) = 52\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle CDF) = \\dfrac{1}{2} \\cdot CD \\cdot CF = \\dfrac{1}{2}(4k)\\left(\\dfrac{13k}{4}\\right) = \\dfrac{13}{2}k^2",
          "\\mathrm{Area}(\\triangle CDF) = \\dfrac{13}{2}(8) = 52\\text{ cm}^2 \\quad (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "在直角 $\\triangle CDF$（$\\angle C = 90^{\\circ}$）代入比例尺 $CD = 4k$ 與 $CF = \\frac{13k}{4}$，再代回第 1 步解出的 $k^2 = 8$，即算得 $\\mathrm{Area}(\\triangle CDF) = 52\\text{ cm}^2$（選 C）。",
          en: "In right $\\triangle CDF$ ($\\angle C = 90^{\\circ}$), substitute $CD = 4k$, $CF = \\frac{13k}{4}$, and $k^2 = 8$ to obtain $\\mathrm{Area}(\\triangle CDF) = \\frac{13}{2}(8) = 52\\text{ cm}^2$ (Option C).",
        },
        highlightId: "h-fwd-21q20-5",
        calloutLabel: { "zh-HK": "面積公式", en: "area" },
        reasonChips: [
          {
            id: "rc-21q20-f5",
            label: { "zh-HK": "CF = 13k/4 → 面積 52 cm²", en: "CF = 13k/4 → 52 cm²" },
            highlightId: "h-fwd-21q20-5",
            derivedOverlay: {
              segments: [
                { a: "C", b: "F", tone: "secondary", strokeHidden: true, label: "13k/4", labelOffset: [26, 0] },
              ],
              polygons: [
                { points: ["C", "D", "F"], tone: "target", strokeHidden: true, label: "52 cm²", labelOffset: [-16, -8] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "正方形／長方形內見到垂直折角卡在邊上（$\\angle DEF = 90^{\\circ}$），必用「一線三垂直」出相似！快速驗算整塊面積：由 $k^2 = 8$ 知正方形面積 $= 16k^2 = 128$，其中 $\\triangle DAE = 48$、$\\triangle EBF = 3$、$\\triangle DEF = 25$，剩下 $\\triangle CDF = 128 - 48 - 3 - 25 = 52\\text{ cm}^2$，一秒雙重驗證！",
      en: "Any $90^{\\circ}$ corner on a square's edge triggers K-frame similarity! Fast sanity check with $k^2 = 8$: full square $= 16k^2 = 128$, minus $\\triangle DAE(48) + \\triangle EBF(3) + \\triangle DEF(25)$ leaves $128 - 76 = 52\\text{ cm}^2$!",
    },
    commonTrap: {
      "zh-HK": "沒有發現相似三角形縮放後 $\\triangle DEF$ 與 $\\triangle CDF$ 並非等高倍數而亂乘 $2$ 得 $50$（選 B）或 $3$ 得 $75$（選 D），或將 $CF$ 的分子 $13$ 記錯為 $12$ 得 $48$（選 A）。",
      en: "Guessing simple multiples $50$ (B) or $75$ (D) instead of proving $\\triangle EBF \\sim \\triangle DAE$ ($1:4$), or miscomputing $4 - \\frac{3}{4}$ as $\\frac{12}{4}$ ($48$, A).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "把 $4k - \\frac{3}{4}k$ 算成 $3k$（那是旁邊 $\\triangle DAE$ 的面積 $48\\text{ cm}^2$！）。", en: "Finds $\\mathrm{Area}(\\triangle DAE) = 48\\text{ cm}^2$ instead of $\\triangle CDF$." },
        check: { "zh-HK": "$48\\text{ cm}^2$ 是左側 $\\triangle DAE$ 的面積；$CF = \\frac{13k}{4} > 3k$，故 $\\triangle CDF = 52\\text{ cm}^2$。", en: "$48\\text{ cm}^2$ is $\\triangle DAE$; since $CF = \\frac{13k}{4}$, $\\triangle CDF = 52\\text{ cm}^2$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤以為 $\\triangle CDF$ 面積剛好等於 $\\triangle DEF$ 的兩倍（$50\\text{ cm}^2$）。", en: "Assumes $\\mathrm{Area}(\\triangle CDF) = 2 \\times 25 = 50\\text{ cm}^2$." },
        check: { "zh-HK": "由 $k^2=8$ 準確算出的面積比率是 $52 : 25$，並非 $2 : 1$。", en: "Exact ratio is $52 : 25$, not $2 : 1$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$52\\text{ cm}^2$。", en: "Correct: $52\\text{ cm}^2$." },
        check: { "zh-HK": "檢驗四周總和：$48 + 3 + 25 + 52 = 128 = 16k^2$（$k^2 = 8$），完全嚴絲合縫！", en: "Check $48 + 3 + 25 + 52 = 128 = (4k)^2$ with $k^2 = 8$: exact match." },
      },
      {
        choice: "D",
        why: { "zh-HK": "把比例 $AE = 3BE$ 直接乘上面積 $25$ 得 $75\\text{ cm}^2$。", en: "Multiplies $25\\text{ cm}^2$ directly by $3$ ($75\\text{ cm}^2$)." },
        check: { "zh-HK": "$3:1$ 是水平底邊線段比，與兩三角形面積比無直接 $3$ 倍關係。", en: "$AE = 3BE$ is a side ratio on $AB$, not the area ratio." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\mathrm{Area}(\\triangle CDF)$", en: "Target: $\\mathrm{Area}(\\triangle CDF)$" },
        polygons: [{ points: ["C", "D", "F"], tone: "target", label: "?", labelOffset: [-16, -8] }],
      },
      "h-given-sq": {
        id: "h-given-sq",
        caption: { "zh-HK": "題幹直接資料：正方形 $ABCD$ 四邊相等、四角 $90^{\\circ}$", en: "Direct stem data: square $ABCD$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "C", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
        ],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$AE = 3BE$（底邊比例 $3 : 1$）", en: "Direct stem data: $AE = 3BE$ ($3:1$)" },
        segments: [
          { a: "A", b: "E", tone: "primary", label: "3", labelOffset: [0, -14] },
          { a: "E", b: "B", tone: "primary", label: "1", labelOffset: [0, 18] },
        ],
      },
      "h-given-def90": {
        id: "h-given-def90",
        caption: { "zh-HK": "題幹直接資料：$\\angle DEF = 90^{\\circ}$", en: "Direct stem data: $\\angle DEF = 90^{\\circ}$" },
        segments: [
          { a: "E", b: "D", tone: "primary" },
          { a: "E", b: "F", tone: "primary" },
        ],
        angles: [{ vertex: "E", arm1: "D", arm2: "F", tone: "primary", rightAngle: true, radius: 13 }],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle DEF) = 25\\text{ cm}^2$" },
        polygons: [{ points: ["D", "E", "F"], tone: "primary", label: "25 cm²" }],
      },
      "h-t-345": {
        id: "h-t-345",
        caption: { "zh-HK": "設 $BE = k$，正方形邊長 $4k$，3-4-5 直角 $\\triangle DAE$ 得斜邊 $DE = 5k$", en: "Let $BE = k$: side $4k$ and $3$-$4$-$5$ $\\triangle DAE$ give $DE = 5k$" },
        polygons: [{ points: ["D", "A", "E"], tone: "derived" }],
        segments: [
          { a: "A", b: "E", tone: "secondary", label: "3k", labelOffset: [0, -14] },
          { a: "E", b: "B", tone: "secondary", label: "k", labelOffset: [0, 18] },
          { a: "A", b: "D", tone: "secondary", label: "4k", labelOffset: [-18, 0] },
          { a: "D", b: "E", tone: "derived", label: "5k", labelOffset: [-16, 12] },
        ],
      },
      "h-t-target-tri": {
        id: "h-t-target-tri",
        caption: { "zh-HK": "目標直角 $\\triangle CDF$：底 $CD = 4k$、高 $CF = 4k - BF$", en: "Target $\\triangle CDF$: base $4k$, height $CF = 4k - BF$" },
        polygons: [{ points: ["C", "D", "F"], tone: "target", label: "?", labelOffset: [-16, -8] }],
        segments: [
          { a: "C", b: "D", tone: "secondary", label: "4k", labelOffset: [0, -14] },
          { a: "C", b: "F", tone: "derived", label: "CF", labelOffset: [20, 0] },
        ],
        angles: [{ vertex: "C", arm1: "B", arm2: "D", tone: "secondary", rightAngle: true, radius: 13 }],
      },
      "h-t-k-sim": {
        id: "h-t-k-sim",
        caption: { "zh-HK": "「一線三垂直」出 $\\triangle EBF \\sim \\triangle DAE$（AAA，縮放比 $1:4$）", en: "K-frame similarity $\\triangle EBF \\sim \\triangle DAE$ ($1:4$ scale)" },
        polygons: [
          { points: ["D", "A", "E"], tone: "secondary" },
          { points: ["E", "B", "F"], tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "derived", doubleArc: true, radius: 34 },
          { vertex: "E", arm1: "B", arm2: "F", tone: "derived", doubleArc: true, radius: 26 },
        ],
      },
      "h-t-def-k2": {
        id: "h-t-def-k2",
        caption: { "zh-HK": "直角 $\\triangle DEF$：兩邊 $5k$ 與 $5k/4$ 面積為 $25 \\implies k^2 = 8$", en: "Right $\\triangle DEF$ legs $5k, 5k/4$ with area $25 \\implies k^2 = 8$" },
        polygons: [{ points: ["D", "E", "F"], tone: "derived", label: "25 cm²" }],
        segments: [
          { a: "D", b: "E", tone: "secondary", label: "5k", labelOffset: [-16, 12] },
          { a: "E", b: "F", tone: "derived", label: "5k/4", labelOffset: [-14, -14] },
        ],
      },
      "h-rs-21q20-1": {
        id: "h-rs-21q20-1",
        caption: {
          "zh-HK": "設 $BE = k$：正方形邊長 $4k$，直角 $\\triangle DAE$ 邊長為 $3k, 4k, 5k$",
          en: "Let $BE = k$: square side $4k$ and right $\\triangle DAE$ sides $3k, 4k, 5k$",
        },
        polygons: [{ points: ["D", "A", "E"], tone: "secondary" }],
        segments: [
          { a: "A", b: "E", tone: "primary", label: "3k", labelOffset: [0, -14] },
          { a: "E", b: "B", tone: "primary", label: "k", labelOffset: [0, 18] },
          { a: "A", b: "D", tone: "secondary", label: "4k", labelOffset: [-18, 0] },
          { a: "D", b: "E", tone: "secondary", label: "5k", labelOffset: [-16, 12] },
        ],
        angles: [{ vertex: "A", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 13 }],
      },
      "h-rs-21q20-2": {
        id: "h-rs-21q20-2",
        caption: {
          "zh-HK": "K 字相似 $\\triangle EBF \\sim \\triangle DAE$（AAA），對應邊比 $BE : AD = 1 : 4$",
          en: "K-frame $\\triangle EBF \\sim \\triangle DAE$ (AAA) with ratio $BE : AD = 1 : 4$",
        },
        polygons: [
          { points: ["D", "A", "E"], tone: "primary" },
          { points: ["E", "B", "F"], tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "E", tone: "secondary", doubleArc: true, radius: 34 },
          { vertex: "E", arm1: "B", arm2: "F", tone: "secondary", doubleArc: true, radius: 26 },
        ],
      },
      "h-rs-21q20-3": {
        id: "h-rs-21q20-3",
        caption: {
          "zh-HK": "對應邊比例得 $BF = 3k/4$、$EF = 5k/4$，進而 $CF = 13k/4$",
          en: "Corresponding sides give $BF = 3k/4$, $EF = 5k/4$, and $CF = 13k/4$",
        },
        polygons: [{ points: ["E", "B", "F"], tone: "secondary" }],
        segments: [
          { a: "B", b: "F", tone: "secondary", label: "3k/4", labelOffset: [24, 2] },
          { a: "E", b: "F", tone: "secondary", label: "5k/4", labelOffset: [-14, -14] },
          { a: "C", b: "F", tone: "primary", label: "13k/4", labelOffset: [26, 0] },
          { a: "C", b: "D", tone: "primary", label: "4k", labelOffset: [0, -14] },
        ],
      },
      "h-fwd-21q20-4": {
        id: "h-fwd-21q20-4",
        caption: { "zh-HK": "$\\mathrm{Area}(\\triangle DEF) = \\frac{1}{2}(5k)(5k/4) = 25 \\implies k^2 = 8$", en: "$\\mathrm{Area}(\\triangle DEF) = \\frac{1}{2}(5k)(5k/4) = 25 \\implies k^2 = 8$" },
        polygons: [{ points: ["D", "E", "F"], tone: "derived", label: "25 cm²" }],
        segments: [
          { a: "D", b: "E", tone: "secondary", label: "5k", labelOffset: [-16, 12] },
          { a: "E", b: "F", tone: "secondary", label: "5k/4", labelOffset: [-14, -14] },
        ],
      },
      "h-fwd-21q20-5": {
        id: "h-fwd-21q20-5",
        caption: { "zh-HK": "$\\mathrm{Area}(\\triangle CDF) = \\frac{1}{2}(4k)(13k/4) = 52\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle CDF) = \\frac{1}{2}(4k)(13k/4) = 52\\text{ cm}^2$" },
        polygons: [{ points: ["C", "D", "F"], tone: "target", label: "52 cm²", labelOffset: [-16, -8] }],
        segments: [
          { a: "C", b: "D", tone: "secondary", label: "4k", labelOffset: [0, -14] },
          { a: "C", b: "F", tone: "secondary", label: "13k/4", labelOffset: [26, 0] },
        ],
      },
    },
  },
  {
    id: "dse-2021-p2-q18",
    questionId: "dse-2021-p2-q18",
    wave: 3,
    topicIds: ["jr-19"],
    badge: {
      "zh-HK": "Wave 3 · 平行內錯角與等腰三角形（Section A）",
      en: "Wave 3 · Parallel Lines & Isosceles △ (Section A)",
    },
    title: {
      "zh-HK": "2021 P2 Q18 · 內錯角先開 $\\angle BAD = 28^{\\circ}$：一路推穿 $\\triangle ABE$ 與等腰 $\\triangle ABC$",
      en: "2021 P2 Q18 · Alt. Angles Give ∠BAD = 28°: Unlock △ABE Then Isosceles △ABC",
    },
    topicTag: {
      "zh-HK": "jr-19 平行線與等腰三角形 · 內錯角與三角形內角和",
      en: "jr-19 Parallels & Isosceles △ · Alternate Angles & Angle Sum",
    },
    summary: {
      "zh-HK":
        "全題不需任何輔助線，純看「平行＋等腰」三步連推！先由 $AB \\parallel CD$ 的內錯角直接搬來 $\\angle BAD = \\angle ADC = 28^{\\circ}$；立即在左側交叉的 $\\triangle ABE$ 用內角和求出頂角 $\\angle ABC = 180^{\\circ} - 94^{\\circ} - 28^{\\circ} = 58^{\\circ}$；最後用等腰 $\\triangle ABC$（$AB = BC$）求整隻底角 $\\angle BAC = 61^{\\circ}$，減去剛搬來的 $28^{\\circ}$ 即得 $\\angle CAD = 33^{\\circ}$！",
      en: "No construction lines needed—just three clean steps! Parallel lines $AB \\parallel CD$ give alternate interior $\\angle BAD = 28^{\\circ}$. Angle sum of $\\triangle ABE$ unlocks apex $\\angle ABC = 180^{\\circ} - 94^{\\circ} - 28^{\\circ} = 58^{\\circ}$. Finally, isosceles $\\triangle ABC$ ($AB = BC$) yields base angle $\\angle BAC = 61^{\\circ}$, subtracting $28^{\\circ}$ to give $\\angle CAD = 33^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AB=BC$", en: "$AB=BC$" },
        translationId: "t-isos",
      },
      { text: { "zh-HK": " 且 ", en: " and " } },
      {
        text: { "zh-HK": "$AB \\parallel CD$", en: "$AB // CD$" },
        translationId: "t-alt",
      },
      { text: { "zh-HK": "。設 $E$ 為 $AD$ 與 $BC$ 的交點。若 $\\angle ADC=28^{\\circ}$ 及 ", en: ". Let $E$ be the point of intersection of $AD$ and $BC$. If $\\angle ADC=28^{\\circ}$ and " } },
      {
        text: { "zh-HK": "$\\angle AEB=94^{\\circ}$", en: "$\\angle AEB=94^{\\circ}$" },
        translationId: "t-abe",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      {
        text: { "zh-HK": "$\\angle CAD=$", en: "$\\angle CAD=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q18-21-isos",
        kind: "equal",
        kindLabel: { "zh-HK": "等腰記號", en: "Equal sides" },
        stemFact: { "zh-HK": "$AB = BC$", en: "$AB = BC$" },
        markNote: {
          "zh-HK": "在腰邊 $AB$ 與 $BC$ 標出藍色單短線（等腰 $\\triangle ABC$）",
          en: "Mark equal single ticks on $AB$ and $BC$",
        },
        highlightId: "h-given-isos",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "B", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q18-21-parallel",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行線記號", en: "Parallel lines" },
        stemFact: { "zh-HK": "$AB \\parallel CD$", en: "$AB \\parallel CD$" },
        markNote: {
          "zh-HK": "在直線 $AB$ 與 $CD$ 標出藍色平行箭號",
          en: "Mark parallel chevrons on $AB$ and $CD$",
        },
        highlightId: "h-given-parallel",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "C", b: "D", tone: "primary", parallelCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q18-21-adc",
        kind: "angle",
        kindLabel: { "zh-HK": "平行夾角", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle ADC = 28^{\\circ}$", en: "$\\angle ADC = 28^{\\circ}$" },
        markNote: {
          "zh-HK": "在右上頂點 $D$ 標出藍色角扇與 $28^{\\circ}$",
          en: "Mark blue angle wedge and $28^{\\circ}$ at $D$",
        },
        highlightId: "h-given-adc",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 42, label: "28°", labelOffset: [4, -4] },
          ],
        },
      },
      {
        id: "dm-q18-21-aeb",
        kind: "angle",
        kindLabel: { "zh-HK": "交點角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle AEB = 94^{\\circ}$", en: "$\\angle AEB = 94^{\\circ}$" },
        markNote: {
          "zh-HK": "在交點 $E$ 左側標出藍色角扇與 $94^{\\circ}$",
          en: "Mark blue angle wedge and $94^{\\circ}$ at intersection $E$",
        },
        highlightId: "h-given-aeb",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "A", arm2: "B", tone: "primary", radius: 24, label: "94°", labelOffset: [-6, -2] },
          ],
        },
      },
      {
        id: "dm-q18-21-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle CAD$", en: "Find $\\angle CAD$" },
        markNote: {
          "zh-HK": "在左下頂點 $A$ 下半側標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' below $AD$ at $A$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 42, label: "?", labelOffset: [8, 4] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-alt",
        cue: {
          "zh-HK": "$AB \\parallel CD$（沿截線 $AD$ 配 $\\angle ADC = 28^{\\circ}$）",
          en: "$AB \\parallel CD$ with transversal $AD$ and $\\angle ADC = 28^{\\circ}$",
        },
        translation: {
          "zh-HK": "平行線 $AB \\parallel CD$ 被斜線 $AD$ 切穿成標準 N／Z 字形，立刻觸發內錯角相等：把右上方已知的 $\\angle ADC$ 直接搬到左下方貼在底角上方的 $\\angle BAD$（$\\angle BAD = \\angle ADC$）！",
          en: "Parallel lines $AB \\parallel CD$ cut by transversal $AD$ form a classic Z-pair: alternate interior angles immediately equate $\\angle BAD = \\angle ADC$!",
        },
        figureAction: {
          "zh-HK": "沿 $AB \\parallel CD$ Z 字形內錯角搬家：$\\angle BAD = \\angle ADC$",
          en: "Match Z-shaped alternate angles: $\\angle BAD = \\angle ADC$",
        },
        highlightId: "h-t-alt",
        reasonChips: [
          {
            id: "rc-21q18-t1",
            label: { "zh-HK": "內錯角相等 (∠BAD = ∠ADC)", en: "alt. ∠s, AB // CD (∠BAD = ∠ADC)" },
            highlightId: "h-t-alt",
          },
        ],
      },
      {
        id: "t-abe",
        cue: {
          "zh-HK": "$\\angle AEB = 94^{\\circ}$（放進左側三角形 $\\triangle ABE$）",
          en: "$\\angle AEB = 94^{\\circ}$ inside left triangle $\\triangle ABE$",
        },
        translation: {
          "zh-HK": "剛搬過來的 $\\angle BAD$（即 $\\angle BAE$）與已知 $\\angle AEB = 94^{\\circ}$ 正好雙雙落在 $\\triangle ABE$ 裡面！由三角形內角和，立刻鎖定上方頂角 $\\angle ABC = 180^{\\circ} - \\angle AEB - \\angle BAE$！",
          en: "Since $\\angle BAE$ ($= \\angle BAD$) and given $\\angle AEB = 94^{\\circ}$ both sit inside $\\triangle ABE$, its third corner $\\angle ABC = 180^{\\circ} - \\angle AEB - \\angle BAE$ unlocks immediately!",
        },
        figureAction: {
          "zh-HK": "框出左側 $\\triangle ABE$，由內角和表出上方頂角 $\\angle ABC$",
          en: "Highlight $\\triangle ABE$ and express apex $\\angle ABC$ by angle sum",
        },
        highlightId: "h-t-tri-abe",
        reasonChips: [
          {
            id: "rc-21q18-t2",
            label: { "zh-HK": "△ABE 內角和鎖定頂角 ∠ABC", en: "∠ sum of △ABE → apex ∠ABC" },
            highlightId: "h-t-tri-abe",
          },
        ],
      },
      {
        id: "t-isos",
        cue: {
          "zh-HK": "$AB = BC$（等腰 $\\triangle ABC$ 與頂點 $A$ 的劈角）",
          en: "$AB = BC$ (isosceles $\\triangle ABC$ & splitting at $A$)",
        },
        translation: {
          "zh-HK": "鎖定頂角 $\\angle ABC$ 後，等腰 $\\triangle ABC$（$AB = BC$）兩底角必定相等：整隻底角 $\\angle BAC = \\frac{180^{\\circ} - \\angle ABC}{2}$！而射線 $AD$ 正把整隻 $\\angle BAC$ 劈成上方的 $\\angle BAD$ 與目標角 $\\angle CAD$！",
          en: "Once apex $\\angle ABC$ is fixed, isosceles $\\triangle ABC$ ($AB = BC$) determines full base angle $\\angle BAC = \\frac{180^{\\circ} - \\angle ABC}{2}$—split cleanly into $\\angle BAD$ and target $\\angle CAD$!",
        },
        figureAction: {
          "zh-HK": "看等腰 $\\triangle ABC$，用頂角 $\\angle ABC$ 表出整隻底角 $\\angle BAC$，再減去 $\\angle BAD$",
          en: "Inspect isosceles $\\triangle ABC$ to express base angle $\\angle BAC$, then subtract $\\angle BAD$",
        },
        highlightId: "h-t-isos-abc",
        reasonChips: [
          {
            id: "rc-21q18-t3",
            label: { "zh-HK": "等腰 △ABC 底角 (∠BAC = ∠BCA)", en: "base ∠s, isos. △ABC (∠BAC = ∠BCA)" },
            highlightId: "h-t-isos-abc",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "21q18-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：在頂點 $A$ 寫成 $\\angle CAD = \\angle BAC - \\angle BAD$", en: "Goal: split at $A$ as $\\angle CAD = \\angle BAC - \\angle BAD$" },
        questionPrompt: {
          "zh-HK": "目標角 $\\angle CAD$ 就在左下角 $A$ 的下半部，而射線 $AD$ 上方則是平行內錯角 $\\angle BAD$。怎樣把它寫成整隻底角 $\\angle BAC$ 與 $\\angle BAD$ 的關係？",
          en: "Target $\\angle CAD$ is the lower piece of corner $\\angle BAC$ below segment $AD$. How can we express $\\angle CAD$?",
        },
        move: {
          "zh-HK": "寫成 $\\angle CAD = \\angle BAC - \\angle BAD$！其中上方 $\\angle BAD$ 靠平行線直接搬來，整隻 $\\angle BAC$ 則轉進 $\\triangle ABC$ 求解！",
          en: "Express $\\angle CAD = \\angle BAC - \\angle BAD$: upper $\\angle BAD$ comes from $AB \\parallel CD$, while full corner $\\angle BAC$ comes from $\\triangle ABC$!",
        },
        needsLabel: {
          "zh-HK": "分兩支求出 $\\angle BAD$ 與整隻角 $\\angle BAC$",
          en: "Solve $\\angle BAD$ (Branch A) and full angle $\\angle BAC$ (Branch B)",
        },
        reasoning: {
          from: { "zh-HK": "頂點 A 處整隻角 ∠BAC 與上半角 ∠BAD", en: "Full angle ∠BAC and upper part ∠BAD at A" },
          theorem: { "zh-HK": "相鄰角相減 (angle splitting at A)", en: "Angle splitting at vertex A" },
          to: { "zh-HK": "∠CAD = ∠BAC − ∠BAD", en: "∠CAD = ∠BAC − ∠BAD" },
        },
        highlightId: "h-b-21q18-l0",
        reasonChips: [
          {
            id: "rc-21q18-l0",
            label: { "zh-HK": "劈角：∠CAD = ∠BAC − ∠BAD", en: "Split: ∠CAD = ∠BAC − ∠BAD" },
            highlightId: "h-b-21q18-l0",
          },
        ],
      },
      {
        id: "21q18-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: { "zh-HK": "支線 A：由 $AB \\parallel CD$ 內錯角直接鎖定 $\\angle BAD = \\angle ADC$", en: "Branch A: alternate angles ($AB \\parallel CD$) give $\\angle BAD = \\angle ADC$" },
        questionPrompt: {
          "zh-HK": "題幹給了 $AB \\parallel CD$ 且右上角 $\\angle ADC = 28^{\\circ}$，左邊哪隻角與它構成內錯角？",
          en: "Since $AB \\parallel CD$ and $\\angle ADC = 28^{\\circ}$, which angle at $A$ pairs with $\\angle ADC$ as an alternate angle?",
        },
        move: {
          "zh-HK": "由平行線內錯角相等，立刻得 $\\angle BAD = \\angle ADC$，直接接通題幹已知角！",
          en: "By alternate angles ($AB \\parallel CD$), $\\angle BAD = \\angle ADC$ directly links to the given angle!",
        },
        reasoning: {
          from: { "zh-HK": "平行線 AB // CD、截線 AD 與已知 ∠ADC = 28°", en: "Parallel AB // CD, transversal AD & given ∠ADC = 28°" },
          theorem: { "zh-HK": "內錯角相等 (alt. ∠s, AB // CD)", en: "alt. ∠s, AB // CD" },
          to: { "zh-HK": "∠BAD = ∠ADC", en: "∠BAD = ∠ADC" },
        },
        highlightId: "h-t-alt",
        reasonChips: [
          {
            id: "rc-21q18-l1a",
            label: { "zh-HK": "內錯角 (∠BAD = ∠ADC)", en: "alt. ∠s (∠BAD = ∠ADC)" },
            highlightId: "h-t-alt",
          },
        ],
      },
      {
        id: "21q18-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: { "zh-HK": "支線 B：求等腰 $\\triangle ABC$ 底角 $\\angle BAC$，只缺頂角 $\\angle ABC$", en: "Branch B: to get base $\\angle BAC$, find apex $\\angle ABC$" },
        questionPrompt: {
          "zh-HK": "因 $AB = BC$，$\\triangle ABC$ 是等腰三角形——想知道底角 $\\angle BAC = \\frac{180^{\\circ} - \\angle ABC}{2}$，要先找哪一隻角？",
          en: "To evaluate base angle $\\angle BAC$ of isosceles $\\triangle ABC$ ($AB = BC$), which angle at the top is needed?",
        },
        move: {
          "zh-HK": "先求頂角 $\\angle ABC$（也就是左側 $\\triangle ABE$ 的頂角 $\\angle ABE$）！",
          en: "Only top apex $\\angle ABC$ (inside $\\triangle ABE$) is needed!",
        },
        needsLabel: {
          "zh-HK": "回到左側 $\\triangle ABE$，配合已知 $\\angle AEB = 94^{\\circ}$ 與支線 A 的 $\\angle BAD$ 鎖定頂角",
          en: "Return to $\\triangle ABE$ with given $\\angle AEB = 94^{\\circ}$ and $\\angle BAD$ to fix apex $\\angle ABC$",
        },
        reasoning: {
          from: { "zh-HK": "等腰 △ABC（AB = BC）與待求頂角 ∠ABC", en: "Isosceles △ABC (AB = BC) & needed apex ∠ABC" },
          theorem: { "zh-HK": "等腰三角形底角 + 三角形內角和 (base ∠s, isos. △ + ∠ sum of △)", en: "base ∠s, isos. △ + ∠ sum of △" },
          to: { "zh-HK": "∠BAC = (180° − ∠ABC) ÷ 2", en: "∠BAC = (180° − ∠ABC) ÷ 2" },
        },
        highlightId: "h-t-isos-abc",
        reasonChips: [
          {
            id: "rc-21q18-l1b",
            label: { "zh-HK": "等腰需頂角 ∠ABC", en: "Need apex ∠ABC" },
            highlightId: "h-t-isos-abc",
          },
        ],
      },
      {
        id: "21q18-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: { "zh-HK": "閉合求解：由 $\\triangle ABE$ 三角形內角和鎖定頂角 $\\angle ABC$，接通全鏈", en: "Close chain: angle sum of $\\triangle ABE$ fixes apex $\\angle ABC$" },
        questionPrompt: {
          "zh-HK": "現在 $\\triangle ABE$ 已有已知 $\\angle AEB = 94^{\\circ}$ 與支線 A 搬來的 $\\angle BAE$（$= \\angle ADC$）。怎樣由三角形內角和鎖定 $\\angle ABC$ 並接通全題？",
          en: "Inside $\\triangle ABE$ we have given $\\angle AEB = 94^{\\circ}$ and $\\angle BAE$ ($= \\angle ADC$). How does angle sum lock $\\angle ABC$ and close the chain?",
        },
        move: {
          "zh-HK": "在 $\\triangle ABE$ 由三角形內角和鎖定 $\\angle ABC = 180^{\\circ} - \\angle AEB - \\angle BAE$，直接接通題幹與支線 A 已知角，整條推理鏈徹底閉合！",
          en: "Angle sum of $\\triangle ABE$ locks $\\angle ABC = 180^{\\circ} - \\angle AEB - \\angle BAE$, directly closing the reasoning chain from the givens and Branch A!",
        },
        reasoning: {
          from: { "zh-HK": "△ABE 內已知 ∠AEB = 94° 及內錯角 ∠BAE = ∠ADC", en: "In △ABE: given ∠AEB = 94° & alt. angle ∠BAE = ∠ADC" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "∠ sum of △" },
          to: { "zh-HK": "∠ABC = 180° − ∠AEB − ∠BAE", en: "∠ABC = 180° − ∠AEB − ∠BAE" },
        },
        highlightId: "h-b-21q18-l2b",
        reasonChips: [
          {
            id: "rc-21q18-l2a",
            label: { "zh-HK": "三角形內角和 (求 ∠ABC)", en: "∠ sum of △ABE (find ∠ABC)" },
            highlightId: "h-b-21q18-l2b",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由平行線內錯角得 $\\angle BAD = 28^{\\circ}$", en: "Find $\\angle BAD = 28^{\\circ}$ via $AB \\parallel CD$" },
        latex: "\\angle BAD = \\angle ADC = 28^{\\circ} \\quad (\\text{內錯角，} AB \\parallel CD)",
        explanation: {
          "zh-HK": "因 $AB \\parallel CD$ 且截線為 $AD$，Z 字形內錯角相等，直接由 $\\angle ADC = 28^{\\circ}$ 得到 $\\angle BAD = 28^{\\circ}$。",
          en: "Since $AB \\parallel CD$ with transversal $AD$, alternate interior angles give $\\angle BAD = \\angle ADC = 28^{\\circ}$.",
        },
        highlightId: "h-fwd-21q18-1",
        reasonChips: [
          {
            id: "rc-21q18-f1",
            label: { "zh-HK": "內錯角 (∠BAD = 28°)", en: "alt. ∠s (∠BAD = 28°)" },
            highlightId: "h-fwd-21q18-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 42, label: "28°", labelOffset: [-6, -4] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在 $\\triangle ABE$ 由三角形內角和求頂角 $\\angle ABC$", en: "Find apex $\\angle ABC = 58^{\\circ}$ in $\\triangle ABE$" },
        latex: [
          "\\angle ABC = 180^{\\circ} - \\angle AEB - \\angle BAD \\quad (\\triangle ABE\\text{ 內角和})",
          "\\angle ABC = 180^{\\circ} - 94^{\\circ} - 28^{\\circ} = 58^{\\circ}",
        ],
        explanation: {
          "zh-HK": "點 $E$ 位於 $BC$ 上，故 $\\angle ABE = \\angle ABC$；在 $\\triangle ABE$ 內扣去已知 $94^{\\circ}$ 與第 1 步求出的 $28^{\\circ}$，得頂角 $\\angle ABC = 58^{\\circ}$。",
          en: "Since $E$ lies on $BC$, angle sum inside $\\triangle ABE$ gives $\\angle ABC = 180^{\\circ} - 94^{\\circ} - 28^{\\circ} = 58^{\\circ}$.",
        },
        highlightId: "h-fwd-21q18-2",
        reasonChips: [
          {
            id: "rc-21q18-f2",
            label: { "zh-HK": "△ABE 內角和 (∠ABC = 58°)", en: "∠ sum of △ABE (58°)" },
            highlightId: "h-fwd-21q18-2",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 28, label: "58°", labelOffset: [0, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在等腰 $\\triangle ABC$ 求整隻底角 $\\angle BAC = 61^{\\circ}$", en: "Find base angle $\\angle BAC = 61^{\\circ}$ in isosceles $\\triangle ABC$" },
        latex: [
          "AB = BC \\implies \\angle BAC = \\angle BCA \\quad (\\text{等腰 }\\triangle\\text{ 底角})",
          "\\angle BAC = \\dfrac{180^{\\circ} - 58^{\\circ}}{2} = 61^{\\circ} \\quad (\\triangle ABC\\text{ 內角和})",
        ],
        explanation: {
          "zh-HK": "由 $AB = BC$ 知 $\\triangle ABC$ 為等腰三角形，把 $180^{\\circ}$ 減去頂角 $58^{\\circ}$ 再平分給兩隻底角，得整隻角 $\\angle BAC = 61^{\\circ}$。",
          en: "Isosceles $\\triangle ABC$ ($AB = BC$) splits $180^{\\circ} - 58^{\\circ} = 122^{\\circ}$ equally between both base angles, yielding $\\angle BAC = 61^{\\circ}$.",
        },
        highlightId: "h-fwd-21q18-3",
        reasonChips: [
          {
            id: "rc-21q18-f3",
            label: { "zh-HK": "等腰底角 (∠BAC = 61°)", en: "base ∠s, isos. △ABC (61°)" },
            highlightId: "h-fwd-21q18-3",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 86, label: "61°", labelOffset: [12, -8] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在頂點 $A$ 相減求目標 $\\angle CAD = 33^{\\circ}$", en: "Subtract at $A$ to conclude $\\angle CAD = 33^{\\circ}$" },
        latex: "\\angle CAD = \\angle BAC - \\angle BAD = 61^{\\circ} - 28^{\\circ} = 33^{\\circ} \\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "最後從整隻底角 $\\angle BAC = 61^{\\circ}$ 減去第 1 步求出的上半部分 $\\angle BAD = 28^{\\circ}$，得目標角 $\\angle CAD = 33^{\\circ}$（選 B）。",
          en: "Subtracting $\\angle BAD = 28^{\\circ}$ from base angle $\\angle BAC = 61^{\\circ}$ concludes $\\angle CAD = 33^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-21q18-4",
        reasonChips: [
          {
            id: "rc-21q18-f4",
            label: { "zh-HK": "角度相減 (61° − 28° = 33°)", en: "61° − 28° = 33°" },
            highlightId: "h-fwd-21q18-4",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 42, label: "33°", labelOffset: [8, 4] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "這類沒有輔助線的「平行 + 等腰」交點求角題，先沿平行線送入內錯角（$28^{\\circ}$），立刻把焦點縮進有 $94^{\\circ}$ 的交叉三角形中算出大等腰頂角，就能一氣呵成！也可用等腰底角設未知數檢驗：兩倍關係 $(2\\theta+28^{\\circ})+28^{\\circ}=94^{\\circ} \\implies 2\\theta=66^{\\circ}$！",
      en: "In parallel + isosceles intersection problems, drop the alternate angle ($28^{\\circ}$) straight into the intersection triangle ($94^{\\circ}$) to unlock the isosceles apex ($58^{\\circ}$), then split the base angle ($61^{\\circ} - 28^{\\circ} = 33^{\\circ}$)!",
    },
    commonTrap: {
      "zh-HK": "算出等腰底角 $61^{\\circ}$ 後只當成對邊 $\\angle ACB$ 忘記從 $A$ 點減去 $28^{\\circ}$，或誤把 $\\angle ABC = 58^{\\circ}$ 與 $94^{\\circ}$ 對調減錯得 $30^{\\circ}$（選 A）或 $36^{\\circ}$（選 C）。",
      en: "Arithmetic slip subtracting $94^{\\circ} - 58^{\\circ} = 36^{\\circ}$ (Option C), or guessing $30^{\\circ}$ (Option A) instead of computing $61^{\\circ} - 28^{\\circ} = 33^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把頂角與底角心算混淆減錯為 $30^{\\circ}$。", en: "Confuses base angle computation ($30^{\\circ}$)." },
        check: { "zh-HK": "$\\angle ABC = 180^{\\circ} - 94^{\\circ} - 28^{\\circ} = 58^{\\circ}$，底角為 $61^{\\circ}$，相減為 $33^{\\circ}$。", en: "Apex $58^{\\circ} \\implies$ base angle $61^{\\circ} \\implies 61^{\\circ} - 28^{\\circ} = 33^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$61^{\\circ} - 28^{\\circ} = 33^{\\circ}$。", en: "Correct: $61^{\\circ} - 28^{\\circ} = 33^{\\circ}$." },
        check: { "zh-HK": "另法驗算：看外角 $\\angle AEB = \\angle EAC + \\angle ECA = 33^{\\circ} + 61^{\\circ} = 94^{\\circ}$，完全吻合！", en: "Check exterior angle of $\\triangle AEC$: $\\angle CAD + \\angle BCA = 33^{\\circ} + 61^{\\circ} = 94^{\\circ}$!" },
      },
      {
        choice: "C",
        why: { "zh-HK": "錯算 $\\angle AEB - \\angle ABC = 94^{\\circ} - 58^{\\circ} = 36^{\\circ}$。", en: "Computes $94^{\\circ} - 58^{\\circ} = 36^{\\circ}$." },
        check: { "zh-HK": "用 $\\triangle AEC$ 外角驗證應為 $94^{\\circ} - 61^{\\circ} = 33^{\\circ}$。", en: "Using $\\triangle AEC$ exterior angle gives $94^{\\circ} - 61^{\\circ} = 33^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "粗心算錯 $94^{\\circ} - 55^{\\circ}$ 等得 $39^{\\circ}$。", en: "Arithmetic slip near $33^{\\circ}$ ($39^{\\circ}$)." },
        check: { "zh-HK": "核對 $\\frac{180^{\\circ} - 58^{\\circ}}{2} - 28^{\\circ} = 61^{\\circ} - 28^{\\circ} = 33^{\\circ}$。", en: "Check $61^{\\circ} - 28^{\\circ} = 33^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle CAD$", en: "Target: $\\angle CAD$" },
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "D", tone: "target" },
        ],
        angles: [{ vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 42, label: "?", labelOffset: [8, 4] }],
      },
      "h-given-isos": {
        id: "h-given-isos",
        caption: { "zh-HK": "題幹直接資料：等腰邊 $AB = BC$", en: "Direct stem data: $AB = BC$" },
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-parallel": {
        id: "h-given-parallel",
        caption: { "zh-HK": "題幹直接資料：平行線 $AB \\parallel CD$", en: "Direct stem data: $AB \\parallel CD$" },
        segments: [
          { a: "A", b: "B", tone: "primary", parallelCount: 1 },
          { a: "C", b: "D", tone: "primary", parallelCount: 1 },
        ],
      },
      "h-given-adc": {
        id: "h-given-adc",
        caption: { "zh-HK": "題幹直接資料：$\\angle ADC = 28^{\\circ}$", en: "Direct stem data: $\\angle ADC = 28^{\\circ}$" },
        segments: [
          { a: "D", b: "A", tone: "primary" },
          { a: "D", b: "C", tone: "primary" },
        ],
        angles: [{ vertex: "D", arm1: "A", arm2: "C", tone: "primary", radius: 42, label: "28°", labelOffset: [4, -4] }],
      },
      "h-given-aeb": {
        id: "h-given-aeb",
        caption: { "zh-HK": "題幹直接資料：$\\angle AEB = 94^{\\circ}$", en: "Direct stem data: $\\angle AEB = 94^{\\circ}$" },
        segments: [
          { a: "E", b: "A", tone: "primary" },
          { a: "E", b: "B", tone: "primary" },
        ],
        angles: [{ vertex: "E", arm1: "A", arm2: "B", tone: "primary", radius: 24, label: "94°", labelOffset: [-6, -2] }],
      },
      "h-t-alt": {
        id: "h-t-alt",
        caption: { "zh-HK": "$AB \\parallel CD$，截線 $AD$：內錯角 $\\angle BAD = \\angle ADC = 28^{\\circ}$", en: "Alternate angles ($AB \\parallel CD$): $\\angle BAD = 28^{\\circ}$" },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "C", b: "D", tone: "secondary", parallelCount: 1 },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", doubleArc: true, radius: 42, label: "28°", labelOffset: [4, -4] },
          { vertex: "A", arm1: "B", arm2: "D", tone: "derived", doubleArc: true, radius: 42, label: "28°", labelOffset: [-6, -4] },
        ],
      },
      "h-t-tri-abe": {
        id: "h-t-tri-abe",
        caption: { "zh-HK": "在 $\\triangle ABE$ 中：$180^{\\circ} - 94^{\\circ} - 28^{\\circ} = 58^{\\circ}$", en: "In $\\triangle ABE$: $\\angle ABC = 58^{\\circ}$" },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "A", arm2: "B", tone: "secondary", radius: 24, label: "94°", labelOffset: [-6, -2] },
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 42, label: "28°", labelOffset: [-6, -4] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 28, label: "58°", labelOffset: [0, 4] },
        ],
      },
      "h-t-isos-abc": {
        id: "h-t-isos-abc",
        caption: { "zh-HK": "等腰 $\\triangle ABC$（$AB = BC$，頂角 $58^{\\circ}$）：底角 $\\angle BAC = 61^{\\circ}$", en: "Isosceles $\\triangle ABC$ (apex $58^{\\circ}$): base angle $61^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        segments: [
          { a: "A", b: "B", tone: "derived", tickCount: 1 },
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "58°", labelOffset: [0, 4] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 86, label: "61°", labelOffset: [12, -8] },
        ],
      },
      "h-b-21q18-l0": {
        id: "h-b-21q18-l0",
        caption: { "zh-HK": "在頂點 $A$ 劈角：所求 $\\angle CAD = \\angle BAC - \\angle BAD$", en: "Split at $A$: $\\angle CAD = \\angle BAC - \\angle BAD$" },
        segments: [
          { a: "A", b: "B", tone: "secondary" },
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "C", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 42, label: "?", labelOffset: [8, 4] },
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 42, label: "∠BAD", labelOffset: [-8, -6] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 86, label: "∠BAC", labelOffset: [12, -8] },
        ],
      },
      "h-b-21q18-l2b": {
        id: "h-b-21q18-l2b",
        caption: { "zh-HK": "$\\triangle ABE$ 算出 $58^{\\circ}$，等腰 $\\triangle ABC$ 得 $61^{\\circ}$，相減得 $33^{\\circ}$", en: "$58^{\\circ} \\to 61^{\\circ} \\to 33^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", dashed: true }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "58°", labelOffset: [0, 4] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 86, label: "61°", labelOffset: [12, -8] },
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 42, label: "33°", labelOffset: [8, 4] },
        ],
      },
      "h-fwd-21q18-1": {
        id: "h-fwd-21q18-1",
        caption: { "zh-HK": "$AB \\parallel CD$ 內錯角：$\\angle BAD = 28^{\\circ}$", en: "Alternate angles: $\\angle BAD = 28^{\\circ}$" },
        segments: [
          { a: "A", b: "B", tone: "derived", parallelCount: 1 },
          { a: "C", b: "D", tone: "secondary", parallelCount: 1 },
          { a: "A", b: "D", tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "secondary", radius: 42, label: "28°", labelOffset: [4, -4] },
          { vertex: "A", arm1: "B", arm2: "D", tone: "derived", radius: 42, label: "28°", labelOffset: [-6, -4] },
        ],
      },
      "h-fwd-21q18-2": {
        id: "h-fwd-21q18-2",
        caption: { "zh-HK": "$\\triangle ABE$ 內角和：$\\angle ABC = 58^{\\circ}$", en: "In $\\triangle ABE$: $\\angle ABC = 58^{\\circ}$" },
        polygons: [{ points: ["A", "B", "E"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "A", arm2: "B", tone: "secondary", radius: 24, label: "94°", labelOffset: [-6, -2] },
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 42, label: "28°", labelOffset: [-6, -4] },
          { vertex: "B", arm1: "A", arm2: "C", tone: "derived", radius: 28, label: "58°", labelOffset: [0, 4] },
        ],
      },
      "h-fwd-21q18-3": {
        id: "h-fwd-21q18-3",
        caption: { "zh-HK": "等腰 $\\triangle ABC$ 底角：$\\angle BAC = 61^{\\circ}$", en: "Isosceles $\\triangle ABC$: $\\angle BAC = 61^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "derived" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "secondary", radius: 28, label: "58°", labelOffset: [0, 4] },
          { vertex: "A", arm1: "B", arm2: "C", tone: "derived", radius: 86, label: "61°", labelOffset: [12, -8] },
        ],
      },
      "h-fwd-21q18-4": {
        id: "h-fwd-21q18-4",
        caption: { "zh-HK": "$\\angle CAD = 61^{\\circ} - 28^{\\circ} = 33^{\\circ}$", en: "$61^{\\circ} - 28^{\\circ} = 33^{\\circ}$" },
        segments: [
          { a: "A", b: "C", tone: "target" },
          { a: "A", b: "D", tone: "target" },
        ],
        angles: [
          { vertex: "A", arm1: "B", arm2: "C", tone: "secondary", radius: 86, label: "61°", labelOffset: [12, -8] },
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 42, label: "28°", labelOffset: [-6, -4] },
          { vertex: "A", arm1: "C", arm2: "D", tone: "target", radius: 42, label: "33°", labelOffset: [8, 4] },
        ],
      },
    },
  },
];
