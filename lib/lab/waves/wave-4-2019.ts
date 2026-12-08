import type { LabPrototype } from "../types";

export const WAVE_4_2019: LabPrototype[] = [
  {
    id: "dse-2019-p2-q39",
    questionId: "dse-2019-p2-q39",
    wave: 4,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 4 · 切線交錯弓形與同弧併角（Section B）",
      en: "Wave 4 · Tangent Alternate Segment & Same-Arc Angle Merge (Section B)",
    },
    title: {
      "zh-HK": "2019 P2 Q39 · 零輔助線四步秒解：同弓形搬 $22^{\\circ}$ 併成 $60^{\\circ}$，再切線搬進 $\\triangle ABD$",
      en: "2019 P2 Q39 · Zero Aux Lines: Merge 22° + 38° = 60° at A, then Alternate Segment into ΔABD",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 同弓形內的圓周角與交錯弓形的圓周角",
      en: "cp-11 Basic Properties of Circles · Same-Segment & Alternate-Segment Angles",
    },
    summary: {
      "zh-HK":
        "這道 Section B 圓與切線題甚至不需要加任何輔助線！先盯緊小弧 $\\overset{\\frown}{DE}$，由「同弓形內的圓周角」把左側 $\\angle DCE = 22^{\\circ}$ 直接搬到右側 $\\angle DAE = 22^{\\circ}$；立即與相鄰切線角 $\\angle EAT = 38^{\\circ}$ 合併成大切線角 $\\angle DAT = 60^{\\circ}$。最後看切線 $TA$ 與弦 $AD$，用「交錯弓形的圓周角」把 $60^{\\circ}$ 搬到 $\\angle ABD$，於 $\\triangle ABD$ 內角和解出 $\\angle ADB = 56^{\\circ}$。",
      en: "No auxiliary chords needed! On minor arc $\\overset{\\frown}{DE}$, angles in the same segment carry $\\angle DCE = 22^{\\circ}$ across to $\\angle DAE = 22^{\\circ}$. Merging adjacent angles at $A$ gives $\\angle DAT = 22^{\\circ} + 38^{\\circ} = 60^{\\circ}$. Finally, tangent $TA$ with chord $AD$ transfers $60^{\\circ}$ onto $\\angle ABD$ by angle in the alternate segment, so in $\\triangle ABD$, $\\angle ADB = 180^{\\circ} - 64^{\\circ} - 60^{\\circ} = 56^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$TA$ 是圓 $ABCDE$ 在點 $A$ 的切線", en: "$TA$ is the tangent to the circle $ABCDE$ at the point $A$" },
        translationId: "t-tan-ta",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle BAD = 64^{\\circ}$、$\\angle EAT = 38^{\\circ}$", en: "$\\angle BAD = 64^{\\circ}$, $\\angle EAT = 38^{\\circ}$" },
        translationId: "t-merge-dat",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$\\angle DCE = 22^{\\circ}$", en: "$\\angle DCE = 22^{\\circ}$" },
        translationId: "t-same-arc-de",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle ADB =$", en: "$\\angle ADB =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q39-19-bad",
        kind: "angle",
        kindLabel: { "zh-HK": "圓內角", en: "Inscribed angle" },
        stemFact: { "zh-HK": "$\\angle BAD = 64^{\\circ}$", en: "$\\angle BAD = 64^{\\circ}$" },
        markNote: {
          "zh-HK": "在右下頂點 $A$ 左側標出藍色角扇與 $64^{\\circ}$",
          en: "Mark blue angle wedge and $64^{\\circ}$ inside $\\triangle ABD$ at $A$",
        },
        highlightId: "h-given-bad",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "D", tone: "primary", radius: 30, label: "64°", labelOffset: [-6, 2] },
          ],
        },
      },
      {
        id: "dm-q39-19-eat",
        kind: "angle",
        kindLabel: { "zh-HK": "切線夾角", en: "Tangent angle" },
        stemFact: { "zh-HK": "$\\angle EAT = 38^{\\circ}$", en: "$\\angle EAT = 38^{\\circ}$" },
        markNote: {
          "zh-HK": "在切點 $A$ 右上方標出藍色角扇與 $38^{\\circ}$",
          en: "Mark blue angle wedge and $38^{\\circ}$ between chord $AE$ and tangent $AT$",
        },
        highlightId: "h-given-eat",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "E", arm2: "T", tone: "primary", radius: 34, label: "38°", labelOffset: [8, -4] },
          ],
        },
      },
      {
        id: "dm-q39-19-dce",
        kind: "angle",
        kindLabel: { "zh-HK": "圓周角", en: "Inscribed angle" },
        stemFact: { "zh-HK": "$\\angle DCE = 22^{\\circ}$", en: "$\\angle DCE = 22^{\\circ}$" },
        markNote: {
          "zh-HK": "在最左側頂點 $C$ 標出藍色角扇與 $22^{\\circ}$",
          en: "Mark blue angle wedge and $22^{\\circ}$ at leftmost vertex $C$",
        },
        highlightId: "h-given-dce",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 34, label: "22°", labelOffset: [8, 0] },
          ],
        },
      },
      {
        id: "dm-q39-19-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ADB$", en: "Find $\\angle ADB$" },
        markNote: {
          "zh-HK": "在頂部頂點 $D$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at top vertex $D$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "A", arm2: "B", tone: "target", radius: 32, label: "?", labelOffset: [4, 6] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-same-arc-de",
        cue: {
          "zh-HK": "$\\angle DCE = 22^{\\circ}$ 與點 $A$ 共對右上劣弧 $\\overset{\\frown}{DE}$",
          en: "$\\angle DCE = 22^{\\circ}$ and $\\angle DAE$ stand on minor arc $DE$",
        },
        translation: {
          "zh-HK": "左邊孤零零的 $\\angle DCE = 22^{\\circ}$ 看似遠離切線，但往右一看——它的兩條臂 $CD, CE$ 正好落在弧端 $D, E$ 上！由「同弓形內的圓周角」把它無痛搬到切點旁的 $\\angle DAE = 22^{\\circ}$！",
          en: "Far on the left, $\\angle DCE = 22^{\\circ}$ stands on minor arc $\\overset{\\frown}{DE}$—so by angles in the same segment it moves straight next to the tangent as $\\angle DAE = 22^{\\circ}$!",
        },
        figureAction: {
          "zh-HK": "沿弧 $\\overset{\\frown}{DE}$ 把 $22^{\\circ}$ 從頂點 $C$ 搬到頂點 $A$ 的 $\\angle DAE$",
          en: "Transfer $22^{\\circ}$ across arc $DE$ from $C$ to $\\angle DAE$",
        },
        highlightId: "h-t-same-arc-de",
        reasonChips: [
          {
            id: "rc-19q39-t1",
            label: { "zh-HK": "同弓形內的圓周角 (∠DAE = 22°)", en: "∠s in the same segment (22°)" },
            highlightId: "h-t-same-arc-de",
          },
        ],
      },
      {
        id: "t-merge-dat",
        cue: {
          "zh-HK": "頂點 $A$ 上方兩鄰角 $\\angle DAE = 22^{\\circ}$ 與 $\\angle EAT = 38^{\\circ}$",
          en: "Adjacent angles $\\angle DAE = 22^{\\circ}$ and $\\angle EAT = 38^{\\circ}$ at $A$",
        },
        translation: {
          "zh-HK": "兩隻相鄰的小角在切點 $A$ 拼成完整的大切線弦夾角 $\\angle DAT = \\angle DAE + \\angle EAT$——這正正就是切線 $AT$ 與弦 $AD$ 夾出的角！",
          en: "Combining the two adjacent slices at $A$ creates the full tangent-chord angle $\\angle DAT = \\angle DAE + \\angle EAT$ between tangent $AT$ and chord $AD$!",
        },
        figureAction: {
          "zh-HK": "把 $\\angle DAE$ 與 $\\angle EAT$ 合併為外層大弧 $\\angle DAT$",
          en: "Combine $\\angle DAE$ and $\\angle EAT$ into outer arc $\\angle DAT$",
        },
        highlightId: "h-t-merge-dat",
        reasonChips: [
          {
            id: "rc-19q39-t2",
            label: { "zh-HK": "在頂點 A 合併夾角 (∠DAT = ∠DAE + ∠EAT)", en: "Merge at A (∠DAT)" },
            highlightId: "h-t-merge-dat",
          },
        ],
      },
      {
        id: "t-tan-ta",
        cue: {
          "zh-HK": "切線 $TA$ 與弦 $AD$ 夾出 $\\angle DAT$",
          en: "Tangent $TA$ and chord $AD$ form $\\angle DAT$",
        },
        translation: {
          "zh-HK": "大功告成！由「交錯弓形的圓周角」，弦 $AD$ 對面圓周上的 $\\angle ABD$ 立刻等於 $\\angle DAT$！此時目標所在 $\\triangle ABD$ 已有已知角 $\\angle BAD = 64^{\\circ}$ 與剛搬來的 $\\angle ABD$，直接用三角形內角和即可求解！",
          en: "Angle in the alternate segment carries $\\angle DAT$ straight onto $\\angle ABD$, giving both $\\angle BAD = 64^{\\circ}$ and $\\angle ABD$ inside target $\\triangle ABD$!",
        },
        figureAction: {
          "zh-HK": "把 $\\angle DAT$ 搬進 $\\triangle ABD$ 的頂點 $B$，最後用內角和求 $\\angle ADB$",
          en: "Carry $\\angle DAT$ onto $\\angle ABD$, then use angle sum of $\\triangle ABD$",
        },
        highlightId: "h-t-tan-ta",
        reasonChips: [
          {
            id: "rc-19q39-t3",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ABD = ∠DAT)", en: "∠ in alt. segment (∠ABD = ∠DAT)" },
            highlightId: "h-t-tan-ta",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "19q39-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：鎖定 $\\triangle ABD$（已知 $\\angle BAD = 64^{\\circ}$），只缺 $\\angle ABD$",
          en: "Goal: isolate $\\triangle ABD$ (has $64^{\\circ}$); only need $\\angle ABD$",
        },
        questionPrompt: {
          "zh-HK": "目標 $\\angle ADB$ 已經乖乖躺在完整的 $\\triangle ABD$ 裡，且右下角已有 $64^{\\circ}$。還缺哪一隻角就能直接用三角形內角和？",
          en: "Target $\\angle ADB$ already sits in $\\triangle ABD$ with $\\angle BAD = 64^{\\circ}$. Which single angle completes the triangle?",
        },
        move: {
          "zh-HK": "只缺 $\\angle ABD$！而 $\\angle ABD$ 正對著弦 $AD$，立刻檢查切線 $TA$ 與弦 $AD$ 夾出的角！",
          en: "We only need $\\angle ABD$! Since it subtends chord $AD$, look directly at tangent $TA$ and chord $AD$!",
        },
        needsLabel: {
          "zh-HK": "把目標轉化為求切線弦夾角 $\\angle DAT$",
          en: "Convert $\\angle ABD$ to tangent-chord angle $\\angle DAT$",
        },
        reasoning: {
          from: { "zh-HK": "△ABD 內已知 ∠BAD = 64° 與待求 ∠ABD", en: "Given ∠BAD = 64° & needed ∠ABD in △ABD" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "Angle sum of △ABD (∠ sum of △)" },
          to: { "zh-HK": "目標角 ∠ADB", en: "Target angle ∠ADB" },
        },
        highlightId: "h-b-19q39-l0",
        reasonChips: [
          {
            id: "rc-19q39-l0",
            label: { "zh-HK": "鎖定 △ABD，目標轉求 ∠ABD", en: "Isolate △ABD → need ∠ABD" },
            highlightId: "h-b-19q39-l0",
          },
        ],
      },
      {
        id: "19q39-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "切線轉化：$\\angle ABD = \\angle DAT = \\angle DAE + \\angle EAT$",
          en: "Alternate segment: $\\angle ABD = \\angle DAT = \\angle DAE + \\angle EAT$",
        },
        questionPrompt: {
          "zh-HK": "切線 $TA$ 與弦 $AD$ 夾出的 $\\angle DAT$ 與 $\\angle ABD$ 有什麼關係？而 $\\angle DAT$ 被射線 $AE$ 分成兩部分（已知 $\\angle EAT = 38^{\\circ}$），我們還缺哪一隻小角？",
          en: "How does tangent $TA$ link $\\angle ABD$ to $\\angle DAT$? Since ray $AE$ splits $\\angle DAT$ with given $\\angle EAT = 38^{\\circ}$, which small angle at $A$ is still needed?",
        },
        move: {
          "zh-HK": "由「交錯弓形的圓周角」直接得出 $\\angle ABD = \\angle DAT$；在頂點 $A$ 處 $\\angle DAT = \\angle DAE + \\angle EAT$（已有 $\\angle EAT = 38^{\\circ}$），故只須求出小角 $\\angle DAE$！",
          en: "By angle in the alternate segment, $\\angle ABD = \\angle DAT$; at vertex $A$, $\\angle DAT = \\angle DAE + \\angle EAT$ (with $\\angle EAT = 38^{\\circ}$ given), so we only need $\\angle DAE$!",
        },
        needsLabel: {
          "zh-HK": "只需找出切點 $A$ 上方的小角 $\\angle DAE$",
          en: "Just need the small inscribed angle $\\angle DAE$ at $A$",
        },
        reasoning: {
          from: { "zh-HK": "切線 TA、弦 AD、∠DAE 與 ∠EAT = 38°", en: "Tangent TA, chord AD, ∠DAE & ∠EAT = 38°" },
          theorem: { "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment) + 相鄰角合併", en: "∠ in alt. segment + adjacent angle sum" },
          to: { "zh-HK": "∠ABD = ∠DAT = ∠DAE + ∠EAT", en: "∠ABD = ∠DAT = ∠DAE + ∠EAT" },
        },
        highlightId: "h-t-tan-ta",
        reasonChips: [
          {
            id: "rc-19q39-l1",
            label: { "zh-HK": "交錯弓形的圓周角 → 轉求 ∠DAE", en: "∠ in alt. segment → need ∠DAE" },
            highlightId: "h-t-tan-ta",
          },
        ],
        proofReasons: [{ id: "alt-segment", zh: "交錯弓形的圓周角", en: "∠ in alt. segment" }],
      },
      {
        id: "19q39-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "接通已知：同弧 $\\overset{\\frown}{DE}$ 得 $\\angle DAE = \\angle DCE = 22^{\\circ}$，打通全鏈",
          en: "Connected: arc $DE$ gives $\\angle DAE = \\angle DCE = 22^{\\circ}$, completing the chain",
        },
        questionPrompt: {
          "zh-HK": "拿到 $\\angle DAE = \\angle DCE = 22^{\\circ}$ 後，怎樣一步步把 $22^{\\circ}$、$38^{\\circ}$ 與 $64^{\\circ}$ 串成求 $\\angle ADB$ 的路線？",
          en: "Once $\\angle DAE = \\angle DCE = 22^{\\circ}$, how do $22^{\\circ}$, $38^{\\circ}$, and $64^{\\circ}$ chain together to find $\\angle ADB$?",
        },
        move: {
          "zh-HK": "由「同弓形內的圓周角」得 $\\angle DAE = 22^{\\circ}$，與 $\\angle EAT = 38^{\\circ}$ 合併得 $\\angle DAT$，搬到 $\\angle ABD$，最後於 $\\triangle ABD$ 扣去 $\\angle BAD = 64^{\\circ}$ 即解出 $\\angle ADB$！",
          en: "Same-segment angle gives $\\angle DAE = 22^{\\circ}$; add $\\angle EAT = 38^{\\circ}$ for $\\angle DAT = \\angle ABD$, then subtract from $180^{\\circ}$ with $\\angle BAD = 64^{\\circ}$ in $\\triangle ABD$!",
        },
        reasoning: {
          from: { "zh-HK": "同對劣弧 DE 的圓周角 ∠DCE = 22°", en: "Inscribed ∠DCE = 22° on minor arc DE" },
          theorem: { "zh-HK": "同弓形內的圓周角 (∠s in the same segment)", en: "Angles in the same segment (∠s in the same segment)" },
          to: { "zh-HK": "∠DAE = ∠DCE = 22°", en: "∠DAE = ∠DCE = 22°" },
        },
        highlightId: "h-t-same-arc-de",
        reasonChips: [
          {
            id: "rc-19q39-l2",
            label: { "zh-HK": "同弓形內的圓周角 (∠DAE = ∠DCE)", en: "∠s in the same segment (∠DAE)" },
            highlightId: "h-t-same-arc-de",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由同弓形內的圓周角搬出 $\\angle DAE = 22^{\\circ}$", en: "Find $\\angle DAE = 22^{\\circ}$ via angles in the same segment" },
        latex: "\\angle DAE = \\angle DCE = 22^{\\circ} \\quad (\\text{同弓形內的圓周角})",
        explanation: {
          "zh-HK": "$\\angle DAE$ 與已知 $\\angle DCE$ 同對著右上劣弧 $\\overset{\\frown}{DE}$，故 $\\angle DAE = 22^{\\circ}$。",
          en: "Both $\\angle DAE$ and $\\angle DCE$ stand on minor arc $\\overset{\\frown}{DE}$, so $\\angle DAE = 22^{\\circ}$.",
        },
        highlightId: "h-fwd-19q39-1",
        reasonChips: [
          {
            id: "rc-19q39-f1",
            label: { "zh-HK": "同弓形內的圓周角 (∠DAE = 22°)", en: "∠s in the same segment (22°)" },
            highlightId: "h-fwd-19q39-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "D", arm2: "E", tone: "derived", radius: 48, label: "22°", labelOffset: [-6, -12] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在切點 $A$ 合併出 $\\angle DAT = 60^{\\circ}$", en: "Combine adjacent angles at $A$ to get $\\angle DAT = 60^{\\circ}$" },
        latex: "\\angle DAT = \\angle DAE + \\angle EAT = 22^{\\circ} + 38^{\\circ} = 60^{\\circ}",
        explanation: {
          "zh-HK": "把切點 $A$ 處相鄰的 $22^{\\circ}$ 與 $38^{\\circ}$ 合併，得出切線 $TA$ 與弦 $AD$ 之間的完整夾角 $\\angle DAT = 60^{\\circ}$。",
          en: "Adding adjacent angles at $A$ gives the tangent-chord angle $\\angle DAT = 22^{\\circ} + 38^{\\circ} = 60^{\\circ}$.",
        },
        highlightId: "h-fwd-19q39-2",
        calloutOffset: [45, 2],
        reasonChips: [
          {
            id: "rc-19q39-f2",
            label: { "zh-HK": "相鄰兩角合併 (∠DAT = 60°)", en: "Merge at A (60°)" },
            highlightId: "h-fwd-19q39-2",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "D", arm2: "T", tone: "derived", radius: 74, label: "60°", labelOffset: [8, -16] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由交錯弓形的圓周角搬出 $\\angle ABD = 60^{\\circ}$", en: "Transfer $\\angle ABD = \\angle DAT = 60^{\\circ}$" },
        latex: "\\angle ABD = \\angle DAT = 60^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "因為 $TA$ 是圓在 $A$ 的切線，弦 $AD$ 所對的圓周角 $\\angle ABD$ 等於切線與弦的夾角 $\\angle DAT = 60^{\\circ}$。",
          en: "Since $TA$ is tangent at $A$, angle in the alternate segment gives $\\angle ABD = \\angle DAT = 60^{\\circ}$.",
        },
        highlightId: "h-fwd-19q39-3",
        calloutOffset: [-122, -71],
        reasonChips: [
          {
            id: "rc-19q39-f3",
            label: { "zh-HK": "交錯弓形的圓周角 (∠ABD = 60°)", en: "∠ in alt. segment (60°)" },
            highlightId: "h-fwd-19q39-3",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 30, label: "60°", labelOffset: [4, -4] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle ABD$ 內角和解出 $\\angle ADB = 56^{\\circ}$", en: "Conclude $\\angle ADB = 56^{\\circ}$ in $\\triangle ABD$" },
        latex: "\\angle ADB = 180^{\\circ} - 64^{\\circ} - 60^{\\circ} = 56^{\\circ} \\quad (\\triangle \\text{內角和，選 B})",
        explanation: {
          "zh-HK": "最後在 $\\triangle ABD$ 中減去已知 $\\angle BAD = 64^{\\circ}$ 與求得的 $\\angle ABD = 60^{\\circ}$，得出 $\\angle ADB = 56^{\\circ}$（選 B）。",
          en: "In $\\triangle ABD$, $\\angle ADB = 180^{\\circ} - 64^{\\circ} - 60^{\\circ} = 56^{\\circ}$ by angle sum of triangle (Option B).",
        },
        highlightId: "h-fwd-19q39-4",
        calloutOffset: [-15, -20],
        reasonChips: [
          {
            id: "rc-19q39-f4",
            label: { "zh-HK": "三角形內角和得 56°", en: "∠ sum of △ → 56°" },
            highlightId: "h-fwd-19q39-4",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "B", tone: "target", radius: 32, label: "56°", labelOffset: [4, 6] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "切線在頂點 $A$ 旁出現多條射線時，先別急著連輔助線——先問「有沒有其他圓周角可以搬來和切線角拼成大夾角」？併好 $\\angle DAT$ 一次搬過去就破案！",
      en: "Before drawing auxiliary lines at a tangent point, check whether a same-segment angle can slide next to the tangent slice to form one clean tangent-chord angle!",
    },
    commonTrap: {
      "zh-HK": "求出 $\\angle ABD = \\angle DAT = 60^{\\circ}$ 就直接誤選 C，或者把 $\\angle DCE = 22^{\\circ}$ 減錯／忘記搬到 $\\angle DAE$ 而誤算 $180^{\\circ} - 64^{\\circ} - 38^{\\circ}$ 附近數值。",
      en: "Stopping at $\\angle ABD = 60^{\\circ}$ picks Option C, while forgetting to add $\\angle DAE = 22^{\\circ}$ misses the real tangent-chord angle $\\angle DAT$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "減法失誤或錯把某角多加 $4^{\\circ}$ 得 $52^{\\circ}$。", en: "Arithmetic slip near $56^{\\circ}$ ($52^{\\circ}$)." },
        check: { "zh-HK": "$64^{\\circ} + 60^{\\circ} + 56^{\\circ} = 180^{\\circ}$，精確答案為 $56^{\\circ}$。", en: "$64 + 60 + 56 = 180^{\\circ}$, so $56^{\\circ}$ is exact." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$56^{\\circ}$。", en: "Correct: $56^{\\circ}$." },
        check: { "zh-HK": "驗算：$\\angle DAE = 22^{\\circ} \\implies \\angle DAT = \\angle ABD = 60^{\\circ}$，$180^{\\circ} - 64^{\\circ} - 60^{\\circ} = 56^{\\circ}$。", en: "$22 + 38 = 60 = \\angle ABD$, $180 - 64 - 60 = 56^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "停在第 3 步求出的 $\\angle ABD = \\angle DAT = 60^{\\circ}$ 忘了做最後一步內角和。", en: "Stopped at $\\angle ABD = 60^{\\circ}$." },
        check: { "zh-HK": "題目求的是頂部的 $\\angle ADB$，不是底部的 $\\angle ABD$。", en: "Question asks for $\\angle ADB = 56^{\\circ}$, not $\\angle ABD = 60^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "將 $22^{\\circ}$ 與 $38^{\\circ}$ 搞混方向（誤取相減或錯加角）而算出 $68^{\\circ}$。", en: "Confused angle combination ($68^{\\circ}$)." },
        check: { "zh-HK": "$AE$ 位於 $AD$ 與 $AT$ 之間，故 $\\angle DAT$ 是相加 $22^{\\circ} + 38^{\\circ} = 60^{\\circ}$，對應 $\\angle ADB = 56^{\\circ}$。", en: "Ray $AE$ lies between $AD$ and $AT$, so $\\angle DAT = 60^{\\circ}$ and $\\angle ADB = 56^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ADB$", en: "Target: $\\angle ADB$" },
        angles: [{ vertex: "D", arm1: "A", arm2: "B", tone: "target", radius: 32, label: "?", labelOffset: [4, 6] }],
      },
      "h-given-bad": {
        id: "h-given-bad",
        caption: { "zh-HK": "題幹直接資料：$\\angle BAD = 64^{\\circ}$", en: "Direct stem data: $\\angle BAD = 64^{\\circ}$" },
        angles: [{ vertex: "A", arm1: "B", arm2: "D", tone: "primary", radius: 30, label: "64°", labelOffset: [-6, 2] }],
      },
      "h-given-eat": {
        id: "h-given-eat",
        caption: { "zh-HK": "題幹直接資料：$\\angle EAT = 38^{\\circ}$", en: "Direct stem data: $\\angle EAT = 38^{\\circ}$" },
        angles: [{ vertex: "A", arm1: "E", arm2: "T", tone: "primary", radius: 34, label: "38°", labelOffset: [8, -4] }],
      },
      "h-given-dce": {
        id: "h-given-dce",
        caption: { "zh-HK": "題幹直接資料：$\\angle DCE = 22^{\\circ}$", en: "Direct stem data: $\\angle DCE = 22^{\\circ}$" },
        angles: [{ vertex: "C", arm1: "D", arm2: "E", tone: "primary", radius: 34, label: "22°", labelOffset: [8, 0] }],
      },
      "h-t-same-arc-de": {
        id: "h-t-same-arc-de",
        caption: { "zh-HK": "同對劣弧 $\\overset{\\frown}{DE}$：同弓形內的圓周角得 $\\angle DAE = 22^{\\circ}$", en: "Same minor arc $DE$: $\\angle DAE = \\angle DCE = 22^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "D", to: "E", tone: "secondary" }],
        angles: [
          { vertex: "C", arm1: "D", arm2: "E", tone: "secondary", radius: 34, label: "22°", labelOffset: [8, 0] },
          { vertex: "A", arm1: "D", arm2: "E", tone: "derived", radius: 48, label: "22°", labelOffset: [-6, -12] },
        ],
      },
      "h-t-merge-dat": {
        id: "h-t-merge-dat",
        caption: { "zh-HK": "在頂點 $A$ 合併：$\\angle DAT = 22^{\\circ} + 38^{\\circ} = 60^{\\circ}$", en: "Merge at $A$: $\\angle DAT = 22^{\\circ} + 38^{\\circ} = 60^{\\circ}$" },
        segments: [
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "T", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "secondary", radius: 48, label: "22°", labelOffset: [-6, -12] },
          { vertex: "A", arm1: "E", arm2: "T", tone: "secondary", radius: 34, label: "38°", labelOffset: [8, -4] },
          { vertex: "A", arm1: "D", arm2: "T", tone: "derived", radius: 74, label: "60°", labelOffset: [8, -16] },
        ],
      },
      "h-t-tan-ta": {
        id: "h-t-tan-ta",
        caption: { "zh-HK": "切線 $TA$ 與弦 $AD$：交錯弓形的圓周角得 $\\angle ABD = 60^{\\circ}$", en: "Tangent $TA$ & chord $AD$: $\\angle ABD = \\angle DAT = 60^{\\circ}$" },
        segments: [
          { a: "A", b: "D", tone: "secondary" },
          { a: "A", b: "T", tone: "secondary" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "T", tone: "secondary", radius: 74, label: "60°", labelOffset: [8, -16] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 30, label: "60°", labelOffset: [4, -4] },
        ],
      },
      "h-b-19q39-l0": {
        id: "h-b-19q39-l0",
        caption: { "zh-HK": "目標 $\\angle ADB$ 在 $\\triangle ABD$ 內，補齊 $\\angle ABD$ 即破案", en: "Isolate $\\triangle ABD$; finding $\\angle ABD$ finishes the problem" },
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 30, label: "64°", labelOffset: [-6, 2] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "target", radius: 32, label: "?", labelOffset: [4, 6] },
        ],
      },
      "h-fwd-19q39-1": {
        id: "h-fwd-19q39-1",
        caption: { "zh-HK": "同弓形內的圓周角得 $\\angle DAE = 22^{\\circ}$", en: "$\\angle DAE = 22^{\\circ}$ (same segment)" },
        circleArcs: [{ centerId: "O", from: "D", to: "E", tone: "secondary" }],
        segments: [
          { a: "C", b: "D", tone: "secondary" },
          { a: "C", b: "E", tone: "secondary" },
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "E", tone: "derived" },
        ],
        angles: [{ vertex: "A", arm1: "D", arm2: "E", tone: "derived", radius: 48, label: "22°", labelOffset: [-6, -12] }],
      },
      "h-fwd-19q39-2": {
        id: "h-fwd-19q39-2",
        caption: { "zh-HK": "切點 $A$ 合併得 $\\angle DAT = 60^{\\circ}$", en: "$\\angle DAT = 60^{\\circ}$ at $A$" },
        angles: [
          { vertex: "A", arm1: "D", arm2: "E", tone: "secondary", radius: 48, label: "22°", labelOffset: [-6, -12] },
          { vertex: "A", arm1: "D", arm2: "T", tone: "derived", radius: 74, label: "60°", labelOffset: [8, -16] },
        ],
      },
      "h-fwd-19q39-3": {
        id: "h-fwd-19q39-3",
        caption: { "zh-HK": "交錯弓形的圓周角得 $\\angle ABD = 60^{\\circ}$", en: "$\\angle ABD = 60^{\\circ}$ (alt. segment)" },
        angles: [
          { vertex: "A", arm1: "D", arm2: "T", tone: "secondary", radius: 74, label: "60°", labelOffset: [8, -16] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", radius: 30, label: "60°", labelOffset: [4, -4] },
        ],
      },
      "h-fwd-19q39-4": {
        id: "h-fwd-19q39-4",
        caption: { "zh-HK": "$\\triangle ABD$ 內角和解出 $\\angle ADB = 56^{\\circ}$", en: "$\\angle ADB = 56^{\\circ}$ in $\\triangle ABD$" },
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "secondary", radius: 30, label: "64°", labelOffset: [-6, 2] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "secondary", radius: 30, label: "60°", labelOffset: [4, -4] },
          { vertex: "D", arm1: "A", arm2: "B", tone: "target", radius: 32, label: "56°", labelOffset: [4, 6] },
        ],
      },
    },
  },
  {
    id: "dse-2019-p2-q21",
    questionId: "dse-2019-p2-q21",
    wave: 4,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 4 · 半圓等弦去重疊與圓心角（Section A）",
      en: "Wave 4 · Semi-Circle Equal Chords, Arc Subtraction & Centre Angle (Section A)",
    },
    title: {
      "zh-HK": "2019 P2 Q21 · 等弦去重疊弧得左右對稱：圓心角 $66^{\\circ}$ 減半直出 $33^{\\circ}$",
      en: "2019 P2 Q21 · Subtract Shared Arc CD for Equal Centre Angles 66° → Inscribed 33°",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 等弦對等弧、等弧對等圓心角與圓心角兩倍於圓周角",
      en: "cp-11 Basic Properties of Circles · Equal Chords/Arcs & Centre-Circumference Theorem",
    },
    summary: {
      "zh-HK":
        "半圓上由左至右順序為 $A \\to D \\to C \\to B$。由等弦 $AC = BD$（等弦對等弧）得出兩段較長的弧相等：$\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$；同時扣掉中間重疊的公共弧 $\\overset{\\frown}{CD}$，立刻得左右兩弧相等 $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$。因此左右圓心角相等 $\\angle AOD = \\angle BOC$，沿直徑 $AOB$ 鄰角和 $180^{\\circ}$ 算得 $\\angle AOD = 66^{\\circ}$，最後由「圓心角兩倍於圓周角」減半得 $\\angle ABD = 33^{\\circ}$。",
      en: "Along the semicircle from left to right lie $A, D, C, B$. Equal chords $AC = BD$ give $\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$; subtracting the shared middle arc $\\overset{\\frown}{CD}$ leaves $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$, so centre angles $\\angle AOD = \\angle BOC$. Along diameter $AOB$, $\\angle AOD = (180^{\\circ} - 48^{\\circ})/2 = 66^{\\circ}$. Finally, angle at centre is twice angle at circumference: $\\angle ABD = 66^{\\circ}/2 = 33^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$O$ 是", en: "In the figure, $O$ is the centre of the " } },
      {
        text: { "zh-HK": "半圓 $ABCD$ 的圓心", en: "semi-circle $ABCD$" },
        translationId: "t-diameter-aob",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$AC = BD$", en: "$AC = BD$" },
        translationId: "t-equal-chords",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$\\angle COD = 48^{\\circ}$", en: "$\\angle COD = 48^{\\circ}$" },
        translationId: "t-centre-twice",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle ABD =$", en: "$\\angle ABD =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q21-19-chords",
        kind: "equal",
        kindLabel: { "zh-HK": "等弦記號", en: "Equal chords" },
        stemFact: { "zh-HK": "$AC = BD$", en: "$AC = BD$" },
        markNote: {
          "zh-HK": "在兩條交叉弦 $AC$ 與 $BD$ 上加上藍色單短線",
          en: "Mark equal single ticks on chords $AC$ and $BD$",
        },
        highlightId: "h-given-chords",
        persistentOverlay: {
          segments: [
            { a: "A", b: "C", tone: "primary", tickCount: 1, strokeHidden: true, tickPos: 0.35 },
            { a: "B", b: "D", tone: "primary", tickCount: 1, strokeHidden: true, tickPos: 0.35 },
          ],
        },
      },
      {
        id: "dm-q21-19-cod",
        kind: "angle",
        kindLabel: { "zh-HK": "圓心角", en: "Angle at centre" },
        stemFact: { "zh-HK": "$\\angle COD = 48^{\\circ}$", en: "$\\angle COD = 48^{\\circ}$" },
        markNote: {
          "zh-HK": "在圓心 $O$ 上方夾角標出藍色角扇與 $48^{\\circ}$",
          en: "Mark blue angle wedge and $48^{\\circ}$ at centre $O$",
        },
        highlightId: "h-given-cod",
        persistentOverlay: {
          angles: [
            { vertex: "O", arm1: "C", arm2: "D", tone: "primary", radius: 34, label: "48°", labelOffset: [0, -8] },
          ],
        },
      },
      {
        id: "dm-q21-19-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ABD$", en: "Find $\\angle ABD$" },
        markNote: {
          "zh-HK": "在右側頂點 $B$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at rightmost vertex $B$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "D", tone: "target", radius: 44, label: "?", labelOffset: [-10, -2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-equal-chords",
        cue: {
          "zh-HK": "$AC = BD$（兩條等弦重疊在中間弧 $\\overset{\\frown}{CD}$ 上）",
          en: "$AC = BD$ (two equal chords overlapping on arc $\\overset{\\frown}{CD}$)",
        },
        translation: {
          "zh-HK": "經典「等弦去重疊」！由「等弦對等弧」得 $\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$，左右同減中間公共弧 $\\overset{\\frown}{CD}$，馬上得出兩側對稱等弧 $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$！再由「等弧對等圓心角」鎖出 $\\angle AOD = \\angle BOC$！",
          en: "Classic overlapping equal chords! Equal chords give $\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$; subtracting shared arc $\\overset{\\frown}{CD}$ leaves $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$, hence equal centre angles $\\angle AOD = \\angle BOC$!",
        },
        figureAction: {
          "zh-HK": "凸顯兩條相等的對稱弧 $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$ 及對應相等圓心角",
          en: "Highlight equal symmetric arcs $AD = BC$ and equal centre angles",
        },
        highlightId: "h-t-equal-arcs",
        reasonChips: [
          {
            id: "rc-19q21-t1a",
            label: { "zh-HK": "等弦對等弧去重疊 (弧 AD = 弧 BC)", en: "equal chords, equal arcs" },
            highlightId: "h-t-equal-arcs",
          },
          {
            id: "rc-19q21-t1b",
            label: { "zh-HK": "等弧對等圓心角 (∠AOD = ∠BOC)", en: "equal arcs, equal ∠s" },
            highlightId: "h-t-centre-eq",
          },
        ],
      },
      {
        id: "t-diameter-aob",
        cue: {
          "zh-HK": "半圓直徑 $AOB$ 是直線（三隻圓心角合共 $180^{\\circ}$）",
          en: "Diameter $AOB$ is a straight line (three centre angles sum to $180^{\\circ}$)",
        },
        translation: {
          "zh-HK": "半圓的底邊 $AOB$ 是一條平直直徑，中間夾角 $\\angle COD = 48^{\\circ}$，左右兩隻圓心角剛證出相等，由「直線上的鄰角」得 $\\angle AOD + \\angle COD + \\angle BOC = 180^{\\circ}$，可直接平分餘角求得 $\\angle AOD$！",
          en: "Along straight diameter $AOB$, $\\angle AOD + 48^{\\circ} + \\angle BOC = 180^{\\circ}$ with $\\angle AOD = \\angle BOC$ splits the remaining angle equally to give $\\angle AOD$!",
        },
        figureAction: {
          "zh-HK": "沿直徑 $AOB$ 用直線上的鄰角平分餘角，鎖定 $\\angle AOD = \\angle BOC$",
          en: "Use adjacent angles along diameter $AOB$ to split equally into $\\angle AOD = \\angle BOC$",
        },
        highlightId: "h-t-centre-eq",
        reasonChips: [
          {
            id: "rc-19q21-t2",
            label: { "zh-HK": "直線上的鄰角 (平分求 ∠AOD)", en: "adj. ∠s on st. line (find ∠AOD)" },
            highlightId: "h-t-centre-eq",
          },
        ],
      },
      {
        id: "t-centre-twice",
        cue: {
          "zh-HK": "圓心角 $\\angle AOD$ 與所求 $\\angle ABD$ 同對左側劣弧 $\\overset{\\frown}{AD}$",
          en: "Centre angle $\\angle AOD$ and target $\\angle ABD$ share arc $AD$",
        },
        translation: {
          "zh-HK": "最後一眼收尾：圓心角 $\\angle AOD$ 與圓周角 $\\angle ABD$ 站在同一段弧 $\\overset{\\frown}{AD}$ 上，由「圓心角兩倍於圓周角」知 $\\angle ABD = \\frac{1}{2}\\angle AOD$！",
          en: "Both $\\angle AOD$ (centre) and $\\angle ABD$ (circumference) stand on minor arc $\\overset{\\frown}{AD}$, so $\\angle ABD = \\frac{1}{2}\\angle AOD$!",
        },
        figureAction: {
          "zh-HK": "在弧 $\\overset{\\frown}{AD}$ 上對比圓心角 $\\angle AOD$ 與目標圓周角 $\\angle ABD$（二比一）",
          en: "Pair centre angle $\\angle AOD$ with inscribed target $\\angle ABD$ (2 : 1) on arc $AD$",
        },
        highlightId: "h-t-centre-twice",
        reasonChips: [
          {
            id: "rc-19q21-t3",
            label: { "zh-HK": "圓心角兩倍於圓周角 (∠ABD = ½∠AOD)", en: "∠ at centre twice ∠ at circumf." },
            highlightId: "h-t-centre-twice",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "19q21-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把圓周角 $\\angle ABD$ 換成同弧 $\\overset{\\frown}{AD}$ 的圓心角 $\\frac{1}{2}\\angle AOD$",
          en: "Goal: link target $\\angle ABD$ to centre angle $\\angle AOD$ on arc $AD$",
        },
        questionPrompt: {
          "zh-HK": "圖上已經清清楚楚畫了圓心 $O$ 與半徑 $OD$！所求圓周角 $\\angle ABD$ 對著哪一段弧？對應的圓心角是哪一隻？",
          en: "Radius $OD$ is already drawn! Which arc and which centre angle correspond to inscribed $\\angle ABD$?",
        },
        move: {
          "zh-HK": "同對劣弧 $\\overset{\\frown}{AD}$！由「圓心角兩倍於圓周角」知 $\\angle ABD = \\frac{1}{2}\\angle AOD$，只須求圓心角 $\\angle AOD$！",
          en: "Both subtend arc $\\overset{\\frown}{AD}$, so $\\angle ABD = \\frac{1}{2}\\angle AOD$—just find $\\angle AOD$!",
        },
        needsLabel: {
          "zh-HK": "需沿直徑 $AOB$ 求出 $\\angle AOD$",
          en: "Need centre angle $\\angle AOD$ along diameter $AOB$",
        },
        reasoning: {
          from: { "zh-HK": "同對劣弧 AD 的圓心角 ∠AOD", en: "Centre angle ∠AOD on minor arc AD" },
          theorem: { "zh-HK": "圓心角兩倍於圓周角 (∠ at centre twice ∠ at circumf.)", en: "Angle at centre twice angle at circumference" },
          to: { "zh-HK": "目標圓周角 ∠ABD (= ½∠AOD)", en: "Target ∠ABD (= ½∠AOD)" },
        },
        highlightId: "h-t-centre-twice",
        reasonChips: [
          {
            id: "rc-19q21-l0",
            label: { "zh-HK": "圓心角兩倍於圓周角 → 求 ∠AOD", en: "∠ at centre twice → need ∠AOD" },
            highlightId: "h-t-centre-twice",
          },
        ],
      },
      {
        id: "19q21-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "沿直徑 $AOB$ 用直線上的鄰角得 $\\angle AOD + \\angle BOC = 180^{\\circ} - \\angle COD$，故需 $\\angle AOD = \\angle BOC$",
          en: "Along diameter $AOB$, $\\angle AOD + \\angle BOC = 180^{\\circ} - \\angle COD$, so we need $\\angle AOD = \\angle BOC$",
        },
        questionPrompt: {
          "zh-HK": "直徑 $AOB$ 是一條直線，三隻圓心角滿足 $\\angle AOD + \\angle COD + \\angle BOC = 180^{\\circ}$（已知 $\\angle COD = 48^{\\circ}$）。還需要兩側圓心角滿足什麼關係，才能直接平分求出 $\\angle AOD$？",
          en: "Along straight diameter $AOB$, $\\angle AOD + \\angle COD + \\angle BOC = 180^{\\circ}$ (with $\\angle COD = 48^{\\circ}$). What relation between $\\angle AOD$ and $\\angle BOC$ lets us split $180^{\\circ} - \\angle COD$ equally?",
        },
        move: {
          "zh-HK": "由「直線上的鄰角」得 $\\angle AOD + \\angle BOC = 180^{\\circ} - \\angle COD$；只要再證明 $\\angle AOD = \\angle BOC$，就能平分餘角鎖定 $\\angle AOD$！",
          en: "Adjacent angles on straight line $AOB$ give $\\angle AOD + \\angle BOC = 180^{\\circ} - \\angle COD$; proving $\\angle AOD = \\angle BOC$ then determines $\\angle AOD$ directly!",
        },
        needsLabel: {
          "zh-HK": "從題幹等弦 $AC = BD$ 證明 $\\angle AOD = \\angle BOC$",
          en: "Prove $\\angle AOD = \\angle BOC$ from given equal chords $AC = BD$",
        },
        reasoning: {
          from: { "zh-HK": "直徑 AOB、已知 ∠COD = 48° 與待證 ∠AOD = ∠BOC", en: "Diameter AOB, given ∠COD = 48° & needed ∠AOD = ∠BOC" },
          theorem: { "zh-HK": "直線上的鄰角 (adj. ∠s on st. line)", en: "Adjacent angles on a straight line (adj. ∠s on st. line)" },
          to: { "zh-HK": "∠AOD + ∠BOC = 180° − ∠COD", en: "∠AOD + ∠BOC = 180° − ∠COD" },
        },
        highlightId: "h-t-centre-eq",
        reasonChips: [
          {
            id: "rc-19q21-l1",
            label: { "zh-HK": "直線上的鄰角 → 需證 ∠AOD = ∠BOC", en: "adj. ∠s on st. line → need ∠AOD = ∠BOC" },
            highlightId: "h-t-centre-eq",
          },
        ],
      },
      {
        id: "19q21-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "接通已知：由等弦 $AC = BD$ 去公共弧 $\\overset{\\frown}{CD}$ 證出 $\\angle AOD = \\angle BOC$",
          en: "Connected to givens: equal chords $AC = BD$ minus shared arc $\\overset{\\frown}{CD}$ prove $\\angle AOD = \\angle BOC$",
        },
        questionPrompt: {
          "zh-HK": "題幹給了等弦 $AC = BD$，兩段所對弧都在中間重疊於 $\\overset{\\frown}{CD}$。怎樣兩步推出 $\\angle AOD = \\angle BOC$？",
          en: "Given equal chords $AC = BD$ whose arcs overlap on $\\overset{\\frown}{CD}$, how do two circle theorems prove $\\angle AOD = \\angle BOC$?",
        },
        move: {
          "zh-HK": "由「等弦對等弧」得 $\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$，兩邊同減公共弧 $\\overset{\\frown}{CD}$ 得 $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$，再由「等弧對等圓心角」直接得出 $\\angle AOD = \\angle BOC$，整條推理鏈貫通！",
          en: "Equal chords give $\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$; subtracting shared arc $\\overset{\\frown}{CD}$ leaves $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$, so equal arcs give equal centre angles $\\angle AOD = \\angle BOC$, closing the chain!",
        },
        reasoning: {
          from: { "zh-HK": "已知等弦 AC = BD 與公共弧 CD", en: "Given equal chords AC = BD & shared arc CD" },
          theorem: { "zh-HK": "等弦對等弧 (equal chords, equal arcs) + 等弧對等圓心角 (equal arcs, equal ∠s)", en: "equal chords, equal arcs + equal arcs, equal ∠s" },
          to: { "zh-HK": "弧 AD = 弧 BC ⇒ ∠AOD = ∠BOC", en: "Arc AD = Arc BC ⇒ ∠AOD = ∠BOC" },
        },
        highlightId: "h-t-equal-arcs",
        reasonChips: [
          {
            id: "rc-19q21-l2",
            label: { "zh-HK": "等弦對等弧 + 等弧對等圓心角", en: "Equal chords → equal arcs → equal centre ∠s" },
            highlightId: "h-t-equal-arcs",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由等弦對等弧扣去公共弧，得 $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$", en: "Subtract shared arc $CD$ from equal arcs $\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$" },
        latex: [
          "\\because AC = BD,\\quad \\therefore \\overset{\\frown}{ADC} = \\overset{\\frown}{BCD} \\quad (\\text{等弦對等弧})",
          "\\overset{\\frown}{ADC} - \\overset{\\frown}{CD} = \\overset{\\frown}{BCD} - \\overset{\\frown}{CD} \\implies \\overset{\\frown}{AD} = \\overset{\\frown}{BC}",
        ],
        explanation: {
          "zh-HK": "等弦對應等弧：$\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$，兩邊同時減去中間重疊的公共弧 $\\overset{\\frown}{CD}$，得左右兩端 $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$。",
          en: "Equal chords $AC = BD$ give $\\overset{\\frown}{ADC} = \\overset{\\frown}{BCD}$; subtracting shared arc $\\overset{\\frown}{CD}$ leaves $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$.",
        },
        highlightId: "h-fwd-19q21-1",
        reasonChips: [
          {
            id: "rc-19q21-f1",
            label: { "zh-HK": "等弦對等弧 → 弧 AD = 弧 BC", en: "equal chords, equal arcs" },
            highlightId: "h-fwd-19q21-1",
            derivedOverlay: {
              circleArcs: [
                { centerId: "O", from: "A", to: "D", tone: "derived" },
                { centerId: "O", from: "C", to: "B", tone: "derived" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由等弧對等圓心角，得 $\\angle AOD = \\angle BOC$", en: "Deduce $\\angle AOD = \\angle BOC$ from equal arcs" },
        latex: "\\angle AOD = \\angle BOC \\quad (\\text{等弧對等圓心角})",
        explanation: {
          "zh-HK": "左右兩弧 $\\overset{\\frown}{AD}$ 與 $\\overset{\\frown}{BC}$ 相等，故所對的圓心角也必相等：$\\angle AOD = \\angle BOC$。",
          en: "Since $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$, their subtended angles at the centre are equal: $\\angle AOD = \\angle BOC$.",
        },
        highlightId: "h-fwd-19q21-2",
        reasonChips: [
          {
            id: "rc-19q21-f2",
            label: { "zh-HK": "等弧對等圓心角 (∠AOD = ∠BOC)", en: "equal arcs, equal ∠s" },
            highlightId: "h-fwd-19q21-2",
            derivedOverlay: {
              angles: [
                { vertex: "O", arm1: "A", arm2: "D", tone: "derived", doubleArc: true, radius: 30, label: "66°", labelOffset: [-10, -4] },
                { vertex: "O", arm1: "B", arm2: "C", tone: "derived", doubleArc: true, radius: 30, label: "66°", labelOffset: [10, -4] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "沿直徑 $AOB$ 用直線上的鄰角求 $\\angle AOD = 66^{\\circ}$", en: "Compute $\\angle AOD = 66^{\\circ}$ along straight diameter $AOB$" },
        latex: [
          "\\angle AOD + 48^{\\circ} + \\angle BOC = 180^{\\circ} \\quad (\\text{直線上的鄰角})",
          "2\\angle AOD = 132^{\\circ} \\implies \\angle AOD = 66^{\\circ}",
        ],
        explanation: {
          "zh-HK": "$AOB$ 是半圓直徑（直線），把 $180^{\\circ}$ 減去中間 $48^{\\circ}$ 再平分，立即得 $\\angle AOD = 66^{\\circ}$。",
          en: "Along straight diameter $AOB$, $2\\angle AOD + 48^{\\circ} = 180^{\\circ} \\implies \\angle AOD = 66^{\\circ}$.",
        },
        highlightId: "h-fwd-19q21-3",
        reasonChips: [
          {
            id: "rc-19q21-f3",
            label: { "zh-HK": "直線上的鄰角得 66°", en: "adj. ∠s on st. line (66°)" },
            highlightId: "h-fwd-19q21-3",
            derivedOverlay: {
              angles: [
                { vertex: "O", arm1: "A", arm2: "D", tone: "derived", radius: 30, label: "66°", labelOffset: [-10, -4] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由圓心角兩倍於圓周角解出 $\\angle ABD = 33^{\\circ}$", en: "Conclude $\\angle ABD = 33^{\\circ}$ (angle at centre twice circumference)" },
        latex: "\\angle ABD = \\dfrac{1}{2}\\angle AOD = \\dfrac{66^{\\circ}}{2} = 33^{\\circ} \\quad (\\text{圓心角兩倍於圓周角，選 B})",
        explanation: {
          "zh-HK": "同對弧 $\\overset{\\frown}{AD}$ 的圓周角等於圓心角的一半，故 $\\angle ABD = \\frac{66^{\\circ}}{2} = 33^{\\circ}$（選 B）。",
          en: "On minor arc $\\overset{\\frown}{AD}$, angle at centre is twice angle at circumference: $\\angle ABD = 33^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-19q21-4",
        reasonChips: [
          {
            id: "rc-19q21-f4",
            label: { "zh-HK": "圓心角兩倍於圓周角得 33°", en: "∠ at centre twice → 33°" },
            highlightId: "h-fwd-19q21-4",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "D", tone: "target", radius: 44, label: "33°", labelOffset: [-10, -2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "半圓內若兩條弦相等（$AC = BD$）且交疊，先用「減去公共弧 $\\overset{\\frown}{CD}$」立刻建立左右對稱，接著沿直徑 $180^{\\circ}$ 算圓心角，再除 $2$ 就出圓周角！",
      en: "Overlapping equal chords inside a semicircle always yield mirror symmetry once you subtract the shared middle arc—solve the centre angle along the $180^{\\circ}$ diameter, then halve!",
    },
    commonTrap: {
      "zh-HK": "誤用 $90^{\\circ} - 48^{\\circ} = 42^{\\circ}$（選 C）或直接將 $\\angle ABD$ 當成與 $\\angle COD = 48^{\\circ}$ 相等（選 D），忽略所求圓周角對的是左弧 $\\overset{\\frown}{AD}$ 而非中弧 $\\overset{\\frown}{CD}$。",
      en: "Computing $90^{\\circ} - 48^{\\circ} = 42^{\\circ}$ (C) or copying $48^{\\circ}$ (D) ignores that $\\angle ABD$ subtends arc $\\overset{\\frown}{AD}$, not $\\overset{\\frown}{CD}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "減法心算錯誤把 $180^{\\circ}-48^{\\circ}$ 錯算成 $124^{\\circ}$ 進而除 $4$ 得 $31^{\\circ}$。", en: "Arithmetic slip ($124^{\\circ}/4 = 31^{\\circ}$)." },
        check: { "zh-HK": "$180^{\\circ} - 48^{\\circ} = 132^{\\circ}$，$132^{\\circ} \\div 4 = 33^{\\circ}$。", en: "$(180^{\\circ} - 48^{\\circ}) / 4 = 132^{\\circ} / 4 = 33^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$33^{\\circ}$。", en: "Correct: $33^{\\circ}$." },
        check: { "zh-HK": "驗證圓心角和：$66^{\\circ} + 48^{\\circ} + 66^{\\circ} = 180^{\\circ}$；一半為 $33^{\\circ}$。", en: "Centre angles $66^{\\circ} + 48^{\\circ} + 66^{\\circ} = 180^{\\circ}$; half of $66^{\\circ}$ is $33^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "錯把 $48^{\\circ}$ 當成直角三角形的其中一銳角，直接算 $90^{\\circ} - 48^{\\circ} = 42^{\\circ}$。", en: "Computed $90^{\\circ} - 48^{\\circ} = 42^{\\circ}$." },
        check: { "zh-HK": "$\\angle COD$ 在圓心，不在直角三角形內；正確為 $(180^{\\circ}-48^{\\circ})/4 = 33^{\\circ}$。", en: "$48^{\\circ}$ is the central angle of middle arc $CD$, giving $\\angle ABD = 33^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤以為 $\\angle ABD = \\angle COD = 48^{\\circ}$。", en: "Copied $\\angle COD = 48^{\\circ}$ directly." },
        check: { "zh-HK": "$\\angle ABD$ 對的是左側弧 $\\overset{\\frown}{AD}$（圓心角 $66^{\\circ}$），故為 $33^{\\circ}$。", en: "$\\angle ABD$ subtends arc $AD$ ($66^{\\circ}$ at centre), so it is $33^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ABD$", en: "Target: $\\angle ABD$" },
        angles: [{ vertex: "B", arm1: "A", arm2: "D", tone: "target", radius: 44, label: "?", labelOffset: [-10, -2] }],
      },
      "h-given-chords": {
        id: "h-given-chords",
        caption: { "zh-HK": "題幹直接資料：等弦 $AC = BD$", en: "Direct stem data: equal chords $AC = BD$" },
        segments: [
          { a: "A", b: "C", tone: "primary", tickCount: 1, tickPos: 0.35 },
          { a: "B", b: "D", tone: "primary", tickCount: 1, tickPos: 0.35 },
        ],
      },
      "h-given-cod": {
        id: "h-given-cod",
        caption: { "zh-HK": "題幹直接資料：$\\angle COD = 48^{\\circ}$", en: "Direct stem data: $\\angle COD = 48^{\\circ}$" },
        angles: [{ vertex: "O", arm1: "C", arm2: "D", tone: "primary", radius: 34, label: "48°", labelOffset: [0, -8] }],
      },
      "h-t-equal-arcs": {
        id: "h-t-equal-arcs",
        caption: { "zh-HK": "等弦對等弧去重疊 $\\overset{\\frown}{CD}$ 後，左右兩弧相等：$\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$", en: "Subtracting shared arc $CD$ leaves $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$" },
        circleArcs: [
          { centerId: "O", from: "A", to: "D", tone: "derived" },
          { centerId: "O", from: "C", to: "B", tone: "derived" },
          { centerId: "O", from: "D", to: "C", tone: "secondary" },
        ],
      },
      "h-t-centre-eq": {
        id: "h-t-centre-eq",
        caption: { "zh-HK": "等弧對等圓心角配直徑鄰角：$\\angle AOD = \\angle BOC = 66^{\\circ}$", en: "Equal centre angles on diameter $AOB$: $66^{\\circ}$ each" },
        angles: [
          { vertex: "O", arm1: "A", arm2: "D", tone: "derived", doubleArc: true, radius: 30, label: "66°", labelOffset: [-10, -4] },
          { vertex: "O", arm1: "C", arm2: "D", tone: "secondary", radius: 34, label: "48°", labelOffset: [0, -8] },
          { vertex: "O", arm1: "B", arm2: "C", tone: "derived", doubleArc: true, radius: 30, label: "66°", labelOffset: [10, -4] },
        ],
      },
      "h-t-centre-twice": {
        id: "h-t-centre-twice",
        caption: { "zh-HK": "同對弧 $\\overset{\\frown}{AD}$：圓心角 $\\angle AOD = 66^{\\circ}$ 兩倍於圓周角 $\\angle ABD$", en: "On arc $AD$: centre angle $66^{\\circ} = 2 \\times \\angle ABD$" },
        circleArcs: [{ centerId: "O", from: "A", to: "D", tone: "secondary" }],
        angles: [
          { vertex: "O", arm1: "A", arm2: "D", tone: "secondary", radius: 30, label: "66°", labelOffset: [-10, -4] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "target", radius: 44, label: "?", labelOffset: [-10, -2] },
        ],
      },
      "h-fwd-19q21-1": {
        id: "h-fwd-19q21-1",
        caption: { "zh-HK": "去重疊弧得 $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$", en: "Equal arcs $\\overset{\\frown}{AD} = \\overset{\\frown}{BC}$" },
        circleArcs: [
          { centerId: "O", from: "A", to: "D", tone: "derived" },
          { centerId: "O", from: "C", to: "B", tone: "derived" },
        ],
      },
      "h-fwd-19q21-2": {
        id: "h-fwd-19q21-2",
        caption: { "zh-HK": "等弧對等圓心角：$\\angle AOD = \\angle BOC$", en: "Equal arcs give $\\angle AOD = \\angle BOC$" },
        angles: [
          { vertex: "O", arm1: "A", arm2: "D", tone: "derived", doubleArc: true, radius: 30, label: "66°", labelOffset: [-10, -4] },
          { vertex: "O", arm1: "B", arm2: "C", tone: "derived", doubleArc: true, radius: 30, label: "66°", labelOffset: [10, -4] },
        ],
      },
      "h-fwd-19q21-3": {
        id: "h-fwd-19q21-3",
        caption: { "zh-HK": "直徑 $AOB$ 鄰角算得 $\\angle AOD = 66^{\\circ}$", en: "Diameter $AOB$: $\\angle AOD = 66^{\\circ}$" },
        angles: [
          { vertex: "O", arm1: "A", arm2: "D", tone: "derived", radius: 30, label: "66°", labelOffset: [-10, -4] },
          { vertex: "O", arm1: "C", arm2: "D", tone: "secondary", radius: 34, label: "48°", labelOffset: [0, -8] },
          { vertex: "O", arm1: "B", arm2: "C", tone: "secondary", radius: 30, label: "66°", labelOffset: [10, -4] },
        ],
      },
      "h-fwd-19q21-4": {
        id: "h-fwd-19q21-4",
        caption: { "zh-HK": "圓心角減半得 $\\angle ABD = 33^{\\circ}$", en: "Half of centre angle: $\\angle ABD = 33^{\\circ}$" },
        circleArcs: [{ centerId: "O", from: "A", to: "D", tone: "secondary" }],
        angles: [
          { vertex: "O", arm1: "A", arm2: "D", tone: "secondary", radius: 30, label: "66°", labelOffset: [-10, -4] },
          { vertex: "B", arm1: "A", arm2: "D", tone: "target", radius: 44, label: "33°", labelOffset: [-10, -2] },
        ],
      },
    },
  },
  {
    id: "dse-2019-p2-q16",
    questionId: "dse-2019-p2-q16",
    wave: 4,
    topicIds: ["jr-23"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 4 · 平行四邊形嵌正方形：相似比與補減面積（Section A）",
      en: "Wave 4 · Parallelogram + Embedded Square Area Subtraction (Section A)",
    },
    title: {
      "zh-HK": "2019 P2 Q16 · 先算半個平行四邊形 $168$，再由 $2:9$ 母子相似扣掉 $81$ 得 $87$",
      en: "2019 P2 Q16 · Area(ΔBCD) = 168 Minus Nested Similar Area(ΔBFY) = 81 → 87 cm²",
    },
    topicTag: {
      "zh-HK": "jr-23 四邊形與相似 · 平行四邊形、正方形與面積比例",
      en: "jr-23 Quadrilaterals & Similarity · Parallelograms, Squares & Area Ratios",
    },
    summary: {
      "zh-HK":
        "這題目標四邊形 $CDYF$ 不規則，千萬不要硬切！把它看成大三角形 $\\triangle BCD$ 減去右上小三角形 $\\triangle BFY$ 立即超簡單：由 $BE:EF:FC = 2:7:3$ 知對邊 $AD = BC = 12$ 份，蝴蝶相似 $\\triangle BEX \\sim \\triangle DAX$（邊比 $2:12 = 1:6$）給出 $EX:AX = BX:XD = 1:6$。於是從 $\\triangle ABX = 24$ 用同高比馬上同時算得 $\\triangle BEX = 4$ 與 $\\triangle BCD = \\triangle ABD = 24 \\times 7 = 168$；再用正方形 $EX \\parallel FY$ 的母子相似 $\\triangle BEX \\sim \\triangle BFY$（$2:9$）平方放大得 $\\triangle BFY = 4 \\times (\\frac{9}{2})^2 = 81$，相減 $168 - 81 = 87\\text{ cm}^2$！",
      en: "Treat irregular quad $CDYF$ as $\\triangle BCD - \\triangle BFY$! Since $BC = 2+7+3 = 12$ parts $= AD$, butterfly $\\triangle BEX \\sim \\triangle DAX$ ($1:6$) gives $EX:AX = BX:XD = 1:6$. By equal heights from $\\mathrm{Area}(\\triangle ABX) = 24$: $\\mathrm{Area}(\\triangle BEX) = 4$ and $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = 24 \\times 7 = 168$. Then square parallel sides $EX \\parallel FY$ give $\\triangle BEX \\sim \\triangle BFY$ ($2:9$), so $\\mathrm{Area}(\\triangle BFY) = 4(\\frac{9}{2})^2 = 81$ and $\\mathrm{Area}(CDYF) = 168 - 81 = 87\\text{ cm}^2$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是平行四邊形，$AEFG$ 是正方形", en: "$ABCD$ is a parallelogram and $AEFG$ is a square" },
        translationId: "t-pgram-sq",
      },
      { text: { "zh-HK": "。已知 ", en: ". It is given that " } },
      {
        text: { "zh-HK": "$BE : EF : FC = 2 : 7 : 3$", en: "$BE : EF : FC = 2 : 7 : 3$" },
        translationId: "t-bf-bex-dax",
      },
      { text: { "zh-HK": "。$BD$ 分別與 $AE$ 及 $FG$ 交於點 $X$ 及 $Y$。若 ", en: ". $BD$ cuts $AE$ and $FG$ at $X$ and $Y$ respectively. If " } },
      {
        text: { "zh-HK": "$\\triangle ABX$ 的面積是 $24\\,\\mathrm{cm}^{2}$", en: "the area of $\\triangle ABX$ is $24\\,\\mathrm{cm}^{2}$" },
        translationId: "t-nested-bfy",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "四邊形 $CDYF$ 的面積是", en: "the area of the quadrilateral $CDYF$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q16-19-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "頂邊比例", en: "Top-edge ratio" },
        stemFact: { "zh-HK": "$BE : EF : FC = 2 : 7 : 3$", en: "$BE : EF : FC = 2 : 7 : 3$" },
        markNote: {
          "zh-HK": "在頂邊三段 $FC, EF, BE$ 上方分別標出 $3$、$7$、$2$",
          en: "Label $3$ on $FC$, $7$ on $EF$, and $2$ on $BE$ along the top edge",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          segments: [
            { a: "C", b: "F", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, -14] },
            { a: "F", b: "E", tone: "primary", strokeHidden: true, label: "7", labelOffset: [0, -14] },
            { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "2", labelOffset: [0, -14] },
          ],
        },
      },
      {
        id: "dm-q16-19-sq",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行與正方形", en: "Parallelogram & square" },
        stemFact: { "zh-HK": "$AD \\parallel BC$，$AE \\parallel FG$（正方形對邊）", en: "$AD \\parallel BC$ & square $AEFG$ ($AE \\parallel FG$)" },
        markNote: {
          "zh-HK": "標出正方形垂直平行邊 $AE \\parallel FG$ 與直角記號",
          en: "Mark vertical parallel sides $AE \\parallel FG$ and right angle of square $AEFG$",
        },
        highlightId: "h-given-sq",
        persistentOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.72 },
            { a: "G", b: "F", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.72 },
          ],
          angles: [
            { vertex: "E", arm1: "F", arm2: "A", tone: "primary", rightAngle: true, radius: 13 },
          ],
        },
      },
      {
        id: "dm-q16-19-area",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在右側 $\\triangle ABX$ 內標上藍色 $24$",
          en: "Shade $\\triangle ABX$ in blue and label $24$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "X"], tone: "primary", strokeHidden: true, label: "24", labelOffset: [6, 10] },
          ],
        },
      },
      {
        id: "dm-q16-19-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求四邊形 $CDYF$ 的面積", en: "Find $\\mathrm{Area}(CDYF)$" },
        markNote: {
          "zh-HK": "在左側四邊形 $CDYF$ 標上紅色「?」",
          en: "Highlight target quadrilateral $CDYF$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["C", "D", "Y", "F"], tone: "target", strokeHidden: true, label: "?" },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-pgram-sq",
        cue: {
          "zh-HK": "平行四邊形 $ABCD$ 配內嵌正方形 $AEFG$",
          en: "Parallelogram $ABCD$ containing square $AEFG$",
        },
        translation: {
          "zh-HK": "平行四邊形送來兩大工具：(1) 對邊平行且等長 $AD = BC = BE + EF + FC$；(2) 對角線 $BD$ 將面積平分成相等兩半 $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$！正方形同時送來豎直平行邊 $EX \\parallel FY$！",
          en: "Parallelogram $ABCD$ supplies $AD = BC = BE + EF + FC$ ($AD \\parallel BC$) and equal halves $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$; square $AEFG$ supplies vertical parallel lines $EX \\parallel FY$!",
        },
        figureAction: {
          "zh-HK": "對齊對邊總長 $AD = BC$，並把目標 $CDYF$ 視為 $\\triangle BCD - \\triangle BFY$",
          en: "Match total edge $AD = BC$ and view $CDYF$ as $\\triangle BCD - \\triangle BFY$",
        },
        highlightId: "h-t-subtract",
        reasonChips: [
          {
            id: "rc-19q16-t1",
            label: { "zh-HK": "平行四邊形性質 + 正方形對邊平行", en: "prop. of //gram + square" },
            highlightId: "h-t-subtract",
          },
        ],
      },
      {
        id: "t-bf-bex-dax",
        cue: {
          "zh-HK": "$BE \\parallel AD$（右上蝴蝶 $\\triangle BEX \\sim \\triangle DAX$）",
          en: "$BE \\parallel AD$ (Butterfly $\\triangle BEX \\sim \\triangle DAX$)",
        },
        translation: {
          "zh-HK": "因為 $BE \\parallel AD$，蝴蝶相似 $\\triangle BEX \\sim \\triangle DAX$（AAA）直接送來關鍵比例 $EX : AX = BX : XD = BE : AD$！靠這組共線段比與已知的 $\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$，利用同高比就能同時推出上方 $\\mathrm{Area}(\\triangle BEX)$ 與下方整半邊 $\\mathrm{Area}(\\triangle ABD)$！",
          en: "Since $BE \\parallel AD$, butterfly $\\triangle BEX \\sim \\triangle DAX$ (AAA) gives $EX : AX = BX : XD = BE : AD$. By equal heights from $\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$, we can derive both $\\mathrm{Area}(\\triangle BEX)$ and $\\mathrm{Area}(\\triangle ABD)$!",
        },
        figureAction: {
          "zh-HK": "在 $X$ 點鎖定蝴蝶 $\\triangle BEX \\sim \\triangle DAX$，連通 $\\triangle BEX$ 與 $\\triangle ABD$",
          en: "Lock butterfly at $X$ to link $\\triangle ABX$ to both $\\triangle BEX$ and $\\triangle ABD$",
        },
        highlightId: "h-t-bf-16",
        reasonChips: [
          {
            id: "rc-19q16-t2",
            label: { "zh-HK": "蝴蝶相似 (AAA) + 同高面積比", en: "AAA butterfly + equal heights" },
            highlightId: "h-t-bf-16",
          },
        ],
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        id: "t-nested-bfy",
        cue: {
          "zh-HK": "正方形對邊 $EX \\parallel FY$ 觸發母子相似 $\\triangle BEX \\sim \\triangle BFY$",
          en: "Square edges $EX \\parallel FY$ create nested $\\triangle BEX \\sim \\triangle BFY$",
        },
        translation: {
          "zh-HK": "先求得跳板 $\\mathrm{Area}(\\triangle BEX)$ 後，再看整個右上角母子相似 $\\triangle BEX \\sim \\triangle BFY$（AAA）：由底邊比 $BE : BF$（其中 $BF = BE + EF$）平方放大面積，即可得 $\\mathrm{Area}(\\triangle BFY)$，最後從 $\\mathrm{Area}(\\triangle BCD)$ 減去即破案！",
          en: "With bridge $\\mathrm{Area}(\\triangle BEX)$, nested similarity $\\triangle BEX \\sim \\triangle BFY$ (AAA) scales area by $(BF / BE)^2$ (where $BF = BE + EF$) to give $\\mathrm{Area}(\\triangle BFY)$, then subtract from $\\mathrm{Area}(\\triangle BCD)$!",
        },
        figureAction: {
          "zh-HK": "由母子相似 $\\triangle BEX \\sim \\triangle BFY$ 放大得 $\\triangle BFY$，再從 $\\triangle BCD$ 相減",
          en: "Scale $\\triangle BEX \\sim \\triangle BFY$, then subtract $\\triangle BFY$ from $\\triangle BCD$",
        },
        highlightId: "h-t-nested",
        reasonChips: [
          {
            id: "rc-19q16-t3",
            label: { "zh-HK": "母子相似面積比 (△BEX ~ △BFY)", en: "AAA nested area ratio" },
            highlightId: "h-t-nested",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "19q16-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把不規則四邊形 $CDYF$ 寫成 $\\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BFY)$",
          en: "Goal: express quad $CDYF$ as $\\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BFY)$",
        },
        questionPrompt: {
          "zh-HK": "四邊形 $CDYF$ 不是平行四邊形也不是常見梯形，怎麼用「大減小」把它轉成兩個漂亮三角形的差？",
          en: "How can we rewrite irregular quadrilateral $CDYF$ as the difference of two clean triangles?",
        },
        move: {
          "zh-HK": "把目標放進上半邊大三角形 $\\triangle BCD$ 裡看：扣去右上角 $\\triangle BFY$ 就正好剩下 $CDYF$！所以分成兩支：支線 A 求 $\\mathrm{Area}(\\triangle BCD)$，支線 B 求 $\\mathrm{Area}(\\triangle BFY)$。",
          en: "View $CDYF$ inside $\\triangle BCD$ minus the top-right triangle $\\triangle BFY$: Branch A finds $\\mathrm{Area}(\\triangle BCD)$, Branch B finds $\\mathrm{Area}(\\triangle BFY)$.",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\mathrm{Area}(\\triangle BCD)$ 與 $\\mathrm{Area}(\\triangle BFY)$",
          en: "Find $\\mathrm{Area}(\\triangle BCD)$ (A) and $\\mathrm{Area}(\\triangle BFY)$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "大三角形 Area(△BCD) 與右上角 Area(△BFY)", en: "Area(△BCD) & top-right Area(△BFY)" },
          theorem: { "zh-HK": "面積補減拆解 (area subtraction)", en: "Area subtraction" },
          to: { "zh-HK": "Area(CDYF) = Area(△BCD) − Area(△BFY)", en: "Area(CDYF) = Area(△BCD) − Area(△BFY)" },
        },
        highlightId: "h-t-subtract",
        reasonChips: [
          {
            id: "rc-19q16-l0",
            label: { "zh-HK": "補減拆解：CDYF = △BCD − △BFY", en: "CDYF = △BCD − △BFY" },
            highlightId: "h-t-subtract",
          },
        ],
      },
      {
        id: "19q16-l1-a",
        layer: 1,
        branch: "A",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 A：把 $\\mathrm{Area}(\\triangle BCD)$ 轉成求 $\\mathrm{Area}(\\triangle ABD)$",
          en: "Branch A: convert $\\mathrm{Area}(\\triangle BCD)$ into $\\mathrm{Area}(\\triangle ABD)$",
        },
        questionPrompt: {
          "zh-HK": "題目唯一給的面積 $\\mathrm{Area}(\\triangle ABX) = 24$ 落在右下方，怎麼把上方的 $\\triangle BCD$ 跟它接上線？",
          en: "The only given area $\\mathrm{Area}(\\triangle ABX) = 24$ sits in the lower half—how do we link $\\triangle BCD$ to it?",
        },
        move: {
          "zh-HK": "平行四邊形對角線 $BD$ 平分整個面積，所以 $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$！而 $\\triangle ABX$ 與 $\\triangle ABD$ 共頂點 $A$（同高），只要知道對角線比例 $BX : BD$，就能把 $24$ 放大成 $\\triangle ABD$！",
          en: "Diagonal $BD$ bisects the parallelogram, so $\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD)$. Since $\\triangle ABX$ and $\\triangle ABD$ share height from $A$, we just need $BX : BD$!",
        },
        needsLabel: {
          "zh-HK": "沿對角線 $BD$ 找底邊比 $BX : XD$（從而得 $BX : BD$）",
          en: "Find diagonal ratio $BX : XD$ (hence $BX : BD$)",
        },
        reasoning: {
          from: { "zh-HK": "平行四邊形對角線 BD、Area(△ABX) = 24 cm² 與比 BX : BD", en: "Diagonal BD, Area(△ABX) = 24 cm² & ratio BX : BD" },
          theorem: { "zh-HK": "平行四邊形對角線平分面積 + 同高三角形面積比", en: "Diagonal bisects //gram + equal-height area ratio" },
          to: { "zh-HK": "Area(△BCD) = Area(△ABD)", en: "Area(△BCD) = Area(△ABD)" },
        },
        highlightId: "h-fwd-19q16-2",
        reasonChips: [
          {
            id: "rc-19q16-l1a",
            label: { "zh-HK": "對角線平分：△BCD = △ABD", en: "prop. of //gram: △BCD = △ABD" },
            highlightId: "h-fwd-19q16-2",
          },
        ],
      },
      {
        id: "19q16-l1-b",
        layer: 1,
        branch: "B",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 B：由正方形 $EX \\parallel FY$ 的母子相似，把 $\\triangle BFY$ 縮回 $\\triangle BEX$",
          en: "Branch B: shrink $\\triangle BFY$ back to $\\triangle BEX$ via nested similarity ($EX \\parallel FY$)",
        },
        questionPrompt: {
          "zh-HK": "右上角 $\\triangle BFY$ 裡哪對平行邊可以做相似三角形？縮小後對應到哪塊更靠近 $24$ 的小三角形？",
          en: "Which parallel sides create a smaller similar triangle inside $\\triangle BFY$ adjacent to $\\triangle ABX = 24$?",
        },
        move: {
          "zh-HK": "正方形 $AEFG$ 對邊平行給出 $EX \\parallel FY$，觸發母子相似 $\\triangle BEX \\sim \\triangle BFY$（AAA）！邊比為 $BE : BF$（其中 $BF = BE + EF$），面積比等於邊比平方，所以只要先找到跳板 $\\mathrm{Area}(\\triangle BEX)$！",
          en: "Square parallel sides $EX \\parallel FY$ give $\\triangle BEX \\sim \\triangle BFY$ (AAA) with side ratio $BE : BF$ (where $BF = BE + EF$) and area ratio $(BE/BF)^2$, so we only need $\\mathrm{Area}(\\triangle BEX)$!",
        },
        needsLabel: {
          "zh-HK": "先求角落跳板面積 $\\mathrm{Area}(\\triangle BEX)$",
          en: "Find bridge area $\\mathrm{Area}(\\triangle BEX)$ first",
        },
        reasoning: {
          from: { "zh-HK": "正方形 EX // FY、底邊比 BE : BF 與 Area(△BEX)", en: "Square EX // FY, ratio BE : BF & Area(△BEX)" },
          theorem: { "zh-HK": "相似三角形 (AAA) + 相似圖形面積比 (ratio of areas)", en: "Similar △s (AAA) + area ratio = (side ratio)²" },
          to: { "zh-HK": "Area(△BFY)", en: "Area(△BFY)" },
        },
        highlightId: "h-t-nested",
        reasonChips: [
          {
            id: "rc-19q16-l1b",
            label: { "zh-HK": "母子相似面積比 (△BEX ~ △BFY)", en: "AAA nested area ratio" },
            highlightId: "h-t-nested",
          },
        ],
      },
      {
        id: "19q16-l2-a",
        layer: 2,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由 $AD = BC = BE + EF + FC$ 與蝴蝶相似 $\\triangle BEX \\sim \\triangle DAX$ 鎖定 $BX : XD$ 與 $BX : BD$",
          en: "Branch A reaches givens: $AD = BC = BE + EF + FC$ & butterfly $\\triangle BEX \\sim \\triangle DAX$ fix $BX : XD$ and $BX : BD$",
        },
        questionPrompt: {
          "zh-HK": "圖上哪兩條平行線在點 $X$ 夾出蝴蝶相似？它們的底邊份數比怎樣由題幹 $BE : EF : FC = 2 : 7 : 3$ 決定？",
          en: "Which parallel sides form a butterfly similarity at $X$, and how does given $BE : EF : FC = 2 : 7 : 3$ fix their base ratio?",
        },
        move: {
          "zh-HK": "平行四邊形對邊相等且平行：$AD = BC = BE + EF + FC$ 且 $BE \\parallel AD$！因此蝴蝶相似 $\\triangle BEX \\sim \\triangle DAX$（AAA）直接鎖定 $BX : XD = BE : AD$，進而得出 $BX : BD$，接通已知 $\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$！",
          en: "Opposite sides give $AD = BC = BE + EF + FC$ and $BE \\parallel AD$. Butterfly $\\triangle BEX \\sim \\triangle DAX$ (AAA) fixes $BX : XD = BE : AD$ and hence $BX : BD$, directly connecting to given $\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$!",
        },
        reasoning: {
          from: { "zh-HK": "BE // AD、BE : EF : FC = 2 : 7 : 3 與 AD = BC", en: "BE // AD, BE : EF : FC = 2 : 7 : 3 & AD = BC" },
          theorem: { "zh-HK": "平行四邊形對邊 + 相似三角形 (AAA)", en: "opp. sides of //gram + similar △s (AAA)" },
          to: { "zh-HK": "對角線段比 BX : XD 與 BX : BD", en: "Diagonal ratios BX : XD & BX : BD" },
        },
        highlightId: "h-fwd-19q16-1",
        reasonChips: [
          {
            id: "rc-19q16-l2a",
            label: { "zh-HK": "平行四邊形對邊 + 蝴蝶相似 (△BEX ~ △DAX)", en: "opp. sides + AAA butterfly (△BEX ~ △DAX)" },
            highlightId: "h-fwd-19q16-1",
          },
        ],
        proofReasons: [
          { id: "opp-sides-pgram", zh: "平行四邊形對邊", en: "opp. sides of //gram" },
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
        ],
      },
      {
        id: "19q16-l2-b",
        layer: 2,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由蝴蝶比例 $EX : AX = BE : AD$ 配已知 $\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$ 求得 $\\mathrm{Area}(\\triangle BEX)$",
          en: "Branch B reaches givens: butterfly ratio $EX : AX = BE : AD$ & given $\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$ yield $\\mathrm{Area}(\\triangle BEX)$",
        },
        questionPrompt: {
          "zh-HK": "小三角形 $\\triangle BEX$ 緊貼已知的 $\\triangle ABX = 24\\text{ cm}^2$，它們共用哪個頂點？怎樣用同一組蝴蝶比例 $EX : AX = BE : AD$ 切出 $\\mathrm{Area}(\\triangle BEX)$？",
          en: "Which vertex do $\\triangle BEX$ and given $\\triangle ABX = 24\\text{ cm}^2$ share, and how does butterfly ratio $EX : AX = BE : AD$ yield $\\mathrm{Area}(\\triangle BEX)$?",
        },
        move: {
          "zh-HK": "$\\triangle BEX$ 與 $\\triangle ABX$ 共頂點 $B$、底邊共線於 $AE$（同高三角形面積比等於底邊比）！配合同一組蝴蝶比例 $EX : AX = BE : AD$，直接由已知 $\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$ 切出 $\\mathrm{Area}(\\triangle BEX)$，整條支線 B 閉合！",
          en: "$\\triangle BEX$ and $\\triangle ABX$ share vertex $B$ along line $AE$ (equal heights). With butterfly ratio $EX : AX = BE : AD$, given $\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$ directly yields $\\mathrm{Area}(\\triangle BEX)$, closing Branch B!",
        },
        reasoning: {
          from: { "zh-HK": "已知 Area(△ABX) = 24 cm² 與蝴蝶比例 EX : AX = BE : AD", en: "Given Area(△ABX) = 24 cm² & butterfly ratio EX : AX = BE : AD" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, ratio of bases)", en: "Equal heights, area ratio = base ratio" },
          to: { "zh-HK": "跳板面積 Area(△BEX)", en: "Bridge Area(△BEX)" },
        },
        highlightId: "h-fwd-19q16-3",
        reasonChips: [
          {
            id: "rc-19q16-l2b",
            label: { "zh-HK": "沿 AE 同高面積比 → 求 △BEX", en: "equal heights along AE → △BEX" },
            highlightId: "h-fwd-19q16-3",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-19q16-1",
        title: {
          "zh-HK": "平行四邊形對邊定出邊長比例尺 $BC = AD = 12k$、$BF = 9k$",
          en: "Set side scale $BC = AD = 12k$, $BF = 9k$ via opposite sides",
        },
        formula: {
          "zh-HK": "設 BE = 2k，EF = 7k，FC = 3k ⟹ BC = AD = 12k，BF = 9k（平行四邊形對邊）",
          en: "Let BE = 2k, EF = 7k, FC = 3k ⟹ BC = AD = 12k, BF = 9k (opp. sides of //gram)",
        },
        detail: {
          "zh-HK": "由 $BE : EF : FC = 2 : 7 : 3$ 設三段分別為 $2k, 7k, 3k$，合計 $BF = 2k + 7k = 9k$ 及整條頂邊 $BC = 12k$；由平行四邊形對邊相等得底邊 $AD = BC = 12k$。",
          en: "From $BE : EF : FC = 2 : 7 : 3$, let the segments be $2k, 7k, 3k$, giving $BF = 9k$ and $BC = 12k$. Opposite sides of parallelogram $ABCD$ give $AD = BC = 12k$.",
        },
        figureAction: {
          "zh-HK": "在頂邊標出 $2k, 7k, 3k$，並在底邊標出對邊 $AD = 12k$",
          en: "Mark $2k, 7k, 3k$ on the top edge and opposite side $AD = 12k$ on the bottom",
        },
        highlightId: "h-rs-19q16-1",
        calloutLabel: { "zh-HK": "平行四邊形對邊", en: "opp. sides of //gram" },
        reasonChips: [
          {
            id: "rc-19q16-rs1",
            label: { "zh-HK": "平行四邊形對邊 (AD = 12k, BF = 9k)", en: "opp. sides of //gram (AD = 12k, BF = 9k)" },
            highlightId: "h-rs-19q16-1",
          },
        ],
        proofReasons: [
          { id: "opp-sides-pgram", zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        ],
        scaleOverlay: {
          segments: [
            { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, -14] },
            { a: "F", b: "E", tone: "primary", strokeHidden: true, label: "7k", labelOffset: [0, -14] },
            { a: "C", b: "F", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, -14] },
            { a: "A", b: "D", tone: "secondary", strokeHidden: true, label: "12k", labelOffset: [-40, 14] },
          ],
        },
      },
      {
        id: "rs-19q16-2",
        title: {
          "zh-HK": "蝴蝶相似 $\\triangle BEX \\sim \\triangle DAX$（AAA）定 $BX : DX = EX : AX = 1 : 6$",
          en: "Hourglass $\\triangle BEX \\sim \\triangle DAX$ (AAA) fixes $BX : DX = EX : AX = 1 : 6$",
        },
        formula: {
          "zh-HK": "BC // AD ⟹ △BEX ∼ △DAX (AAA) ⟹ BX : DX = EX : AX = BE : AD = 1 : 6（BX : BD = 1 : 7）",
          en: "BC // AD ⟹ △BEX ∼ △DAX (AAA) ⟹ BX : DX = EX : AX = BE : AD = 1 : 6 (BX : BD = 1 : 7)",
        },
        detail: {
          "zh-HK": "因平行四邊形對邊平行 $BC // AD$，由內錯角及對頂角在點 $X$ 形成蝴蝶相似 $\\triangle BEX \\sim \\triangle DAX$（AAA），邊比為 $BE : AD = 2k : 12k = 1 : 6$，同時鎖定兩組共線段比 $BX : DX = EX : AX = 1 : 6$（故 $BX : BD = 1 : 7$）。",
          en: "Since $BC // AD$, alternate and vertically opposite angles form hourglass $\\triangle BEX \\sim \\triangle DAX$ (AAA) with ratio $BE : AD = 2k : 12k = 1 : 6$, locking both collinear ratios $BX : DX = EX : AX = 1 : 6$ (so $BX : BD = 1 : 7$).",
        },
        figureAction: {
          "zh-HK": "框出蝴蝶 $\\triangle BEX \\sim \\triangle DAX$，沿 $BD$ 與 $AE$ 標記段比 $1 : 6$",
          en: "Highlight hourglass $\\triangle BEX \\sim \\triangle DAX$ and mark ratio $1 : 6$ along $BD$ and $AE$",
        },
        highlightId: "h-rs-19q16-2",
        calloutLabel: { "zh-HK": "蝴蝶相似・比 1:6", en: "AAA hourglass · 1:6" },
        reasonChips: [
          {
            id: "rc-19q16-rs2",
            label: { "zh-HK": "蝴蝶相似 (AAA) · BX : DX = 1 : 6", en: "AAA hourglass · BX : DX = 1 : 6" },
            highlightId: "h-rs-19q16-2",
          },
        ],
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        scaleOverlay: {
          segments: [
            { a: "B", b: "X", tone: "secondary", strokeHidden: true, label: "1", labelOffset: [10, 14] },
            { a: "D", b: "X", tone: "secondary", strokeHidden: true, label: "6", labelOffset: [84, -16] },
          ],
        },
      },
      {
        id: "rs-19q16-3",
        title: {
          "zh-HK": "母子相似 $\\triangle BEX \\sim \\triangle BFY$（AAA）定 $BE : BF = 2 : 9$",
          en: "Nested $\\triangle BEX \\sim \\triangle BFY$ (AAA) fixes $BE : BF = 2 : 9$",
        },
        formula: {
          "zh-HK": "AE // FG ⟹ △BEX ∼ △BFY (AAA) ⟹ BE : BF = 2k : 9k = 2 : 9",
          en: "AE // FG ⟹ △BEX ∼ △BFY (AAA) ⟹ BE : BF = 2k : 9k = 2 : 9",
        },
        detail: {
          "zh-HK": "正方形 $AEFG$ 對邊平行給出 $AE // FG$，由同位角相等形成母子相似 $\\triangle BEX \\sim \\triangle BFY$（AAA），對應邊比為 $BE : BF = 2k : 9k = 2 : 9$，全圖線段比例尺已全數備齊！",
          en: "Square $AEFG$ gives parallel sides $AE // FG$, yielding nested similarity $\\triangle BEX \\sim \\triangle BFY$ (AAA) with corresponding side ratio $BE : BF = 2k : 9k = 2 : 9$, completing the edge ratio scale.",
        },
        figureAction: {
          "zh-HK": "框出右上母子相似 $\\triangle BEX \\sim \\triangle BFY$（$BE : BF = 2 : 9$），鎖定 $AE // FG$",
          en: "Highlight nested $\\triangle BEX \\sim \\triangle BFY$ ($BE : BF = 2 : 9$) with parallel sides $AE // FG$",
        },
        highlightId: "h-rs-19q16-3",
        calloutLabel: { "zh-HK": "母子相似・比 2:9", en: "Nested ~ △s · 2:9" },
        reasonChips: [
          {
            id: "rc-19q16-rs3",
            label: { "zh-HK": "母子相似 (AAA) · BE : BF = 2 : 9", en: "Nested AAA · BE : BF = 2 : 9" },
            highlightId: "h-rs-19q16-3",
          },
        ],
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "prop-square", zh: "正方形性質", en: "prop. of square" },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "沿 $BD$ 同高比（$1 : 7$）＋對角線平分：求 $\\mathrm{Area}(\\triangle BCD) = 168\\text{ cm}^2$", en: "Equal heights along $BD$ ($1 : 7$): $\\mathrm{Area}(\\triangle BCD) = 168\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle ABD) = 24 \\times \\dfrac{BD}{BX} = 24 \\times 7 = 168\\text{ cm}^2 \\quad (\\text{同高三角形面積比})",
          "\\mathrm{Area}(\\triangle BCD) = \\mathrm{Area}(\\triangle ABD) = 168\\text{ cm}^2 \\quad (\\text{平行四邊形對角線平分面積})",
        ],
        explanation: {
          "zh-HK": "由比例尺 $BX : BD = 1 : 7$，共頂點 $A$ 的同高比將 $\\mathrm{Area}(\\triangle ABX) = 24$ 放大成 $\\mathrm{Area}(\\triangle ABD) = 168$；對角線 $BD$ 平分面積得 $\\mathrm{Area}(\\triangle BCD) = 168\\text{ cm}^2$。",
          en: "Using $BX : BD = 1 : 7$ (equal height from $A$), $\\mathrm{Area}(\\triangle ABD) = 24 \\times 7 = 168$; diagonal bisection gives $\\mathrm{Area}(\\triangle BCD) = 168\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-19q16-2",
        calloutOffset: [-13, -36],
        calloutLabel: { "zh-HK": "同高・底比 1:7", en: "Equal heights · 1:7" },
        reasonChips: [
          {
            id: "rc-19q16-f2",
            label: { "zh-HK": "沿 BD 同高比＋對角線平分 (168 cm²)", en: "equal heights + //gram → 168" },
            highlightId: "h-fwd-19q16-2",
            derivedOverlay: {
              polygons: [
                { points: ["B", "C", "D"], tone: "secondary", strokeHidden: true, label: "△BCD = 168", labelOffset: [-66, -34] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "沿 $AE$ 同高比（$1 : 6$）：求 $\\mathrm{Area}(\\triangle BEX) = 4\\text{ cm}^2$", en: "Equal heights along $AE$ ($1 : 6$): $\\mathrm{Area}(\\triangle BEX) = 4\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle BEX) = \\mathrm{Area}(\\triangle ABX) \\times \\dfrac{EX}{AX} = 24 \\times \\dfrac{1}{6} = 4\\text{ cm}^2 \\quad (\\text{同高三角形面積比})",
        ],
        explanation: {
          "zh-HK": "$\\triangle BEX$ 與已知的 $\\triangle ABX$ 共頂點 $B$（同高），沿邊 $AE$ 按底邊比 $EX : AX = 1 : 6$ 直接切出 $\\mathrm{Area}(\\triangle BEX) = 4\\text{ cm}^2$。",
          en: "$\\triangle BEX$ and $\\triangle ABX$ share height from $B$ along $AE$ with $EX : AX = 1 : 6$, so $\\mathrm{Area}(\\triangle BEX) = 24 \\times \\frac{1}{6} = 4\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-19q16-3",
        calloutLabel: { "zh-HK": "同高・底比 1:6", en: "Equal heights · 1:6" },
        reasonChips: [
          {
            id: "rc-19q16-f3",
            label: { "zh-HK": "沿 AE 同高比 (△BEX = 4)", en: "equal heights along AE (4)" },
            highlightId: "h-fwd-19q16-3",
            derivedOverlay: {
              polygons: [
                { points: ["B", "E", "X"], tone: "derived", strokeHidden: true, label: "4", labelOffset: [-2, -6] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "相似面積比（$2 : 9$）：求 $\\mathrm{Area}(\\triangle BFY) = 81\\text{ cm}^2$", en: "Similar area ratio ($2 : 9$): $\\mathrm{Area}(\\triangle BFY) = 81\\text{ cm}^2$" },
        latex: [
          "\\mathrm{Area}(\\triangle BFY) = 4 \\times \\left(\\dfrac{9}{2}\\right)^2 = 4 \\times \\dfrac{81}{4} = 81\\text{ cm}^2 \\quad (\\text{相似三角形面積比})",
        ],
        explanation: {
          "zh-HK": "由比例尺母子相似 $\\triangle BEX \\sim \\triangle BFY$（邊比 $BE : BF = 2 : 9$），面積比為 $(\\frac{9}{2})^2 = \\frac{81}{4}$，故 $\\mathrm{Area}(\\triangle BFY) = 81\\text{ cm}^2$。",
          en: "From nested $\\triangle BEX \\sim \\triangle BFY$ ($2 : 9$), squaring the ratio gives $\\mathrm{Area}(\\triangle BFY) = 4 \\times (\\frac{9}{2})^2 = 81\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-19q16-4",
        calloutOffset: [0, -9],
        calloutLabel: { "zh-HK": "相似・面積比 2:9", en: "~ △s · area ratio 2:9" },
        reasonChips: [
          {
            id: "rc-19q16-f4",
            label: { "zh-HK": "相似三角形面積比 (△BFY = 81)", en: "ratio of areas (81 cm²)" },
            highlightId: "h-fwd-19q16-4",
            derivedOverlay: {
              polygons: [
                { points: ["B", "F", "Y"], tone: "derived", strokeHidden: true, label: "81 cm²", labelOffset: [-42, 0] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "面積補減：求目標 $\\mathrm{Area}(CDYF) = 87\\text{ cm}^2$", en: "Area subtraction: target $\\mathrm{Area}(CDYF) = 87\\text{ cm}^2$" },
        latex: "\\mathrm{Area}(CDYF) = \\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BFY) = 168 - 81 = 87\\text{ cm}^2 \\quad (\\text{選 D})",
        explanation: {
          "zh-HK": "從整個上左半邊 $\\mathrm{Area}(\\triangle BCD) = 168$ 減去右上角 $\\mathrm{Area}(\\triangle BFY) = 81$，立即得出目標四邊形面積為 $87\\text{ cm}^2$（選 D）。",
          en: "Subtracting $\\mathrm{Area}(\\triangle BFY) = 81$ from $\\mathrm{Area}(\\triangle BCD) = 168$ leaves $\\mathrm{Area}(CDYF) = 87\\text{ cm}^2$ (Option D).",
        },
        highlightId: "h-fwd-19q16-5",
        calloutOffset: [-86, -83],
        calloutLabel: { "zh-HK": "面積補減", en: "Area subtraction" },
        reasonChips: [
          {
            id: "rc-19q16-f5",
            label: { "zh-HK": "168 − 81 = 87 cm²", en: "168 − 81 = 87 cm²" },
            highlightId: "h-fwd-19q16-5",
            derivedOverlay: {
              polygons: [
                { points: ["C", "D", "Y", "F"], tone: "target", strokeHidden: true, label: "87 cm²" },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "遇上「平行四邊形＋內嵌正方形＋斜對角線」求奇形四邊形面積，立刻用「半個平行四邊形減去對角線切出的母子相似三角形」，五步拆解清晰無死角！",
      en: "For an irregular quad clipped by a parallelogram diagonal and embedded square, compute half the parallelogram minus the nested similar triangle!",
    },
    commonTrap: {
      "zh-HK": "算出 $\\mathrm{Area}(\\triangle BFY) = 81\\text{ cm}^2$ 就當成答案（選 C），或忘記把 $2:9$ 中的 $2$ 加起來（錯用 $2:7$ 算 $4 \\times (\\frac{7}{2})^2 = 49$ 或梯形 $81-4=77$ 誤選 B）。",
      en: "Stopping at $\\mathrm{Area}(\\triangle BFY) = 81$ picks C, while subtracting $81 - 4 = 77$ (area of $EFYX$) picks B!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把相似比當一次方或漏計總份數 $12$ 而算出 $54\\text{ cm}^2$。", en: "Used wrong linear ratio ($54\\text{ cm}^2$)." },
        check: { "zh-HK": "頂邊全長 $2+7+3 = 12$ 份，$\\triangle BCD = 168$、$\\triangle BFY = 81$，差為 $87\\text{ cm}^2$。", en: "With $BC = 12$ parts, $168 - 81 = 87\\text{ cm}^2$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "算出了梯形 $EFYX$ 的面積 $81 - 4 = 77\\text{ cm}^2$，看錯目標位置！", en: "Found $\\mathrm{Area}(EFYX) = 81 - 4 = 77\\text{ cm}^2$ instead of $CDYF$." },
        check: { "zh-HK": "$77\\text{ cm}^2$ 是正方形內部的梯形 $EFYX$；題目求的是最左側的 $CDYF = 168 - 81 = 87\\text{ cm}^2$。", en: "$77$ is $EFYX$; target $CDYF$ lies on the left ($168 - 81 = 87\\text{ cm}^2$)." },
      },
      {
        choice: "C",
        why: { "zh-HK": "停在第 4 步算出的 $\\mathrm{Area}(\\triangle BFY) = 81\\text{ cm}^2$，忘記用 $168$ 相減。", en: "Stopped at $\\mathrm{Area}(\\triangle BFY) = 81\\text{ cm}^2$." },
        check: { "zh-HK": "還須由 $\\triangle BCD = 168$ 扣去 $81$ 得 $87\\text{ cm}^2$。", en: "Subtract from $\\mathrm{Area}(\\triangle BCD) = 168$ to get $87\\text{ cm}^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$87\\text{ cm}^2$。", en: "Correct: $87\\text{ cm}^2$." },
        check: { "zh-HK": "總驗算：$\\triangle BCD = 168 = 4 + 77 + 87$，精確吻合！", en: "Check $\\triangle BCD$: $4 + 77 + 87 = 168\\text{ cm}^2$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：四邊形 $CDYF$ 的面積", en: "Target: $\\mathrm{Area}(CDYF)$" },
        polygons: [{ points: ["C", "D", "Y", "F"], tone: "target", label: "?" }],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$BE : EF : FC = 2 : 7 : 3$", en: "Direct stem data: $BE:EF:FC = 2:7:3$" },
        segments: [
          { a: "C", b: "F", tone: "primary", label: "3", labelOffset: [0, -14] },
          { a: "F", b: "E", tone: "primary", label: "7", labelOffset: [0, -14] },
          { a: "E", b: "B", tone: "primary", label: "2", labelOffset: [0, -14] },
        ],
      },
      "h-given-sq": {
        id: "h-given-sq",
        caption: { "zh-HK": "題幹直接資料：正方形 $AEFG$（$AE \\parallel FG$ 且角為 $90^{\\circ}$）", en: "Direct stem data: square $AEFG$" },
        polygons: [{ points: ["A", "E", "F", "G"], tone: "primary" }],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle ABX) = 24\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle ABX) = 24$" },
        polygons: [{ points: ["A", "B", "X"], tone: "primary", label: "24", labelOffset: [6, 10] }],
      },
      "h-t-subtract": {
        id: "h-t-subtract",
        caption: { "zh-HK": "補減策略：$\\mathrm{Area}(CDYF) = \\mathrm{Area}(\\triangle BCD) - \\mathrm{Area}(\\triangle BFY)$", en: "Subtraction plan: $CDYF = \\triangle BCD - \\triangle BFY$" },
        polygons: [
          { points: ["C", "D", "Y", "F"], tone: "target", label: "?" },
          { points: ["B", "F", "Y"], tone: "secondary", dashed: true, label: "扣去 △BFY", labelOffset: [-42, 0] },
        ],
      },
      "h-t-bf-16": {
        id: "h-t-bf-16",
        caption: { "zh-HK": "蝴蝶 $\\triangle BEX \\sim \\triangle DAX$（$2:12 = 1:6$）：得 $\\triangle BEX = 4$", en: "Butterfly $\\triangle BEX \\sim \\triangle DAX$ ($1:6$): $\\triangle BEX = 4$" },
        polygons: [
          { points: ["B", "E", "X"], tone: "derived", label: "4", labelOffset: [-2, -6] },
          { points: ["D", "A", "X"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "D", tone: "secondary", label: "12", labelOffset: [-40, 14] },
        ],
      },
      "h-t-nested": {
        id: "h-t-nested",
        caption: { "zh-HK": "母子相似 $\\triangle BEX \\sim \\triangle BFY$（$2:9$）：$4 \\times (\\frac{9}{2})^2 = 81$", en: "Nested $\\triangle BEX \\sim \\triangle BFY$ ($2:9$): $81\\text{ cm}^2$" },
        polygons: [
          { points: ["B", "F", "Y"], tone: "derived", label: "81 cm²", labelOffset: [-42, 0] },
          { points: ["B", "E", "X"], tone: "secondary", label: "4", labelOffset: [-2, -6] },
        ],
      },
      "h-rs-19q16-1": {
        id: "h-rs-19q16-1",
        caption: {
          "zh-HK": "設 $BE = 2k, EF = 7k, FC = 3k$，由對邊相等得 $AD = 12k$、$BF = 9k$",
          en: "Set $BE = 2k, EF = 7k, FC = 3k$; opposite sides give $AD = 12k$ and $BF = 9k$",
        },
        segments: [
          { a: "C", b: "F", tone: "primary", label: "3k", labelOffset: [0, -14] },
          { a: "F", b: "E", tone: "primary", label: "7k", labelOffset: [0, -14] },
          { a: "E", b: "B", tone: "primary", label: "2k", labelOffset: [0, -14] },
          { a: "A", b: "D", tone: "secondary", label: "12k", labelOffset: [-40, 14] },
        ],
      },
      "h-rs-19q16-2": {
        id: "h-rs-19q16-2",
        caption: {
          "zh-HK": "蝴蝶相似 $\\triangle BEX \\sim \\triangle DAX$（$1 : 6$）得 $EX : AX = BX : DX = 1 : 6$",
          en: "Hourglass $\\triangle BEX \\sim \\triangle DAX$ ($1 : 6$) gives $EX : AX = BX : DX = 1 : 6$",
        },
        polygons: [
          { points: ["B", "E", "X"], tone: "primary" },
          { points: ["D", "A", "X"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "D", tone: "secondary", label: "12k", labelOffset: [-40, 14] },
          { a: "E", b: "X", tone: "secondary", label: "1", labelOffset: [-14, 0] },
          { a: "X", b: "A", tone: "secondary", label: "6", labelOffset: [-14, 6] },
          { a: "B", b: "X", tone: "secondary", label: "1", labelOffset: [10, 14] },
          { a: "D", b: "X", tone: "secondary", label: "6", labelOffset: [84, -16] },
        ],
      },
      "h-rs-19q16-3": {
        id: "h-rs-19q16-3",
        caption: {
          "zh-HK": "母子相似 $\\triangle BEX \\sim \\triangle BFY$（AAA）：對應邊比 $BE : BF = 2 : 9$",
          en: "Nested $\\triangle BEX \\sim \\triangle BFY$ (AAA): side ratio $BE : BF = 2 : 9$",
        },
        polygons: [
          { points: ["B", "F", "Y"], tone: "secondary", dashed: true },
          { points: ["B", "E", "X"], tone: "primary" },
        ],
        segments: [
          { a: "E", b: "B", tone: "primary", label: "2k", labelOffset: [0, -14] },
          { a: "F", b: "E", tone: "secondary", label: "7k", labelOffset: [0, -14] },
          { a: "A", b: "E", tone: "secondary", parallelCount: 1, parallelPos: 0.72 },
          { a: "G", b: "F", tone: "secondary", parallelCount: 1, parallelPos: 0.72 },
        ],
      },
      "h-fwd-19q16-1": {
        id: "h-fwd-19q16-1",
        caption: { "zh-HK": "蝴蝶相似 $\\triangle BEX \\sim \\triangle DAX$ 得出 $EX:AX = BX:XD = 1:6$", en: "$\\triangle BEX \\sim \\triangle DAX$ ($1:6$)" },
        polygons: [
          { points: ["B", "E", "X"], tone: "derived" },
          { points: ["D", "A", "X"], tone: "secondary" },
        ],
        segments: [
          { a: "A", b: "D", tone: "secondary", label: "12", labelOffset: [-40, 14] },
          { a: "E", b: "X", tone: "derived", label: "1", labelOffset: [-14, 0] },
          { a: "X", b: "A", tone: "derived", label: "6", labelOffset: [-14, 6] },
        ],
      },
      "h-fwd-19q16-2": {
        id: "h-fwd-19q16-2",
        caption: { "zh-HK": "沿 $BD$ 同高比 $1:7$ 得 $\\triangle ABD = 168$，對角線平分得 $\\triangle BCD = 168$", en: "Equal heights along $BD$ give $\\triangle ABD = \\triangle BCD = 168$" },
        polygons: [
          { points: ["A", "B", "D"], tone: "derived" },
          { points: ["B", "C", "D"], tone: "secondary", label: "△BCD = 168", labelOffset: [-66, -34] },
        ],
      },
      "h-fwd-19q16-3": {
        id: "h-fwd-19q16-3",
        caption: { "zh-HK": "沿 $AE$ 同高比 $1:6$ 由 $\\triangle ABX = 24$ 切出 $\\triangle BEX = 4$", en: "Equal heights along $AE$ ($1:6$) give $\\triangle BEX = 4$" },
        polygons: [
          { points: ["B", "E", "X"], tone: "derived", label: "4", labelOffset: [-2, -6] },
          { points: ["A", "B", "X"], tone: "secondary" },
        ],
      },
      "h-fwd-19q16-4": {
        id: "h-fwd-19q16-4",
        caption: { "zh-HK": "母子相似 $2:9$ 放大面積得 $\\triangle BFY = 81\\text{ cm}^2$", en: "Nested similarity $2:9$ gives $\\triangle BFY = 81\\text{ cm}^2$" },
        polygons: [
          { points: ["B", "F", "Y"], tone: "derived", label: "81 cm²", labelOffset: [-42, 0] },
          { points: ["B", "E", "X"], tone: "secondary" },
        ],
      },
      "h-fwd-19q16-5": {
        id: "h-fwd-19q16-5",
        caption: { "zh-HK": "相減得四邊形 $CDYF = 168 - 81 = 87\\text{ cm}^2$", en: "$\\mathrm{Area}(CDYF) = 168 - 81 = 87\\text{ cm}^2$" },
        polygons: [
          { points: ["C", "D", "Y", "F"], tone: "target", label: "87 cm²" },
          { points: ["B", "F", "Y"], tone: "secondary", dashed: true, label: "81", labelOffset: [-42, 0] },
        ],
      },
    },
  },
  {
    id: "dse-2019-p2-q20",
    questionId: "dse-2019-p2-q20",
    wave: 4,
    topicIds: ["jr-23"],
    badge: {
      "zh-HK": "Wave 4 · 菱形雙性質（對邊平行＋四邊相等）配等腰搬角（Section A）",
      en: "Wave 4 · Rhombus Parallel + Equal Sides & Isosceles Angle Chase (Section A)",
    },
    title: {
      "zh-HK": "2019 P2 Q20 · 等腰求 $62^{\\circ}$ 靠 Z 字內錯角搬進菱形：再由 $BC = CD$ 解出 $59^{\\circ}$",
      en: "2019 P2 Q20 · Isosceles 62° → Z-Alternate Angle into Rhombus → BC = CD Gives 59°",
    },
    topicTag: {
      "zh-HK": "jr-23 四邊形的性質 · 菱形性質、平行線內錯角與等腰三角形",
      en: "jr-23 Properties of Quadrilaterals · Rhombus, Alternate Angles & Isosceles △",
    },
    summary: {
      "zh-HK":
        "這題完美展示菱形的兩大核心性質：先在右側等腰 $\\triangle BEF$（$BE = EF$、頂角 $56^{\\circ}$）算出底角 $\\angle EBF = 62^{\\circ}$；接著啟用菱形第一性質「對邊平行」（$DC \\parallel AB$，因 $ABE$ 為直線即 $DC \\parallel BE$），由平行線內錯角直接把 $62^{\\circ}$ 搬到 $\\angle BCD = 62^{\\circ}$；最後啟用菱形第二性質「四邊相等」（$BC = CD$），得知 $\\triangle BCD$ 亦為等腰三角形，算得底角 $\\angle BDC = \\frac{180^{\\circ} - 62^{\\circ}}{2} = 59^{\\circ}$。",
      en: "This showcases both core properties of a rhombus! First, isosceles $\\triangle BEF$ ($BE = EF, \\angle BEF = 56^{\\circ}$) gives base angle $\\angle EBF = 62^{\\circ}$. Second, rhombus opposite sides are parallel ($DC \\parallel BE$), so alternate angles transfer $\\angle BCD = \\angle EBF = 62^{\\circ}$. Third, rhombus sides are all equal ($BC = CD$), making $\\triangle BCD$ isosceles with $\\angle BDC = (180^{\\circ} - 62^{\\circ})/2 = 59^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是菱形", en: "$ABCD$ is a rhombus" },
        translationId: "t-rhombus-props",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$ABE$ 及 $BCF$ 是直線，使得 $BE = EF$", en: "$ABE$ and $BCF$ are straight lines such that $BE = EF$" },
        translationId: "t-isos-bef",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle BEF = 56^{\\circ}$", en: "$\\angle BEF = 56^{\\circ}$" },
        translationId: "t-alt-z",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle BDC =$", en: "$\\angle BDC =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-19-rhombus",
        kind: "equal",
        kindLabel: { "zh-HK": "菱形性質", en: "Rhombus sides" },
        stemFact: { "zh-HK": "$ABCD$ 是菱形（$BC = CD$，$DC \\parallel AB$）", en: "$ABCD$ is a rhombus ($BC = CD$, $DC \\parallel AB$)" },
        markNote: {
          "zh-HK": "在 $BC, CD$ 標出等邊單短線，並在 $CD \\parallel AB$ 標上平行箭號",
          en: "Mark equal single ticks on $BC, CD$ and parallel chevrons on $CD // AB$",
        },
        highlightId: "h-given-rhombus",
        persistentOverlay: {
          segments: [
            { a: "B", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "D", b: "C", tone: "primary", tickCount: 1, parallelCount: 1, strokeHidden: true },
            { a: "A", b: "B", tone: "primary", parallelCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q20-19-beef",
        kind: "equal",
        kindLabel: { "zh-HK": "等腰記號", en: "Equal sides" },
        stemFact: { "zh-HK": "$BE = EF$", en: "$BE = EF$" },
        markNote: {
          "zh-HK": "在右側 $BE$ 與 $EF$ 標出藍色雙短線",
          en: "Mark double ticks on $BE$ and $EF$",
        },
        highlightId: "h-given-beef",
        persistentOverlay: {
          segments: [
            { a: "B", b: "E", tone: "primary", tickCount: 2, strokeHidden: true },
            { a: "E", b: "F", tone: "primary", tickCount: 2, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q20-19-bef",
        kind: "angle",
        kindLabel: { "zh-HK": "等腰頂角", en: "Apex angle" },
        stemFact: { "zh-HK": "$\\angle BEF = 56^{\\circ}$", en: "$\\angle BEF = 56^{\\circ}$" },
        markNote: {
          "zh-HK": "在最右側頂點 $E$ 標出藍色角扇與 $56^{\\circ}$",
          en: "Mark blue angle wedge and $56^{\\circ}$ at rightmost vertex $E$",
        },
        highlightId: "h-given-bef",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "B", arm2: "F", tone: "primary", radius: 38, label: "56°", labelOffset: [-8, -2] },
          ],
        },
      },
      {
        id: "dm-q20-19-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle BDC$", en: "Find $\\angle BDC$" },
        markNote: {
          "zh-HK": "在左上角頂點 $D$ 標出紅色角扇與「?」",
          en: "Mark target angle wedge and '?' at top-left vertex $D$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "B", arm2: "C", tone: "target", radius: 34, label: "?", labelOffset: [8, 2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-isos-bef",
        cue: {
          "zh-HK": "等腰 $\\triangle BEF$（$BE = EF$，頂角 $\\angle BEF = 56^{\\circ}$）",
          en: "Isosceles $\\triangle BEF$ ($BE = EF$, apex $\\angle BEF = 56^{\\circ}$)",
        },
        translation: {
          "zh-HK": "右側 $\\triangle BEF$ 已經給齊等腰（$BE = EF$）與頂角 $56^{\\circ}$，馬上由「等腰三角形底角」與內角和可求左下底角 $\\angle EBF = \\frac{180^{\\circ} - \\angle BEF}{2}$！",
          en: "Right-side isosceles $\\triangle BEF$ ($BE = EF$) with apex $56^{\\circ}$ determines base angle $\\angle EBF = (180^{\\circ} - \\angle BEF)/2$!",
        },
        figureAction: {
          "zh-HK": "在等腰 $\\triangle BEF$ 鎖定底角 $\\angle EBF$",
          en: "Locate base angle $\\angle EBF$ in isosceles $\\triangle BEF$",
        },
        highlightId: "h-t-isos-bef",
        reasonChips: [
          {
            id: "rc-19q20-t1",
            label: { "zh-HK": "等腰三角形底角 (求 ∠EBF)", en: "base ∠s, isos. △ (find ∠EBF)" },
            highlightId: "h-t-isos-bef",
          },
        ],
      },
      {
        id: "t-alt-z",
        cue: {
          "zh-HK": "直線 $ABE$ 配菱形對邊 $DC \\parallel AB$（Z 字內錯角）",
          en: "Straight line $ABE$ + rhombus $DC \\parallel AB$ (Z-alternate angles)",
        },
        translation: {
          "zh-HK": "因為 $ABCD$ 是菱形，對邊 $DC \\parallel AB$；又因 $ABE$ 成一直線，所以整條底線 $DC \\parallel BE$！截線 $BC$ 形成標準 Z 字，由「平行線內錯角」把底角 $\\angle EBF$ 一步搬進菱形內角 $\\angle BCD$！",
          en: "Rhombus opposite sides give $DC \\parallel AB$, hence $DC \\parallel BE$ along line $ABE$. Transversal $BC$ forms a clean Z-shape, transferring $\\angle BCD = \\angle EBF$ by alternate angles!",
        },
        figureAction: {
          "zh-HK": "沿平行線 $DC \\parallel BE$ 畫出 Z 字，建立內錯角 $\\angle BCD = \\angle EBF$",
          en: "Trace the Z-shape across $DC \\parallel BE$ to equate $\\angle BCD = \\angle EBF$",
        },
        highlightId: "h-t-alt-z",
        reasonChips: [
          {
            id: "rc-19q20-t2",
            label: { "zh-HK": "菱形性質 + 平行線內錯角 (∠BCD = ∠EBF)", en: "prop. of rhombus + alt. ∠s" },
            highlightId: "h-t-alt-z",
          },
        ],
      },
      {
        id: "t-rhombus-props",
        cue: {
          "zh-HK": "菱形四邊相等（$BC = CD$ 令 $\\triangle BCD$ 成等腰三角形）",
          en: "Rhombus has all 4 sides equal ($BC = CD$ makes $\\triangle BCD$ isosceles)",
        },
        translation: {
          "zh-HK": "別忘記菱形的第二把武器——四條邊全部等長！所以 $BC = CD$，代表目標 $\\angle BDC$ 所在的 $\\triangle BCD$ 正是等腰三角形，得到頂角 $\\angle BCD$ 後即可算出底角 $\\angle BDC$！",
          en: "Use the second rhombus property—all four sides are equal! Thus $BC = CD$ makes $\\triangle BCD$ isosceles, so apex $\\angle BCD$ directly determines base angle $\\angle BDC$!",
        },
        figureAction: {
          "zh-HK": "凸顯等腰 $\\triangle BCD$（$BC = CD$），由頂角 $\\angle BCD$ 鎖定底角 $\\angle BDC$",
          en: "Highlight isosceles $\\triangle BCD$ ($BC = CD$) linking $\\angle BCD$ to $\\angle BDC$",
        },
        highlightId: "h-t-rhombus-bcd",
        reasonChips: [
          {
            id: "rc-19q20-t3",
            label: { "zh-HK": "菱形四邊相等 + 等腰三角形底角", en: "prop. of rhombus + base ∠s" },
            highlightId: "h-t-rhombus-bcd",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "19q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：鎖定等腰 $\\triangle BCD$（$BC = CD$），只缺頂角 $\\angle BCD$",
          en: "Goal: lock isosceles $\\triangle BCD$ ($BC = CD$); only need apex $\\angle BCD$",
        },
        questionPrompt: {
          "zh-HK": "目標 $\\angle BDC$ 落在 $\\triangle BCD$ 裡。因為 $ABCD$ 是菱形，邊 $BC$ 與 $CD$ 有什麼關係？於是還缺哪一隻角就能解出 $\\angle BDC$？",
          en: "Since $ABCD$ is a rhombus, how do $BC$ and $CD$ compare, and which single angle inside $\\triangle BCD$ determines $\\angle BDC$?",
        },
        move: {
          "zh-HK": "由菱形四邊相等得 $BC = CD$，故 $\\triangle BCD$ 是等腰三角形，只須求出頂角 $\\angle BCD$！",
          en: "Rhombus gives $BC = CD$ (isosceles $\\triangle BCD$), so we only need apex angle $\\angle BCD$!",
        },
        needsLabel: {
          "zh-HK": "藉平行線內錯角把 $\\angle BCD$ 轉到右側 $\\angle EBF$",
          en: "Connect $\\angle BCD$ to right-side $\\angle EBF$ via alternate angles",
        },
        reasoning: {
          from: { "zh-HK": "菱形四邊相等 (BC = CD) 與頂角 ∠BCD", en: "Rhombus BC = CD & apex ∠BCD" },
          theorem: { "zh-HK": "菱形性質 + 等腰三角形底角 (base ∠s, isos. △)", en: "prop. of rhombus + base ∠s, isos. △" },
          to: { "zh-HK": "目標底角 ∠BDC", en: "Target base angle ∠BDC" },
        },
        highlightId: "h-t-rhombus-bcd",
        reasonChips: [
          {
            id: "rc-19q20-l0",
            label: { "zh-HK": "菱形四邊相等 → 轉求 ∠BCD", en: "BC = CD → need ∠BCD" },
            highlightId: "h-t-rhombus-bcd",
          },
        ],
      },
      {
        id: "19q20-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "Z 字搬角：由 $DC \\parallel BE$ 得 $\\angle BCD = \\angle EBF$",
          en: "Z-transfer: $DC \\parallel BE$ gives $\\angle BCD = \\angle EBF$",
        },
        questionPrompt: {
          "zh-HK": "因為菱形對邊平行且 $ABE$ 為直線，$DC \\parallel BE$。沿著截線 $BC$，內角 $\\angle BCD$ 等於右側哪一隻角？",
          en: "With $DC \\parallel BE$ and transversal $BC$, which angle inside $\\triangle BEF$ equals $\\angle BCD$?",
        },
        move: {
          "zh-HK": "由「平行線內錯角」直接得出 $\\angle BCD = \\angle EBF$，把戰場轉移到已知條件齊全的 $\\triangle BEF$！",
          en: "Alternate angles give $\\angle BCD = \\angle EBF$, shifting directly into known $\\triangle BEF$!",
        },
        needsLabel: {
          "zh-HK": "在等腰 $\\triangle BEF$ 求出底角 $\\angle EBF$",
          en: "Find base angle $\\angle EBF$ in isosceles $\\triangle BEF$",
        },
        reasoning: {
          from: { "zh-HK": "菱形對邊 DC // AB、直線 ABE 與 ∠EBF", en: "Rhombus DC // AB, line ABE & ∠EBF" },
          theorem: { "zh-HK": "菱形性質 + 平行線內錯角 (alt. ∠s, DC // BE)", en: "prop. of rhombus + alt. ∠s, DC // BE" },
          to: { "zh-HK": "∠BCD = ∠EBF", en: "∠BCD = ∠EBF" },
        },
        highlightId: "h-t-alt-z",
        reasonChips: [
          {
            id: "rc-19q20-l1",
            label: { "zh-HK": "平行線內錯角 (∠BCD = ∠EBF)", en: "alt. ∠s, // lines" },
            highlightId: "h-t-alt-z",
          },
        ],
      },
      {
        id: "19q20-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "合流已知：等腰 $\\triangle BEF$（頂角 $\\angle BEF = 56^{\\circ}$）求底角 $\\angle EBF$",
          en: "Converged: isosceles $\\triangle BEF$ ($\\angle BEF = 56^{\\circ}$) gives base angle $\\angle EBF$",
        },
        questionPrompt: {
          "zh-HK": "在右側等腰 $\\triangle BEF$ 中已知 $BE = EF$ 與頂角 $\\angle BEF = 56^{\\circ}$，怎樣表出底角 $\\angle EBF$ 以接通全鏈？",
          en: "In right-side isosceles $\\triangle BEF$ with $BE = EF$ and apex $\\angle BEF = 56^{\\circ}$, how do we express base angle $\\angle EBF$?",
        },
        move: {
          "zh-HK": "在等腰 $\\triangle BEF$ 中因 $BE = EF$，兩底角相等，由三角形內角和得 $\\angle EBF = \\frac{180^{\\circ} - \\angle BEF}{2}$，直接接通題幹已知條件！",
          en: "In isosceles $\\triangle BEF$ ($BE = EF$), equal base angles and angle sum give $\\angle EBF = (180^{\\circ} - \\angle BEF)/2$, closing the chain at the givens!",
        },
        reasoning: {
          from: { "zh-HK": "等腰 △BEF（BE = EF）與頂角 ∠BEF = 56°", en: "Isosceles △BEF (BE = EF) & apex ∠BEF = 56°" },
          theorem: { "zh-HK": "等腰三角形底角 (base ∠s, isos. △) + 三角形內角和 (∠ sum of △)", en: "base ∠s, isos. △ + ∠ sum of △" },
          to: { "zh-HK": "底角 ∠EBF = (180° − ∠BEF) ÷ 2", en: "Base angle ∠EBF = (180° − ∠BEF) ÷ 2" },
        },
        highlightId: "h-t-isos-bef",
        reasonChips: [
          {
            id: "rc-19q20-l2",
            label: { "zh-HK": "等腰三角形底角 + 三角形內角和 → 求 ∠EBF", en: "base ∠s, isos. △ + ∠ sum → ∠EBF" },
            highlightId: "h-t-isos-bef",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "在等腰 $\\triangle BEF$ 求底角 $\\angle EBF = 62^{\\circ}$", en: "Find base angle $\\angle EBF = 62^{\\circ}$ in isosceles $\\triangle BEF$" },
        latex: [
          "\\because BE = EF,\\quad \\therefore \\angle EBF = \\angle EFB \\quad (\\text{等腰三角形底角})",
          "\\angle EBF = \\dfrac{180^{\\circ} - 56^{\\circ}}{2} = 62^{\\circ} \\quad (\\triangle \\text{內角和})",
        ],
        explanation: {
          "zh-HK": "在右側等腰 $\\triangle BEF$ 中，兩腰 $BE = EF$ 且頂角 $\\angle BEF = 56^{\\circ}$，故底角 $\\angle EBF = 62^{\\circ}$。",
          en: "Since $BE = EF$ and $\\angle BEF = 56^{\\circ}$, base angles of isosceles $\\triangle BEF$ give $\\angle EBF = 62^{\\circ}$.",
        },
        highlightId: "h-fwd-19q20-1",
        reasonChips: [
          {
            id: "rc-19q20-f1",
            label: { "zh-HK": "等腰三角形底角 (∠EBF = 62°)", en: "base ∠s, isos. △ (62°)" },
            highlightId: "h-fwd-19q20-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "E", arm2: "F", tone: "derived", radius: 34, label: "62°", labelOffset: [8, -4] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由菱形對邊平行與內錯角搬出 $\\angle BCD = 62^{\\circ}$", en: "Transfer $\\angle BCD = \\angle EBF = 62^{\\circ}$ via $DC \\parallel BE$" },
        latex: [
          "DC \\parallel AB \\implies DC \\parallel BE \\quad (\\text{菱形性質，因 } ABE \\text{ 為直線})",
          "\\angle BCD = \\angle EBF = 62^{\\circ} \\quad (\\text{平行線內錯角，因 } BCF \\text{ 為直線})",
        ],
        explanation: {
          "zh-HK": "由菱形性質得 $DC \\parallel AB$（因 $ABE$ 為直線，即 $DC \\parallel BE$）；又因 $BCF$ 為直線，截線 $BCF$ 給出內錯角相等：$\\angle BCD = \\angle EBF = 62^{\\circ}$。",
          en: "Rhombus opposite sides give $DC \\parallel AB$ (hence $DC \\parallel BE$ along line $ABE$); since $BCF$ is also a straight line, alternate angles across transversal $BCF$ yield $\\angle BCD = \\angle EBF = 62^{\\circ}$.",
        },
        highlightId: "h-fwd-19q20-2",
        reasonChips: [
          {
            id: "rc-19q20-f2",
            label: { "zh-HK": "菱形性質 + 平行線內錯角 (62°)", en: "prop. of rhombus + alt. ∠s" },
            highlightId: "h-fwd-19q20-2",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "B", arm2: "D", tone: "derived", radius: 30, label: "62°", labelOffset: [-6, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由菱形四邊相等證出 $\\triangle BCD$ 等腰（$\\angle BDC = \\angle DBC$）", en: "Use rhombus $BC = CD$ to identify isosceles $\\triangle BCD$" },
        latex: [
          "BC = CD \\quad (\\text{菱形性質})",
          "\\therefore \\angle BDC = \\angle DBC \\quad (\\text{等腰三角形底角})",
        ],
        explanation: {
          "zh-HK": "菱形四條邊長度相等，故 $BC = CD$，得出 $\\triangle BCD$ 兩底角 $\\angle BDC$ 與 $\\angle DBC$ 相等。",
          en: "All four sides of rhombus $ABCD$ are equal, so $BC = CD$ and base angles $\\angle BDC = \\angle DBC$.",
        },
        highlightId: "h-fwd-19q20-3",
        reasonChips: [
          {
            id: "rc-19q20-f3",
            label: { "zh-HK": "菱形四邊相等 + 等腰底角", en: "prop. of rhombus + base ∠s" },
            highlightId: "h-fwd-19q20-3",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "C", arm2: "D", tone: "derived", doubleArc: true, radius: 30, label: "59°", labelOffset: [0, -10] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "在 $\\triangle BCD$ 內角和解出 $\\angle BDC = 59^{\\circ}$", en: "Conclude $\\angle BDC = 59^{\\circ}$ in $\\triangle BCD$" },
        latex: "\\angle BDC = \\dfrac{180^{\\circ} - 62^{\\circ}}{2} = 59^{\\circ} \\quad (\\triangle \\text{內角和，選 C})",
        explanation: {
          "zh-HK": "把等腰 $\\triangle BCD$ 的頂角 $62^{\\circ}$ 代入內角和，算得底角 $\\angle BDC = \\frac{118^{\\circ}}{2} = 59^{\\circ}$（選 C）。",
          en: "By angle sum of isosceles $\\triangle BCD$, $\\angle BDC = (180^{\\circ} - 62^{\\circ})/2 = 59^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-19q20-4",
        reasonChips: [
          {
            id: "rc-19q20-f4",
            label: { "zh-HK": "三角形內角和得 59°", en: "∠ sum of △ → 59°" },
            highlightId: "h-fwd-19q20-4",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "B", arm2: "C", tone: "target", radius: 34, label: "59°", labelOffset: [8, 2] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "見到菱形題記住「兩把刷子」：(1) 對邊平行用來做 Z 字／F 字搬角；(2) 四邊相等立刻把對角線切出的兩個三角形變成等腰三角形（同時對角線亦平分內角）！",
      en: "Every rhombus brings two instant tools: opposite parallel sides for Z/F angle transfer, and four equal sides turning diagonal triangles into isosceles triangles!",
    },
    commonTrap: {
      "zh-HK": "把內錯角算出的 $\\angle BCD = 62^{\\circ}$ 直接當成答案（選 D），或誤認 $\\angle BDC$ 等於 $\\angle BEF = 56^{\\circ}$（選 B）。",
      en: "Stopping at $\\angle BCD = 62^{\\circ}$ picks Option D, while confusing $\\angle BDC$ with $\\angle BEF = 56^{\\circ}$ picks Option B.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯誤計算補角或多次減角得出 $48^{\\circ}$。", en: "Miscalculated supplementary angle ($48^{\\circ}$)." },
        check: { "zh-HK": "先求 $\\angle EBF = 62^{\\circ}$，再平分 $180^{\\circ} - 62^{\\circ} = 118^{\\circ}$ 得 $59^{\\circ}$。", en: "$62^{\\circ}$ leaves $118^{\\circ}$ split equally into $59^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "直接照抄題目中的 $\\angle BEF = 56^{\\circ}$ 當作答案。", en: "Copied given $\\angle BEF = 56^{\\circ}$." },
        check: { "zh-HK": "$56^{\\circ}$ 是等腰 $\\triangle BEF$ 的頂角，不等於 $\\angle BDC$；答案為 $59^{\\circ}$。", en: "$56^{\\circ}$ is the apex of $\\triangle BEF$, not $\\angle BDC = 59^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$59^{\\circ}$。", en: "Correct: $59^{\\circ}$." },
        check: { "zh-HK": "驗算：$\\angle EBF = \\angle BCD = 62^{\\circ}$，$59^{\\circ} + 59^{\\circ} + 62^{\\circ} = 180^{\\circ}$。", en: "Check: $59^{\\circ} + 59^{\\circ} + 62^{\\circ} = 180^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "停在第 2 步求出的 $\\angle BCD = \\angle EBF = 62^{\\circ}$ 誤選 D。", en: "Stopped at $\\angle BCD = 62^{\\circ}$." },
        check: { "zh-HK": "$62^{\\circ}$ 是等腰 $\\triangle BCD$ 的頂角，底角 $\\angle BDC = 59^{\\circ}$。", en: "$62^{\\circ}$ is apex $\\angle BCD$; base angle $\\angle BDC = 59^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle BDC$", en: "Target: $\\angle BDC$" },
        angles: [{ vertex: "D", arm1: "B", arm2: "C", tone: "target", radius: 34, label: "?", labelOffset: [8, 2] }],
      },
      "h-given-rhombus": {
        id: "h-given-rhombus",
        caption: { "zh-HK": "題幹直接資料：菱形 $ABCD$（四邊相等、對邊平行）", en: "Direct stem data: rhombus $ABCD$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
      },
      "h-given-beef": {
        id: "h-given-beef",
        caption: { "zh-HK": "題幹直接資料：$BE = EF$", en: "Direct stem data: $BE = EF$" },
        segments: [
          { a: "B", b: "E", tone: "primary", tickCount: 2 },
          { a: "E", b: "F", tone: "primary", tickCount: 2 },
        ],
      },
      "h-given-bef": {
        id: "h-given-bef",
        caption: { "zh-HK": "題幹直接資料：$\\angle BEF = 56^{\\circ}$", en: "Direct stem data: $\\angle BEF = 56^{\\circ}$" },
        angles: [{ vertex: "E", arm1: "B", arm2: "F", tone: "primary", radius: 38, label: "56°", labelOffset: [-8, -2] }],
      },
      "h-t-isos-bef": {
        id: "h-t-isos-bef",
        caption: { "zh-HK": "等腰 $\\triangle BEF$（$BE = EF$）：底角 $\\angle EBF = 62^{\\circ}$", en: "Isosceles $\\triangle BEF$: base angle $\\angle EBF = 62^{\\circ}$" },
        polygons: [{ points: ["B", "E", "F"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "B", arm2: "F", tone: "secondary", radius: 38, label: "56°", labelOffset: [-8, -2] },
          { vertex: "B", arm1: "E", arm2: "F", tone: "derived", radius: 34, label: "62°", labelOffset: [8, -4] },
        ],
      },
      "h-t-alt-z": {
        id: "h-t-alt-z",
        caption: { "zh-HK": "平行線 $DC \\parallel BE$ 形成 Z 字內錯角：$\\angle BCD = \\angle EBF = 62^{\\circ}$", en: "Z-alternate angles ($DC \\parallel BE$): $\\angle BCD = 62^{\\circ}$" },
        segments: [
          { a: "D", b: "C", tone: "secondary", parallelCount: 1 },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "E", tone: "secondary", parallelCount: 1 },
        ],
        angles: [
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", radius: 34, label: "62°", labelOffset: [8, -4] },
          { vertex: "C", arm1: "B", arm2: "D", tone: "derived", radius: 30, label: "62°", labelOffset: [-6, 4] },
        ],
      },
      "h-t-rhombus-bcd": {
        id: "h-t-rhombus-bcd",
        caption: { "zh-HK": "菱形 $BC = CD$ 令 $\\triangle BCD$ 等腰，由頂角 $62^{\\circ}$ 解出 $59^{\\circ}$", en: "Isosceles $\\triangle BCD$ ($BC = CD$): solve $59^{\\circ}$ from $62^{\\circ}$" },
        polygons: [{ points: ["B", "C", "D"], tone: "derived" }],
        segments: [
          { a: "B", b: "C", tone: "derived", tickCount: 1 },
          { a: "C", b: "D", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "secondary", radius: 30, label: "62°", labelOffset: [-6, 4] },
          { vertex: "D", arm1: "B", arm2: "C", tone: "target", radius: 34, label: "?", labelOffset: [8, 2] },
        ],
      },
      "h-fwd-19q20-1": {
        id: "h-fwd-19q20-1",
        caption: { "zh-HK": "等腰 $\\triangle BEF$ 求底角 $\\angle EBF = 62^{\\circ}$", en: "Base angle $\\angle EBF = 62^{\\circ}$" },
        polygons: [{ points: ["B", "E", "F"], tone: "derived" }],
        angles: [
          { vertex: "E", arm1: "B", arm2: "F", tone: "secondary", radius: 38, label: "56°", labelOffset: [-8, -2] },
          { vertex: "B", arm1: "E", arm2: "F", tone: "derived", radius: 34, label: "62°", labelOffset: [8, -4] },
        ],
      },
      "h-fwd-19q20-2": {
        id: "h-fwd-19q20-2",
        caption: { "zh-HK": "由平行線內錯角搬出 $\\angle BCD = 62^{\\circ}$", en: "Alternate angles ($DC \\parallel BE$): $\\angle BCD = 62^{\\circ}$" },
        segments: [
          { a: "D", b: "C", tone: "secondary" },
          { a: "B", b: "C", tone: "derived" },
          { a: "B", b: "E", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "E", arm2: "F", tone: "secondary", radius: 34, label: "62°", labelOffset: [8, -4] },
          { vertex: "C", arm1: "B", arm2: "D", tone: "derived", radius: 30, label: "62°", labelOffset: [-6, 4] },
        ],
      },
      "h-fwd-19q20-3": {
        id: "h-fwd-19q20-3",
        caption: { "zh-HK": "菱形 $BC = CD$ 得出等腰 $\\triangle BCD$（$\\angle BDC = \\angle DBC$）", en: "Rhombus $BC = CD$ gives $\\angle BDC = \\angle DBC$" },
        polygons: [{ points: ["B", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "B", arm1: "C", arm2: "D", tone: "derived", doubleArc: true, radius: 30, label: "59°", labelOffset: [0, -10] },
          { vertex: "D", arm1: "B", arm2: "C", tone: "derived", doubleArc: true, radius: 34, label: "59°", labelOffset: [8, 2] },
        ],
      },
      "h-fwd-19q20-4": {
        id: "h-fwd-19q20-4",
        caption: { "zh-HK": "$\\triangle BCD$ 內角和解出 $\\angle BDC = 59^{\\circ}$", en: "$\\angle BDC = 59^{\\circ}$ in $\\triangle BCD$" },
        polygons: [{ points: ["B", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "secondary", radius: 30, label: "62°", labelOffset: [-6, 4] },
          { vertex: "B", arm1: "C", arm2: "D", tone: "secondary", radius: 30, label: "59°", labelOffset: [0, -10] },
          { vertex: "D", arm1: "B", arm2: "C", tone: "target", radius: 34, label: "59°", labelOffset: [8, 2] },
        ],
      },
    },
  },
];
