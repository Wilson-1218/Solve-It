import type { LabPrototype } from "../types.ts";

export const WAVE_5_2017: LabPrototype[] = [
  {
    id: "dse-2017-p2-q40",
    questionId: "dse-2017-p2-q40",
    wave: 5,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 5 · 切線垂直半徑與連半徑雙等腰（Section B）",
      en: "Wave 5 · Tangent ⊥ Radius & Twin Isosceles Radii (Section B)",
    },
    title: {
      "zh-HK": "2017 P2 Q40 · 連輔助半徑 $OB$ 拆雙等腰：$22^{\\circ} + 26^{\\circ} = 48^{\\circ}$ 秒殺",
      en: "2017 P2 Q40 · Join Radius $OB$ to Split Twin Isosceles Triangles: $22^{\\circ} + 26^{\\circ} = 48^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 切線垂直於半徑與同圓半徑相等",
      en: "cp-11 Circle Properties · Tangent ⊥ Radius & Equal Radii",
    },
    summary: {
      "zh-HK":
        "題目已畫出兩條半徑 $OA$、$OC$ 及切線 $DE$，只差最後一條輔助半徑 $OB$！先由切線垂直於半徑得 $\\angle OAD = 90^{\\circ}$，立即算出 $\\angle OAB = 90^{\\circ} - 68^{\\circ} = 22^{\\circ}$；連 $OB$ 後，由於 $OA = OB = OC$（同圓半徑相等），兩隻等腰三角形同時送出 $\\angle OBA = 22^{\\circ}$ 與 $\\angle OBC = 26^{\\circ}$，直接相加得 $\\angle ABC = 22^{\\circ} + 26^{\\circ} = 48^{\\circ}$！",
      en: "Join radius $OB$! Since tangent $DE \\perp OA$, $\\angle OAD = 90^{\\circ}$, giving $\\angle OAB = 90^{\\circ} - 68^{\\circ} = 22^{\\circ}$. Equal radii $OA = OB = OC$ make both $\\triangle OAB$ and $\\triangle OBC$ isosceles, so $\\angle OBA = 22^{\\circ}$ and $\\angle OBC = 26^{\\circ}$, giving $\\angle ABC = 22^{\\circ} + 26^{\\circ} = 48^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$O$ 為圓 $ABC$ 的圓心", en: "$O$ is the centre of the circle $ABC$" },
        translationId: "t-radii-ob",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$DE$ 為該圓在 $A$ 的切線", en: "$DE$ is the tangent to the circle at $A$" },
        translationId: "t-tan-perp",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle BAD = 68^{\\circ}$ 及 $\\angle BCO = 26^{\\circ}$", en: "$\\angle BAD = 68^{\\circ}$ and $\\angle BCO = 26^{\\circ}$" },
        translationId: "t-sum-48",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle ABC =$", en: "$\\angle ABC =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q40-17-bad",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BAD = 68^{\\circ}$", en: "$\\angle BAD = 68^{\\circ}$" },
        markNote: {
          "zh-HK": "在切點 $A$ 左側標出 $\\angle BAD = 68^{\\circ}$",
          en: "Mark $\\angle BAD = 68^{\\circ}$ on the left of tangent point $A$",
        },
        highlightId: "h-given-bad",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "D", tone: "primary", label: "68°", radius: 32 },
          ],
        },
      },
      {
        id: "dm-q40-17-bco",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BCO = 26^{\\circ}$", en: "$\\angle BCO = 26^{\\circ}$" },
        markNote: {
          "zh-HK": "在右側頂點 $C$ 標出 $\\angle BCO = 26^{\\circ}$",
          en: "Mark $\\angle BCO = 26^{\\circ}$ at vertex $C$",
        },
        highlightId: "h-given-bco",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "B", arm2: "O", tone: "primary", label: "26°", radius: 34 },
          ],
        },
      },
      {
        id: "dm-q40-17-radii",
        kind: "equal",
        kindLabel: { "zh-HK": "同圓半徑", en: "Equal radii" },
        stemFact: { "zh-HK": "$OA = OC$（半徑），切線 $DE$ 觸點 $A$", en: "$OA = OC$ (radii), tangent $DE$ at $A$" },
        markNote: {
          "zh-HK": "在半徑 $OA$ 與 $OC$ 上加上等長記號",
          en: "Mark equal ticks on radii $OA$ and $OC$",
        },
        highlightId: "h-given-radii",
        persistentOverlay: {
          segments: [
            { a: "O", b: "A", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "O", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q40-17-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ABC$", en: "Find $\\angle ABC$" },
        markNote: {
          "zh-HK": "在左上頂點 $B$ 標上紅色「?」",
          en: "Mark target $\\angle ABC$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "C", tone: "target", label: "?", radius: 20 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-tan-perp",
        cue: {
          "zh-HK": "切線 $DE$ 遇上半徑 $OA \\implies \\angle OAD = 90^{\\circ}$",
          en: "Tangent $DE$ meets radius $OA \\implies \\angle OAD = 90^{\\circ}$",
        },
        translation: {
          "zh-HK": "切線垂直於半徑（tangent $\\perp$ radius）直接送出直角 $\\angle OAD = 90^{\\circ}$！減去已知的 $\\angle BAD = 68^{\\circ}$，即可得出夾角 $\\angle OAB = 90^{\\circ} - \\angle BAD$！",
          en: "Tangent $\\perp$ radius gives $\\angle OAD = 90^{\\circ}$, so subtracting given $\\angle BAD = 68^{\\circ}$ determines $\\angle OAB = 90^{\\circ} - \\angle BAD$!",
        },
        figureAction: {
          "zh-HK": "在點 $A$ 標直角 $90^{\\circ}$，以 $90^{\\circ} - \\angle BAD$ 讀出夾角 $\\angle OAB$",
          en: "Mark $90^{\\circ}$ at $A$ to express $\\angle OAB = 90^{\\circ} - \\angle BAD$",
        },
        highlightId: "h-fwd-17q40-1",
        reasonChips: [
          {
            id: "rc-17q40-t1",
            label: { "zh-HK": "切線垂直於半徑 (∠OAD = 90°)", en: "tangent ⊥ radius (90°)" },
            highlightId: "h-fwd-17q40-1",
          },
        ],
      },
      {
        id: "t-radii-ob",
        cue: {
          "zh-HK": "圓心 $O$ 連第三條半徑 $OB$：把 $\\angle ABC$ 拆成左右兩隻等腰底角",
          en: "Join radius $OB$ to split $\\angle ABC$ into two isosceles base angles",
        },
        translation: {
          "zh-HK": "連半徑 $OB$ 後，三條半徑 $OA = OB = OC$（同圓半徑相等）瞬間把圖拆成 $\\triangle OAB$ 與 $\\triangle OBC$ 兩隻等腰三角形！",
          en: "Joining $OB$ gives $OA = OB = OC$ (radii), splitting $\\angle ABC$ cleanly into $\\angle OBA + \\angle OBC$!",
        },
        figureAction: {
          "zh-HK": "連虛線半徑 $OB$，啟動 $\\triangle OAB$ 與 $\\triangle OBC$ 雙等腰",
          en: "Draw dashed radius $OB$ for twin isosceles triangles",
        },
        highlightId: "h-fwd-17q40-2",
        reasonChips: [
          {
            id: "rc-17q40-t2",
            label: { "zh-HK": "同圓半徑相等 (OA = OB = OC)", en: "radii (OA = OB = OC)" },
            highlightId: "h-fwd-17q40-2",
          },
        ],
      },
      {
        id: "t-sum-48",
        cue: {
          "zh-HK": "將兩隻等腰底角 $\\angle OBA$ 與 $\\angle OBC$ 直接相加",
          en: "Add the two isosceles base angles $\\angle OBA + \\angle OBC$",
        },
        translation: {
          "zh-HK": "在等腰 $\\triangle OAB$ 得 $\\angle OBA = \\angle OAB$；在等腰 $\\triangle OBC$ 得 $\\angle OBC = \\angle BCO = 26^{\\circ}$；把兩隻底角相加即得目標角 $\\angle ABC = \\angle OBA + \\angle OBC$！",
          en: "Isosceles $\\triangle OAB$ gives $\\angle OBA = \\angle OAB$ and isosceles $\\triangle OBC$ gives $\\angle OBC = \\angle BCO = 26^{\\circ}$, so adding them yields $\\angle ABC = \\angle OBA + \\angle OBC$!",
        },
        figureAction: {
          "zh-HK": "在頂點 $B$ 標出等腰底角 $\\angle OBA$ 與 $\\angle OBC = 26^{\\circ}$，合併得 $\\angle ABC$",
          en: "Mark base angles $\\angle OBA$ and $\\angle OBC = 26^{\\circ}$ at $B$ and combine them for $\\angle ABC$",
        },
        highlightId: "h-fwd-17q40-4",
        reasonChips: [
          {
            id: "rc-17q40-t3",
            label: { "zh-HK": "等腰底角相加 (∠OBA + ∠OBC)", en: "base ∠s sum (∠OBA + ∠OBC)" },
            highlightId: "h-fwd-17q40-4",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "17q40-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連半徑 $OB$，把 $\\angle ABC$ 拆成 $\\angle OBA + \\angle OBC$",
          en: "Goal: join radius $OB$ to write $\\angle ABC = \\angle OBA + \\angle OBC$",
        },
        questionPrompt: {
          "zh-HK": "已知角度分別藏在底部的 $A$ 和右側的 $C$，連哪條輔助線可以一次接通 $B$ 與圓心 $O$？",
          en: "Which single auxiliary line links $B$ to centre $O$ and connects both given angles?",
        },
        move: {
          "zh-HK": "連輔助線段 $OB$！把 $\\angle ABC$ 一分為二成 $\\angle OBA$（支線 A）與 $\\angle OBC$（支線 B），分開兩支各求一角再相加！",
          en: "Join radius $OB$! Split $\\angle ABC$ into $\\angle OBA$ (Branch A) + $\\angle OBC$ (Branch B), find each angle separately, and add!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\angle OBA$ 與 $\\angle OBC$",
          en: "Find $\\angle OBA$ (A) and $\\angle OBC$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "輔助半徑 OB 把目標角拆成 ∠OBA 與 ∠OBC", en: "Aux radius OB splitting target into ∠OBA & ∠OBC" },
          theorem: { "zh-HK": "相鄰角合併 (adjacent angle sum)", en: "Adjacent angle sum" },
          to: { "zh-HK": "目標角 ∠ABC = ∠OBA + ∠OBC", en: "Target ∠ABC = ∠OBA + ∠OBC" },
        },
        highlightId: "h-fwd-17q40-4",
        unlockAuxOps: [
          { op: "addSegment", a: "O", b: "B", role: "solution", solutionStep: 1 },
        ],
        reasonChips: [
          {
            id: "rc-17q40-l0",
            label: { "zh-HK": "連半徑 OB 拆角", en: "Join radius OB" },
            highlightId: "h-fwd-17q40-4",
          },
        ],
      },
      {
        id: "17q40-l1-a",
        layer: 1,
        branch: "A",
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "支線 A：由 $OA = OB$ 等腰底角，把 $\\angle OBA$ 轉成求 $\\angle OAB$",
          en: "Branch A: equal radii $OA = OB$ redirect $\\angle OBA$ to $\\angle OAB$",
        },
        questionPrompt: {
          "zh-HK": "在 $\\triangle OAB$ 中，$OA$ 與 $OB$ 都是半徑，$\\angle OBA$ 等於哪隻角？",
          en: "In isosceles $\\triangle OAB$, which angle equals $\\angle OBA$?",
        },
        move: {
          "zh-HK": "同圓半徑相等 $OA = OB$ $\\implies \\angle OBA = \\angle OAB$（等腰三角形底角），只要從切線直角算出 $\\angle OAB$！",
          en: "Since $OA = OB$ (radii), $\\angle OBA = \\angle OAB$ (base $\\angle$s, isos. $\\triangle$)!",
        },
        needsLabel: {
          "zh-HK": "由切線垂直半徑算 $\\angle OAB$",
          en: "Use tangent $\\perp$ radius to find $\\angle OAB$",
        },
        reasoning: {
          from: { "zh-HK": "同圓半徑 OA = OB 與待求 ∠OAB", en: "Equal radii OA = OB & needed ∠OAB" },
          theorem: { "zh-HK": "同圓半徑相等 (radii) + 等腰三角形底角 (base ∠s, isos. △)", en: "Equal radii + base ∠s, isos. △" },
          to: { "zh-HK": "∠OBA = ∠OAB", en: "∠OBA = ∠OAB" },
        },
        highlightId: "h-fwd-17q40-2",
        reasonChips: [
          {
            id: "rc-17q40-l1a",
            label: { "zh-HK": "同圓半徑相等＋等腰底角", en: "radii + base ∠s, isos. △" },
            highlightId: "h-fwd-17q40-2",
          },
        ],
      },
      {
        id: "17q40-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由 $OB = OC$ 等腰底角直接得 $\\angle OBC = 26^{\\circ}$",
          en: "Branch B reaches givens: $OB = OC \\implies \\angle OBC = \\angle BCO = 26^{\\circ}$",
        },
        questionPrompt: {
          "zh-HK": "在右側 $\\triangle OBC$ 中，$OB = OC$ 給出 $\\angle OBC$ 等於多少度？",
          en: "Since $OB = OC$ in $\\triangle OBC$, what is $\\angle OBC$ directly?",
        },
        move: {
          "zh-HK": "同圓半徑相等 $OB = OC$，等腰三角形底角立得 $\\angle OBC = \\angle BCO = 26^{\\circ}$！",
          en: "Since $OB = OC$ (radii), base $\\angle$s of isosceles $\\triangle OBC$ give $\\angle OBC = 26^{\\circ}$ directly!",
        },
        reasoning: {
          from: { "zh-HK": "同圓半徑 OB = OC 與已知 ∠BCO = 26°", en: "Equal radii OB = OC & given ∠BCO = 26°" },
          theorem: { "zh-HK": "同圓半徑相等 (radii) + 等腰三角形底角 (base ∠s, isos. △)", en: "Equal radii + base ∠s, isos. △" },
          to: { "zh-HK": "∠OBC = ∠BCO = 26°", en: "∠OBC = ∠BCO = 26°" },
        },
        highlightId: "h-fwd-17q40-3",
        reasonChips: [
          {
            id: "rc-17q40-l1b",
            label: { "zh-HK": "等腰底角 (∠OBC = 26°)", en: "base ∠s, isos. △ (26°)" },
            highlightId: "h-fwd-17q40-3",
          },
        ],
      },
      {
        id: "17q40-l2-a",
        layer: 2,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：切線 $DE \\perp OA \\implies \\angle OAB = 90^{\\circ} - \\angle BAD$",
          en: "Branch A reaches givens: tangent $DE \\perp OA \\implies \\angle OAB = 90^{\\circ} - \\angle BAD$",
        },
        questionPrompt: {
          "zh-HK": "切線 $DE$ 與半徑 $OA$ 夾出多少度的角？怎樣用它與已知的 $\\angle BAD = 68^{\\circ}$ 表達 $\\angle OAB$？",
          en: "What angle does tangent $DE$ make with radius $OA$, and how does that give $\\angle OAB$ from $\\angle BAD = 68^{\\circ}$?",
        },
        move: {
          "zh-HK": "切線垂直於半徑得 $\\angle OAD = 90^{\\circ}$，故 $\\angle OAB = 90^{\\circ} - \\angle BAD$ 並傳到 $\\angle OBA$；與支線 B 的 $\\angle OBC = 26^{\\circ}$ 相加即求得 $\\angle ABC$！",
          en: "Tangent $\\perp$ radius gives $\\angle OAD = 90^{\\circ}$, so $\\angle OAB = 90^{\\circ} - \\angle BAD$ transfers to $\\angle OBA$ and adds with $\\angle OBC = 26^{\\circ}$ for $\\angle ABC$!",
        },
        reasoning: {
          from: { "zh-HK": "切線 DE、半徑 OA 與已知 ∠BAD = 68°", en: "Tangent DE, radius OA & given ∠BAD = 68°" },
          theorem: { "zh-HK": "切線垂直於半徑 (tangent ⊥ radius)", en: "Tangent perpendicular to radius (tangent ⊥ radius)" },
          to: { "zh-HK": "∠OAD = 90° → ∠OAB = 90° − ∠BAD", en: "∠OAD = 90° → ∠OAB = 90° − ∠BAD" },
        },
        highlightId: "h-fwd-17q40-1",
        reasonChips: [
          {
            id: "rc-17q40-l2a",
            label: { "zh-HK": "切線垂直於半徑 (∠OAD = 90°)", en: "tangent ⊥ radius (90°)" },
            highlightId: "h-fwd-17q40-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由切線垂直於半徑求 $\\angle OAB = 22^{\\circ}$", en: "Tangent $\\perp$ radius gives $\\angle OAB = 22^{\\circ}$" },
        latex: [
          "\\angle OAD = 90^{\\circ} \\quad (\\text{切線垂直於半徑})",
          "\\angle OAB = 90^{\\circ} - \\angle BAD = 90^{\\circ} - 68^{\\circ} = 22^{\\circ}",
        ],
        explanation: {
          "zh-HK": "$DE$ 為圓在 $A$ 點的切線、$OA$ 為半徑，故 $\\angle OAD = 90^{\\circ}$，減去 $68^{\\circ}$ 立得 $\\angle OAB = 22^{\\circ}$。",
          en: "Since tangent $DE \\perp$ radius $OA$, $\\angle OAD = 90^{\\circ}$, so $\\angle OAB = 90^{\\circ} - 68^{\\circ} = 22^{\\circ}$.",
        },
        highlightId: "h-fwd-17q40-1",
        reasonChips: [
          {
            id: "rc-17q40-f1",
            label: { "zh-HK": "切線垂直於半徑 (22°)", en: "tangent ⊥ radius (22°)" },
            highlightId: "h-fwd-17q40-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "O", arm2: "E", tone: "derived", rightAngle: true, radius: 13 },
                { vertex: "A", arm1: "O", arm2: "B", tone: "derived", label: "22°", radius: 42 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連半徑 $OB$，在等腰 $\\triangle OAB$ 得 $\\angle OBA = 22^{\\circ}$", en: "Join radius $OB$: isosceles $\\triangle OAB$ gives $\\angle OBA = 22^{\\circ}$" },
        latex: "OA = OB \\; (\\text{同圓半徑相等}) \\implies \\angle OBA = \\angle OAB = 22^{\\circ} \\quad (\\text{等腰三角形底角})",
        explanation: {
          "zh-HK": "連輔助半徑 $OB$，因為 $OA = OB$，等腰 $\\triangle OAB$ 的底角 $\\angle OBA = 22^{\\circ}$。",
          en: "Join radius $OB$. Equal radii $OA = OB$ give base $\\angle OBA = \\angle OAB = 22^{\\circ}$.",
        },
        highlightId: "h-fwd-17q40-2",
        reasonChips: [
          {
            id: "rc-17q40-f2",
            label: { "zh-HK": "同圓半徑相等＋等腰底角 (22°)", en: "radii + base ∠s (22°)" },
            highlightId: "h-fwd-17q40-2",
            derivedOverlay: {
              segments: [
                { a: "O", b: "B", tone: "derived", tickCount: 1, strokeHidden: true },
              ],
              angles: [
                { vertex: "B", arm1: "A", arm2: "O", tone: "derived", label: "22°", radius: 56 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在等腰 $\\triangle OBC$ 得 $\\angle OBC = 26^{\\circ}$", en: "Isosceles $\\triangle OBC$ gives $\\angle OBC = 26^{\\circ}$" },
        latex: "OB = OC \\; (\\text{同圓半徑相等}) \\implies \\angle OBC = \\angle BCO = 26^{\\circ} \\quad (\\text{等腰三角形底角})",
        explanation: {
          "zh-HK": "同樣因 $OB = OC$（半徑相等），等腰 $\\triangle OBC$ 的底角 $\\angle OBC = 26^{\\circ}$。",
          en: "Similarly, $OB = OC$ (radii) gives $\\angle OBC = \\angle BCO = 26^{\\circ}$.",
        },
        highlightId: "h-fwd-17q40-3",
        reasonChips: [
          {
            id: "rc-17q40-f3",
            label: { "zh-HK": "同圓半徑相等＋等腰底角 (26°)", en: "radii + base ∠s (26°)" },
            highlightId: "h-fwd-17q40-3",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "O", arm2: "C", tone: "derived", label: "26°", radius: 58 },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "兩角相加得 $\\angle ABC = 48^{\\circ}$", en: "Add the two parts to get $\\angle ABC = 48^{\\circ}$" },
        latex: "\\angle ABC = \\angle OBA + \\angle OBC = 22^{\\circ} + 26^{\\circ} = 48^{\\circ} \\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "把 $\\angle ABC$ 的兩部分 $22^{\\circ}$ 與 $26^{\\circ}$ 相加，立得 $\\angle ABC = 48^{\\circ}$（選 B）。",
          en: "Adding $\\angle OBA = 22^{\\circ}$ and $\\angle OBC = 26^{\\circ}$ gives $\\angle ABC = 48^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-17q40-4",
        reasonChips: [
          {
            id: "rc-17q40-f4",
            label: { "zh-HK": "22° + 26° = 48°", en: "22° + 26° = 48°" },
            highlightId: "h-fwd-17q40-4",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "target", label: "48°", radius: 20 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "圖中有圓心 $O$ 且連了兩條半徑時，補上第三條半徑 $OB$ 就能把圓周角拆成兩隻等腰底角直接相加！亦可用另法驗證：連 $AC$ 由交錯弓形的圓周角得 $\\angle ACB = 68^{\\circ} \\implies \\angle OCA = 42^{\\circ} \\implies \\angle AOC = 96^{\\circ} \\implies \\angle ABC = 48^{\\circ}$。",
      en: "Whenever centre $O$ has two radii drawn, joining the third radius $OB$ splits the inscribed angle into two instant isosceles base angles! (Alt check: $\\angle ACB = 68^{\\circ} \\implies \\angle OCA = 42^{\\circ} \\implies \\angle AOC = 96^{\\circ} \\implies \\angle ABC = 48^{\\circ}$.)",
    },
    commonTrap: {
      "zh-HK": "直接拿 $68^{\\circ} - 26^{\\circ} = 42^{\\circ}$（選 A），忘記 $68^{\\circ}$ 是弦切與切線夾角而非半徑夾角！",
      en: "Subtracting $68^{\\circ} - 26^{\\circ} = 42^{\\circ}$ (Option A) forgets to take $90^{\\circ} - 68^{\\circ} = 22^{\\circ}$ first!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "直接用 $68^{\\circ} - 26^{\\circ} = 42^{\\circ}$，沒先用切線垂直半徑求 $22^{\\circ}$。", en: "Subtracted $68^{\\circ} - 26^{\\circ} = 42^{\\circ}$ directly." },
        check: { "zh-HK": "$\\angle OAB = 90^{\\circ} - 68^{\\circ} = 22^{\\circ}$，再加 $26^{\\circ}$ 得 $48^{\\circ}$。", en: "$22^{\\circ} + 26^{\\circ} = 48^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$48^{\\circ}$。", en: "Correct: $48^{\\circ}$." },
        check: { "zh-HK": "另法驗算：$\\angle AOC = 180^{\\circ} - 2(68^{\\circ} - 26^{\\circ}) = 96^{\\circ}$，圓周角為 $96^{\\circ} \\div 2 = 48^{\\circ}$！", en: "Alt check: $\\angle AOC = 96^{\\circ} \\implies \\angle ABC = 48^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "算錯補角或誤把 $26^{\\circ} \\times 2 = 52^{\\circ}$ 附近湊成 $54^{\\circ}$。", en: "Miscalculated complementary angle ($54^{\\circ}$)." },
        check: { "zh-HK": "兩隻等腰底角分別為 $22^{\\circ}$ 與 $26^{\\circ}$，和為 $48^{\\circ}$。", en: "Sum of $22^{\\circ}$ and $26^{\\circ}$ is $48^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤用 $90^{\\circ} - 26^{\\circ} = 64^{\\circ}$。", en: "Computed $90^{\\circ} - 26^{\\circ} = 64^{\\circ}$." },
        check: { "zh-HK": "$C$ 點並非切點，應由 $22^{\\circ} + 26^{\\circ} = 48^{\\circ}$ 求得。", en: "$C$ is not a point of tangency; answer is $48^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ABC$", en: "Target: $\\angle ABC$" },
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "target", label: "?", radius: 20 }],
      },
      "h-given-bad": {
        id: "h-given-bad",
        caption: { "zh-HK": "題幹直接資料：$\\angle BAD = 68^{\\circ}$", en: "Direct stem data: $\\angle BAD = 68^{\\circ}$" },
        angles: [{ vertex: "A", arm1: "B", arm2: "D", tone: "primary", label: "68°", radius: 32 }],
      },
      "h-given-bco": {
        id: "h-given-bco",
        caption: { "zh-HK": "題幹直接資料：$\\angle BCO = 26^{\\circ}$", en: "Direct stem data: $\\angle BCO = 26^{\\circ}$" },
        angles: [{ vertex: "C", arm1: "B", arm2: "O", tone: "primary", label: "26°", radius: 34 }],
      },
      "h-given-radii": {
        id: "h-given-radii",
        caption: { "zh-HK": "題幹直接資料：同圓半徑 $OA = OC$", en: "Direct stem data: radii $OA = OC$" },
        segments: [
          { a: "O", b: "A", tone: "primary", tickCount: 1 },
          { a: "O", b: "C", tone: "primary", tickCount: 1 },
        ],
      },
      "h-fwd-17q40-1": {
        id: "h-fwd-17q40-1",
        caption: { "zh-HK": "切線垂直於半徑：$\\angle OAD = 90^{\\circ} \\implies \\angle OAB = 22^{\\circ}$", en: "Tangent $\\perp$ radius $\\implies \\angle OAB = 22^{\\circ}$" },
        angles: [
          { vertex: "A", arm1: "O", arm2: "E", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "A", arm1: "O", arm2: "B", tone: "derived", label: "22°", radius: 42 },
        ],
      },
      "h-fwd-17q40-2": {
        id: "h-fwd-17q40-2",
        caption: { "zh-HK": "連半徑 $OB$，等腰 $\\triangle OAB$ 得 $\\angle OBA = 22^{\\circ}$", en: "Isosceles $\\triangle OAB$: $\\angle OBA = 22^{\\circ}$" },
        polygons: [{ points: ["O", "A", "B"], tone: "secondary" }],
        segments: [
          { a: "O", b: "A", tone: "derived", tickCount: 1 },
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "O", tone: "derived", label: "22°", radius: 56 },
        ],
      },
      "h-fwd-17q40-3": {
        id: "h-fwd-17q40-3",
        caption: { "zh-HK": "等腰 $\\triangle OBC$ 得 $\\angle OBC = \\angle BCO = 26^{\\circ}$", en: "Isosceles $\\triangle OBC$: $\\angle OBC = 26^{\\circ}$" },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary" }],
        segments: [
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
          { a: "O", b: "C", tone: "derived", tickCount: 1 },
        ],
        angles: [
          { vertex: "B", arm1: "O", arm2: "C", tone: "derived", label: "26°", radius: 58 },
        ],
      },
      "h-fwd-17q40-4": {
        id: "h-fwd-17q40-4",
        caption: { "zh-HK": "合併得 $\\angle ABC = 22^{\\circ} + 26^{\\circ} = 48^{\\circ}$", en: "$\\angle ABC = 22^{\\circ} + 26^{\\circ} = 48^{\\circ}$" },
        angles: [
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", label: "48°", radius: 20 },
        ],
      },
    },
  },
  {
    id: "dse-2017-p2-q21",
    questionId: "dse-2017-p2-q21",
    wave: 5,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 5 · 直徑半圓直角、等弦與圓內接四邊形（Section A）",
      en: "Wave 5 · Diameter 90°, Equal Chords & Cyclic Quad (Section A)",
    },
    title: {
      "zh-HK": "2017 P2 Q21 · 連 $BD$ 觸發 $90^{\\circ}$ 切出等腰 $20^{\\circ}$，對角互補得 $\\angle BED = 40^{\\circ}$",
      en: "2017 P2 Q21 · Join $BD$ for $90^{\\circ}$ → Isosceles $20^{\\circ}$ → $\\angle BED = 40^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 半圓上的圓周角、等腰三角形與圓內接四邊形",
      en: "cp-11 Circle Properties · Angle in Semi-circle, Isosceles △ & Cyclic Quad",
    },
    summary: {
      "zh-HK":
        "看到直徑 $AD$，立刻連輔助弦 $BD$ 召喚半圓上的圓周角 $\\angle ABD = 90^{\\circ}$！由 $\\angle ABC = 110^{\\circ}$ 扣掉 $90^{\\circ}$ 立得 $\\angle CBD = 20^{\\circ}$；因 $BC = CD$，等腰 $\\triangle BCD$ 給出 $\\angle CDB = 20^{\\circ}$ 與頂角 $\\angle BCD = 140^{\\circ}$；最後看圓內接四邊形 $BCDE$，對角互補立即得 $\\angle BED = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$！",
      en: "Seeing diameter $AD$, join chord $BD$ so $\\angle ABD = 90^{\\circ}$ ($\\angle$ in semi-circle). Subtracting from $\\angle ABC = 110^{\\circ}$ leaves $\\angle CBD = 20^{\\circ}$. Since $BC = CD$, isosceles $\\triangle BCD$ gives $\\angle CDB = 20^{\\circ}$ and $\\angle BCD = 140^{\\circ}$. Finally, opp. $\\angle$s of cyclic quad $BCDE$ give $\\angle BED = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AD$ 為圓 $ABCDE$ 的直徑", en: "$AD$ is a diameter of the circle $ABCDE$" },
        translationId: "t-diam-90",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$BC = CD$", en: "$BC = CD$" },
        translationId: "t-isos-bcd",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$\\angle ABC = 110^{\\circ}$", en: "$\\angle ABC = 110^{\\circ}$" },
        translationId: "t-cyclic-bcde",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle BED =$", en: "$\\angle BED =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q21-17-eq",
        kind: "equal",
        kindLabel: { "zh-HK": "等弦條件", en: "Equal chords" },
        stemFact: { "zh-HK": "$BC = CD$", en: "$BC = CD$" },
        markNote: {
          "zh-HK": "在頂部兩弦 $BC$ 與 $CD$ 標上單等號記號",
          en: "Place single ticks on equal chords $BC$ and $CD$",
        },
        highlightId: "h-given-eq",
        persistentOverlay: {
          segments: [
            { a: "B", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "C", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q21-17-abc",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle ABC = 110^{\\circ}$", en: "$\\angle ABC = 110^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂點 $B$ 標出 $\\angle ABC = 110^{\\circ}$",
          en: "Mark $\\angle ABC = 110^{\\circ}$ at $B$",
        },
        highlightId: "h-given-abc",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "C", tone: "primary", label: "110°", radius: 30 },
          ],
        },
      },
      {
        id: "dm-q21-17-diam",
        kind: "parallel",
        kindLabel: { "zh-HK": "圓的直徑", en: "Diameter" },
        stemFact: { "zh-HK": "$AD$ 為直徑", en: "$AD$ is a diameter" },
        markNote: {
          "zh-HK": "在水平直徑 $AD$ 旁標註「直徑」",
          en: "Label $AD$ as diameter",
        },
        highlightId: "h-given-diam",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "直徑", labelOffset: [-46, 14] },
          ],
        },
      },
      {
        id: "dm-q21-17-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle BED$", en: "Find $\\angle BED$" },
        markNote: {
          "zh-HK": "在右下頂點 $E$ 標上紅色「?」",
          en: "Mark target $\\angle BED$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "B", arm2: "D", tone: "target", label: "?", radius: 28 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-diam-90",
        cue: {
          "zh-HK": "直徑 $AD$ 連輔助弦 $BD \\implies \\angle ABD = 90^{\\circ}$",
          en: "Diameter $AD$ + chord $BD \\implies \\angle ABD = 90^{\\circ}$",
        },
        translation: {
          "zh-HK": "圓內看到直徑 $AD$，立刻連 $BD$！由半圓上的圓周角得 $\\angle ABD = 90^{\\circ}$，剛好把已知的 $\\angle ABC = 110^{\\circ}$ 切出剩餘角 $\\angle CBD = \\angle ABC - \\angle ABD$！",
          en: "Join $BD$ to trigger $\\angle ABD = 90^{\\circ}$ ($\\angle$ in semi-circle), splitting $\\angle ABC = 110^{\\circ}$ to give $\\angle CBD = \\angle ABC - \\angle ABD$!",
        },
        figureAction: {
          "zh-HK": "連虛線弦 $BD$，在 $B$ 標出直角 $90^{\\circ}$ 與剩餘角 $\\angle CBD$",
          en: "Draw dashed chord $BD$ and mark $90^{\\circ}$ and remaining angle $\\angle CBD$ at $B$",
        },
        highlightId: "h-fwd-17q21-1",
        reasonChips: [
          {
            id: "rc-17q21-t1",
            label: { "zh-HK": "半圓上的圓周角 (∠ABD = 90°)", en: "∠ in semi-circle (90°)" },
            highlightId: "h-fwd-17q21-1",
          },
        ],
      },
      {
        id: "t-isos-bcd",
        cue: {
          "zh-HK": "等腰 $\\triangle BCD$（$BC = CD$）從底角 $\\angle CBD$ 鎖定頂角 $\\angle BCD$",
          en: "Isosceles $\\triangle BCD$ ($BC = CD$) determines vertex $\\angle BCD$ from base $\\angle CBD$",
        },
        translation: {
          "zh-HK": "連了 $BD$ 同時封出等腰 $\\triangle BCD$！底角 $\\angle CDB = \\angle CBD$，再用三角形內角和即可由 $180^{\\circ} - 2\\angle CBD$ 推出頂角 $\\angle BCD$！",
          en: "Since $BC = CD$, base angles $\\angle CDB = \\angle CBD$, so angle sum of $\\triangle BCD$ determines vertex $\\angle BCD = 180^{\\circ} - 2\\angle CBD$!",
        },
        figureAction: {
          "zh-HK": "在等腰 $\\triangle BCD$ 標出等底角 $\\angle CDB = \\angle CBD$，鎖定頂角 $\\angle BCD$",
          en: "Mark equal base angles $\\angle CDB = \\angle CBD$ in $\\triangle BCD$ to lock $\\angle BCD$",
        },
        highlightId: "h-fwd-17q21-2",
        reasonChips: [
          {
            id: "rc-17q21-t2",
            label: { "zh-HK": "等腰底角＋△BCD 內角和", en: "base ∠s, isos. △ + ∠ sum" },
            highlightId: "h-fwd-17q21-2",
          },
        ],
      },
      {
        id: "t-cyclic-bcde",
        cue: {
          "zh-HK": "圓內接四邊形 $BCDE$ 對角互補直出 $\\angle BED$",
          en: "Cyclic quadrilateral $BCDE$ gives $\\angle BED$ directly",
        },
        translation: {
          "zh-HK": "四點 $B, C, D, E$ 全在圓上！由圓內接四邊形對角互補得 $\\angle BED = 180^{\\circ} - \\angle BCD$，代入頂角即可求得目標！",
          en: "Points $B, C, D, E$ are concyclic, so opp. $\\angle$s of cyclic quad $BCDE$ give $\\angle BED = 180^{\\circ} - \\angle BCD$!",
        },
        figureAction: {
          "zh-HK": "框出圓內接四邊形 $BCDE$，由對角互補 $180^{\\circ} - \\angle BCD$ 求 $\\angle BED$",
          en: "Highlight cyclic quad $BCDE$ to find $\\angle BED = 180^{\\circ} - \\angle BCD$",
        },
        highlightId: "h-fwd-17q21-3",
        reasonChips: [
          {
            id: "rc-17q21-t3",
            label: { "zh-HK": "圓內接四邊形對角互補", en: "opp. ∠s, cyclic quad." },
            highlightId: "h-fwd-17q21-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "17q21-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：透過圓內接四邊形 $BCDE$，把 $\\angle BED$ 轉成求對角 $\\angle BCD$",
          en: "Goal: redirect $\\angle BED$ to opposite angle $\\angle BCD$ in cyclic quad $BCDE$",
        },
        questionPrompt: {
          "zh-HK": "目標 $\\angle BED$ 在圓下半部，已知條件全在上半部——哪個圓內接四邊形能直接把 $E$ 連到頂部的 $C$？",
          en: "Which cyclic quadrilateral connects target $\\angle BED$ straight to the upper vertex $C$?",
        },
        move: {
          "zh-HK": "四點 $B, C, D, E$ 共圓！由圓內接四邊形對角互補得 $\\angle BED = 180^{\\circ} - \\angle BCD$，先算頂角 $\\angle BCD$ 就收工！",
          en: "By opp. $\\angle$s of cyclic quad $BCDE$, $\\angle BED = 180^{\\circ} - \\angle BCD$, so find $\\angle BCD$ first!",
        },
        needsLabel: {
          "zh-HK": "需要先求頂角 $\\angle BCD$",
          en: "Need $\\angle BCD$ first",
        },
        reasoning: {
          from: { "zh-HK": "圓內接四邊形 BCDE 與待求對角 ∠BCD", en: "Cyclic quad BCDE & needed opp. ∠BCD" },
          theorem: { "zh-HK": "圓內接四邊形對角 (opp. ∠s, cyclic quad.)", en: "Opposite angles of cyclic quad (opp. ∠s, cyclic quad.)" },
          to: { "zh-HK": "目標角 ∠BED = 180° − ∠BCD", en: "Target ∠BED = 180° − ∠BCD" },
        },
        highlightId: "h-fwd-17q21-3",
        reasonChips: [
          {
            id: "rc-17q21-l0",
            label: { "zh-HK": "圓內接四邊形 BCDE 對角互補", en: "opp. ∠s, cyclic quad. BCDE" },
            highlightId: "h-fwd-17q21-3",
          },
        ],
      },
      {
        id: "17q21-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "連輔助弦 $BD$ 封出等腰 $\\triangle BCD$：只要知道底角 $\\angle CBD$ 就能求 $\\angle BCD$",
          en: "Join chord $BD$ to form isosceles $\\triangle BCD$—just find base $\\angle CBD$",
        },
        questionPrompt: {
          "zh-HK": "連哪條輔助弦既能把等長兩邊 $BC = CD$ 封成等腰三角形，又能同時觸發直徑 $AD$ 的直角？",
          en: "Which single auxiliary chord simultaneously closes isosceles $\\triangle BCD$ and triggers diameter $AD$'s $90^{\\circ}$ angle?",
        },
        move: {
          "zh-HK": "連輔助弦 $BD$！一石二鳥：既封出等腰 $\\triangle BCD$（知底角 $\\angle CBD$ 就能由三角形內角和求 $\\angle BCD$），又在 $B$ 點召喚直徑所對的直角 $\\angle ABD = 90^{\\circ}$！",
          en: "Join $BD$! It both closes isosceles $\\triangle BCD$ (base angles + angle sum of $\\triangle BCD$ give $\\angle BCD$) and unlocks $\\angle ABD = 90^{\\circ}$ from diameter $AD$!",
        },
        needsLabel: {
          "zh-HK": "用 $\\angle ABC = 110^{\\circ}$ 與 $\\angle ABD = 90^{\\circ}$ 求 $\\angle CBD$",
          en: "Subtract $90^{\\circ}$ from $110^{\\circ}$ to get $\\angle CBD$",
        },
        reasoning: {
          from: { "zh-HK": "輔助弦 BD、等弦 BC = CD 與待求底角 ∠CBD", en: "Chord BD, equal chords BC = CD & needed base ∠CBD" },
          theorem: { "zh-HK": "等腰三角形底角 (base ∠s, isos. △) + 三角形內角和 (∠ sum of △)", en: "Base ∠s, isos. △ + ∠ sum of △BCD" },
          to: { "zh-HK": "∠BCD = 180° − 2∠CBD", en: "∠BCD = 180° − 2∠CBD" },
        },
        highlightId: "h-fwd-17q21-2",
        unlockAuxOps: [
          { op: "addSegment", a: "B", b: "D", role: "solution", solutionStep: 1 },
        ],
        reasonChips: [
          {
            id: "rc-17q21-l1",
            label: { "zh-HK": "連 BD 封出等腰 △BCD", en: "Join BD for isos. △BCD" },
            highlightId: "h-fwd-17q21-2",
          },
        ],
      },
      {
        id: "17q21-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：半圓上的圓周角得 $\\angle ABD = 90^{\\circ} \\implies \\angle CBD = \\angle ABC - \\angle ABD$",
          en: "Reaches givens: $\\angle ABD = 90^{\\circ} \\implies \\angle CBD = \\angle ABC - \\angle ABD$",
        },
        questionPrompt: {
          "zh-HK": "已知 $\\angle ABC = 110^{\\circ}$、直徑 $AD$ 所對 $\\angle ABD = 90^{\\circ}$，如何相減求得 $\\angle CBD$？",
          en: "With $\\angle ABC = 110^{\\circ}$ and $\\angle ABD = 90^{\\circ}$ from diameter $AD$, how do we obtain $\\angle CBD$?",
        },
        move: {
          "zh-HK": "由半圓上的圓周角得 $\\angle ABD = 90^{\\circ}$，與已知 $\\angle ABC = 110^{\\circ}$ 相減即得 $\\angle CBD = \\angle ABC - \\angle ABD$！",
          en: "Angle in semi-circle gives $\\angle ABD = 90^{\\circ}$, so subtracting from $\\angle ABC = 110^{\\circ}$ immediately gives $\\angle CBD = \\angle ABC - \\angle ABD$!",
        },
        reasoning: {
          from: { "zh-HK": "直徑 AD、輔助弦 BD 與已知 ∠ABC = 110°", en: "Diameter AD, chord BD & given ∠ABC = 110°" },
          theorem: { "zh-HK": "半圓上的圓周角 (∠ in semi-circle)", en: "Angle in semi-circle (∠ in semi-circle)" },
          to: { "zh-HK": "∠ABD = 90° → ∠CBD = ∠ABC − ∠ABD", en: "∠ABD = 90° → ∠CBD = ∠ABC − ∠ABD" },
        },
        highlightId: "h-fwd-17q21-1",
        reasonChips: [
          {
            id: "rc-17q21-l2",
            label: { "zh-HK": "半圓上的圓周角 (∠ABD = 90°)", en: "∠ in semi-circle (90°)" },
            highlightId: "h-fwd-17q21-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助弦 $BD$，由半圓上的圓周角得 $\\angle ABD = 90^{\\circ}$ 及 $\\angle CBD = 20^{\\circ}$", en: "Join $BD$: $\\angle$ in semi-circle gives $\\angle ABD = 90^{\\circ}$ & $\\angle CBD = 20^{\\circ}$" },
        latex: [
          "\\angle ABD = 90^{\\circ} \\quad (\\text{半圓上的圓周角})",
          "\\angle CBD = \\angle ABC - \\angle ABD = 110^{\\circ} - 90^{\\circ} = 20^{\\circ}",
        ],
        explanation: {
          "zh-HK": "連輔助弦 $BD$。因為 $AD$ 是直徑，半圓上的圓周角給出 $\\angle ABD = 90^{\\circ}$，減去後得 $\\angle CBD = 20^{\\circ}$。",
          en: "Join chord $BD$. Diameter $AD$ gives $\\angle ABD = 90^{\\circ}$ ($\\angle$ in semi-circle), leaving $\\angle CBD = 110^{\\circ} - 90^{\\circ} = 20^{\\circ}$.",
        },
        highlightId: "h-fwd-17q21-1",
        reasonChips: [
          {
            id: "rc-17q21-f1",
            label: { "zh-HK": "半圓上的圓周角 (∠CBD = 20°)", en: "∠ in semi-circle (20°)" },
            highlightId: "h-fwd-17q21-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
                { vertex: "B", arm1: "C", arm2: "D", tone: "derived", label: "20°", radius: 44 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在等腰 $\\triangle BCD$ 求得頂角 $\\angle BCD = 140^{\\circ}$", en: "In isosceles $\\triangle BCD$, find $\\angle BCD = 140^{\\circ}$" },
        latex: [
          "\\because BC = CD \\implies \\angle CDB = \\angle CBD = 20^{\\circ} \\quad (\\text{等腰三角形底角})",
          "\\angle BCD = 180^{\\circ} - 20^{\\circ} - 20^{\\circ} = 140^{\\circ} \\quad (\\triangle\\text{內角和})",
        ],
        explanation: {
          "zh-HK": "因 $BC = CD$，等腰三角形底角得 $\\angle CDB = 20^{\\circ}$，再由三角形內角和算得頂角 $\\angle BCD = 140^{\\circ}$。",
          en: "Since $BC = CD$, base $\\angle CDB = 20^{\\circ}$, so angle sum of $\\triangle BCD$ gives $\\angle BCD = 140^{\\circ}$.",
        },
        highlightId: "h-fwd-17q21-2",
        reasonChips: [
          {
            id: "rc-17q21-f2",
            label: { "zh-HK": "等腰底角＋△內角和 (140°)", en: "base ∠s + ∠ sum (140°)" },
            highlightId: "h-fwd-17q21-2",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "B", arm2: "C", tone: "derived", label: "20°", radius: 44 },
                { vertex: "C", arm1: "B", arm2: "D", tone: "derived", label: "140°", radius: 24 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由圓內接四邊形 $BCDE$ 對角互補得 $\\angle BED = 40^{\\circ}$", en: "Opposite angles of cyclic quad $BCDE$ give $\\angle BED = 40^{\\circ}$" },
        latex: "\\angle BED = 180^{\\circ} - \\angle BCD = 180^{\\circ} - 140^{\\circ} = 40^{\\circ} \\quad (\\text{圓內接四邊形對角，選 C})",
        explanation: {
          "zh-HK": "在圓內接四邊形 $BCDE$ 中，對角互補立得 $\\angle BED = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$（選 C）。",
          en: "Opposite angles of cyclic quadrilateral $BCDE$ are supplementary, giving $\\angle BED = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-17q21-3",
        reasonChips: [
          {
            id: "rc-17q21-f3",
            label: { "zh-HK": "圓內接四邊形對角 (40°)", en: "opp. ∠s, cyclic quad. (40°)" },
            highlightId: "h-fwd-17q21-3",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "B", arm2: "D", tone: "target", label: "40°", radius: 28 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "圓內看到直徑 $AD$＋等弦 $BC = CD$，一條輔助弦 $BD$ 就能同時啟動「半圓直角 $90^{\\circ}$」與「等腰三角形」兩大條件，三步收工！",
      en: "With diameter $AD$ and equal chords $BC = CD$, a single chord $BD$ unlocks both $\\angle$ in semi-circle ($90^{\\circ}$) and isosceles $\\triangle BCD$ at once!",
    },
    commonTrap: {
      "zh-HK": "算出 $\\angle CBD = 20^{\\circ}$ 就直接選 A，或把 $\\angle ADC = 70^{\\circ}$ 除以 $2$ 誤選 B（$35^{\\circ}$）！",
      en: "Stopping at $\\angle CBD = 20^{\\circ}$ picks A, while halving $\\angle ADC = 70^{\\circ}$ picks B ($35^{\\circ}$).",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算到第一步的 $\\angle CBD = 20^{\\circ}$ 就誤當成 $\\angle BED$。", en: "Picked $\\angle CBD = 20^{\\circ}$ instead of $\\angle BED$." },
        check: { "zh-HK": "$\\angle BED = 180^{\\circ} - (180^{\\circ} - 2 \\times 20^{\\circ}) = 40^{\\circ}$，是底角的兩倍！", en: "$\\angle BED = 2 \\times 20^{\\circ} = 40^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "用圓內接四邊形 $ABCD$ 得 $\\angle ADC = 70^{\\circ}$ 後誤除以 $2$ 得 $35^{\\circ}$。", en: "Halved $\\angle ADC = 70^{\\circ}$ to get $35^{\\circ}$." },
        check: { "zh-HK": "$BD$ 不平分 $\\angle ADC$；正確答案為 $\\angle BED = 40^{\\circ}$。", en: "$BD$ does not bisect $\\angle ADC$; $\\angle BED = 40^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$40^{\\circ}$。", en: "Correct: $40^{\\circ}$." },
        check: { "zh-HK": "另法驗算：連 $AC$ 得 $\\angle ACD = 90^{\\circ}, \\angle ADC = 70^{\\circ} \\implies \\angle CAD = 20^{\\circ} = \\angle BAC \\implies \\angle BAD = 40^{\\circ} = \\angle BED$！", en: "Alt check: $\\angle BAD = 2 \\times 20^{\\circ} = 40^{\\circ} = \\angle BED$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "把 $\\angle ABC = 110^{\\circ}$ 直接除以 $2$ 猜 $55^{\\circ}$。", en: "Halved $110^{\\circ}$ to $55^{\\circ}$." },
        check: { "zh-HK": "由半圓直角與等腰三角形推出 $\\angle BCD = 140^{\\circ}$，補角為 $40^{\\circ}$。", en: "$180^{\\circ} - 140^{\\circ} = 40^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle BED$", en: "Target: $\\angle BED$" },
        angles: [{ vertex: "E", arm1: "B", arm2: "D", tone: "target", label: "?", radius: 28 }],
      },
      "h-given-eq": {
        id: "h-given-eq",
        caption: { "zh-HK": "題幹直接資料：等弦 $BC = CD$", en: "Direct stem data: $BC = CD$" },
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-abc": {
        id: "h-given-abc",
        caption: { "zh-HK": "題幹直接資料：$\\angle ABC = 110^{\\circ}$", en: "Direct stem data: $\\angle ABC = 110^{\\circ}$" },
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "primary", label: "110°", radius: 30 }],
      },
      "h-given-diam": {
        id: "h-given-diam",
        caption: { "zh-HK": "題幹直接資料：$AD$ 為直徑", en: "Direct stem data: diameter $AD$" },
        segments: [{ a: "A", b: "D", tone: "primary", label: "直徑", labelOffset: [-46, 14] }],
      },
      "h-fwd-17q21-1": {
        id: "h-fwd-17q21-1",
        caption: { "zh-HK": "連 $BD$：半圓直角 $\\angle ABD = 90^{\\circ} \\implies \\angle CBD = 20^{\\circ}$", en: "$\\angle ABD = 90^{\\circ} \\implies \\angle CBD = 20^{\\circ}$" },
        polygons: [{ points: ["A", "B", "D"], tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "B", arm1: "C", arm2: "D", tone: "derived", label: "20°", radius: 44 },
        ],
      },
      "h-fwd-17q21-2": {
        id: "h-fwd-17q21-2",
        caption: { "zh-HK": "等腰 $\\triangle BCD$：底角 $20^{\\circ}$，頂角 $\\angle BCD = 140^{\\circ}$", en: "Isosceles $\\triangle BCD$: $\\angle BCD = 140^{\\circ}$" },
        polygons: [{ points: ["B", "C", "D"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "B", arm2: "C", tone: "derived", label: "20°", radius: 44 },
          { vertex: "C", arm1: "B", arm2: "D", tone: "derived", label: "140°", radius: 24 },
        ],
      },
      "h-fwd-17q21-3": {
        id: "h-fwd-17q21-3",
        caption: { "zh-HK": "圓內接四邊形 $BCDE$ 對角互補：$\\angle BED = 180^{\\circ} - 140^{\\circ} = 40^{\\circ}$", en: "Cyclic quad $BCDE$: $\\angle BED = 40^{\\circ}$" },
        polygons: [{ points: ["B", "C", "D", "E"], tone: "secondary" }],
        angles: [
          { vertex: "C", arm1: "B", arm2: "D", tone: "derived", label: "140°", radius: 24 },
          { vertex: "E", arm1: "B", arm2: "D", tone: "target", label: "40°", radius: 28 },
        ],
      },
    },
  },
  {
    id: "dse-2017-p2-q16",
    questionId: "dse-2017-p2-q16",
    wave: 5,
    topicIds: ["jr-22", "jr-23"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 5 · 雙平行四邊形：蝴蝶＋母子相似面積差（Section A）",
      en: "Wave 5 · Twin Parallelograms: Butterfly + Nested Similarity (Section A)",
    },
    title: {
      "zh-HK": "2017 P2 Q16 · 先由 $3:5$ 蝴蝶得 $\\triangle AFG = 81$，再母子相似放大至 $225$，相減得 $144$",
      en: "2017 P2 Q16 · $3:5$ Butterfly Gives $\\triangle AFG = 81$ → Nested $225$ → $225 - 81 = 144\\text{ cm}^2$",
    },
    topicTag: {
      "zh-HK": "jr-22 / jr-23 相似與平行四邊形 · 蝴蝶相似、同高比與母子相似面積比",
      en: "jr-22 / jr-23 Similarity & Parallelograms · Butterfly, Equal Heights & Nested Areas",
    },
    summary: {
      "zh-HK":
        "雙平行四邊形 $ABCD$ 與 $BEDF$ 把目標梯形 $DFGH$ 夾在 $\\triangle ADH$ 與 $\\triangle AFG$ 之間！先由平行四邊形對邊相等得 $DF = BE = 2$ 份、$AF = 5 - 2 = 3$ 份；蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$（$3:5$）給出 $FG:BG = 3:5$，沿 $BF$ 同高比立刻從 $\\triangle ABG = 135$ 算出 $\\triangle AFG = 135 \\times \\frac{3}{5} = 81$。接著由 $BF \\parallel DE$ 啟動母子相似 $\\triangle AFG \\sim \\triangle ADH$（邊比 $3:5 \\implies$ 面積比 $9:25$），放大得 $\\triangle ADH = 81 \\times \\frac{25}{9} = 225$，相減 $225 - 81 = 144\\text{ cm}^2$！",
      en: "Target quad $DFGH$ is simply $\\triangle ADH - \\triangle AFG$! Since $BEDF$ is a parallelogram, $DF = BE = 2$ parts so $AF = 5 - 2 = 3$ parts, and $BF \\parallel DE$. Butterfly $\\triangle AFG \\sim \\triangle CBG$ ($3:5$) gives $FG:BG = 3:5$, so equal heights from $\\mathrm{Area}(\\triangle ABG) = 135$ yield $\\mathrm{Area}(\\triangle AFG) = 81$. Then nested $\\triangle AFG \\sim \\triangle ADH$ ($3:5 \\implies$ area ratio $9:25$) gives $\\mathrm{Area}(\\triangle ADH) = 225$, leaving $225 - 81 = 144\\text{ cm}^2$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 及 $BEDF$ 均為平行四邊形", en: "$ABCD$ and $BEDF$ are parallelograms" },
        translationId: "t-twin-pgram",
      },
      { text: { "zh-HK": "。$E$ 為 $BC$ 上的一點，使 ", en: ". $E$ is a point lying on $BC$ such that " } },
      {
        text: { "zh-HK": "$BE : EC = 2 : 3$", en: "$BE : EC = 2 : 3$" },
        translationId: "t-bf-afg",
      },
      { text: { "zh-HK": "。$AC$ 分別交 $BF$ 及 $DE$ 於 $G$ 及 $H$。若 ", en: ". $AC$ cuts $BF$ and $DE$ at $G$ and $H$ respectively. If " } },
      {
        text: { "zh-HK": "$\\triangle ABG$ 的面積是 $135\\,\\mathrm{cm}^{2}$", en: "the area of $\\triangle ABG$ is $135\\,\\mathrm{cm}^{2}$" },
        translationId: "t-nested-adh",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "四邊形 $DFGH$ 的面積是", en: "the area of the quadrilateral $DFGH$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q16-17-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "底邊比例", en: "Base ratio" },
        stemFact: { "zh-HK": "$BE : EC = 2 : 3$", en: "$BE : EC = 2 : 3$" },
        markNote: {
          "zh-HK": "在底邊 $CE$ 與 $EB$ 下方分別標出 $3$ 與 $2$",
          en: "Label $3$ on $CE$ and $2$ on $EB$",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          segments: [
            { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, 16] },
            { a: "E", b: "B", tone: "primary", strokeHidden: true, label: "2", labelOffset: [0, 16] },
          ],
        },
      },
      {
        id: "dm-q16-17-par",
        kind: "parallel",
        kindLabel: { "zh-HK": "雙組平行線", en: "Parallel sides" },
        stemFact: { "zh-HK": "$BF \\parallel DE$（平行四邊形 $BEDF$）", en: "$BF \\parallel DE$ (parallelogram $BEDF$)" },
        markNote: {
          "zh-HK": "在平行邊 $DE$ 與 $BF$ 標出單平行箭頭",
          en: "Mark parallel chevrons on $DE$ and $BF$",
        },
        highlightId: "h-given-par",
        persistentOverlay: {
          segments: [
            { a: "E", b: "D", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.72 },
            { a: "B", b: "F", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.28 },
          ],
        },
      },
      {
        id: "dm-q16-17-area",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle ABG) = 135\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle ABG) = 135\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在右側 $\\triangle ABG$ 標上藍色 $135$",
          en: "Shade $\\triangle ABG$ in blue and label $135$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "G"], tone: "primary", strokeHidden: true, label: "135", labelOffset: [8, 8] },
          ],
        },
      },
      {
        id: "dm-q16-17-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求四邊形 $DFGH$ 的面積", en: "Find $\\mathrm{Area}(DFGH)$" },
        markNote: {
          "zh-HK": "在目標梯形 $DFGH$ 標上紅色「?」",
          en: "Highlight target quadrilateral $DFGH$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["D", "F", "G", "H"], tone: "target", strokeHidden: true, label: "?" },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-twin-pgram",
        cue: {
          "zh-HK": "雙平行四邊形送來頂邊比例 $DF:FA = 2:3$ 與平行線 $FG \\parallel DH$",
          en: "Twin parallelograms supply $DF : FA = 2 : 3$ and $FG \\parallel DH$",
        },
        translation: {
          "zh-HK": "由平行四邊形 $BEDF$ 對邊相等且平行得 $DF = BE$、$BF \\parallel DE$；再由 $AD = BC = BE + EC$ 相減得 $AF = EC$（故 $DF : FA = BE : EC = 2 : 3$）！目標 $DFGH$ 正好是大減小 $\\triangle ADH - \\triangle AFG$！",
          en: "Parallelogram $BEDF$ gives $DF = BE$ and $BF \\parallel DE$; with $AD = BC = BE + EC$, subtracting leaves $AF = EC$ (so $DF : FA = 2 : 3$)—and target $DFGH = \\triangle ADH - \\triangle AFG$!",
        },
        figureAction: {
          "zh-HK": "在頂邊標 $DF = BE$、$AF = EC$（比 $2:3$），鎖定補減策略 $\\triangle ADH - \\triangle AFG$",
          en: "Mark $DF = BE$, $AF = EC$ ($2:3$) and plan $\\triangle ADH - \\triangle AFG$",
        },
        highlightId: "h-t-subtract",
        reasonChips: [
          {
            id: "rc-17q16-t1",
            label: { "zh-HK": "平行四邊形對邊 (DF:FA = 2:3)", en: "opp. sides of //gram (2:3)" },
            highlightId: "h-t-subtract",
          },
        ],
      },
      {
        id: "t-bf-afg",
        cue: {
          "zh-HK": "蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$ 配同高比連通 $\\triangle AFG$",
          en: "Butterfly $\\triangle AFG \\sim \\triangle CBG$ + equal heights link $\\triangle AFG$",
        },
        translation: {
          "zh-HK": "因 $AF \\parallel CB$，蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$（AAA）給出 $FG : BG = AF : BC$！沿 $BF$ 用同高比配已知的 $\\mathrm{Area}(\\triangle ABG) = 135\\,\\mathrm{cm}^2$，即可推出 $\\mathrm{Area}(\\triangle AFG)$！",
          en: "Since $AF \\parallel CB$, butterfly $\\triangle AFG \\sim \\triangle CBG$ (AAA) gives $FG : BG = AF : BC$, so equal heights from $\\mathrm{Area}(\\triangle ABG) = 135\\,\\mathrm{cm}^2$ determine $\\mathrm{Area}(\\triangle AFG)$!",
        },
        figureAction: {
          "zh-HK": "由蝴蝶相似得 $FG : BG = AF : BC$，沿 $BF$ 用同高比推算 $\\mathrm{Area}(\\triangle AFG)$",
          en: "Use butterfly ratio $FG : BG = AF : BC$ and equal heights along $BF$ to find $\\mathrm{Area}(\\triangle AFG)$",
        },
        highlightId: "h-fwd-17q16-2",
        reasonChips: [
          {
            id: "rc-17q16-t2",
            label: { "zh-HK": "蝴蝶相似 (AAA)＋同高比", en: "AAA butterfly + equal heights" },
            highlightId: "h-fwd-17q16-2",
          },
        ],
      },
      {
        id: "t-nested-adh",
        cue: {
          "zh-HK": "母子相似 $\\triangle AFG \\sim \\triangle ADH$：邊比平方得面積比",
          en: "Nested $\\triangle AFG \\sim \\triangle ADH$: squared side ratio gives area ratio",
        },
        translation: {
          "zh-HK": "因 $FG \\parallel DH$，母子相似 $\\triangle AFG \\sim \\triangle ADH$ 的面積比等於對應邊比 $(AF : AD)^2$！由 $\\mathrm{Area}(\\triangle AFG)$ 按平方比例放大得 $\\mathrm{Area}(\\triangle ADH)$，最後相減即得 $\\mathrm{Area}(DFGH)$！",
          en: "Since $FG \\parallel DH$, nested similarity $\\triangle AFG \\sim \\triangle ADH$ gives area ratio $(AF : AD)^2$: scale $\\mathrm{Area}(\\triangle AFG)$ up to $\\mathrm{Area}(\\triangle ADH)$ and subtract for $\\mathrm{Area}(DFGH)$!",
        },
        figureAction: {
          "zh-HK": "把 $\\mathrm{Area}(\\triangle AFG)$ 依 $(AD / AF)^2$ 放大成 $\\mathrm{Area}(\\triangle ADH)$，再相減求 $DFGH$",
          en: "Scale $\\mathrm{Area}(\\triangle AFG)$ by $(AD / AF)^2$ to $\\mathrm{Area}(\\triangle ADH)$, then subtract",
        },
        highlightId: "h-fwd-17q16-4",
        reasonChips: [
          {
            id: "rc-17q16-t3",
            label: { "zh-HK": "相似三角形面積比 (△AFG ~ △ADH)", en: "ratio of areas (△AFG ~ △ADH)" },
            highlightId: "h-fwd-17q16-4",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "17q16-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把梯形 $DFGH$ 寫成母子相似面積差 $\\mathrm{Area}(\\triangle ADH) - \\mathrm{Area}(\\triangle AFG)$",
          en: "Goal: express $DFGH$ as $\\mathrm{Area}(\\triangle ADH) - \\mathrm{Area}(\\triangle AFG)$",
        },
        questionPrompt: {
          "zh-HK": "因為 $FG \\parallel DH$，目標四邊形 $DFGH$ 其實是哪對「大減小」母子相似三角形的差？",
          en: "Since $FG \\parallel DH$, which pair of nested similar triangles has $DFGH$ as their difference?",
        },
        move: {
          "zh-HK": "$DFGH$ 正好是大三角形 $\\triangle ADH$ 扣去尖端小三角形 $\\triangle AFG$！而且 $FG \\parallel DH$ 讓它們直接成母子相似！",
          en: "$DFGH = \\triangle ADH - \\triangle AFG$, and $FG \\parallel DH$ makes $\\triangle AFG \\sim \\triangle ADH$!",
        },
        needsLabel: {
          "zh-HK": "先求邊比 $AF : AD$（平方得面積比）與尖端面積 $\\mathrm{Area}(\\triangle AFG)$",
          en: "Find ratio $AF : AD$ and tip area $\\mathrm{Area}(\\triangle AFG)$",
        },
        reasoning: {
          from: { "zh-HK": "大三角形 Area(△ADH) 與尖端 Area(△AFG)", en: "Area(△ADH) & tip Area(△AFG)" },
          theorem: { "zh-HK": "面積補減拆解 (area subtraction)", en: "Area subtraction" },
          to: { "zh-HK": "Area(DFGH) = Area(△ADH) − Area(△AFG)", en: "Area(DFGH) = Area(△ADH) − Area(△AFG)" },
        },
        highlightId: "h-t-subtract",
        reasonChips: [
          {
            id: "rc-17q16-l0",
            label: { "zh-HK": "補減拆解：DFGH = △ADH − △AFG", en: "DFGH = △ADH − △AFG" },
            highlightId: "h-t-subtract",
          },
        ],
      },
      {
        id: "17q16-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "母子相似 $\\triangle AFG \\sim \\triangle ADH$（面積比等於 $(AF : AD)^2$），只差先找 $\\mathrm{Area}(\\triangle AFG)$",
          en: "Nested $\\triangle AFG \\sim \\triangle ADH$ (area ratio $(AF : AD)^2$): only need $\\mathrm{Area}(\\triangle AFG)$",
        },
        questionPrompt: {
          "zh-HK": "由雙平行四邊形對邊知 $DF = BE$、$AD = BC = BE + EC$，邊比 $AF : AD$ 怎樣定出面積比？還缺哪一塊面積就能推出 $DFGH$？",
          en: "How does $AF : AD$ (from opposite sides of both parallelograms) fix the area ratio, and which single triangle area unlocks $\\triangle ADH$ and $DFGH$?",
        },
        move: {
          "zh-HK": "因 $AF = AD - DF = EC$，邊比 $AF : AD = EC : (BE + EC)$ 平方即得 $\\triangle AFG$ 與 $\\triangle ADH$ 的面積比！只要先算出緊貼已知 $135\\,\\mathrm{cm}^2$ 的 $\\mathrm{Area}(\\triangle AFG)$ 就全部打通！",
          en: "Since $AF = EC$ and $AD = BE + EC$, squaring $AF : AD$ links $\\mathrm{Area}(\\triangle AFG)$ directly to $\\mathrm{Area}(\\triangle ADH)$ and $DFGH$—we only need $\\mathrm{Area}(\\triangle AFG)$!",
        },
        needsLabel: {
          "zh-HK": "從已知 $\\mathrm{Area}(\\triangle ABG) = 135$ 求出 $\\mathrm{Area}(\\triangle AFG)$",
          en: "Derive $\\mathrm{Area}(\\triangle AFG)$ from $\\mathrm{Area}(\\triangle ABG) = 135$",
        },
        reasoning: {
          from: { "zh-HK": "平行線 FG // DH、頂邊比 AF : AD 與待求 Area(△AFG)", en: "FG // DH, ratio AF : AD & needed Area(△AFG)" },
          theorem: { "zh-HK": "相似三角形面積比 (ratio of areas of ∼ △s)", en: "Ratio of areas of similar △s (△AFG ∼ △ADH)" },
          to: { "zh-HK": "Area(△ADH) = Area(△AFG) × (AD / AF)²", en: "Area(△ADH) = Area(△AFG) × (AD / AF)²" },
        },
        highlightId: "h-fwd-17q16-4",
        reasonChips: [
          {
            id: "rc-17q16-l1",
            label: { "zh-HK": "母子相似面積比 (AF : AD)²", en: "ratio of areas (AF : AD)²" },
            highlightId: "h-fwd-17q16-4",
          },
        ],
      },
      {
        id: "17q16-l2",
        layer: 2,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "沿線段 $BF$ 用同高比把 $\\triangle AFG$ 接上 $\\triangle ABG = 135$：需要比例 $FG : BG$",
          en: "Link $\\triangle AFG$ to $\\triangle ABG = 135$ via equal heights along $BF$: need $FG : BG$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle AFG$ 與已知的 $\\triangle ABG = 135$ 貼在線段 $BF$ 兩端、共頂點 $A$，需要知道哪段比例？",
          en: "$\\triangle AFG$ and $\\triangle ABG$ share height from $A$ along $BF$—which segment ratio do we need?",
        },
        move: {
          "zh-HK": "共頂點 $A$ 的同高三角形面積比等於底邊比：$\\mathrm{Area}(\\triangle AFG) = 135 \\times \\frac{FG}{BG}$！下一步只需找 $FG : BG$！",
          en: "By equal heights from $A$, $\\mathrm{Area}(\\triangle AFG) = 135 \\times \\frac{FG}{BG}$, so we just need $FG : BG$!",
        },
        needsLabel: {
          "zh-HK": "用 $G$ 點蝴蝶相似求 $FG : BG$",
          en: "Find $FG : BG$ via butterfly at $G$",
        },
        reasoning: {
          from: { "zh-HK": "共頂點 A 的 Area(△ABG) = 135 cm² 與比 FG : BG", en: "Area(△ABG) = 135 cm² & ratio FG : BG from vertex A" },
          theorem: { "zh-HK": "同高三角形面積比 (equal heights, area ratio = base ratio)", en: "Equal heights along BF (area ratio = base ratio)" },
          to: { "zh-HK": "Area(△AFG) = 135 × (FG / BG)", en: "Area(△AFG) = 135 × (FG / BG)" },
        },
        highlightId: "h-fwd-17q16-3",
        reasonChips: [
          {
            id: "rc-17q16-l2",
            label: { "zh-HK": "沿 BF 同高三角形面積比", en: "equal heights along BF" },
            highlightId: "h-fwd-17q16-3",
          },
        ],
      },
      {
        id: "17q16-l3",
        layer: 3,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$ 送來 $FG : BG = AF : CB$",
          en: "Reaches givens: butterfly $\\triangle AFG \\sim \\triangle CBG$ gives $FG : BG = AF : CB$",
        },
        questionPrompt: {
          "zh-HK": "在交點 $G$ 處，平行線 $AF \\parallel CB$ 夾出哪對蝴蝶相似？邊比怎樣由已知 $BE : EC = 2 : 3$ 定出？",
          en: "Which butterfly at $G$ uses $AF \\parallel CB$, and how does $BE : EC = 2 : 3$ fix its ratio?",
        },
        move: {
          "zh-HK": "由平行四邊形對邊得 $DF = BE$、$AF = EC$，再由 $AF \\parallel CB$ 得蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$（AAA），對應邊比例即鎖定 $FG : BG = AF : CB = EC : (BE + EC)$！",
          en: "Opposite sides of the parallelograms give $DF = BE$ and $AF = EC$; since $AF \\parallel CB$, butterfly $\\triangle AFG \\sim \\triangle CBG$ (AAA) yields corresponding-side ratio $FG : BG = AF : CB = EC : (BE + EC)$!",
        },
        reasoning: {
          from: { "zh-HK": "平行線 AF // CB、AF = EC 且 BE : EC = 2 : 3", en: "AF // CB, AF = EC & BE : EC = 2 : 3" },
          theorem: { "zh-HK": "平行四邊形對邊 + 相似三角形 (AAA)", en: "Opp. sides of //gram + AAA similarity (△AFG ∼ △CBG)" },
          to: { "zh-HK": "FG : BG = AF : CB", en: "FG : BG = AF : CB" },
        },
        highlightId: "h-fwd-17q16-2",
        reasonChips: [
          {
            id: "rc-17q16-l3",
            label: { "zh-HK": "對邊相等＋蝴蝶相似 (AAA)", en: "opp. sides of //gram + AAA butterfly" },
            highlightId: "h-fwd-17q16-2",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-17q16-1",
        title: {
          "zh-HK": "雙平行四邊形對邊搬運比例：$DF = 2k$、$AF = 3k$",
          en: "Opposite sides of both //grams give $DF = 2k$ & $AF = 3k$",
        },
        formula: {
          "zh-HK": "BE = 2k, EC = 3k ⟹ BC = AD = 5k；DF = BE = 2k ⟹ AF = 3k",
          en: "BE = 2k, EC = 3k ⟹ BC = AD = 5k; DF = BE = 2k ⟹ AF = 3k",
        },
        detail: {
          "zh-HK":
            "由 $BE : EC = 2 : 3$，設 $BE = 2k$、$EC = 3k$。由平行四邊形 $ABCD$ 對邊相等得 $BC = AD = 5k$；再由平行四邊形 $BEDF$ 對邊相等得 $DF = BE = 2k$，相減即鎖定頂邊分段 $AF = AD - DF = 3k$。",
          en: "Set $BE = 2k$ and $EC = 3k$. Opposite sides of //gram $ABCD$ give $BC = AD = 5k$, and opp. sides of //gram $BEDF$ give $DF = BE = 2k$, leaving $AF = AD - DF = 3k$.",
        },
        figureAction: {
          "zh-HK": "把底邊比例 $BE = 2k$、$EC = 3k$ 搬到頂邊，標出 $DF = 2k$ 與 $AF = 3k$",
          en: "Transfer base parts $BE = 2k, EC = 3k$ to the top edge: $DF = 2k$ and $AF = 3k$",
        },
        highlightId: "h-rs-17q16-1",
        calloutOffset: [44, 95],
        scaleOverlay: {
          segments: [
            { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 16] },
            { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 16] },
            { a: "A", b: "F", tone: "secondary", strokeHidden: true, label: "3k", labelOffset: [0, -14] },
            { a: "D", b: "F", tone: "secondary", strokeHidden: true, label: "2k", labelOffset: [0, -14] },
          ],
        },
        proofReasons: [
          { id: "opp-sides-pgram", zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        ],
        reasonChips: [
          {
            id: "rc-17q16-rs1",
            label: { "zh-HK": "雙平行四邊形對邊 (DF : AF = 2 : 3)", en: "opp. sides of //grams (DF : AF = 2 : 3)" },
            highlightId: "h-rs-17q16-1",
          },
        ],
      },
      {
        id: "rs-17q16-2",
        title: {
          "zh-HK": "蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$（AAA）得 $FG : BG = 3 : 5$",
          en: "Hourglass $\\triangle AFG \\sim \\triangle CBG$ (AAA) gives $FG : BG = 3 : 5$",
        },
        formula: {
          "zh-HK": "AD // BC ⟹ △AFG ∼ △CBG (AAA) ⟹ FG : BG = AF : CB = 3 : 5",
          en: "AD // BC ⟹ △AFG ∼ △CBG (AAA) ⟹ FG : BG = AF : CB = 3 : 5",
        },
        detail: {
          "zh-HK":
            "因平行四邊形 $ABCD$ 對邊平行 $AD // BC$，交點 $G$ 處形成蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$（AAA）。由相似三角形對應邊比例，立即鎖定線段 $BF$ 上的分段比 $FG : BG = AF : CB = 3k : 5k = 3 : 5$。",
          en: "Since $AD // BC$ in //gram $ABCD$, hourglass $\\triangle AFG \\sim \\triangle CBG$ (AAA) gives corr. sides $FG : BG = AF : CB = 3k : 5k = 3 : 5$ along $BF$.",
        },
        figureAction: {
          "zh-HK": "在交點 $G$ 兩側標出 $FG : BG = 3 : 5$",
          en: "Mark $FG : BG = 3 : 5$ across hourglass intersection $G$",
        },
        highlightId: "h-rs-17q16-2",
        scaleOverlay: {
          segments: [
            { a: "F", b: "G", tone: "auxiliary", strokeHidden: true, label: "3", labelOffset: [-12, 4] },
            { a: "B", b: "G", tone: "auxiliary", strokeHidden: true, label: "5", labelOffset: [-12, 4] },
          ],
        },
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        reasonChips: [
          {
            id: "rc-17q16-rs2",
            label: { "zh-HK": "蝴蝶相似 (AAA)：FG : BG = 3 : 5", en: "AAA hourglass: FG : BG = 3 : 5" },
            highlightId: "h-rs-17q16-2",
          },
        ],
      },
      {
        id: "rs-17q16-3",
        title: {
          "zh-HK": "母子相似 $\\triangle AFG \\sim \\triangle ADH$（AAA）得 $AF : AD = 3 : 5$",
          en: "Nested $\\triangle AFG \\sim \\triangle ADH$ (AAA) gives $AF : AD = 3 : 5$",
        },
        formula: {
          "zh-HK": "BF // DE ⟹ △AFG ∼ △ADH (AAA) ⟹ AF : AD = 3 : 5",
          en: "BF // DE ⟹ △AFG ∼ △ADH (AAA) ⟹ AF : AD = 3 : 5",
        },
        detail: {
          "zh-HK":
            "由平行四邊形 $BEDF$ 對邊平行 $BF // DE$（即 $FG // DH$），得母子相似 $\\triangle AFG \\sim \\triangle ADH$（AAA）。配合頂邊份數 $AF = 3k$、$AD = 5k$，立即鎖定對應邊比例 $AF : AD = 3 : 5$。",
          en: "Since $BF // DE$ (i.e. $FG // DH$) in //gram $BEDF$, nested $\\triangle AFG \\sim \\triangle ADH$ (AAA) follows, giving corresponding side ratio $AF : AD = 3k : 5k = 3 : 5$.",
        },
        figureAction: {
          "zh-HK": "由平行線 $FG // DH$ 框出母子相似 $\\triangle AFG \\sim \\triangle ADH$，鎖定邊比 $AF : AD = 3 : 5$",
          en: "Frame nested $\\triangle AFG \\sim \\triangle ADH$ from $FG // DH$ and lock $AF : AD = 3 : 5$",
        },
        highlightId: "h-rs-17q16-3",
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        reasonChips: [
          {
            id: "rc-17q16-rs3",
            label: { "zh-HK": "母子相似 (AAA)：AF : AD = 3 : 5", en: "nested AAA: AF : AD = 3 : 5" },
            highlightId: "h-rs-17q16-3",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: {
          "zh-HK": "同高・底比 $3:5$（沿 $BF$）：求得 $\\mathrm{Area}(\\triangle AFG) = 81\\text{ cm}^2$",
          en: "Equal heights ($3:5$ along $BF$): $\\mathrm{Area}(\\triangle AFG) = 81\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(\\triangle AFG) = \\mathrm{Area}(\\triangle ABG) \\times \\dfrac{FG}{BG} = 135 \\times \\dfrac{3}{5} = 81\\text{ cm}^2 \\quad (\\text{同高三角形面積比})",
        explanation: {
          "zh-HK":
            "$\\triangle AFG$ 與 $\\triangle ABG$ 共頂點 $A$（同高），沿 $BF$ 的底邊比 $FG : BG = 3 : 5$，立得 $\\mathrm{Area}(\\triangle AFG) = 81\\text{ cm}^2$。",
          en: "Sharing height from $A$ along $BF$ with $FG : BG = 3 : 5$, $\\mathrm{Area}(\\triangle AFG) = 135 \\times \\frac{3}{5} = 81\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-17q16-3",
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
        reasonChips: [
          {
            id: "rc-17q16-f1",
            label: { "zh-HK": "同高・底比 3:5 → △AFG = 81 cm²", en: "equal heights 3:5 (81 cm²)" },
            highlightId: "h-fwd-17q16-3",
            derivedOverlay: {
              polygons: [
                { points: ["A", "F", "G"], tone: "derived", strokeHidden: true, label: "81" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: {
          "zh-HK": "相似・面積比 $3:5$：放大求 $\\mathrm{Area}(\\triangle ADH) = 225\\text{ cm}^2$",
          en: "Similar area ratio ($3:5$): scale to $\\mathrm{Area}(\\triangle ADH) = 225\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(\\triangle ADH) = 81 \\times \\left(\\dfrac{AD}{AF}\\right)^2 = 81 \\times \\left(\\dfrac{5}{3}\\right)^2 = 225\\text{ cm}^2 \\quad (\\text{相似三角形面積比})",
        explanation: {
          "zh-HK":
            "由母子相似 $\\triangle AFG \\sim \\triangle ADH$，對應邊比 $AF : AD = 3 : 5$ 得面積比 $9 : 25$，放大即得 $\\mathrm{Area}(\\triangle ADH) = 225\\text{ cm}^2$。",
          en: "From nested $\\triangle AFG \\sim \\triangle ADH$ with side ratio $3 : 5$, the area ratio is $9 : 25$, giving $\\mathrm{Area}(\\triangle ADH) = 81 \\times \\frac{25}{9} = 225\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-17q16-4",
        proofReasons: [
          { id: "area-ratio-sim", zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        ],
        reasonChips: [
          {
            id: "rc-17q16-f2",
            label: { "zh-HK": "相似・面積比 3:5 → △ADH = 225 cm²", en: "similar area ratio 3:5 (225 cm²)" },
            highlightId: "h-fwd-17q16-4",
            derivedOverlay: {
              polygons: [
                { points: ["A", "D", "H"], tone: "secondary", strokeHidden: true, fillHidden: true, label: "△ADH = 225", labelOffset: [-58, -84] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: {
          "zh-HK": "面積補減：得出四邊形 $\\mathrm{Area}(DFGH) = 144\\text{ cm}^2$",
          en: "Area subtraction: conclude $\\mathrm{Area}(DFGH) = 144\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(DFGH) = \\mathrm{Area}(\\triangle ADH) - \\mathrm{Area}(\\triangle AFG) = 225 - 81 = 144\\text{ cm}^2 \\quad (\\text{選 D})",
        explanation: {
          "zh-HK":
            "從大三角形 $\\triangle ADH = 225$ 減去右上小角 $\\triangle AFG = 81$，得出目標四邊形面積為 $144\\text{ cm}^2$（選 D）。",
          en: "Subtracting $\\triangle AFG = 81$ from $\\triangle ADH = 225$ leaves $\\mathrm{Area}(DFGH) = 144\\text{ cm}^2$ (Option D).",
        },
        highlightId: "h-fwd-17q16-5",
        reasonChips: [
          {
            id: "rc-17q16-f3",
            label: { "zh-HK": "面積補減：225 − 81 = 144 cm²", en: "area subtraction: 225 − 81 = 144 cm²" },
            highlightId: "h-fwd-17q16-5",
            derivedOverlay: {
              polygons: [
                { points: ["D", "F", "G", "H"], tone: "target", strokeHidden: true, label: "144 cm²" },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "雙平行四邊形題型先搬對邊比例（$DF = BE$），再用「蝴蝶相似 $\\to$ 同高比求尖端小角 $\\to$ 母子相似平方放大再相減」，一路全是漂亮整數！",
      en: "In twin-parallelogram area problems, transfer $DF = BE$ to the top edge, use butterfly + equal heights to get the tip triangle, then scale by the squared nested similarity ratio and subtract!",
    },
    commonTrap: {
      "zh-HK": "算出 $\\mathrm{Area}(\\triangle AFG) = 81\\text{ cm}^2$ 就停手（選 B），或忘記把邊比 $3:5$ 平方（錯算 $81 \\times \\frac{5}{3} - 81 = 54$ 附近）！",
      en: "Stopping at $\\mathrm{Area}(\\triangle AFG) = 81$ picks B, while forgetting to square the $3:5$ ratio gives wrong area differences!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤用 $135 \\times \\frac{4}{9} = 60\\text{ cm}^2$（把比例搞錯）。", en: "Used wrong ratio ($60\\text{ cm}^2$)." },
        check: { "zh-HK": "$\\triangle AFG = 81$、$\\triangle ADH = 225$，差為 $144\\text{ cm}^2$。", en: "$225 - 81 = 144\\text{ cm}^2$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "停在第 3 步算出的 $\\mathrm{Area}(\\triangle AFG) = 81\\text{ cm}^2$，誤當成 $DFGH$！", en: "Stopped at $\\mathrm{Area}(\\triangle AFG) = 81\\text{ cm}^2$." },
        check: { "zh-HK": "$81$ 是右上小三角形 $\\triangle AFG$；目標梯形 $DFGH = 225 - 81 = 144\\text{ cm}^2$。", en: "$81$ is $\\triangle AFG$; $DFGH = 225 - 81 = 144\\text{ cm}^2$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "誤把 $135 \\times \\frac{2}{3} = 90\\text{ cm}^2$ 當成目標面積。", en: "Multiplied $135$ by $2/3$ ($90\\text{ cm}^2$)." },
        check: { "zh-HK": "正確面積比為 $9:25$，$DFGH$ 佔 $16$ 份即 $81 \\times \\frac{16}{9} = 144\\text{ cm}^2$。", en: "$81 \\times \\frac{16}{9} = 144\\text{ cm}^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$144\\text{ cm}^2$。", en: "Correct: $144\\text{ cm}^2$." },
        check: { "zh-HK": "另法驗算：半個平行四邊形 $\\triangle ACD = \\triangle ABC = 135 \\times \\frac{8}{3} = 360$，$\\triangle ADH = 360 \\times \\frac{5}{8} = 225$，故 $225 - 81 = 144\\text{ cm}^2$！", en: "Check: $\\triangle ACD = 360 \\implies \\triangle ADH = 225 \\implies 225 - 81 = 144\\text{ cm}^2$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：四邊形 $DFGH$ 的面積", en: "Target: $\\mathrm{Area}(DFGH)$" },
        polygons: [{ points: ["D", "F", "G", "H"], tone: "target", label: "?" }],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$BE : EC = 2 : 3$", en: "Direct stem data: $BE : EC = 2 : 3$" },
        segments: [
          { a: "C", b: "E", tone: "primary", label: "3", labelOffset: [0, 16] },
          { a: "E", b: "B", tone: "primary", label: "2", labelOffset: [0, 16] },
        ],
      },
      "h-given-par": {
        id: "h-given-par",
        caption: { "zh-HK": "題幹直接資料：平行四邊形 $BEDF$（$BF \\parallel DE$）", en: "Direct stem data: $BF \\parallel DE$" },
        segments: [
          { a: "E", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.72 },
          { a: "B", b: "F", tone: "primary", parallelCount: 1, parallelPos: 0.28 },
        ],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle ABG) = 135\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle ABG) = 135$" },
        polygons: [{ points: ["A", "B", "G"], tone: "primary", label: "135", labelOffset: [8, 8] }],
      },
      "h-t-subtract": {
        id: "h-t-subtract",
        caption: { "zh-HK": "補減策略：$\\mathrm{Area}(DFGH) = \\mathrm{Area}(\\triangle ADH) - \\mathrm{Area}(\\triangle AFG)$", en: "Subtraction plan: $DFGH = \\triangle ADH - \\triangle AFG$" },
        polygons: [
          { points: ["D", "F", "G", "H"], tone: "target", label: "?" },
          { points: ["A", "F", "G"], tone: "secondary", dashed: true, label: "扣去 △AFG" },
        ],
      },
      "h-rs-17q16-1": {
        id: "h-rs-17q16-1",
        caption: { "zh-HK": "雙平行四邊形對邊：$BE = 2k$、$EC = 3k \\implies DF = 2k$、$AF = 3k$", en: "Opposite sides of //grams: $BE = 2k$, $EC = 3k \\implies DF = 2k$, $AF = 3k$" },
        segments: [
          { a: "B", b: "E", tone: "primary", label: "2k", labelOffset: [0, 16] },
          { a: "E", b: "C", tone: "primary", label: "3k", labelOffset: [0, 16] },
          { a: "D", b: "F", tone: "secondary", label: "2k", labelOffset: [0, -14] },
          { a: "F", b: "A", tone: "secondary", label: "3k", labelOffset: [0, -14] },
        ],
      },
      "h-rs-17q16-2": {
        id: "h-rs-17q16-2",
        caption: { "zh-HK": "蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$（$3 : 5$）得 $FG : BG = 3 : 5$", en: "Hourglass $\\triangle AFG \\sim \\triangle CBG$ ($3 : 5$) gives $FG : BG = 3 : 5$" },
        polygons: [
          { points: ["A", "F", "G"], tone: "primary" },
          { points: ["C", "B", "G"], tone: "secondary" },
        ],
        segments: [
          { a: "F", b: "G", tone: "auxiliary", label: "3", labelOffset: [-12, 4] },
          { a: "G", b: "B", tone: "auxiliary", label: "5", labelOffset: [-12, 4] },
        ],
      },
      "h-rs-17q16-3": {
        id: "h-rs-17q16-3",
        caption: { "zh-HK": "母子相似 $\\triangle AFG \\sim \\triangle ADH$（AAA）：對應邊比 $AF : AD = 3 : 5$", en: "Nested $\\triangle AFG \\sim \\triangle ADH$ (AAA): side ratio $AF : AD = 3 : 5$" },
        polygons: [
          { points: ["A", "D", "H"], tone: "secondary" },
          { points: ["A", "F", "G"], tone: "primary", dashed: true },
        ],
        segments: [
          { a: "F", b: "G", tone: "auxiliary", parallelCount: 1 },
          { a: "D", b: "H", tone: "auxiliary", parallelCount: 1 },
        ],
      },
      "h-fwd-17q16-1": {
        id: "h-fwd-17q16-1",
        caption: { "zh-HK": "平行四邊形對邊得頂邊分段 $DF = 2$ 份、$AF = 3$ 份", en: "Opposite sides give $DF = 2$ and $AF = 3$ parts" },
        segments: [
          { a: "D", b: "F", tone: "derived", label: "2", labelOffset: [0, -14] },
          { a: "F", b: "A", tone: "derived", label: "3", labelOffset: [0, -14] },
        ],
      },
      "h-fwd-17q16-2": {
        id: "h-fwd-17q16-2",
        caption: { "zh-HK": "蝴蝶相似 $\\triangle AFG \\sim \\triangle CBG$（$3:5$）得 $FG : BG = 3 : 5$", en: "Butterfly $\\triangle AFG \\sim \\triangle CBG$ ($3:5$)" },
        polygons: [
          { points: ["A", "F", "G"], tone: "derived" },
          { points: ["C", "B", "G"], tone: "secondary" },
        ],
        segments: [
          { a: "F", b: "G", tone: "derived", label: "3", labelOffset: [-12, 4] },
          { a: "G", b: "B", tone: "derived", label: "5", labelOffset: [-12, 4] },
        ],
      },
      "h-fwd-17q16-3": {
        id: "h-fwd-17q16-3",
        caption: { "zh-HK": "沿 $BF$ 同高比：$135 \\times \\frac{3}{5} = 81\\text{ cm}^2$", en: "Equal heights along $BF$: $\\mathrm{Area}(\\triangle AFG) = 81$" },
        polygons: [
          { points: ["A", "F", "G"], tone: "derived", label: "81" },
          { points: ["A", "B", "G"], tone: "secondary" },
        ],
      },
      "h-fwd-17q16-4": {
        id: "h-fwd-17q16-4",
        caption: { "zh-HK": "母子相似 $3:5$ 面積比 $9:25$：$\\mathrm{Area}(\\triangle ADH) = 225\\text{ cm}^2$", en: "Nested $3:5$ area ratio $9:25$: $\\mathrm{Area}(\\triangle ADH) = 225$" },
        polygons: [
          { points: ["A", "D", "H"], tone: "secondary", label: "△ADH = 225", labelOffset: [-58, -84] },
          { points: ["A", "F", "G"], tone: "derived", label: "81" },
        ],
      },
      "h-fwd-17q16-5": {
        id: "h-fwd-17q16-5",
        caption: { "zh-HK": "相減得四邊形 $DFGH = 225 - 81 = 144\\text{ cm}^2$", en: "$\\mathrm{Area}(DFGH) = 225 - 81 = 144\\text{ cm}^2$" },
        polygons: [
          { points: ["D", "F", "G", "H"], tone: "target", label: "144 cm²" },
          { points: ["A", "F", "G"], tone: "secondary", dashed: true, label: "81" },
        ],
      },
    },
  },
  {
    id: "dse-2017-p2-q17",
    questionId: "dse-2017-p2-q17",
    wave: 5,
    topicIds: ["jr-22", "jr-19"],
    badge: {
      "zh-HK": "Wave 5 · 等邊三角形「一線三等角 $60^{\\circ}$」相似求長（Section A）",
      en: "Wave 5 · Equilateral Triangle 60°-Line Similarity (Section A)",
    },
    title: {
      "zh-HK": "2017 P2 Q17 · 一線三等角 $60^{\\circ}$ 證 $\\triangle ACD \\sim \\triangle BDE$，算 $BE = 3 \\implies CE = 13$",
      en: "2017 P2 Q17 · Three $60^{\\circ}$ Angles Give $\\triangle ACD \\sim \\triangle BDE \\implies BE = 3 \\implies CE = 13\\text{ cm}$",
    },
    topicTag: {
      "zh-HK": "jr-22 / jr-19 相似與三角形 · 等邊三角形與一線三等角 AAA 相似",
      en: "jr-22 / jr-19 Similarity & Triangles · Equilateral △ & AAA Similarity",
    },
    summary: {
      "zh-HK":
        "這題是超經典的「一線三等角（$60^{\\circ}$）」K 字相似模型！底邊 $AB$ 上同時出現三個 $60^{\\circ}$：$\\angle A = \\angle B = \\angle CDE = 60^{\\circ}$。設 $\\angle ADC = x$，在直線 $ADB$ 上得 $\\angle BDE = 120^{\\circ} - x$，而在 $\\triangle ACD$ 內角和也得 $\\angle ACD = 120^{\\circ} - x$！於是 $\\triangle ACD \\sim \\triangle BDE$（AAA）。代入 $AC = 16$、$AD = 4$ 與 $BD = 16 - 4 = 12$，對應邊比例 $\\frac{BE}{4} = \\frac{12}{16} \\implies BE = 3\\text{ cm}$，最後 $CE = 16 - 3 = 13\\text{ cm}$！",
      en: "Classic 'three $60^{\\circ}$ angles on a line' similarity! Along $AB$, $\\angle A = \\angle B = \\angle CDE = 60^{\\circ}$. Let $\\angle ADC = x$; then both $\\angle BDE$ (straight line) and $\\angle ACD$ ($\\angle$ sum of $\\triangle ACD$) equal $120^{\\circ} - x$, proving $\\triangle ACD \\sim \\triangle BDE$ (AAA). With $AC = 16$, $AD = 4$, $BD = 12$, corresponding sides give $\\frac{BE}{4} = \\frac{12}{16} \\implies BE = 3\\text{ cm}$, so $CE = 16 - 3 = 13\\text{ cm}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABC$ 為邊長 $16\\,\\mathrm{cm}$ 的等邊三角形", en: "$ABC$ is an equilateral triangle of side $16\\,\\mathrm{cm}$" },
        translationId: "t-equil-60",
      },
      { text: { "zh-HK": "。$D$ 及 $E$ 分別為 $AB$ 及 $BC$ 上的點，使 ", en: ". $D$ and $E$ are points lying on $AB$ and $BC$ respectively such that " } },
      {
        text: { "zh-HK": "$AD = 4\\,\\mathrm{cm}$ 及 $\\angle CDE = 60^{\\circ}$", en: "$AD = 4\\,\\mathrm{cm}$ and $\\angle CDE = 60^{\\circ}$" },
        translationId: "t-k-aaa",
      },
      { text: { "zh-HK": "。求 ", en: ". Find " } },
      { text: { "zh-HK": "$CE$", en: "$CE$" }, isTarget: true },
      { text: { "zh-HK": "。", en: "." } },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q17-17-side",
        kind: "ratio",
        kindLabel: { "zh-HK": "等邊邊長", en: "Equilateral side" },
        stemFact: { "zh-HK": "$AB = BC = AC = 16\\text{ cm}$，$AD = 4\\text{ cm}$", en: "$AB = BC = AC = 16\\text{ cm}$, $AD = 4\\text{ cm}$" },
        markNote: {
          "zh-HK": "在 $AC$ 標 $16$，在底邊 $AD$ 標 $4$",
          en: "Label $16$ on $AC$ and $4$ on $AD$",
        },
        highlightId: "h-given-side",
        persistentOverlay: {
          segments: [
            { a: "A", b: "C", tone: "primary", strokeHidden: true, label: "16", labelOffset: [-18, -6] },
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "4", labelOffset: [0, 16] },
          ],
        },
      },
      {
        id: "dm-q17-17-60",
        kind: "angle",
        kindLabel: { "zh-HK": "關鍵 60°", en: "Key 60° angle" },
        stemFact: { "zh-HK": "$\\angle CDE = 60^{\\circ}$", en: "$\\angle CDE = 60^{\\circ}$" },
        markNote: {
          "zh-HK": "在底邊點 $D$ 標出 $\\angle CDE = 60^{\\circ}$",
          en: "Mark $\\angle CDE = 60^{\\circ}$ at point $D$",
        },
        highlightId: "h-given-60",
        persistentOverlay: {
          angles: [
            { vertex: "D", arm1: "C", arm2: "E", tone: "primary", label: "60°", radius: 34 },
          ],
        },
      },
      {
        id: "dm-q17-17-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $CE$", en: "Find $CE$" },
        markNote: {
          "zh-HK": "在右側線段 $CE$ 旁標上紅色「?」",
          en: "Mark target segment $CE$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "C", b: "E", tone: "target", dashed: true, label: "?", labelOffset: [16, -6] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-equil-60",
        cue: {
          "zh-HK": "等邊三角形 $ABC$（邊長 $16\\,\\mathrm{cm}$）送來 $\\angle A = \\angle B = 60^{\\circ}$ 與底邊 $BD = AB - AD$",
          en: "Equilateral $\\triangle ABC$ (side $16\\,\\mathrm{cm}$) supplies $\\angle A = \\angle B = 60^{\\circ}$ and $BD = AB - AD$",
        },
        translation: {
          "zh-HK": "等邊三角形性質給出所有內角都是 $60^{\\circ}$、三邊都是 $16\\,\\mathrm{cm}$！由 $AB = 16\\,\\mathrm{cm}$ 與 $AD = 4\\,\\mathrm{cm}$ 相減即可得 $BD = AB - AD$；而求 $CE$ 只需先算出 $BE$ 再用 $16 - BE$！",
          en: "Prop. of equilateral $\\triangle$ gives $\\angle A = \\angle B = 60^{\\circ}$ and $AB = BC = AC = 16\\,\\mathrm{cm}$, so $BD = AB - AD$ is known and $CE = 16 - BE$!",
        },
        figureAction: {
          "zh-HK": "標出 $\\angle A = \\angle B = 60^{\\circ}$ 及剩餘底邊 $BD = AB - AD$",
          en: "Label $\\angle A = \\angle B = 60^{\\circ}$ and remaining base $BD = AB - AD$",
        },
        highlightId: "h-fwd-17q17-1",
        reasonChips: [
          {
            id: "rc-17q17-t1",
            label: { "zh-HK": "等邊三角形性質 (60° 與三邊相等)", en: "prop. of equil. △ (60° & equal sides)" },
            highlightId: "h-fwd-17q17-1",
          },
        ],
      },
      {
        id: "t-k-aaa",
        cue: {
          "zh-HK": "一線三等角 $60^{\\circ}$：直線補角配內角和必出 AAA 相似",
          en: "Three $60^{\\circ}$ angles on line $AB$ force AAA similarity $\\triangle ACD \\sim \\triangle BDE$",
        },
        translation: {
          "zh-HK": "設 $\\angle ADC = x$：由直線上的鄰角得 $\\angle BDE = 180^{\\circ} - \\angle CDE - x$，而在 $\\triangle ACD$ 中由三角形內角和得 $\\angle ACD = 180^{\\circ} - \\angle A - x$；因 $\\angle CDE = \\angle A = 60^{\\circ}$，故 $\\angle BDE = \\angle ACD$，證得 $\\triangle ACD \\sim \\triangle BDE$（AAA），馬上可用對應邊比例解出 $BE$！",
          en: "Let $\\angle ADC = x$: adj. $\\angle$s on st. line give $\\angle BDE = 180^{\\circ} - \\angle CDE - x$, while $\\angle$ sum of $\\triangle ACD$ gives $\\angle ACD = 180^{\\circ} - \\angle A - x$. Since $\\angle CDE = \\angle A = 60^{\\circ}$, $\\angle BDE = \\angle ACD$, proving $\\triangle ACD \\sim \\triangle BDE$ (AAA) to find $BE$!",
        },
        figureAction: {
          "zh-HK": "在點 $D$ 設 $\\angle ADC = x$ 並對照 $\\angle BDE = \\angle ACD$，鎖定相似對 $\\triangle ACD \\sim \\triangle BDE$",
          en: "Mark $\\angle ADC = x$ and match $\\angle BDE = \\angle ACD$ to pair $\\triangle ACD \\sim \\triangle BDE$",
        },
        highlightId: "h-fwd-17q17-2",
        reasonChips: [
          {
            id: "rc-17q17-t2",
            label: { "zh-HK": "K 字相似 (AAA)：△ACD ~ △BDE", en: "AAA: △ACD ~ △BDE" },
            highlightId: "h-fwd-17q17-2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "17q17-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：寫成 $CE = BC - BE = 16 - BE$，轉求短邊 $BE$",
          en: "Goal: write $CE = 16 - BE$ and find $BE$ first",
        },
        questionPrompt: {
          "zh-HK": "$CE$ 屬於右邊整條邊 $BC = 16\\,\\mathrm{cm}$，怎樣把目標換成更靠近底邊 $BD$ 的短線段？",
          en: "How can we switch target $CE$ to a shorter segment sitting right inside $\\triangle BDE$?",
        },
        move: {
          "zh-HK": "$CE = 16 - BE$！而 $BE$ 正好是右下角小三角形 $\\triangle BDE$ 的一條邊，只要用相似三角形就能直接算 $BE$！",
          en: "$CE = 16 - BE$, and $BE$ is a side of corner triangle $\\triangle BDE$—find $BE$ via similarity!",
        },
        needsLabel: {
          "zh-HK": "找與 $\\triangle BDE$ 相似的大三角形以求出 $BE$",
          en: "Find a triangle similar to $\\triangle BDE$ to solve $BE$",
        },
        reasoning: {
          from: { "zh-HK": "等邊邊長 BC = 16 cm 與待求短邊 BE", en: "Equilateral side BC = 16 cm & needed segment BE" },
          theorem: { "zh-HK": "線段相減 (segment subtraction)", en: "Segment subtraction" },
          to: { "zh-HK": "目標 CE = 16 − BE", en: "Target CE = 16 − BE" },
        },
        highlightId: "h-fwd-17q17-4",
        reasonChips: [
          {
            id: "rc-17q17-l0",
            label: { "zh-HK": "轉求短邊 BE (CE = 16 − BE)", en: "CE = 16 − BE" },
            highlightId: "h-fwd-17q17-4",
          },
        ],
      },
      {
        id: "17q17-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "用對應邊比例 $\\frac{BE}{AD} = \\frac{BD}{AC}$ 求 $BE$ —— 先證明 $\\triangle ACD \\sim \\triangle BDE$",
          en: "Find $BE$ from $\\frac{BE}{AD} = \\frac{BD}{AC}$ after proving $\\triangle ACD \\sim \\triangle BDE$",
        },
        questionPrompt: {
          "zh-HK": "短邊 $BE$ 落在 $\\triangle BDE$ 裡，而左側 $\\triangle ACD$ 已有 $AC = 16\\,\\mathrm{cm}$ 與 $AD = 4\\,\\mathrm{cm}$，若證得兩三角形相似，可以寫出哪條對應邊比例來求 $BE$？",
          en: "$BE$ lies in $\\triangle BDE$, while $\\triangle ACD$ already has $AC = 16\\,\\mathrm{cm}$ and $AD = 4\\,\\mathrm{cm}$—which corresponding-side ratio unlocks $BE$ once $\\triangle ACD \\sim \\triangle BDE$?",
        },
        move: {
          "zh-HK": "只要證明 $\\triangle ACD \\sim \\triangle BDE$，由相似三角形對應邊即得 $\\frac{BE}{AD} = \\frac{BD}{AC}$！其中 $AD$、$AC$ 與 $BD = AB - AD$ 皆可由已知邊長讀出，立即可解出 $BE$！",
          en: "Once we prove $\\triangle ACD \\sim \\triangle BDE$, corresponding sides of similar triangles give $\\frac{BE}{AD} = \\frac{BD}{AC}$—since $AD$, $AC$, and $BD = AB - AD$ are all known, this directly determines $BE$!",
        },
        needsLabel: {
          "zh-HK": "用一線三等角 $60^{\\circ}$ 證明 $\\triangle ACD \\sim \\triangle BDE$（AAA）",
          en: "Prove $\\triangle ACD \\sim \\triangle BDE$ (AAA) via the three $60^{\\circ}$ angles on $AB$",
        },
        reasoning: {
          from: { "zh-HK": "相似三角形 △ACD ∼ △BDE 及已知 AD = 4、AC = 16、BD = AB − AD", en: "△ACD ∼ △BDE with AD = 4, AC = 16 & BD = AB − AD" },
          theorem: { "zh-HK": "相似三角形對應邊 (corr. sides, ∼ △s)", en: "Corresponding sides of similar △s (corr. sides, ∼ △s)" },
          to: { "zh-HK": "BE / AD = BD / AC（解出 BE）", en: "BE / AD = BD / AC (solves BE)" },
        },
        highlightId: "h-fwd-17q17-3",
        reasonChips: [
          {
            id: "rc-17q17-l1",
            label: { "zh-HK": "相似三角形對應邊求 BE", en: "corr. sides, ~ △s" },
            highlightId: "h-fwd-17q17-3",
          },
        ],
      },
      {
        id: "17q17-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：一線三等角 $60^{\\circ}$ 證得 $\\triangle ACD \\sim \\triangle BDE$（AAA）",
          en: "Reaches givens: three $60^{\\circ}$ angles prove $\\triangle ACD \\sim \\triangle BDE$ (AAA)",
        },
        questionPrompt: {
          "zh-HK": "怎樣用直線 $AB$ 上三個 $60^{\\circ}$ 角證得 $\\triangle ACD \\sim \\triangle BDE$，再由對應邊比例把 $BE$ 與 $CE$ 串起來？",
          en: "How do the three $60^{\\circ}$ angles on line $AB$ prove $\\triangle ACD \\sim \\triangle BDE$ so the side ratio unlocks $BE$ and $CE$?",
        },
        move: {
          "zh-HK": "設 $\\angle ADC = x$：由直線上的鄰角得 $\\angle BDE = 180^{\\circ} - \\angle CDE - x$，由三角形內角和得 $\\angle ACD = 180^{\\circ} - \\angle A - x$；因 $\\angle CDE = \\angle A = 60^{\\circ}$，故 $\\angle BDE = \\angle ACD$，再配 $\\angle A = \\angle B = 60^{\\circ}$ 即證得 $\\triangle ACD \\sim \\triangle BDE$（AAA）！",
          en: "Setting $\\angle ADC = x$, adj. $\\angle$s on st. line give $\\angle BDE = 180^{\\circ} - \\angle CDE - x$ and $\\angle$ sum of $\\triangle ACD$ gives $\\angle ACD = 180^{\\circ} - \\angle A - x$. Since $\\angle CDE = \\angle A = 60^{\\circ}$, $\\angle BDE = \\angle ACD$; with $\\angle A = \\angle B = 60^{\\circ}$, this proves $\\triangle ACD \\sim \\triangle BDE$ (AAA)!",
        },
        reasoning: {
          from: { "zh-HK": "同線三等角 ∠A = ∠B = ∠CDE = 60° 與設角 ∠ADC = x", en: "Three 60° angles ∠A = ∠B = ∠CDE on line AB & ∠ADC = x" },
          theorem: { "zh-HK": "直線上的鄰角 (adj. ∠s on st. line) + 三角形內角和 (∠ sum of △) + 相似三角形 (AAA)", en: "Adj. ∠s on st. line + ∠ sum of △ + AAA similarity" },
          to: { "zh-HK": "△ACD ∼ △BDE", en: "△ACD ∼ △BDE" },
        },
        highlightId: "h-fwd-17q17-2",
        reasonChips: [
          {
            id: "rc-17q17-l2",
            label: { "zh-HK": "直線鄰角＋內角和 → AAA 相似", en: "adj. ∠s + ∠ sum → AAA" },
            highlightId: "h-fwd-17q17-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由等邊三角形性質得 $\\angle A = \\angle B = 60^{\\circ}$ 及 $BD = 12\\text{ cm}$", en: "Equilateral $\\triangle ABC$ gives $\\angle A = \\angle B = 60^{\\circ}$ and $BD = 12\\text{ cm}$" },
        latex: [
          "\\angle A = \\angle B = 60^{\\circ}, \\quad AB = BC = AC = 16\\text{ cm} \\quad (\\text{等邊三角形性質})",
          "BD = AB - AD = 16 - 4 = 12\\text{ cm}",
        ],
        explanation: {
          "zh-HK": "等邊三角形每角 $60^{\\circ}$、每邊 $16\\text{ cm}$，立即算得 $BD = 16 - 4 = 12\\text{ cm}$。",
          en: "Each angle is $60^{\\circ}$ and each side is $16\\text{ cm}$, so $BD = 16 - 4 = 12\\text{ cm}$.",
        },
        highlightId: "h-fwd-17q17-1",
        calloutOffset: [-13, -137],
        reasonChips: [
          {
            id: "rc-17q17-f1",
            label: { "zh-HK": "等邊三角形性質 (60° 與 BD = 12)", en: "prop. of equil. △ (60°, 12)" },
            highlightId: "h-fwd-17q17-1",
            derivedOverlay: {
              segments: [
                { a: "D", b: "B", tone: "derived", strokeHidden: true, label: "12", labelOffset: [0, 16] },
              ],
              angles: [
                { vertex: "A", arm1: "C", arm2: "B", tone: "derived", label: "60°", radius: 28 },
                { vertex: "B", arm1: "C", arm2: "A", tone: "derived", label: "60°", radius: 28 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "一線三等角倒角證 $\\angle ACD = \\angle BDE$，得 $\\triangle ACD \\sim \\triangle BDE$（AAA）", en: "Angle chasing proves $\\angle ACD = \\angle BDE$, giving $\\triangle ACD \\sim \\triangle BDE$ (AAA)" },
        latex: [
          "\\text{設 } \\angle ADC = x \\implies \\angle BDE = 180^{\\circ} - 60^{\\circ} - x = 120^{\\circ} - x \\quad (\\text{直線上的鄰角})",
          "\\text{在 } \\triangle ACD \\text{ 中：}\\angle ACD = 180^{\\circ} - 60^{\\circ} - x = 120^{\\circ} - x \\quad (\\triangle\\text{內角和})",
          "\\therefore \\angle ACD = \\angle BDE,\\; \\angle A = \\angle B = 60^{\\circ} \\implies \\triangle ACD \\sim \\triangle BDE \\quad (\\text{AAA})",
        ],
        explanation: {
          "zh-HK": "設 $\\angle ADC = x$，由直線上的鄰角與 $\\triangle ACD$ 的三角形內角和同時得出 $120^{\\circ} - x$，成功證明兩三角形 AAA 相似。",
          en: "Setting $\\angle ADC = x$, adj. $\\angle$s on st. line and angle sum of $\\triangle ACD$ both give $120^{\\circ} - x$, proving $\\triangle ACD \\sim \\triangle BDE$ (AAA).",
        },
        highlightId: "h-fwd-17q17-2",
        calloutOffset: [158, -25],
        reasonChips: [
          {
            id: "rc-17q17-f2",
            label: { "zh-HK": "直線鄰角＋內角和 → AAA 相似", en: "adj. ∠s + ∠ sum → AAA" },
            highlightId: "h-fwd-17q17-2",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "A", arm2: "C", tone: "derived", label: "x", radius: 24 },
                { vertex: "D", arm1: "E", arm2: "B", tone: "secondary", label: "120°−x", radius: 70, labelOffset: [-26, 2] },
                { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", label: "120°−x", radius: 74, labelOffset: [12, -26] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由相似三角形對應邊比例求得 $BE = 3\\text{ cm}$", en: "Corresponding sides of similar triangles give $BE = 3\\text{ cm}$" },
        latex: [
          "\\dfrac{BE}{AD} = \\dfrac{BD}{AC} \\quad (\\text{相似三角形對應邊})",
          "\\dfrac{BE}{4} = \\dfrac{12}{16} \\implies BE = 4 \\times \\dfrac{3}{4} = 3\\text{ cm}",
        ],
        explanation: {
          "zh-HK": "對準頂點順序 $\\triangle ACD \\sim \\triangle BDE$（$A \\leftrightarrow B, C \\leftrightarrow D, D \\leftrightarrow E$），寫出 $\\frac{BE}{AD} = \\frac{BD}{AC}$，立得 $BE = 3\\text{ cm}$。",
          en: "Matching vertices ($A \\leftrightarrow B, C \\leftrightarrow D, D \\leftrightarrow E$) gives $\\frac{BE}{AD} = \\frac{BD}{AC} \\implies BE = 3\\text{ cm}$.",
        },
        highlightId: "h-fwd-17q17-3",
        reasonChips: [
          {
            id: "rc-17q17-f3",
            label: { "zh-HK": "相似三角形對應邊 (BE = 3 cm)", en: "corr. sides, ~ △s (BE = 3)" },
            highlightId: "h-fwd-17q17-3",
            derivedOverlay: {
              segments: [
                { a: "B", b: "E", tone: "derived", strokeHidden: true, label: "3", labelOffset: [16, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "相減得出 $CE = 13\\text{ cm}$", en: "Subtract to conclude $CE = 13\\text{ cm}$" },
        latex: "CE = BC - BE = 16 - 3 = 13\\text{ cm} \\quad (\\text{選 D})",
        explanation: {
          "zh-HK": "從等邊邊長 $BC = 16\\text{ cm}$ 扣去 $BE = 3\\text{ cm}$，立即得出 $CE = 13\\text{ cm}$（選 D）。",
          en: "Subtracting $BE = 3\\text{ cm}$ from $BC = 16\\text{ cm}$ leaves $CE = 13\\text{ cm}$ (Option D).",
        },
        highlightId: "h-fwd-17q17-4",
        calloutOffset: [66, -30],
        calloutLabel: { "zh-HK": "線段相減", en: "difference of length" },
        reasonChips: [
          {
            id: "rc-17q17-f4",
            label: { "zh-HK": "16 − 3 = 13 cm", en: "16 − 3 = 13 cm" },
            highlightId: "h-fwd-17q17-4",
            derivedOverlay: {
              segments: [
                { a: "C", b: "E", tone: "target", strokeHidden: true, label: "13 cm", labelOffset: [20, -6] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "凡在同一直線上看到三個相等的角（無論是 $90^{\\circ}$ 還是等邊三角形的 $60^{\\circ}$），一定出現「一線三等角（K 字）AAA 相似」，記住對應邊口訣：夾角兩邊交叉相乘 $AD \\times BD = AC \\times BE$！",
      en: "Three equal angles along a straight line ($60^{\\circ}$ here, or $90^{\\circ}$ in rectangles) always trigger 'K-shape' AAA similarity—remember $AD \\cdot BD = AC \\cdot BE$!",
    },
    commonTrap: {
      "zh-HK": "對應頂點排反（錯寫 $\\frac{BE}{BD} = \\frac{AD}{AC}$ 或誤以為 $DE \\parallel AC$ 算出 $CE = 12\\text{ cm}$ 選 C）！",
      en: "Assuming $DE \\parallel AC$ gives $CE = BD = 12\\text{ cm}$ (Option C)—check the angles: $\\angle BDE \\neq 60^{\\circ}$!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "比例分子分母放反導致估算錯誤（$9\\text{ cm}$）。", en: "Inverted ratio error ($9\\text{ cm}$)." },
        check: { "zh-HK": "正確比例 $\\frac{BE}{4} = \\frac{12}{16} \\implies BE = 3 \\implies CE = 13\\text{ cm}$。", en: "$BE = 3 \\implies CE = 13\\text{ cm}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤算 $BE = 6$ 得出 $16 - 6 = 10\\text{ cm}$。", en: "Miscalculated $BE = 6$ ($10\\text{ cm}$)." },
        check: { "zh-HK": "$BE = \\frac{4 \\times 12}{16} = 3\\text{ cm}$，故 $CE = 13\\text{ cm}$。", en: "$BE = 3\\text{ cm}$, so $CE = 13\\text{ cm}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "誤以為 $DE \\parallel AC$，直接猜 $CE = BD = 12\\text{ cm}$！", en: "Assumed $DE \\parallel AC$ and picked $12\\text{ cm}$." },
        check: { "zh-HK": "若 $DE \\parallel AC$ 則 $\\angle BDE = 60^{\\circ}$、$\\angle ADC = 60^{\\circ}$，會與 $D$ 非中點矛盾；由相似得 $BE = 3 \\implies CE = 13\\text{ cm}$。", en: "$DE$ is not parallel to $AC$; similarity gives $BE = 3 \\implies CE = 13\\text{ cm}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$13\\text{ cm}$。", en: "Correct: $13\\text{ cm}$." },
        check: { "zh-HK": "乘積驗算：$AD \\times BD = 4 \\times 12 = 48 = 16 \\times 3 = AC \\times BE$，完全吻合！", en: "Check: $AD \\cdot BD = 4 \\times 12 = 48 = 16 \\times 3 = AC \\cdot BE$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：線段 $CE$ 的長度", en: "Target: length of $CE$" },
        segments: [{ a: "C", b: "E", tone: "target", dashed: true, label: "?", labelOffset: [16, -6] }],
      },
      "h-given-side": {
        id: "h-given-side",
        caption: { "zh-HK": "題幹直接資料：等邊邊長 $16\\text{ cm}$，$AD = 4\\text{ cm}$", en: "Direct stem data: side $16\\text{ cm}$, $AD = 4\\text{ cm}$" },
        segments: [
          { a: "A", b: "C", tone: "primary", label: "16", labelOffset: [-18, -6] },
          { a: "A", b: "D", tone: "primary", label: "4", labelOffset: [0, 16] },
        ],
      },
      "h-given-60": {
        id: "h-given-60",
        caption: { "zh-HK": "題幹直接資料：$\\angle CDE = 60^{\\circ}$", en: "Direct stem data: $\\angle CDE = 60^{\\circ}$" },
        angles: [{ vertex: "D", arm1: "C", arm2: "E", tone: "primary", label: "60°", radius: 34 }],
      },
      "h-fwd-17q17-1": {
        id: "h-fwd-17q17-1",
        caption: { "zh-HK": "等邊三角形：$\\angle A = \\angle B = 60^{\\circ}$ 且 $BD = 16 - 4 = 12$", en: "Equilateral $\\triangle$: $60^{\\circ}$ angles & $BD = 12$" },
        segments: [
          { a: "D", b: "B", tone: "derived", label: "12", labelOffset: [0, 16] },
        ],
        angles: [
          { vertex: "A", arm1: "C", arm2: "B", tone: "derived", label: "60°", radius: 28 },
          { vertex: "B", arm1: "C", arm2: "A", tone: "derived", label: "60°", radius: 28 },
        ],
      },
      "h-fwd-17q17-2": {
        id: "h-fwd-17q17-2",
        caption: { "zh-HK": "一線三等角 $60^{\\circ}$ 證得 $\\triangle ACD \\sim \\triangle BDE$（AAA）", en: "$\\triangle ACD \\sim \\triangle BDE$ (AAA)" },
        polygons: [
          { points: ["A", "C", "D"], tone: "derived" },
          { points: ["B", "D", "E"], tone: "secondary" },
        ],
        angles: [
          { vertex: "D", arm1: "A", arm2: "C", tone: "derived", label: "x", radius: 24 },
          { vertex: "D", arm1: "E", arm2: "B", tone: "secondary", label: "120°−x", radius: 70, labelOffset: [-26, 2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", label: "120°−x", radius: 74, labelOffset: [12, -26] },
        ],
      },
      "h-fwd-17q17-3": {
        id: "h-fwd-17q17-3",
        caption: { "zh-HK": "相似對應邊 $\\frac{BE}{4} = \\frac{12}{16} \\implies BE = 3\\text{ cm}$", en: "Corr. sides give $BE = 3\\text{ cm}$" },
        polygons: [
          { points: ["A", "C", "D"], tone: "secondary" },
          { points: ["B", "D", "E"], tone: "derived" },
        ],
        segments: [
          { a: "B", b: "E", tone: "derived", label: "3", labelOffset: [16, 4] },
        ],
      },
      "h-fwd-17q17-4": {
        id: "h-fwd-17q17-4",
        caption: { "zh-HK": "相減得 $CE = 16 - 3 = 13\\text{ cm}$", en: "$CE = 16 - 3 = 13\\text{ cm}$" },
        segments: [
          { a: "C", b: "E", tone: "target", dashed: true, label: "13 cm", labelOffset: [20, -6] },
          { a: "B", b: "E", tone: "secondary", label: "3", labelOffset: [16, 4] },
        ],
      },
    },
  },
];
