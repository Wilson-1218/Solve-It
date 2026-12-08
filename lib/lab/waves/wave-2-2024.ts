import type { LabPrototype } from "../types";

export const WAVE_2_2024: LabPrototype[] = [
  {
    id: "dse-2024-p2-q38",
    questionId: "dse-2024-p2-q38",
    wave: 2,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 2 · 切線與圓內接四邊形（Section B）",
      en: "Wave 2 · Tangent & Cyclic Quad (Section B)",
    },
    title: {
      "zh-HK": "2024 P2 Q38 · 連弦 $CD$ 接通左右：交錯弓形接出圓內接四邊形外角",
      en: "2024 P2 Q38 · Draw Chord CD: Bridge Tangent to Cyclic Exterior Angle",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 交錯弓形的圓周角與圓內接四邊形外角",
      en: "cp-11 Basic Properties of Circles · Alternate Segment & Cyclic Exterior Angle",
    },
    summary: {
      "zh-HK":
        "題幹同時有切線 $TA$ 與兩條延長線交點 $P$，關鍵一步是連輔助弦 $CD$：先用交錯弓形的圓周角把 $55^{\\circ}$ 送到 $\\angle ACD$，湊出 $\\triangle PCD$ 外角 $\\angle BCD=98^{\\circ}$ 後求得 $\\angle CDP=69^{\\circ}$，再由圓內接四邊形外角直接搬到 $\\angle CBE$。",
      en: "Tangent $TA$ and external intersection $P$ unlock once auxiliary chord $CD$ is drawn: the alternate segment theorem brings $55^{\\circ}$ to $\\angle ACD$, giving exterior $\\angle BCD=98^{\\circ}$ in $\\triangle PCD$, hence $\\angle CDP=69^{\\circ}$ and cyclic exterior angle $\\angle CBE=69^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$TA$ 是圓 $ABCDE$ 於點 $A$ 的切線", en: "$TA$ is the tangent to the circle $ABCDE$ at the point $A$" },
        translationId: "t-tangent",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$BC$ 的延線與 $ED$ 的延線相交於點 $P$", en: "$BC$ produced and $ED$ produced meet at the point $P$" },
        translationId: "t-produced",
      },
      { text: { "zh-HK": "。若 $\\angle ACB=43^{\\circ}$、$\\angle DAT=55^{\\circ}$ 及 $\\angle CPD=29^{\\circ}$，則 ", en: ". If $\\angle ACB=43^{\\circ}$, $\\angle DAT=55^{\\circ}$ and $\\angle CPD=29^{\\circ}$, then " } },
      {
        text: { "zh-HK": "$\\angle CBE=$", en: "$\\angle CBE=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q38-24-acb",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle ACB = 43^{\\circ}$", en: "$\\angle ACB = 43^{\\circ}$" },
        markNote: {
          "zh-HK": "在圓周點 $C$ 右側標出藍色角扇與 $43^{\\circ}$",
          en: "Mark blue angle wedge and $43^{\\circ}$ at $C$",
        },
        highlightId: "h-given-acb",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 34, label: "43°", labelOffset: [4, -2] },
          ],
        },
      },
      {
        id: "dm-q38-24-dat",
        kind: "angle",
        kindLabel: { "zh-HK": "切線夾角", en: "Tangent angle" },
        stemFact: { "zh-HK": "$\\angle DAT = 55^{\\circ}$", en: "$\\angle DAT = 55^{\\circ}$" },
        markNote: {
          "zh-HK": "在切點 $A$ 上方標出藍色角扇與 $55^{\\circ}$",
          en: "Mark blue angle wedge and $55^{\\circ}$ at tangent point $A$",
        },
        highlightId: "h-given-dat",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "D", arm2: "T", tone: "primary", radius: 32, label: "55°", labelOffset: [-8, -4] },
          ],
        },
      },
      {
        id: "dm-q38-24-cpd",
        kind: "angle",
        kindLabel: { "zh-HK": "外點交角", en: "External angle" },
        stemFact: { "zh-HK": "$\\angle CPD = 29^{\\circ}$", en: "$\\angle CPD = 29^{\\circ}$" },
        markNote: {
          "zh-HK": "在交點 $P$ 標出藍色角扇與 $29^{\\circ}$",
          en: "Mark blue angle wedge and $29^{\\circ}$ at $P$",
        },
        highlightId: "h-given-cpd",
        persistentOverlay: {
          angles: [
            { vertex: "P", arm1: "C", arm2: "D", tone: "primary", radius: 52, label: "29°", labelOffset: [16, -2] },
          ],
        },
      },
      {
        id: "dm-q38-24-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle CBE$", en: "Find $\\angle CBE$" },
        markNote: {
          "zh-HK": "在頂點 $B$ 標出紅色角扇與「?」，一眼鎖定目標",
          en: "Mark target angle wedge and '?' at $B$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "E", arm2: "C", tone: "target", radius: 28, label: "?", labelOffset: [-6, -2] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-tangent",
        cue: {
          "zh-HK": "$TA$ 是圓於點 $A$ 的切線（配 $\\angle DAT = 55^{\\circ}$）",
          en: "$TA$ is tangent to the circle at $A$ (with $\\angle DAT = 55^{\\circ}$)",
        },
        translation: {
          "zh-HK": "切線在 $A$ 點夾出弦 $AD$，立刻想起「交錯弓形的圓周角」：只要連輔助弦 $CD$，就能把 $\\angle DAT$ 送到緊貼 $\\angle ACB$ 旁的 $\\angle ACD$！",
          en: "Tangent $TA$ meeting chord $AD$ triggers the alternate segment theorem: drawing chord $CD$ shifts $\\angle DAT$ right next to $\\angle ACB$ as $\\angle ACD$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $CD$，把切線夾角 $\\angle DAT$ 對準交錯弓形的圓周角 $\\angle ACD$",
          en: "Draw auxiliary chord $CD$ to pair tangent-chord $\\angle DAT$ with $\\angle ACD$",
        },
        highlightId: "h-t-tangent",
        reasonChips: [
          {
            id: "rc-24q38-t1",
            label: { "zh-HK": "交錯弓形的圓周角 (∠DAT = ∠ACD)", en: "∠ in alt. segment (∠DAT = ∠ACD)" },
            highlightId: "h-t-tangent",
          },
        ],
      },
      {
        id: "t-produced",
        cue: {
          "zh-HK": "$BC$ 的延線與 $ED$ 的延線相交於點 $P$",
          en: "$BC$ produced and $ED$ produced meet at $P$",
        },
        translation: {
          "zh-HK": "兩條延線形成直線 $BCP$ 與 $EDP$，連好 $CD$ 後出現 $\\triangle PCD$：$\\angle BCD$ 正是外角，等於兩內對角 $\\angle CPD$ 與 $\\angle CDP$ 之和，正好把已知角接通到頂點 $D$ 的 $\\angle CDP$！",
          en: "Straight lines $BCP$ and $EDP$ close $\\triangle PCD$ once $CD$ is drawn: $\\angle BCD$ is an exterior angle of $\\triangle PCD$, connecting straight to $\\angle CDP$.",
        },
        figureAction: {
          "zh-HK": "看 $\\triangle PCD$ 外角關係：外角 $\\angle BCD$ 位於右側，鄰接已知 $29^{\\circ}$",
          en: "Spot exterior angle $\\angle BCD$ of $\\triangle PCD$ alongside $\\angle CPD = 29^{\\circ}$",
        },
        highlightId: "h-t-produced",
        reasonChips: [
          {
            id: "rc-24q38-t2",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △PCD", en: "ext. ∠ of △PCD" },
            highlightId: "h-t-produced",
          },
        ],
      },
      {
        id: "t-cyclic",
        cue: {
          "zh-HK": "$B, C, D, E$ 四點共圓（圓內接四邊形）",
          en: "$B, C, D, E$ are concyclic (cyclic quadrilateral)",
        },
        translation: {
          "zh-HK": "連弦 $CD$ 同時圍出圓內接四邊形 $BCDE$！沿邊 $ED$ 延至 $P$ 的外角 $\\angle CDP$，正好等於對面的內對角 $\\angle CBE$。",
          en: "Chord $CD$ also completes cyclic quadrilateral $BCDE$: its exterior angle $\\angle CDP$ along $ED$ produced equals the opposite interior angle $\\angle CBE$.",
        },
        figureAction: {
          "zh-HK": "盯緊四邊形 $BCDE$ 的外角 $\\angle CDP$ 與內對角 $\\angle CBE$",
          en: "Match exterior angle $\\angle CDP$ with opposite interior target $\\angle CBE$",
        },
        highlightId: "h-t-cyclic",
        reasonChips: [
          {
            id: "rc-24q38-t3",
            label: { "zh-HK": "圓內接四邊形外角 / ext. ∠, cyclic quad.", en: "ext. ∠, cyclic quad." },
            highlightId: "h-t-cyclic",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "24q38-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle CBE$（連弦 $CD$ 轉移成外角 $\\angle CDP$）", en: "Goal: find $\\angle CBE$ (join $CD$, transfer to $\\angle CDP$)" },
        questionPrompt: {
          "zh-HK": "直接盯著 $\\angle CBE$ 與切點 $A$ 隔太遠；$B, C, D, E$ 四點共圓，連輔助弦 $CD$ 後外角 $\\angle CDP$ 與目標有何關係？",
          en: "$\\angle CBE$ is isolated from tangent $TA$, yet $B, C, D, E$ are concyclic—if we join chord $CD$, how does exterior $\\angle CDP$ relate to $\\angle CBE$?",
        },
        move: {
          "zh-HK": "連輔助弦 $CD$ 構成圓內接四邊形 $BCDE$！由「圓內接四邊形外角」得 $\\angle CBE = \\angle CDP$，把目標搬進左側 $\\triangle PCD$。",
          en: "Join auxiliary chord $CD$ to form cyclic quad $BCDE$! By ext. $\\angle$, cyclic quad., $\\angle CBE = \\angle CDP$, shifting our goal into $\\triangle PCD$.",
        },
        needsLabel: {
          "zh-HK": "轉進左側 $\\triangle PCD$ 求 $\\angle CDP$（已知 $\\angle CPD = 29^{\\circ}$）",
          en: "Move into $\\triangle PCD$ to find $\\angle CDP$ (given $\\angle CPD = 29^{\\circ}$)",
        },
        reasoning: {
          from: {
            "zh-HK": "連輔助弦 CD 形成圓內接四邊形 BCDE，外角為 ∠CDP",
            en: "Draw chord CD to form cyclic quad BCDE with ext. ∠CDP",
          },
          theorem: {
            "zh-HK": "圓內接四邊形外角 (ext. ∠, cyclic quad.)",
            en: "ext. ∠, cyclic quad.",
          },
          to: {
            "zh-HK": "∠CBE = ∠CDP（轉入 △PCD 求解）",
            en: "∠CBE = ∠CDP (shift into △PCD)",
          },
        },
        highlightId: "h-t-cyclic",
        reasonChips: [
          {
            id: "rc-24q38-l0",
            label: { "zh-HK": "連 CD + 圓內接四邊形外角", en: "Chord CD + ext. ∠, cyclic quad." },
            highlightId: "h-t-cyclic",
          },
        ],
        unlockAuxOps: [
          { op: "addSegment", a: "C", b: "D", role: "solution", solutionStep: 1 },
        ],
      },
      {
        id: "24q38-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "在 $\\triangle PCD$ 用外角：求 $\\angle BCD$", en: "In $\\triangle PCD$: find $\\angle BCD$" },
        questionPrompt: {
          "zh-HK": "在 $\\triangle PCD$ 中已有 $\\angle CPD = 29^{\\circ}$，只要知道外角 $\\angle BCD$ 就立刻得出 $\\angle CDP$。",
          en: "Inside $\\triangle PCD$ we already know $\\angle CPD=29^{\\circ}$; finding exterior $\\angle BCD$ unlocks $\\angle CDP$.",
        },
        move: {
          "zh-HK": "把目標縮成 $\\angle BCD = \\angle ACB + \\angle ACD$，已知 $\\angle ACB = 43^{\\circ}$，只欠左半邊 $\\angle ACD$！",
          en: "Split $\\angle BCD = \\angle ACB + \\angle ACD$. We have $\\angle ACB = 43^{\\circ}$, so only $\\angle ACD$ remains!",
        },
        needsLabel: {
          "zh-HK": "找對着弧 $AD$ 的圓周角 $\\angle ACD$",
          en: "Link $\\angle ACD$ on arc $AD$ to tangent $TA$",
        },
        reasoning: {
          from: {
            "zh-HK": "△PCD 外角 ∠BCD = ∠ACB + ∠ACD 與已知 ∠CPD = 29°",
            en: "Exterior ∠BCD = ∠ACB + ∠ACD & given ∠CPD = 29°",
          },
          theorem: {
            "zh-HK": "三角形外角 (ext. ∠ of △)",
            en: "ext. ∠ of △PCD",
          },
          to: {
            "zh-HK": "先求 ∠BCD（即補求 ∠ACD）以定出 ∠CDP",
            en: "Find ∠BCD (via ∠ACD) to unlock ∠CDP",
          },
        },
        highlightId: "h-t-produced",
        reasonChips: [
          {
            id: "rc-24q38-l1",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △PCD", en: "ext. ∠ of △PCD" },
            highlightId: "h-t-produced",
          },
        ],
      },
      {
        id: "24q38-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "切線收尾：由 $\\angle DAT$ 求 $\\angle ACD$", en: "Tangent link: find $\\angle ACD$" },
        questionPrompt: {
          "zh-HK": "$\\angle ACD$ 對着弧 $AD$，而切線 $TA$ 與弦 $AD$ 剛好夾出已知的 $\\angle DAT = 55^{\\circ}$！",
          en: "$\\angle ACD$ stands on arc $AD$, matching tangent-chord angle $\\angle DAT = 55^{\\circ}$!",
        },
        move: {
          "zh-HK": "由交錯弓形的圓周角得 $\\angle ACD = \\angle DAT$（已知 $55^{\\circ}$），整條推導鏈從右一路接回左再跳到目標！",
          en: "By angle in the alternate segment, $\\angle ACD = \\angle DAT$ (given $55^{\\circ}$), closing the entire chain!",
        },
        reasoning: {
          from: {
            "zh-HK": "切線 TA 與弦 AD 夾角 ∠DAT = 55°",
            en: "Tangent TA & chord AD give ∠DAT = 55°",
          },
          theorem: {
            "zh-HK": "交錯弓形的圓周角 (∠ in alt. segment)",
            en: "∠ in alt. segment",
          },
          to: {
            "zh-HK": "∠ACD = ∠DAT，閉合整條推導鏈",
            en: "∠ACD = ∠DAT, closing the chain",
          },
        },
        highlightId: "h-t-tangent",
        reasonChips: [
          {
            id: "rc-24q38-l2",
            label: { "zh-HK": "交錯弓形的圓周角 / ∠ in alt. segment", en: "∠ in alt. segment" },
            highlightId: "h-t-tangent",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連 $CD$，由交錯弓形的圓周角求 $\\angle ACD$", en: "Join $CD$ and find $\\angle ACD$" },
        latex: "\\angle ACD = \\angle DAT = 55^{\\circ}",
        explanation: {
          "zh-HK": "$TA$ 切圓於 $A$，弦 $AD$ 與切線夾出 $55^{\\circ}$，交錯弓形的圓周角 $\\angle ACD$ 相等。",
          en: "Tangent $TA$ and chord $AD$ give alternate-segment angle $\\angle ACD = \\angle DAT = 55^{\\circ}$.",
        },
        highlightId: "h-fwd-24q38-1",
        reasonChips: [
          {
            id: "rc-24q38-f1",
            label: { "zh-HK": "交錯弓形的圓周角 / ∠ in alt. segment", en: "∠ in alt. segment" },
            highlightId: "h-fwd-24q38-1",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 26, label: "55°", labelOffset: [-4, -8] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在頂點 $C$ 相加求外角 $\\angle BCD$", en: "Sum at $C$ for $\\angle BCD$" },
        latex: "\\angle BCD = \\angle ACB + \\angle ACD = 43^{\\circ} + 55^{\\circ} = 98^{\\circ}",
        explanation: {
          "zh-HK": "把已知 $\\angle ACB = 43^{\\circ}$ 與剛求得的 $\\angle ACD = 55^{\\circ}$ 合併。",
          en: "Add given $\\angle ACB = 43^{\\circ}$ and $\\angle ACD = 55^{\\circ}$.",
        },
        highlightId: "h-fwd-24q38-2",
        reasonChips: [
          {
            id: "rc-24q38-f2",
            label: { "zh-HK": "相鄰角相加 (43° + 55°)", en: "Sum adjacent angles (43° + 55°)" },
            highlightId: "h-fwd-24q38-2",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "B", arm2: "D", tone: "derived", radius: 46, label: "98°", labelOffset: [6, -14] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由 $\\triangle PCD$ 外角定理求 $\\angle CDP$", en: "Find $\\angle CDP$ via exterior angle" },
        latex: "\\angle CDP = \\angle BCD - \\angle CPD = 98^{\\circ} - 29^{\\circ} = 69^{\\circ}",
        explanation: {
          "zh-HK": "外角 $\\angle BCD$ 等於兩內對角 $\\angle CPD$ 與 $\\angle CDP$ 之和。",
          en: "Exterior angle $\\angle BCD$ equals the sum of interior opposite angles $\\angle CPD$ and $\\angle CDP$.",
        },
        highlightId: "h-fwd-24q38-3",
        reasonChips: [
          {
            id: "rc-24q38-f3",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △PCD", en: "ext. ∠ of △PCD" },
            highlightId: "h-fwd-24q38-3",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "C", arm2: "P", tone: "derived", radius: 28, label: "69°", labelOffset: [-10, 14] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由圓內接四邊形外角得出 $\\angle CBE$", en: "Conclude $\\angle CBE$ via cyclic quad" },
        latex: "\\angle CBE = \\angle CDP = 69^{\\circ}\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "在圓內接四邊形 $BCDE$ 中，內對角 $\\angle CBE$ 恰好等於外角 $\\angle CDP = 69^{\\circ}$。",
          en: "In cyclic quadrilateral $BCDE$, interior opposite $\\angle CBE$ equals exterior $\\angle CDP = 69^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-24q38-4",
        reasonChips: [
          {
            id: "rc-24q38-f4",
            label: { "zh-HK": "圓內接四邊形外角 / ext. ∠, cyclic quad.", en: "ext. ∠, cyclic quad." },
            highlightId: "h-fwd-24q38-4",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "E", arm2: "C", tone: "target", radius: 26, label: "69°", labelOffset: [-8, -4] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "遇見圓周上沒相連的兩點（如 $C$ 與 $D$）分別掛着切線角和外延線，連起一條弦 $CD$ 便同時收斂為交錯弓形的圓周角、三角形外角與圓內接四邊形外角。",
      en: "Joining a missing chord like $CD$ turns tangent-chord information and produced secants into one continuous angle-chasing bridge.",
    },
    commonTrap: {
      "zh-HK": "忘記先加起 $\\angle ACB = 43^{\\circ}$ 而誤以為 $\\angle BCD = 55^{\\circ}$，或把 $\\angle BCD - \\angle CPD$ 誤加起來得到錯角。",
      en: "Forgetting to add $\\angle ACB = 43^{\\circ}$ to $\\angle ACD = 55^{\\circ}$ before using exterior angle of $\\triangle PCD$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "將中間步驟減數弄錯約 $5^{\\circ}$ 得到 $64^{\\circ}$。", en: "Arithmetic slip subtracting an extra $5^{\\circ}$ ($64^{\\circ}$)." },
        check: { "zh-HK": "複查 $98^{\\circ} - 29^{\\circ} = 69^{\\circ}$，注意個位 $18 - 9 = 9$。", en: "Re-check $98^{\\circ} - 29^{\\circ} = 69^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$(43^{\\circ}+55^{\\circ}) - 29^{\\circ} = 69^{\\circ}$。", en: "Correct: $(43^{\\circ}+55^{\\circ}) - 29^{\\circ} = 69^{\\circ}$." },
        check: { "zh-HK": "四步全數閉合：交錯弓形 $55^{\\circ} \\to 98^{\\circ} \\to 69^{\\circ}$。", en: "Every theorem aligns cleanly to give $69^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "直接把已知 $\\angle ACB + \\angle CPD = 43^{\\circ} + 29^{\\circ}$ 當成 $72^{\\circ}$。", en: "Adds $43^{\\circ} + 29^{\\circ} = 72^{\\circ}$." },
        check: { "zh-HK": "這樣完全沒有用到切線角 $\\angle DAT = 55^{\\circ}$。", en: "That ignores $\\angle DAT = 55^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "錯用對角相加或誤算補角得 $78^{\\circ}$。", en: "Misapplies cyclic supplementary check ($78^{\\circ}$)." },
        check: { "zh-HK": "在圓內接四邊形 $BCDE$ 中，$\\angle CBE$ 等於外角 $\\angle CDP$ 而非外角補角。", en: "$\\angle CBE$ equals exterior $\\angle CDP = 69^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle CBE$（連弦 $CD$ 可圍出圓內接四邊形 $BCDE$）", en: "Target: $\\angle CBE$ (chord $CD$ creates cyclic $BCDE$)" },
        segments: [
          { a: "B", b: "C", tone: "target" },
          { a: "B", b: "E", tone: "target" },
        ],
        angles: [{ vertex: "B", arm1: "E", arm2: "C", tone: "target", radius: 28, label: "?", labelOffset: [-6, -2] }],
      },
      "h-given-acb": {
        id: "h-given-acb",
        caption: { "zh-HK": "題幹直接資料：$\\angle ACB = 43^{\\circ}$", en: "Direct stem data: $\\angle ACB = 43^{\\circ}$" },
        segments: [
          { a: "C", b: "A", tone: "primary" },
          { a: "C", b: "B", tone: "primary" },
        ],
        angles: [{ vertex: "C", arm1: "A", arm2: "B", tone: "primary", radius: 34, label: "43°", labelOffset: [4, -2] }],
      },
      "h-given-dat": {
        id: "h-given-dat",
        caption: { "zh-HK": "題幹直接資料：$\\angle DAT = 55^{\\circ}$", en: "Direct stem data: $\\angle DAT = 55^{\\circ}$" },
        segments: [
          { a: "D", b: "A", tone: "primary" },
          { a: "A", b: "T", tone: "primary" },
        ],
        angles: [{ vertex: "A", arm1: "D", arm2: "T", tone: "primary", radius: 32, label: "55°", labelOffset: [-8, -4] }],
      },
      "h-given-cpd": {
        id: "h-given-cpd",
        caption: { "zh-HK": "題幹直接資料：$\\angle CPD = 29^{\\circ}$", en: "Direct stem data: $\\angle CPD = 29^{\\circ}$" },
        segments: [
          { a: "P", b: "C", tone: "primary" },
          { a: "P", b: "D", tone: "primary" },
        ],
        angles: [{ vertex: "P", arm1: "C", arm2: "D", tone: "primary", radius: 52, label: "29°", labelOffset: [16, -2] }],
      },
      "h-t-tangent": {
        id: "h-t-tangent",
        caption: { "zh-HK": "連弦 $CD$，切線 $TA$ 與弦 $AD$ 出交錯弓形的圓周角 $\\angle ACD = \\angle DAT$", en: "Draw $CD$: alternate segment angle $\\angle ACD = \\angle DAT$" },
        segments: [
          { a: "C", b: "D", tone: "auxiliary", dashed: true, label: "連 CD" },
          { a: "A", b: "D", tone: "derived" },
          { a: "A", b: "T", tone: "secondary", label: "切線 TA" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "T", tone: "secondary", radius: 32, label: "55°", labelOffset: [-8, -4] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 26, label: "∠ACD", labelOffset: [-6, -10] },
        ],
      },
      "h-t-produced": {
        id: "h-t-produced",
        caption: { "zh-HK": "在 $\\triangle PCD$ 中，外角 $\\angle BCD = \\angle CPD + \\angle CDP$", en: "In $\\triangle PCD$, exterior $\\angle BCD = \\angle CPD + \\angle CDP$" },
        polygons: [{ points: ["P", "C", "D"], tone: "derived" }],
        segments: [
          { a: "C", b: "B", tone: "secondary" },
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
        ],
        angles: [
          { vertex: "P", arm1: "C", arm2: "D", tone: "secondary", radius: 52, label: "29°", labelOffset: [16, -2] },
          { vertex: "C", arm1: "B", arm2: "D", tone: "derived", radius: 44, label: "∠BCD", labelOffset: [8, -14] },
          { vertex: "D", arm1: "C", arm2: "P", tone: "secondary", radius: 28, label: "∠CDP", labelOffset: [0, 12] },
        ],
      },
      "h-t-cyclic": {
        id: "h-t-cyclic",
        caption: { "zh-HK": "圓內接四邊形 $BCDE$ 中，外角 $\\angle CDP$ 等於內對角 $\\angle CBE$", en: "In cyclic quad $BCDE$, exterior $\\angle CDP = \\angle CBE$" },
        polygons: [{ points: ["B", "C", "D", "E"], tone: "secondary", dashed: true }],
        segments: [
          { a: "C", b: "D", tone: "auxiliary", dashed: true },
          { a: "P", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "D", arm1: "C", arm2: "P", tone: "derived", radius: 28, label: "∠CDP", labelOffset: [0, 12] },
          { vertex: "B", arm1: "E", arm2: "C", tone: "target", radius: 28, label: "∠CBE", labelOffset: [-8, -2] },
        ],
      },
      "h-fwd-24q38-1": {
        id: "h-fwd-24q38-1",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle ACD = \\angle DAT = 55^{\\circ}$", en: "Alternate segment: $\\angle ACD = 55^{\\circ}$" },
        segments: [
          { a: "A", b: "T", tone: "secondary" },
          { a: "A", b: "D", tone: "derived" },
          { a: "C", b: "D", tone: "derived" },
          { a: "A", b: "C", tone: "derived" },
        ],
        angles: [
          { vertex: "A", arm1: "D", arm2: "T", tone: "secondary", radius: 32, label: "55°", labelOffset: [-8, -4] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", radius: 26, label: "55°", labelOffset: [-4, -8] },
        ],
      },
      "h-fwd-24q38-2": {
        id: "h-fwd-24q38-2",
        caption: { "zh-HK": "頂點 $C$ 相鄰角相加：$43^{\\circ} + 55^{\\circ} = 98^{\\circ}$", en: "Adjacent angles at $C$: $43^{\\circ} + 55^{\\circ} = 98^{\\circ}$" },
        segments: [
          { a: "B", b: "C", tone: "derived" },
          { a: "A", b: "C", tone: "secondary" },
          { a: "C", b: "D", tone: "derived" },
        ],
        angles: [
          { vertex: "C", arm1: "A", arm2: "B", tone: "secondary", radius: 34, label: "43°", labelOffset: [4, -2] },
          { vertex: "C", arm1: "A", arm2: "D", tone: "secondary", radius: 26, label: "55°", labelOffset: [-4, -8] },
          { vertex: "C", arm1: "B", arm2: "D", tone: "derived", radius: 46, label: "98°", labelOffset: [6, -14] },
        ],
      },
      "h-fwd-24q38-3": {
        id: "h-fwd-24q38-3",
        caption: { "zh-HK": "$\\triangle PCD$ 外角：$98^{\\circ} - 29^{\\circ} = 69^{\\circ}$", en: "Exterior angle of $\\triangle PCD$: $98^{\\circ} - 29^{\\circ} = 69^{\\circ}$" },
        polygons: [{ points: ["P", "C", "D"], tone: "derived" }],
        angles: [
          { vertex: "P", arm1: "C", arm2: "D", tone: "secondary", radius: 52, label: "29°", labelOffset: [16, -2] },
          { vertex: "C", arm1: "B", arm2: "D", tone: "secondary", radius: 46, label: "98°", labelOffset: [6, -14] },
          { vertex: "D", arm1: "C", arm2: "P", tone: "derived", radius: 28, label: "69°", labelOffset: [-10, 14] },
        ],
      },
      "h-fwd-24q38-4": {
        id: "h-fwd-24q38-4",
        caption: { "zh-HK": "圓內接四邊形 $BCDE$ 外角：$\\angle CBE = 69^{\\circ}$", en: "Exterior angle of cyclic $BCDE$: $69^{\\circ}$" },
        polygons: [{ points: ["B", "C", "D", "E"], tone: "secondary", dashed: true }],
        angles: [
          { vertex: "D", arm1: "C", arm2: "P", tone: "secondary", radius: 28, label: "69°", labelOffset: [-10, 14] },
          { vertex: "B", arm1: "E", arm2: "C", tone: "target", radius: 26, label: "69°", labelOffset: [-8, -4] },
        ],
      },
    },
  },
  {
    id: "dse-2024-p2-q22",
    questionId: "dse-2024-p2-q22",
    wave: 2,
    topicIds: ["cp-11", "jr-10"],
    badge: {
      "zh-HK": "Wave 2 · 直徑交點與圓心等腰（Section A）",
      en: "Wave 2 · Diameters & Isosceles Radii (Section A)",
    },
    title: {
      "zh-HK": "2024 P2 Q22 · 兩條直徑交出隱藏圓心 $O$：半徑等腰接兩次外角一次出答案",
      en: "2024 P2 Q22 · Hidden Centre O from Two Diameters: Isosceles + Double Exterior Angle",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 直徑交於圓心與半徑相等",
      en: "cp-11 Basic Properties of Circles · Diameters Meet at Centre",
    },
    summary: {
      "zh-HK":
        "這題完全不用加輔助線！看穿「$AC$ 與 $BE$ 同是直徑 $\\implies$ 交點就是圓心 $O$」，立刻得到 $OA=OB$ 的等腰 $\\triangle OAB$；沿直徑算出圓心角 $\\angle BOP=92^{\\circ}$，再用 $\\triangle OPB$ 外角便直接得 $\\angle APD=108^{\\circ}$。",
      en: "No auxiliary lines needed! Spot that diameters $AC$ and $BE$ intersect at hidden centre $O$. Radii $OA=OB$ give $\\angle OAB=46^{\\circ}$, exterior angle gives $\\angle BOP=92^{\\circ}$, and exterior angle of $\\triangle OPB$ yields $\\angle APD=108^{\\circ}$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，$ABCDE$ 是一個圓。", en: "In the figure, $ABCDE$ is a circle. " } },
      {
        text: { "zh-HK": "$AC$ 及 $BE$ 是該圓的直徑", en: "$AC$ and $BE$ are diameters of the circle" },
        translationId: "t-diameters",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "令 $P$ 為 $AC$ 與 $BD$ 的交點", en: "Let $P$ be the point of intersection of $AC$ and $BD$" },
        translationId: "t-p-line",
      },
      { text: { "zh-HK": "。若 $\\angle ABE=46^{\\circ}$ 及 $\\angle DBE=16^{\\circ}$，則 ", en: ". If $\\angle ABE=46^{\\circ}$ and $\\angle DBE=16^{\\circ}$, then " } },
      {
        text: { "zh-HK": "$\\angle APD=$", en: "$\\angle APD=$" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q22-24-diam",
        kind: "equal",
        kindLabel: { "zh-HK": "標出圓心", en: "Diameters" },
        stemFact: { "zh-HK": "$AC$ 及 $BE$ 為兩條直徑", en: "$AC$ and $BE$ are diameters" },
        markNote: {
          "zh-HK": "在兩條直徑 $AC, BE$ 交點補標圓心 $O$",
          en: "Mark circle centre $O$ where diameters $AC, BE$ meet",
        },
        highlightId: "h-given-diam",
        persistentOverlay: {
          points: [{ id: "O", tone: "primary", label: "O", labelOffset: [-14, -12], dotHidden: true }],
          segments: [
            { a: "O", b: "A", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "O", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q22-24-abe",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle ABE = 46^{\\circ}$", en: "$\\angle ABE = 46^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂點 $B$ 上方標出藍色角扇與 $46^{\\circ}$",
          en: "Mark blue angle wedge and $46^{\\circ}$ above $BE$ at $B$",
        },
        highlightId: "h-given-abe",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, label: "46°", labelOffset: [-10, -4] },
          ],
        },
      },
      {
        id: "dm-q22-24-dbe",
        kind: "angle",
        kindLabel: { "zh-HK": "角度數值", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle DBE = 16^{\\circ}$", en: "$\\angle DBE = 16^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂點 $B$ 下方標出藍色角扇與 $16^{\\circ}$",
          en: "Mark blue angle wedge and $16^{\\circ}$ below $BE$ at $B$",
        },
        highlightId: "h-given-dbe",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "D", arm2: "E", tone: "primary", radius: 64, label: "16°", labelOffset: [-12, 6] },
          ],
        },
      },
      {
        id: "dm-q22-24-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle APD$", en: "Find $\\angle APD$" },
        markNote: {
          "zh-HK": "在交點 $P$ 標出紅色角扇與「?」，一眼鎖定目標",
          en: "Mark target angle wedge and '?' at $P$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 22, label: "?", labelOffset: [-10, -14] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-diameters",
        cue: {
          "zh-HK": "$AC$ 及 $BE$ 是該圓的直徑",
          en: "$AC$ and $BE$ are diameters of the circle",
        },
        translation: {
          "zh-HK": "兩條不同直徑必相交於圓心 $O$！這立刻送出兩條等長半徑 $OA = OB$，讓右上方 $\\triangle OAB$ 變成等腰三角形！",
          en: "Two distinct diameters must intersect at centre $O$, giving equal radii $OA = OB$ and making $\\triangle OAB$ isosceles!",
        },
        figureAction: {
          "zh-HK": "鎖定 $\\triangle OAB$ 的等腰關係 $OA=OB$，並看直線 $AC$ 上的外角 $\\angle BOP$",
          en: "Spot isosceles $\\triangle OAB$ ($OA=OB$) and exterior angle $\\angle BOP$ along $AC$",
        },
        highlightId: "h-t-diam",
        reasonChips: [
          {
            id: "rc-24q22-t1",
            label: { "zh-HK": "圓心半徑相等 (OA = OB)", en: "Equal radii (OA = OB)" },
            highlightId: "h-t-diam",
          },
        ],
      },
      {
        id: "t-p-line",
        cue: {
          "zh-HK": "$P$ 為 $AC$ 與 $BD$ 的交點（配 $\\angle DBE = 16^{\\circ}$）",
          en: "$P$ is the intersection of $AC$ and $BD$ ($\\angle DBE = 16^{\\circ}$)",
        },
        translation: {
          "zh-HK": "因為 $O$ 在 $AC$ 與 $BE$ 上，$\\triangle OPB$ 的三個頂點其實全在已知線上：$B$ 角是 $16^{\\circ}$，$O$ 角連接 $\\triangle OAB$，而外角正好就是 $\\angle APD$！",
          en: "Because $O$ lies on both $AC$ and $BE$, $\\triangle OPB$ has interior angle $16^{\\circ}$ at $B$, angle at $O$ from $\\triangle OAB$, and target $\\angle APD$ right as its exterior angle!",
        },
        figureAction: {
          "zh-HK": "框出 $\\triangle OPB$：目標 $\\angle APD$ 是頂點 $P$ 沿 $BD$ 延伸的外角",
          en: "Highlight $\\triangle OPB$: $\\angle APD$ is its exterior angle along $BPD$",
        },
        highlightId: "h-t-p-line",
        reasonChips: [
          {
            id: "rc-24q22-t2",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △OPB", en: "ext. ∠ of △OPB" },
            highlightId: "h-t-p-line",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "24q22-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求 $\\angle APD$", en: "Goal: find $\\angle APD$" },
        questionPrompt: {
          "zh-HK": "把交點稱為圓心 $O$ 後，看 $B-P-D$ 與 $A-O-P-C$ 兩條直線：$\\angle APD$ 就卡在 $\\triangle OPB$ 的外角！",
          en: "Naming centre $O$ makes $BPD$ and $AOPC$ straight lines, so $\\angle APD$ is the exterior angle of $\\triangle OPB$!",
        },
        move: {
          "zh-HK": "用 $\\triangle OPB$ 外角定理：$\\angle APD = \\angle BOP + \\angle OBP$；右邊已知 $16^{\\circ}$，所以只需找 $\\angle BOP$。",
          en: "By exterior angle of $\\triangle OPB$, $\\angle APD = \\angle BOP + 16^{\\circ}$; just find $\\angle BOP$.",
        },
        needsLabel: {
          "zh-HK": "把問題轉為求圓心處的 $\\angle BOP$",
          en: "Reduce target to central angle $\\angle BOP$",
        },
        reasoning: {
          from: {
            "zh-HK": "△OPB 內角 ∠BOP 與已知 ∠OBP = 16°",
            en: "Interior ∠BOP & given ∠OBP = 16° in △OPB",
          },
          theorem: {
            "zh-HK": "三角形外角 (ext. ∠ of △)",
            en: "ext. ∠ of △OPB",
          },
          to: {
            "zh-HK": "∠APD = ∠BOP + ∠OBP（轉求 ∠BOP）",
            en: "∠APD = ∠BOP + ∠OBP (find ∠BOP)",
          },
        },
        highlightId: "h-t-p-line",
        calloutOffset: [156, 37],
        reasonChips: [
          {
            id: "rc-24q22-l0",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △OPB", en: "ext. ∠ of △OPB" },
            highlightId: "h-t-p-line",
          },
        ],
      },
      {
        id: "24q22-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "直徑配外角：求 $\\angle BOP$", en: "Subgoal: find $\\angle BOP$" },
        questionPrompt: {
          "zh-HK": "$A, O, P, C$ 共線於直徑 $AC$，所以 $\\angle BOP$ 同時是右上角 $\\triangle OAB$ 在 $O$ 點的外角！",
          en: "Points $A, O, P, C$ lie on diameter $AC$, so $\\angle BOP$ is the exterior angle of $\\triangle OAB$ at $O$!",
        },
        move: {
          "zh-HK": "外角 $\\angle BOP = \\angle OAB + \\angle OBA$。已知 $\\angle OBA = 46^{\\circ}$，只欠 $\\angle OAB$。",
          en: "Thus $\\angle BOP = \\angle OAB + \\angle OBA$, where $\\angle OBA = 46^{\\circ}$.",
        },
        needsLabel: {
          "zh-HK": "用半徑相等（$OA=OB$）定出 $\\angle OAB$",
          en: "Use $OA=OB$ to lock $\\angle OAB$",
        },
        reasoning: {
          from: {
            "zh-HK": "直徑 AC 共線，△OAB 內角 ∠OAB 與已知 ∠OBA = 46°",
            en: "Straight diameter AC; ∠OAB & given ∠OBA = 46° in △OAB",
          },
          theorem: {
            "zh-HK": "三角形外角 (ext. ∠ of △)",
            en: "ext. ∠ of △OAB",
          },
          to: {
            "zh-HK": "∠BOP = ∠OAB + ∠OBA（轉求 ∠OAB）",
            en: "∠BOP = ∠OAB + ∠OBA (find ∠OAB)",
          },
        },
        highlightId: "h-t-diam",
        calloutOffset: [-10, 13],
        reasonChips: [
          {
            id: "rc-24q22-l1",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △OAB", en: "ext. ∠ of △OAB" },
            highlightId: "h-t-diam",
          },
        ],
      },
      {
        id: "24q22-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "等腰底角相等：$\\angle OAB = \\angle OBA$", en: "Base angles: $\\angle OAB = \\angle OBA$" },
        questionPrompt: {
          "zh-HK": "$O$ 是圓心，當然有半徑 $OA = OB$！",
          en: "Since $O$ is the centre, radii $OA = OB$!",
        },
        move: {
          "zh-HK": "等腰 $\\triangle OAB$ 兩底角相等，直接讀出 $\\angle OAB = \\angle OBA$（已知 $46^{\\circ}$），由此代回上層鎖定 $\\angle BOP$ 與目標 $\\angle APD$！",
          en: "Base angles of isosceles $\\triangle OAB$ give $\\angle OAB = \\angle OBA$ (given $46^{\\circ}$), closing the chain back through $\\angle BOP$ to target $\\angle APD$!",
        },
        reasoning: {
          from: {
            "zh-HK": "兩直徑交於圓心 O，半徑 OA = OB 及已知 ∠OBA = 46°",
            en: "Diameters meet at O, radii OA = OB & given ∠OBA = 46°",
          },
          theorem: {
            "zh-HK": "等腰三角形底角 (base ∠s, isos. △)",
            en: "base ∠s, isos. △OAB",
          },
          to: {
            "zh-HK": "∠OAB = ∠OBA，閉合整條推導鏈",
            en: "∠OAB = ∠OBA, closing the chain",
          },
        },
        highlightId: "h-t-diam",
        reasonChips: [
          {
            id: "rc-24q22-l2",
            label: { "zh-HK": "等腰三角形底角 / base ∠s, isos. △", en: "base ∠s, isos. △OAB" },
            highlightId: "h-t-diam",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由直徑交點定圓心 $O$，求等腰底角 $\\angle OAB$", en: "Find $\\angle OAB$ via equal radii" },
        latex: "\\angle OAB = \\angle OBA = 46^{\\circ}",
        explanation: {
          "zh-HK": "兩直徑交點即圓心 $O$，半徑 $OA = OB$ 令 $\\triangle OAB$ 等腰，底角相等。",
          en: "Diameters meet at centre $O$, so radii $OA = OB$ make $\\triangle OAB$ isosceles.",
        },
        highlightId: "h-fwd-24q22-1",
        reasonChips: [
          {
            id: "rc-24q22-f1",
            label: { "zh-HK": "等腰三角形底角 / base ∠s, isos. △", en: "base ∠s, isos. △OAB" },
            highlightId: "h-fwd-24q22-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "B", arm2: "O", tone: "derived", radius: 28, label: "46°", labelOffset: [-6, 10] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "沿直徑 $AC$ 求 $\\triangle OAB$ 外角 $\\angle BOP$", en: "Find exterior angle $\\angle BOP$" },
        latex: "\\angle BOP = 46^{\\circ} + 46^{\\circ} = 92^{\\circ}",
        explanation: {
          "zh-HK": "因 $A, O, P, C$ 共線，$\\angle BOP$ 為 $\\triangle OAB$ 的外角，等於兩底角之和。",
          en: "Along straight diameter $AOC$, $\\angle BOP$ is the exterior angle of $\\triangle OAB$.",
        },
        highlightId: "h-fwd-24q22-2",
        calloutOffset: [-58, -5],
        reasonChips: [
          {
            id: "rc-24q22-f2",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △OAB", en: "ext. ∠ of △OAB" },
            highlightId: "h-fwd-24q22-2",
            derivedOverlay: {
              angles: [
                { vertex: "O", arm1: "B", arm2: "P", tone: "derived", radius: 24, label: "92°", labelOffset: [14, 12] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由 $\\triangle OPB$ 外角求得所求 $\\angle APD$", en: "Conclude $\\angle APD$ via exterior angle" },
        latex: "\\angle APD = \\angle BOP + \\angle OBP = 92^{\\circ} + 16^{\\circ} = 108^{\\circ}\\quad (\\text{選 B})",
        explanation: {
          "zh-HK": "在 $\\triangle OPB$ 中，沿 $BP$ 延出的 $\\angle APD$ 正好等於 $92^{\\circ} + 16^{\\circ} = 108^{\\circ}$。",
          en: "In $\\triangle OPB$, exterior angle $\\angle APD = 92^{\\circ} + 16^{\\circ} = 108^{\\circ}$ (Option B).",
        },
        highlightId: "h-fwd-24q22-3",
        calloutOffset: [160, 24],
        reasonChips: [
          {
            id: "rc-24q22-f3",
            label: { "zh-HK": "三角形外角 / ext. ∠ of △OPB", en: "ext. ∠ of △OPB" },
            highlightId: "h-fwd-24q22-3",
            derivedOverlay: {
              angles: [
                { vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 24, label: "108°", labelOffset: [-10, -14] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "看到題目給「兩條直徑」時第一反應就是標出圓心 $O$：不用畫任何輔助線，等腰半徑 $OA=OB$ 立刻附贈底角與外角。",
      en: "Two diameters instantly reveal centre $O$: equal radii turn a seemingly blank circle diagram into a two-step exterior-angle calculation.",
    },
    commonTrap: {
      "zh-HK": "誤以為 $\\angle AOB = 90^{\\circ}$，或者算對 $92^{\\circ}$ 後忘記再加上 $\\angle DBE = 16^{\\circ}$。",
      en: "Assuming diameters are perpendicular ($90^{\\circ}$), or forgetting to add $\\angle DBE = 16^{\\circ}$ to $92^{\\circ}$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算錯直徑外角為 $88^{\\circ}$ 後加 $16^{\\circ}$ 得到 $104^{\\circ}$。", en: "Uses $\\angle AOB = 88^{\\circ}$ instead of exterior $92^{\\circ}$ ($88^{\\circ}+16^{\\circ}=104^{\\circ}$)." },
        check: { "zh-HK": "$\\angle AOB = 180^{\\circ} - 46^{\\circ} - 46^{\\circ} = 88^{\\circ}$ 只是 $\\triangle OAB$ 的頂角，鄰角 $\\angle BOP = 92^{\\circ}$ 才是 $\\triangle OPB$ 的內角。", en: "$\\angle AOB=88^{\\circ}$, so its supplement $\\angle BOP = 92^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$46^{\\circ} + 46^{\\circ} + 16^{\\circ} = 108^{\\circ}$。", en: "Correct: $46^{\\circ} + 46^{\\circ} + 16^{\\circ} = 108^{\\circ}$." },
        check: { "zh-HK": "等腰底角 $46^{\\circ}$、外角 $92^{\\circ}$、再加 $16^{\\circ} = 108^{\\circ}$。", en: "Isosceles $46^{\\circ} \\to 92^{\\circ} \\to 108^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "把所有角度亂拼或猜測幾何數值 $120^{\\circ}$。", en: "Arbitrary guess ($120^{\\circ}$)." },
        check: { "zh-HK": "檢查兩次三角形外角之和必為 $108^{\\circ}$。", en: "Exterior angle sum gives $108^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "錯把 $90^{\\circ} + 45^{\\circ}$ 當成圓心特例角 $135^{\\circ}$。", en: "Guesses special value $135^{\\circ}$." },
        check: { "zh-HK": "直徑不一定垂直，請由 $OA=OB$ 算精確角。", en: "Diameters aren't perpendicular; compute directly from $OA=OB$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle APD$", en: "Target: $\\angle APD$" },
        segments: [
          { a: "A", b: "P", tone: "target" },
          { a: "P", b: "D", tone: "target" },
        ],
        angles: [{ vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 22, label: "?", labelOffset: [-10, -14] }],
      },
      "h-given-diam": {
        id: "h-given-diam",
        caption: { "zh-HK": "題幹直接資料：直徑 $AC, BE$ 相交於圓心 $O$", en: "Direct stem data: diameters $AC, BE$ meet at centre $O$" },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
        ],
        points: [{ id: "O", tone: "primary", label: "O", labelOffset: [-14, -12] }],
      },
      "h-given-abe": {
        id: "h-given-abe",
        caption: { "zh-HK": "題幹直接資料：$\\angle ABE = 46^{\\circ}$", en: "Direct stem data: $\\angle ABE = 46^{\\circ}$" },
        segments: [
          { a: "A", b: "B", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
        ],
        angles: [{ vertex: "B", arm1: "A", arm2: "E", tone: "primary", radius: 34, label: "46°", labelOffset: [-10, -4] }],
      },
      "h-given-dbe": {
        id: "h-given-dbe",
        caption: { "zh-HK": "題幹直接資料：$\\angle DBE = 16^{\\circ}$", en: "Direct stem data: $\\angle DBE = 16^{\\circ}$" },
        segments: [
          { a: "B", b: "D", tone: "primary" },
          { a: "B", b: "E", tone: "primary" },
        ],
        angles: [{ vertex: "B", arm1: "D", arm2: "E", tone: "primary", radius: 64, label: "16°", labelOffset: [-12, 6] }],
      },
      "h-t-diam": {
        id: "h-t-diam",
        caption: { "zh-HK": "等腰 $\\triangle OAB$ 中 $OA=OB$，沿 $AC$ 的外角是 $\\angle BOP$", en: "Isosceles $\\triangle OAB$ ($OA=OB$) with exterior angle $\\angle BOP$" },
        polygons: [{ points: ["O", "A", "B"], tone: "derived" }],
        segments: [
          { a: "O", b: "A", tone: "derived", tickCount: 1 },
          { a: "O", b: "B", tone: "derived", tickCount: 1 },
          { a: "O", b: "P", tone: "secondary" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", radius: 34, label: "46°", labelOffset: [-10, -4] },
          { vertex: "A", arm1: "B", arm2: "O", tone: "secondary", radius: 28, label: "∠OAB", labelOffset: [-12, 12] },
          { vertex: "O", arm1: "B", arm2: "P", tone: "derived", radius: 24, label: "∠BOP", labelOffset: [16, 12] },
        ],
        points: [{ id: "O", tone: "derived", label: "O", labelOffset: [-14, -12] }],
      },
      "h-t-p-line": {
        id: "h-t-p-line",
        caption: { "zh-HK": "在 $\\triangle OPB$ 中，所求 $\\angle APD$ 是沿 $BP$ 延伸的外角", en: "In $\\triangle OPB$, $\\angle APD$ is the exterior angle along $BPD$" },
        polygons: [{ points: ["O", "P", "B"], tone: "secondary", dashed: true }],
        segments: [{ a: "P", b: "D", tone: "target" }],
        angles: [
          { vertex: "O", arm1: "B", arm2: "P", tone: "derived", radius: 24, label: "∠BOP", labelOffset: [16, 12] },
          { vertex: "B", arm1: "D", arm2: "E", tone: "secondary", radius: 64, label: "16°", labelOffset: [-12, 6] },
          { vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 22, label: "∠APD", labelOffset: [-10, -14] },
        ],
        points: [{ id: "O", tone: "derived", label: "O", labelOffset: [-14, -12] }],
      },
      "h-fwd-24q22-1": {
        id: "h-fwd-24q22-1",
        caption: { "zh-HK": "等腰 $\\triangle OAB$ 底角相等：$\\angle OAB = 46^{\\circ}$", en: "Base angles of $\\triangle OAB$: $46^{\\circ}$" },
        polygons: [{ points: ["O", "A", "B"], tone: "derived" }],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", radius: 34, label: "46°", labelOffset: [-10, -4] },
          { vertex: "A", arm1: "B", arm2: "O", tone: "derived", radius: 28, label: "46°", labelOffset: [-6, 10] },
        ],
        points: [{ id: "O", tone: "derived", label: "O", labelOffset: [-14, -12] }],
      },
      "h-fwd-24q22-2": {
        id: "h-fwd-24q22-2",
        caption: { "zh-HK": "直徑 $AC$ 上 $\\triangle OAB$ 外角：$46^{\\circ} + 46^{\\circ} = 92^{\\circ}$", en: "Exterior angle of $\\triangle OAB$: $92^{\\circ}$" },
        polygons: [{ points: ["O", "A", "B"], tone: "secondary", dashed: true }],
        segments: [{ a: "O", b: "P", tone: "derived" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "O", tone: "secondary", radius: 28, label: "46°", labelOffset: [-6, 10] },
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", radius: 34, label: "46°", labelOffset: [-10, -4] },
          { vertex: "O", arm1: "B", arm2: "P", tone: "derived", radius: 24, label: "92°", labelOffset: [14, 12] },
        ],
        points: [{ id: "O", tone: "derived", label: "O", labelOffset: [-14, -12] }],
      },
      "h-fwd-24q22-3": {
        id: "h-fwd-24q22-3",
        caption: { "zh-HK": "$\\triangle OPB$ 外角：$92^{\\circ} + 16^{\\circ} = 108^{\\circ}$", en: "Exterior angle of $\\triangle OPB$: $108^{\\circ}$" },
        polygons: [{ points: ["O", "P", "B"], tone: "derived" }],
        segments: [{ a: "P", b: "D", tone: "target" }],
        angles: [
          { vertex: "O", arm1: "B", arm2: "P", tone: "secondary", radius: 24, label: "92°", labelOffset: [14, 12] },
          { vertex: "B", arm1: "D", arm2: "E", tone: "secondary", radius: 64, label: "16°", labelOffset: [-12, 6] },
          { vertex: "P", arm1: "A", arm2: "D", tone: "target", radius: 24, label: "108°", labelOffset: [-10, -14] },
        ],
        points: [{ id: "O", tone: "derived", label: "O", labelOffset: [-14, -12] }],
      },
    },
  },
  {
    id: "dse-2024-p2-q17",
    questionId: "dse-2024-p2-q17",
    wave: 2,
    topicIds: ["jr-23", "jr-19"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 2 · 相似三角形與面積分拆（Section A）",
      en: "Wave 2 · Similarity & Area Split (Section A)",
    },
    title: {
      "zh-HK": "2024 P2 Q17 · 設正方形邊長 $4$ 份：兩組比例算出 $\\triangle BFG$ 與平行四邊形面積",
      en: "2024 P2 Q17 · Let Side = 4 Parts: Scale △BMH to △BFG & Parallelogram AMFE",
    },
    topicTag: {
      "zh-HK": "jr-23 / jr-19 相似與全等 · 平行四邊形與梯形面積比",
      en: "jr-23 / jr-19 Similarity & Congruence · Trapezium Area Ratios",
    },
    summary: {
      "zh-HK":
        "梯形 $AEGH$ 不是孤立的圖形——它是平行四邊形 $AMFE$ 扣掉小梯形 $MFGH$（即 $\\triangle BFG - \\triangle BMH$）。設正方形邊長為 $4$ 份，沙漏/A字相似求出 $\\triangle BFG=25$，再由全等得 $G$ 為中點，一份面積為 $5\\text{ cm}^2$，一扣即得 $39\\text{ cm}^2$。",
      en: "Trapezium $AEGH$ is parallelogram $AMFE$ minus $MFGH$ ($\\triangle BFG - \\triangle BMH$). Setting square side $= 4$ parts gives $BF = 5$, scaling $\\triangle BMH = 4$ to $\\triangle BFG = 25$. Congruence locates $G$ at midpoint of $CD$, pinning $1$ square-unit $= 5\\text{ cm}^2$, so $60 - 21 = 39\\text{ cm}^2$.",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是一個正方形", en: "$ABCD$ is a square" },
        translationId: "t-square",
      },
      { text: { "zh-HK": "。令 $M$ 為 $BC$ 的中點。$E$ 是位於 $AD$ 上的一點，使得 ", en: ". Let $M$ be the mid-point of $BC$. $E$ is a point lying on $AD$ such that " } },
      {
        text: { "zh-HK": "$AE:ED=3:1$", en: "$AE:ED=3:1$" },
        translationId: "t-parts",
      },
      { text: { "zh-HK": "。$F$ 是位於 $BC$ 的延線上的一點，使得 ", en: ". $F$ is a point lying on $BC$ produced such that " } },
      {
        text: { "zh-HK": "$EF\\parallel AM$", en: "$EF\\parallel AM$" },
        translationId: "t-pgram",
      },
      { text: { "zh-HK": "。$CD$ 與 $EF$ 相交於點 $G$，而 $AM$ 與 $BG$ 相交於點 $H$。若 ", en: ". $CD$ and $EF$ intersect at $G$ while $AM$ and $BG$ intersect at $H$. If " } },
      {
        text: { "zh-HK": "$\\triangle BMH$ 的面積是 $4\\text{ cm}^2$", en: "the area of $\\triangle BMH$ is $4\\text{ cm}^2$" },
        translationId: "t-sim",
      },
      { text: { "zh-HK": "，則", en: ", then " } },
      {
        text: { "zh-HK": "梯形 $AEGH$ 的面積是", en: "the area of the trapezium $AEGH$ is" },
        isTarget: true,
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q17-24-sq",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "正方形角", en: "Square" },
        stemFact: { "zh-HK": "$ABCD$ 為正方形", en: "$ABCD$ is a square" },
        markNote: {
          "zh-HK": "在正方形角落 $A, D$ 標出直角記號",
          en: "Mark square corners $A$ and $D$ as $90^{\\circ}$",
        },
        highlightId: "h-given-sq",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
            { vertex: "D", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 13 },
          ],
        },
      },
      {
        id: "dm-q17-24-parts",
        kind: "ratio",
        kindLabel: { "zh-HK": "邊長份數", en: "Ratio parts" },
        stemFact: { "zh-HK": "$M$ 為中點且 $AE:ED = 3:1$", en: "$M$ is midpoint and $AE:ED = 3:1$" },
        markNote: {
          "zh-HK": "設邊長為 $4$ 份：標出上邊 $3$ 與 $1$、下邊 $2$ 與 $2$",
          en: "Mark side $= 4$ parts: top $3:1$ and bottom $2:2$",
        },
        highlightId: "h-given-parts",
        persistentOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, 14] },
            { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "1", labelOffset: [0, 14] },
            { a: "B", b: "M", tone: "primary", strokeHidden: true, label: "2", labelOffset: [0, 26] },
            { a: "M", b: "C", tone: "primary", strokeHidden: true, label: "2", labelOffset: [0, 26] },
          ],
        },
      },
      {
        id: "dm-q17-24-parallel",
        kind: "parallel",
        kindLabel: { "zh-HK": "平行標記", en: "Parallel" },
        stemFact: { "zh-HK": "$EF \\parallel AM$", en: "$EF \\parallel AM$" },
        markNote: {
          "zh-HK": "在 $AM$ 與 $EF$ 上標藍色單箭號（//）",
          en: "Mark blue parallel arrows on $AM$ and $EF$",
        },
        highlightId: "h-given-parallel",
        persistentOverlay: {
          segments: [
            { a: "A", b: "M", tone: "primary", parallelCount: 1, strokeHidden: true },
            { a: "E", b: "G", tone: "primary", parallelCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q17-24-area",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle BMH) = 4\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle BMH) = 4\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在左下角 $\\triangle BMH$ 標上藍色面積 $4$",
          en: "Label blue area $4$ inside $\\triangle BMH$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["B", "M", "H"], tone: "primary", strokeHidden: true, fillHidden: true, label: "4", labelOffset: [4, 6] },
          ],
        },
      },
      {
        id: "dm-q17-24-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target" },
        stemFact: { "zh-HK": "梯形 $AEGH$ 面積", en: "Area of trapezium $AEGH$" },
        markNote: {
          "zh-HK": "在梯形 $AEGH$ 中心標出紅色「?」",
          en: "Mark target '?' inside trapezium $AEGH$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["A", "E", "G", "H"], tone: "target", strokeHidden: true, fillHidden: true, label: "?", labelOffset: [-26, -34] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-square",
        cue: {
          "zh-HK": "$ABCD$ 是一個正方形（$AD \\parallel BC$ 且對邊相等）",
          en: "$ABCD$ is a square ($AD \\parallel BC$ and equal sides)",
        },
        translation: {
          "zh-HK": "上底 $AD$ 與延線 $BF$ 平行！除了提供全等內錯角（定出 $G$ 在 $CD$ 上的高度），還讓正方形對角比變超好算。",
          en: "Top edge $AD$ is parallel to produced base $BF$! That yields alternate angles for congruence and fixes vertical heights cleanly.",
        },
        figureAction: {
          "zh-HK": "盯著平行邊 $AD \\parallel BF$ 夾在左右側造成的對稱關係",
          en: "Note parallel edges $AD \\parallel BF$ across the figure",
        },
        highlightId: "h-t-sq",
        reasonChips: [
          {
            id: "rc-24q17-t1",
            label: { "zh-HK": "正方形對邊平行 (AD // BF)", en: "Square sides parallel (AD // BF)" },
            highlightId: "h-t-sq",
          },
        ],
      },
      {
        id: "t-parts",
        cue: {
          "zh-HK": "$M$ 為 $BC$ 中點且 $AE:ED = 3:1$",
          en: "$M$ is mid-point of $BC$ and $AE:ED = 3:1$",
        },
        translation: {
          "zh-HK": "一邊平分成 $2$ 段、另一邊分成 $3:1$ 共 $4$ 段——順勢設正方形邊長 $= 4$ 份，所有邊立即變成整數份：$AE=3, ED=1, BM=MC=2$！",
          en: "With a midpoint ($1:1$) and a $3:1$ split, letting square side $= 4$ parts turns every segment into integers: $AE=3, ED=1, BM=MC=2$!",
        },
        figureAction: {
          "zh-HK": "用整數份數（$3, 1, 2, 2$）取代分數，方便配對平行四邊形與相似比",
          en: "Use integer parts ($3, 1, 2, 2$) to eliminate messy fractions",
        },
        highlightId: "h-t-parts",
        reasonChips: [
          {
            id: "rc-24q17-t2",
            label: { "zh-HK": "設正方形邊長 = 4 份", en: "Let side = 4 parts" },
            highlightId: "h-t-parts",
          },
        ],
      },
      {
        id: "t-pgram",
        cue: {
          "zh-HK": "$EF \\parallel AM$",
          en: "$EF \\parallel AM$",
        },
        translation: {
          "zh-HK": "配搭 $AE \\parallel MF$，四邊形 $AMFE$ 成為平行四邊形！由對邊相等得 $MF = AE$，即可求出延線段 $CF = MF - MC$，進而與 $ED$ 比較推出 $\\triangle EDG \\cong \\triangle FCG$（AAS）並定出 $CG = DG$！",
          en: "Paired with $AE \\parallel MF$, $AMFE$ is a parallelogram: opposite sides give $MF = AE$, fixing $CF = MF - MC$ and unlocking $\\triangle EDG \\cong \\triangle FCG$ (AAS), hence $CG = DG$!",
        },
        figureAction: {
          "zh-HK": "鎖定平行四邊形 $AMFE$ 與右側全等沙漏 $\\triangle EDG \\cong \\triangle FCG$",
          en: "Spot parallelogram $AMFE$ and right-side congruent $\\triangle EDG \\cong \\triangle FCG$",
        },
        highlightId: "h-t-pgram",
        reasonChips: [
          {
            id: "rc-24q17-t3",
            label: { "zh-HK": "平行四邊形 AMFE 與全等 △", en: "Parallelogram AMFE & congruence" },
            highlightId: "h-t-pgram",
          },
        ],
      },
      {
        id: "t-sim",
        cue: {
          "zh-HK": "$\\triangle BMH$ 面積 $= 4\\text{ cm}^2$",
          en: "$\\mathrm{Area}(\\triangle BMH) = 4\\text{ cm}^2$",
        },
        translation: {
          "zh-HK": "在大三角形 $\\triangle BFG$ 中，$MH \\parallel FG$（即 $AM \\parallel EF$）直接造出「A字相似」$\\triangle BMH \\sim \\triangle BFG$，用邊比平方即鎖定 $\\triangle BFG$！",
          en: "Inside $\\triangle BFG$, $MH \\parallel FG$ gives $\\triangle BMH \\sim \\triangle BFG$ (AAA), scaling area by $(BF/BM)^2$!",
        },
        figureAction: {
          "zh-HK": "對照 A 字相似 $\\triangle BMH \\sim \\triangle BFG$（$MH \\parallel FG$）",
          en: "Compare similar $\\triangle BMH$ and $\\triangle BFG$",
        },
        highlightId: "h-t-sim",
        reasonChips: [
          {
            id: "rc-24q17-t4",
            label: { "zh-HK": "相似面積比 (△BMH ~ △BFG)", en: "Area ratio (△BMH ~ △BFG)" },
            highlightId: "h-t-sim",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "24q17-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求梯形 $AEGH$ 的面積", en: "Goal: find Area(trapezium $AEGH$)" },
        questionPrompt: {
          "zh-HK": "直接硬求梯形 $AEGH$ 缺少斜高，但它和下方 $MFGH$ 合起來恰好是一個完整的平行四邊形 $AMFE$！",
          en: "Computing $AEGH$ directly lacks perpendicular height, yet $AEGH$ plus $MFGH$ forms the entire parallelogram $AMFE$!",
        },
        move: {
          "zh-HK": "改用「整體減空白」：$\\mathrm{Area}(AEGH) = \\mathrm{Area}(AMFE) - \\mathrm{Area}(MFGH)$。",
          en: "Subtract cleanly: $\\mathrm{Area}(AEGH) = \\mathrm{Area}(AMFE) - \\mathrm{Area}(MFGH)$.",
        },
        needsLabel: {
          "zh-HK": "分拆成求平行四邊形 $AMFE$（左）與小梯形 $MFGH$（右）",
          en: "Split into parallelogram $AMFE$ and sub-trapezium $MFGH$",
        },
        reasoning: {
          from: {
            "zh-HK": "平行四邊形 AMFE = 梯形 AEGH + 小梯形 MFGH",
            en: "Parallelogram AMFE = trapezium AEGH + trapezium MFGH",
          },
          theorem: {
            "zh-HK": "面積分拆（整體減空白）",
            en: "Area decomposition (whole − part)",
          },
          to: {
            "zh-HK": "Area(AEGH) = Area(AMFE) − Area(MFGH)",
            en: "Area(AEGH) = Area(AMFE) − Area(MFGH)",
          },
        },
        highlightId: "h-b-split",
        reasonChips: [
          {
            id: "rc-24q17-l0",
            label: { "zh-HK": "整體減空白 / Whole minus part", en: "Area(AMFE) − Area(MFGH)" },
            highlightId: "h-b-split",
          },
        ],
      },
      {
        id: "24q17-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "以 $\\mathrm{Area}(\\triangle BFG)$ 為橋樑：同時串連 $MFGH$ 與 $AMFE$", en: "Bridge via $\\mathrm{Area}(\\triangle BFG)$ for both $MFGH$ and $AMFE$" },
        questionPrompt: {
          "zh-HK": "上層拆出 $\\mathrm{Area}(AMFE)$ 與 $\\mathrm{Area}(MFGH)$，如何把兩塊面積都掛到同一基準 $\\mathrm{Area}(\\triangle BFG)$ 上？",
          en: "How can both $\\mathrm{Area}(MFGH)$ and $\\mathrm{Area}(AMFE)$ be expressed directly from $\\mathrm{Area}(\\triangle BFG)$?",
        },
        move: {
          "zh-HK": "一邊由 $AM \\parallel EF$ 得 $\\triangle BMH \\sim \\triangle BFG$，用相似面積比 $(BF:BM)^2$ 配合已知 $\\mathrm{Area}(\\triangle BMH) = 4$ 鎖定 $\\mathrm{Area}(\\triangle BFG)$（扣 $4$ 即得 $MFGH$）；另一邊由全等 $\\triangle EDG \\cong \\triangle FCG$（AAS）定出高比 $CG:CD$，把 $\\mathrm{Area}(\\triangle BFG)$ 換算成 $\\mathrm{Area}(AMFE)$！",
          en: "$AM \\parallel EF$ gives $\\triangle BMH \\sim \\triangle BFG$ so $(BF:BM)^2$ locks $\\mathrm{Area}(\\triangle BFG)$ (and $MFGH = \\triangle BFG - 4$), while $\\triangle EDG \\cong \\triangle FCG$ (AAS) fixes height ratio $CG:CD$ to scale $\\triangle BFG$ to $\\mathrm{Area}(AMFE)$!",
        },
        needsLabel: {
          "zh-HK": "還欠各段份數比（$BF:BM$ 及驗證 $CF = ED$），從正方形與平行四邊形對邊推出",
          en: "Still need segment part ratios ($BF:BM$ and $CF = ED$) from square & parallelogram givens",
        },
        reasoning: {
          from: {
            "zh-HK": "AM // EF 得 △BMH ∼ △BFG（已知 △BMH = 4），及待證 △EDG ≅ △FCG 定出高比 CG:CD",
            en: "AM // EF gives △BMH ∼ △BFG (given △BMH = 4) & △EDG ≅ △FCG fixes height ratio CG:CD",
          },
          theorem: {
            "zh-HK": "相似三角形面積比 + 全等三角形 (AAS)",
            en: "Area ratio of similar △s + congruent △s (AAS)",
          },
          to: {
            "zh-HK": "由 Area(△BFG) 同時決定 Area(MFGH) 與 Area(AMFE)（轉求份數比 BF:BM 及 CF = ED）",
            en: "Determine both Area(MFGH) & Area(AMFE) from Area(△BFG) (need BF:BM & CF = ED)",
          },
        },
        highlightId: "h-t-sim",
        reasonChips: [
          {
            id: "rc-24q17-l1",
            label: { "zh-HK": "相似面積比 + △EDG ≅ △FCG (AAS)", en: "Area ratio of ~ △s + AAS" },
            highlightId: "h-t-sim",
          },
        ],
      },
      {
        id: "24q17-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "接通已知：設邊長份數，算出 $BF:BM$ 與 $CF = ED$", en: "Reach givens: derive part ratios $BF:BM$ and $CF = ED$" },
        questionPrompt: {
          "zh-HK": "題幹只給 $AE:ED = 3:1$、$M$ 為 $BC$ 中點及 $EF \\parallel AM$，如何一次定出 $BF:BM$ 與 $CF = ED$？",
          en: "From $AE:ED = 3:1$, midpoint $M$ of $BC$, and $EF \\parallel AM$, how do we fix $BF:BM$ and $CF = ED$?",
        },
        move: {
          "zh-HK": "設正方形邊長為 $4$ 份（$AE = 3,\\ ED = 1,\\ BM = MC = 2$）；由「平行四邊形對邊相等」（$AMFE$）得 $MF = AE = 3$ 份，立即算出 $CF = MF - MC = 1$ 份 $= ED$，且 $BF = BM + MF = 5$ 份，上層所有比例與全等條件全部接通！",
          en: "Take square side $= 4$ parts ($AE=3, ED=1, BM=MC=2$); parallelogram opposite sides ($AMFE$) give $MF = AE = 3$, yielding $CF = 1 = ED$ and $BF = 5$, closing every ratio above!",
        },
        reasoning: {
          from: {
            "zh-HK": "正方形對邊相等、AE : ED = 3 : 1、M 為 BC 中點與平行四邊形 AMFE",
            en: "Square equal sides, AE : ED = 3 : 1, midpoint M & parallelogram AMFE",
          },
          theorem: {
            "zh-HK": "平行四邊形對邊 (opp. sides of //gram) + 正方形性質",
            en: "opp. sides of //gram + prop. of square",
          },
          to: {
            "zh-HK": "MF = AE ⇒ 定出 BF : BM 與 CF = ED，閉合全鏈",
            en: "MF = AE fixes BF : BM & CF = ED, closing the chain",
          },
        },
        highlightId: "h-t-pgram",
        reasonChips: [
          {
            id: "rc-24q17-l2",
            label: { "zh-HK": "平行四邊形對邊 (MF = AE → 定 BF:BM 與 CF=ED)", en: "opp. sides of //gram (MF = AE)" },
            highlightId: "h-t-pgram",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-24q17-1",
        title: {
          "zh-HK": "設正方形邊長 4k，平行四邊形求 BF = 5k",
          en: "Set Square Side 4k; Parallelogram Gives BF = 5k",
        },
        formula: {
          "zh-HK": "設邊長 4k ⟹ AE = 3k, ED = k, BM = MC = 2k；AMFE 為 //gram ⟹ MF = 3k, CF = k, BF = 5k",
          en: "Let side = 4k ⟹ AE = 3k, ED = k, BM = MC = 2k; //gram AMFE ⟹ MF = 3k, CF = k, BF = 5k",
        },
        detail: {
          "zh-HK":
            "設正方形邊長為 $4k$，將 $AE:ED=3:1$ 與中點 $BM=MC$ 化為整數份（$3k, k, 2k, 2k$）。因 $EF // AM$ 且 $AE // MF$，$AMFE$ 是平行四邊形，對邊相等得 $MF = AE = 3k$，從而 $CF = k$、全底 $BF = 5k$。",
          en: "Let square side $= 4k$ so $AE = 3k, ED = k, BM = MC = 2k$. Since $EF // AM$ and $AE // MF$, $AMFE$ is a parallelogram: opposite sides give $MF = AE = 3k$, hence $CF = k$ and $BF = 5k$.",
        },
        figureAction: {
          "zh-HK": "沿正方形上下邊標出 $3k, k, 2k, 2k$ 及延線 $CF = k$（全底 $BF = 5k$）",
          en: "Label edges $3k, k, 2k, 2k$ and extension $CF = k$ ($BF = 5k$)",
        },
        scaleOverlay: {
          segments: [
            { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "3k", labelOffset: [0, 14] },
            { a: "E", b: "D", tone: "primary", strokeHidden: true, label: "k", labelOffset: [0, 14] },
            { a: "B", b: "M", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 26] },
            { a: "M", b: "C", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 26] },
            { a: "C", b: "F", tone: "auxiliary", strokeHidden: true, label: "k", labelOffset: [0, 26] },
          ],
        },
        highlightId: "h-rs-24q17-1",
        calloutOffset: [20, 2],
        calloutLabel: {
          "zh-HK": "設邊長 4k・BF = 5k",
          en: "Side 4k, BF = 5k",
        },
        reasonChips: [
          {
            id: "rc-rs-24q17-1",
            label: {
              "zh-HK": "平行四邊形對邊 (MF = 3k, BF = 5k)",
              en: "opp. sides of //gram (MF = 3k, BF = 5k)",
            },
            highlightId: "h-rs-24q17-1",
          },
        ],
        proofReasons: [
          { id: "prop-square", zh: "正方形性質", en: "prop. of square" },
          { id: "opp-sides-pgram", zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        ],
      },
      {
        id: "rs-24q17-2",
        title: {
          "zh-HK": "AAA 相似定出 BM : BF = 2 : 5",
          en: "Similar △s (AAA): Fix BM : BF = 2 : 5",
        },
        formula: {
          "zh-HK": "MH // FG ⟹ △BMH ∼ △BFG (AAA) ⟹ BM : BF = 2 : 5",
          en: "MH // FG ⟹ △BMH ∼ △BFG (AAA) ⟹ BM : BF = 2 : 5",
        },
        detail: {
          "zh-HK":
            "在大三角形 $\\triangle BFG$ 內，$MH // FG$（即 $AM // EF$）由同位角相等證得 A 字相似 $\\triangle BMH \\sim \\triangle BFG$（AAA），對應邊長比為 $BM : BF = 2k : 5k = 2 : 5$。",
          en: "Inside $\\triangle BFG$, $MH // FG$ ($AM // EF$) yields corresponding angles and $\\triangle BMH \\sim \\triangle BFG$ (AAA) with base ratio $BM : BF = 2k : 5k = 2 : 5$.",
        },
        figureAction: {
          "zh-HK": "高亮相似三角形 $\\triangle BMH$ 與 $\\triangle BFG$，對照底邊 $2k$ 與 $5k$",
          en: "Highlight similar $\\triangle BMH$ and $\\triangle BFG$ with bases $2k$ and $5k$",
        },
        scaleOverlay: {
          segments: [
            { a: "B", b: "M", tone: "primary", strokeHidden: true, label: "2k", labelOffset: [0, 26] },
            { a: "B", b: "F", tone: "auxiliary", strokeHidden: true, label: "BF = 5k", labelOffset: [0, 56] },
          ],
        },
        highlightId: "h-rs-24q17-2",
        calloutOffset: [-8, -18],
        calloutLabel: {
          "zh-HK": "AAA 相似・2:5",
          en: "Similar (AAA), 2:5",
        },
        reasonChips: [
          {
            id: "rc-rs-24q17-2",
            label: {
              "zh-HK": "A 字相似 △BMH ∼ △BFG (2:5)",
              en: "△BMH ∼ △BFG (AAA, 2:5)",
            },
            highlightId: "h-rs-24q17-2",
          },
        ],
        proofReasons: [
          { id: "corr-angles", zh: "平行線同位角", en: "corr. ∠s, // lines" },
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
        ],
      },
      {
        id: "rs-24q17-3",
        title: {
          "zh-HK": "AAS 全等定高 CG = DG = 2k",
          en: "Congruent △s (AAS) Fix Height CG = DG = 2k",
        },
        formula: {
          "zh-HK": "ED = CF = k, ∠EDG = ∠FCG = 90°, ∠EGD = ∠FGC ⟹ △EDG ≅ △FCG (AAS) ⟹ CG = DG = 2k (CG : CD = 1 : 2)",
          en: "ED = CF = k, ∠EDG = ∠FCG = 90°, ∠EGD = ∠FGC ⟹ △EDG ≅ △FCG (AAS) ⟹ CG = DG = 2k (CG : CD = 1 : 2)",
        },
        detail: {
          "zh-HK":
            "正方形得直角 $\\angle EDG = \\angle FCG = 90^{\\circ}$，配對頂角 $\\angle EGD = \\angle FGC$ 與等邊 $ED = CF = k$，證得 $\\triangle EDG \\cong \\triangle FCG$（AAS），故對應邊 $CG = DG = 2k$（高比 $CG : CD = 1 : 2$）。",
          en: "Square right angles $\\angle EDG = \\angle FCG = 90^{\\circ}$, vertically opposite angles $\\angle EGD = \\angle FGC$, and $ED = CF = k$ prove $\\triangle EDG \\cong \\triangle FCG$ (AAS), so $CG = DG = 2k$ ($CG : CD = 1 : 2$).",
        },
        figureAction: {
          "zh-HK": "高亮右側全等沙漏 $\\triangle EDG \\cong \\triangle FCG$，標記 $DG = 2k$ 與 $CG = 2k$",
          en: "Highlight congruent $\\triangle EDG \\cong \\triangle FCG$ with $DG = 2k$ and $CG = 2k$",
        },
        scaleOverlay: {
          segments: [
            { a: "D", b: "G", tone: "auxiliary", strokeHidden: true, label: "2k", labelOffset: [18, 0] },
            { a: "C", b: "G", tone: "auxiliary", strokeHidden: true, label: "2k", labelOffset: [18, 0] },
          ],
        },
        highlightId: "h-rs-24q17-3",
        calloutOffset: [8, 4],
        calloutLabel: {
          "zh-HK": "AAS 全等・定高 2k",
          en: "AAS, CG = DG = 2k",
        },
        reasonChips: [
          {
            id: "rc-rs-24q17-3",
            label: {
              "zh-HK": "AAS 全等定高 (CG = DG = 2k)",
              en: "AAS congruence (CG = DG = 2k)",
            },
            highlightId: "h-rs-24q17-3",
          },
        ],
        proofReasons: [
          { id: "cong-aas", zh: "全等三角形 (AAS)", en: "AAS" },
          { id: "corr-sides-cong", zh: "全等三角形對應邊", en: "corr. sides, ≅ △s" },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: {
          "zh-HK": "相似面積比求 $\\mathrm{Area}(\\triangle BFG) = 25\\text{ cm}^2$",
          en: "Scale $\\triangle BMH$ to $\\mathrm{Area}(\\triangle BFG) = 25\\text{ cm}^2$",
        },
        latex: [
          "\\triangle BMH \\sim \\triangle BFG \\ (\\text{AAA})\\text{，底比 } BM : BF = 2 : 5",
          "\\mathrm{Area}(\\triangle BFG) = 4 \\times \\left(\\dfrac{5}{2}\\right)^2 = 25\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "由步驟①的相似底邊比 $BM : BF = 2 : 5$，相似三角形面積比等於邊比平方 $4 : 25$，由已知 $\\mathrm{Area}(\\triangle BMH) = 4\\text{ cm}^2$ 傳遞得 $\\mathrm{Area}(\\triangle BFG) = 25\\text{ cm}^2$。",
          en: "Using $BM : BF = 2 : 5$ from Tab 1, similar triangle areas scale by $(5/2)^2$, giving $\\mathrm{Area}(\\triangle BFG) = 4 \\times \\frac{25}{4} = 25\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-24q17-2",
        calloutOffset: [-8, -18],
        calloutLabel: {
          "zh-HK": "相似・面積比 2:5",
          en: "similar, 2:5",
        },
        reasonChips: [
          {
            id: "rc-24q17-f1",
            label: { "zh-HK": "標出 △BFG = 25 cm²", en: "Mark △BFG = 25 cm²" },
            highlightId: "h-fwd-24q17-2",
            derivedOverlay: {
              polygons: [
                {
                  points: ["B", "F", "G"],
                  tone: "derived",
                  strokeHidden: true,
                  label: "△BFG = 25",
                  labelOffset: [28, -10],
                },
              ],
            },
          },
        ],
        proofReasons: [
          { id: "area-ratio-sim", zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        ],
      },
      {
        step: 2,
        title: {
          "zh-HK": "扣去 $\\triangle BMH$ 得小梯形 $\\mathrm{Area}(MFGH) = 21\\text{ cm}^2$",
          en: "Subtract $\\triangle BMH$ to find $\\mathrm{Area}(MFGH) = 21\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(MFGH) = \\mathrm{Area}(\\triangle BFG) - \\mathrm{Area}(\\triangle BMH) = 25 - 4 = 21\\text{ cm}^2",
        explanation: {
          "zh-HK": "從大三角形 $\\triangle BFG$（$25\\text{ cm}^2$）減去左下角已知的 $\\triangle BMH$（$4\\text{ cm}^2$），直接得到小梯形 $\\mathrm{Area}(MFGH) = 21\\text{ cm}^2$。",
          en: "Subtracting $\\mathrm{Area}(\\triangle BMH) = 4$ from $\\mathrm{Area}(\\triangle BFG) = 25$ yields $\\mathrm{Area}(MFGH) = 21\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-24q17-mfgh",
        calloutOffset: [20, 2],
        calloutLabel: {
          "zh-HK": "面積補減",
          en: "Area subtraction",
        },
        reasonChips: [
          {
            id: "rc-24q17-f2",
            label: { "zh-HK": "標出 MFGH = 21 cm²", en: "Mark MFGH = 21 cm²" },
            highlightId: "h-fwd-24q17-mfgh",
            derivedOverlay: {
              polygons: [
                {
                  points: ["M", "F", "G", "H"],
                  tone: "derived",
                  strokeHidden: true,
                  label: "21 cm²",
                },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: {
          "zh-HK": "由高比 $CG = 2k$ 算出單位面積，得 $\\mathrm{Area}(AMFE) = 60\\text{ cm}^2$",
          en: "Use $CG = 2k$ to find unit square area & $\\mathrm{Area}(AMFE) = 60\\text{ cm}^2$",
        },
        latex: [
          "\\mathrm{Area}(\\triangle BFG) = \\tfrac{1}{2}(5k)(2k) = 5k^2 = 25 \\implies k^2 = 5\\text{ cm}^2",
          "\\mathrm{Area}(AMFE) = (3k)(4k) = 12k^2 = 12 \\times 5 = 60\\text{ cm}^2",
        ],
        explanation: {
          "zh-HK": "調用步驟①的全等定高 $CG = 2k$：$\\triangle BFG$ 底 $5k$、高 $2k$，面積 $5k^2 = 25\\text{ cm}^2 \\implies k^2 = 5\\text{ cm}^2$。平行四邊形 $AMFE$ 底 $3k$、高 $4k$，面積即 $12k^2 = 60\\text{ cm}^2$。",
          en: "Using $CG = 2k$ from Tab 1: $\\mathrm{Area}(\\triangle BFG) = \\frac{1}{2}(5k)(2k) = 5k^2 = 25 \\implies k^2 = 5\\text{ cm}^2$, so parallelogram $AMFE$ ($3k \\times 4k = 12k^2$) $= 60\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-24q17-3",
        calloutOffset: [8, 4],
        calloutLabel: {
          "zh-HK": "面積相加",
          en: "Sum of areas",
        },
        reasonChips: [
          {
            id: "rc-24q17-f3",
            label: { "zh-HK": "標出 AMFE = 60 cm²", en: "Mark AMFE = 60 cm²" },
            highlightId: "h-fwd-24q17-3",
            derivedOverlay: {
              polygons: [
                {
                  points: ["A", "E", "F", "M"],
                  tone: "derived",
                  strokeHidden: true,
                  label: "AMFE = 60",
                  labelOffset: [16, 4],
                },
              ],
            },
          },
        ],
        proofReasons: [
          { id: "corr-sides-cong", zh: "全等三角形對應邊", en: "corr. sides, ≅ △s" },
        ],
      },
      {
        step: 4,
        title: {
          "zh-HK": "整體減去空白得目標梯形 $\\mathrm{Area}(AEGH) = 39\\text{ cm}^2$",
          en: "Subtract $MFGH$ from $AMFE$ for $\\mathrm{Area}(AEGH) = 39\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(AEGH) = 60 - 21 = 39\\text{ cm}^2\\quad (\\text{選 C})",
        explanation: {
          "zh-HK": "從完整平行四邊形 $AMFE$（$60\\text{ cm}^2$）減去下方梯形 $MFGH$（$21\\text{ cm}^2$），即得目標梯形 $AEGH$ 面積為 $39\\text{ cm}^2$（選 C）。",
          en: "Subtracting $21\\text{ cm}^2$ from parallelogram $AMFE$ ($60\\text{ cm}^2$) yields $39\\text{ cm}^2$ (Option C).",
        },
        highlightId: "h-fwd-24q17-4",
        calloutLabel: {
          "zh-HK": "面積補減",
          en: "Area subtraction",
        },
        reasonChips: [
          {
            id: "rc-24q17-f4",
            label: { "zh-HK": "面積補減 (60 − 21 = 39 cm²)", en: "Subtract areas (60 − 21 = 39 cm²)" },
            highlightId: "h-fwd-24q17-4",
            derivedOverlay: {
              polygons: [
                {
                  points: ["A", "E", "G", "H"],
                  tone: "target",
                  strokeHidden: true,
                  label: "39 cm²",
                  labelOffset: [-26, -34],
                },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "正方形配比例點題型，設邊長為各分母的最小公倍數（這題為 $4$ 份）能讓全部底、高化整數，面積直接變成數格子算「平方份」。",
      en: "Setting the square side to the LCM of ratios ($4$ parts) turns similarity, congruence, and heights into integer unit-square counting.",
    },
    commonTrap: {
      "zh-HK": "算出 $\\mathrm{Area}(\\triangle ABG)$ 等部分面積或忘了從 $60$ 中減去 $21$（誤選 B 的 $33$ 或 D 的 $45$）。",
      en: "Confusing $\\triangle BFG$ ratio bases ($BF=5$ vs $BC=4$) or mis-subtracting from $60$ to hit $33$ or $45$.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "沒有把相似邊比平方，只用線性放大率或只得局部塊 $12$。", en: "Uses linear ratio or partial block ($12$)." },
        check: { "zh-HK": "相似面積比是邊長比的平方 $(5/2)^2$，不是 $5/2$。", en: "Similar triangle areas scale by $(5/2)^2$, not $5/2$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "錯設比例後少算面積得出 $33\\text{ cm}^2$。", en: "Mis-scales parallelogram area ($33\\text{ cm}^2$)." },
        check: { "zh-HK": "$AMFE$ 底是 $3$ 份、高是 $4$ 份（$60\\text{ cm}^2$），$60 - 21 = 39$。", en: "$AMFE = 12 \\times 5 = 60$, so $60 - 21 = 39$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$60 - (25 - 4) = 39\\text{ cm}^2$。", en: "Correct: $60 - (25 - 4) = 39\\text{ cm}^2$." },
        check: { "zh-HK": "檢驗全圖總和與相似比全部無誤。", en: "All ratios and congruence heights check out to $39$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "多加回局部重疊或誤減 $15$ 得到 $45\\text{ cm}^2$。", en: "Adds back overlap or subtracts $15$ ($45\\text{ cm}^2$)." },
        check: { "zh-HK": "需減整個梯形 $MFGH = 25 - 4 = 21$，而不是只減一部分。", en: "Subtract the full trapezium $MFGH = 25 - 4 = 21$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：梯形 $AEGH$ 的面積", en: "Target: Area of trapezium $AEGH$" },
        polygons: [{ points: ["A", "E", "G", "H"], tone: "target", label: "AEGH = ?" }],
      },
      "h-given-sq": {
        id: "h-given-sq",
        caption: { "zh-HK": "題幹直接資料：$ABCD$ 為正方形（內角皆為 $90^{\\circ}$）", en: "Direct stem data: $ABCD$ is a square ($90^{\\circ}$ corners)" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "primary" }],
        angles: [
          { vertex: "A", arm1: "B", arm2: "D", tone: "primary", rightAngle: true, radius: 13 },
          { vertex: "D", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 13 },
        ],
      },
      "h-given-parts": {
        id: "h-given-parts",
        caption: { "zh-HK": "題幹直接資料：$M$ 為 $BC$ 中點且 $AE:ED=3:1$（設總邊 $4$ 份）", en: "Direct stem data: $M$ midpoint of $BC$, $AE:ED=3:1$" },
        segments: [
          { a: "A", b: "E", tone: "primary", label: "3", labelOffset: [0, 14] },
          { a: "E", b: "D", tone: "primary", label: "1", labelOffset: [0, 14] },
          { a: "B", b: "M", tone: "primary", label: "2", labelOffset: [0, 26] },
          { a: "M", b: "C", tone: "primary", label: "2", labelOffset: [0, 26] },
        ],
      },
      "h-given-parallel": {
        id: "h-given-parallel",
        caption: { "zh-HK": "題幹直接資料：$EF \\parallel AM$", en: "Direct stem data: $EF \\parallel AM$" },
        segments: [
          { a: "A", b: "M", tone: "primary", parallelCount: 1 },
          { a: "E", b: "F", tone: "primary" },
          { a: "E", b: "G", tone: "primary", parallelCount: 1, strokeHidden: true },
        ],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle BMH) = 4\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle BMH) = 4\\text{ cm}^2$" },
        polygons: [{ points: ["B", "M", "H"], tone: "primary", label: "4" }],
      },
      "h-t-sq": {
        id: "h-t-sq",
        caption: { "zh-HK": "正方形對邊平行：$AD \\parallel BF$（貫通至延線 $F$）", en: "Parallel lines $AD \\parallel BF$" },
        segments: [
          { a: "A", b: "D", tone: "secondary", parallelCount: 2 },
          { a: "B", b: "F", tone: "secondary", parallelCount: 2 },
        ],
      },
      "h-t-parts": {
        id: "h-t-parts",
        caption: { "zh-HK": "設正方形邊長 $= 4$ 份：$AE=3,\\ ED=1,\\ BM=MC=2$", en: "Integer part assignment ($4$ parts per side)" },
        segments: [
          { a: "A", b: "E", tone: "derived", label: "3 份", labelOffset: [0, 14] },
          { a: "E", b: "D", tone: "secondary", label: "1 份", labelOffset: [0, 14] },
          { a: "B", b: "M", tone: "secondary", label: "2 份", labelOffset: [0, 26] },
          { a: "M", b: "C", tone: "secondary", label: "2 份", labelOffset: [0, 26] },
        ],
      },
      "h-t-pgram": {
        id: "h-t-pgram",
        caption: { "zh-HK": "平行四邊形 $AMFE$（$MF=AE=3$）配右側全等 $\\triangle EDG \\cong \\triangle FCG$", en: "Parallelogram $AMFE$ ($MF=3$) and congruent $\\triangle EDG \\cong \\triangle FCG$" },
        polygons: [
          { points: ["A", "E", "F", "M"], tone: "secondary", dashed: true, label: "AMFE" },
          { points: ["E", "D", "G"], tone: "derived" },
          { points: ["F", "C", "G"], tone: "derived" },
        ],
      },
      "h-t-sim": {
        id: "h-t-sim",
        caption: { "zh-HK": "A 字相似：$\\triangle BMH \\sim \\triangle BFG$（因 $AM \\parallel EF$）", en: "Similarity $\\triangle BMH \\sim \\triangle BFG$ ($MH \\parallel FG$)" },
        polygons: [
          { points: ["B", "F", "G"], tone: "secondary", dashed: true },
          { points: ["B", "M", "H"], tone: "derived", label: "4" },
        ],
        segments: [
          { a: "M", b: "H", tone: "derived", parallelCount: 1 },
          { a: "F", b: "G", tone: "derived", parallelCount: 1 },
        ],
      },
      "h-b-split": {
        id: "h-b-split",
        caption: { "zh-HK": "平行四邊形 $AMFE$ $=$ 目標 $AEGH$ $+$ 右下梯形 $MFGH$", en: "$AMFE$ splits cleanly into target $AEGH$ + $MFGH$" },
        polygons: [
          { points: ["A", "E", "G", "H"], tone: "target", label: "AEGH = ?" },
          { points: ["M", "F", "G", "H"], tone: "derived", label: "MFGH" },
        ],
      },
      "h-fwd-24q17-1": {
        id: "h-fwd-24q17-1",
        caption: { "zh-HK": "平行四邊形 $AMFE$ 得 $MF=3$ 份 $\\implies CF=1,\\ BF=5$ 份", en: "Parallelogram $AMFE$ gives $MF=3, CF=1, BF=5$ parts" },
        polygons: [{ points: ["A", "E", "F", "M"], tone: "secondary", dashed: true }],
        segments: [
          { a: "M", b: "C", tone: "secondary", label: "2 份", labelOffset: [0, 26] },
          { a: "C", b: "F", tone: "derived", label: "1 份", labelOffset: [0, 22] },
        ],
      },
      "h-fwd-24q17-2": {
        id: "h-fwd-24q17-2",
        caption: { "zh-HK": "相似面積比 $(5/2)^2$ 得 $\\mathrm{Area}(\\triangle BFG) = 25\\text{ cm}^2$", en: "Area scaling gives $\\mathrm{Area}(\\triangle BFG) = 25\\text{ cm}^2$" },
        polygons: [
          { points: ["B", "M", "H"], tone: "secondary", label: "4" },
          { points: ["B", "F", "G"], tone: "derived", label: "△BFG = 25", labelOffset: [28, -10] },
        ],
      },
      "h-fwd-24q17-3": {
        id: "h-fwd-24q17-3",
        caption: { "zh-HK": "由 $CG=2$ 份定出單位份 $= 5\\text{ cm}^2$，得 $AMFE = 60\\text{ cm}^2$", en: "$CG = 2$ parts gives $1$ unit $= 5\\text{ cm}^2$, so $AMFE = 60\\text{ cm}^2$" },
        polygons: [
          { points: ["E", "D", "G"], tone: "secondary" },
          { points: ["F", "C", "G"], tone: "secondary" },
          { points: ["A", "E", "F", "M"], tone: "derived", label: "AMFE = 60", labelOffset: [16, 4] },
        ],
      },
      "h-fwd-24q17-4": {
        id: "h-fwd-24q17-4",
        caption: { "zh-HK": "扣減得梯形 $AEGH = 60 - 21 = 39\\text{ cm}^2$", en: "Final subtraction: $60 - 21 = 39\\text{ cm}^2$" },
        polygons: [
          { points: ["M", "F", "G", "H"], tone: "secondary", label: "21" },
          { points: ["A", "E", "G", "H"], tone: "target", label: "39 cm²", labelOffset: [-26, -34] },
        ],
      },
      "h-fwd-24q17-mfgh": {
        id: "h-fwd-24q17-mfgh",
        caption: { "zh-HK": "大三角形減左下角：$\\mathrm{Area}(MFGH) = 25 - 4 = 21\\text{ cm}^2$", en: "Subtract $\\triangle BMH$: $\\mathrm{Area}(MFGH) = 25 - 4 = 21\\text{ cm}^2$" },
        polygons: [
          { points: ["B", "M", "H"], tone: "secondary", dashed: true, label: "4", labelOffset: [4, 6] },
          { points: ["M", "F", "G", "H"], tone: "derived", label: "21 cm²" },
        ],
      },
      "h-rs-24q17-1": {
        id: "h-rs-24q17-1",
        caption: { "zh-HK": "設正方形邊長 $4k$：平行四邊形 $AMFE$ 得 $MF = 3k, CF = k, BF = 5k$", en: "Set side $= 4k$: parallelogram $AMFE$ gives $MF = 3k, CF = k, BF = 5k$" },
        polygons: [{ points: ["A", "E", "F", "M"], tone: "secondary", dashed: true }],
        segments: [
          { a: "A", b: "E", tone: "primary", label: "3k", labelOffset: [0, 14] },
          { a: "E", b: "D", tone: "primary", label: "k", labelOffset: [0, 14] },
          { a: "B", b: "M", tone: "primary", label: "2k", labelOffset: [0, 26] },
          { a: "M", b: "C", tone: "primary", label: "2k", labelOffset: [0, 26] },
          { a: "C", b: "F", tone: "secondary", label: "k", labelOffset: [0, 26] },
        ],
      },
      "h-rs-24q17-2": {
        id: "h-rs-24q17-2",
        caption: { "zh-HK": "$MH // FG$ 得 A 字相似 $\\triangle BMH \\sim \\triangle BFG$（AAA），底比 $2k : 5k$", en: "$MH // FG$ gives $\\triangle BMH \\sim \\triangle BFG$ (AAA) with bases $2k : 5k$" },
        polygons: [
          { points: ["B", "F", "G"], tone: "secondary", dashed: true },
          { points: ["B", "M", "H"], tone: "primary" },
        ],
        segments: [
          { a: "M", b: "H", tone: "secondary", parallelCount: 1 },
          { a: "F", b: "G", tone: "secondary", parallelCount: 1 },
          { a: "B", b: "M", tone: "primary", label: "2k", labelOffset: [0, 26] },
          { a: "B", b: "F", tone: "secondary", label: "BF = 5k", labelOffset: [0, 56] },
        ],
      },
      "h-rs-24q17-3": {
        id: "h-rs-24q17-3",
        caption: { "zh-HK": "全等 $\\triangle EDG \\cong \\triangle FCG$（AAS）定出高 $CG = DG = 2k$", en: "Congruent $\\triangle EDG \\cong \\triangle FCG$ (AAS) fixes $CG = DG = 2k$" },
        polygons: [
          { points: ["E", "D", "G"], tone: "secondary" },
          { points: ["F", "C", "G"], tone: "auxiliary" },
        ],
        segments: [
          { a: "D", b: "G", tone: "secondary", tickCount: 1, label: "2k", labelOffset: [18, 0] },
          { a: "C", b: "G", tone: "auxiliary", tickCount: 1, label: "2k", labelOffset: [18, 0] },
        ],
      },
    },
  },
  {
    id: "dse-2024-p2-q18",
    questionId: "dse-2024-p2-q18",
    wave: 2,
    topicIds: ["cp-10"],
    badge: {
      "zh-HK": "Wave 2 · 畢氏定理與逆定理（Section A）",
      en: "Wave 2 · Pythagoras & Converse (Section A)",
    },
    title: {
      "zh-HK": "2024 P2 Q18 · 看穿 $5\\text{-}12\\text{-}13$ 的隱藏直角：串出三大勾股數一次算出周界",
      en: "2024 P2 Q18 · Spot Hidden Right Angle (5-12-13) to Chain Three Pythagorean Triples",
    },
    topicTag: {
      "zh-HK": "cp-10 畢氏定理及其逆定理 · 勾股數",
      en: "cp-10 Pythagoras' Theorem & Converse · Pythagorean Triples",
    },
    summary: {
      "zh-HK":
        "四邊形 $ADCE$ 已經知道三條外邊（$37, 13, 9$），只缺最後一條邊 $AE$！由左邊小 $\\triangle BCD$ 的 $5\\text{-}12\\text{-}13$ 用畢氏逆定理破出隱藏直角 $BD \\perp AC$，順手牽出 $12\\text{-}35\\text{-}37$ 與 $9\\text{-}40\\text{-}41$，心算即可解題。",
      en: "Three outer sides of quad $ADCE$ ($37, 13, 9$) are already known—only $AE$ is missing! The $5\\text{-}12\\text{-}13$ triangle reveals hidden right angle $BD \\perp AC$, triggering $12\\text{-}35\\text{-}37$ ($AB=35$, so $AC=40$) and $9\\text{-}40\\text{-}41$ ($AE=41$).",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABC$ 是一條直線", en: "$ABC$ is a straight line" },
        translationId: "t-line",
      },
      { text: { "zh-HK": "。已知 $AD=37\\text{ cm}$、", en: ". It is given that $AD=37\\text{ cm}$, " } },
      {
        text: { "zh-HK": "$BC=5\\text{ cm}$、$BD=12\\text{ cm}$、$CD=13\\text{ cm}$", en: "$BC=5\\text{ cm}$, $BD=12\\text{ cm}$, $CD=13\\text{ cm}$" },
        translationId: "t-converse",
      },
      { text: { "zh-HK": " 及 $CE=9\\text{ cm}$。若 ", en: " and $CE=9\\text{ cm}$. If " } },
      {
        text: { "zh-HK": "$\\angle ACE=90^{\\circ}$", en: "$\\angle ACE=90^{\\circ}$" },
        translationId: "t-right",
      },
      { text: { "zh-HK": "，求", en: ", find " } },
      {
        text: { "zh-HK": "四邊形 $ADCE$ 的周界", en: "the perimeter of the quadrilateral $ADCE$" },
        isTarget: true,
      },
      { text: { "zh-HK": "。", en: "." } },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q18-24-tri",
        kind: "equal",
        kindLabel: { "zh-HK": "5-12-13 三邊", en: "5-12-13 legs" },
        stemFact: { "zh-HK": "$BC=5,\\ BD=12,\\ CD=13$", en: "$BC=5,\\ BD=12,\\ CD=13$" },
        markNote: {
          "zh-HK": "在 $\\triangle BCD$ 三邊標上藍色長度 $5, 12, 13$",
          en: "Label blue lengths $5, 12, 13$ along $\\triangle BCD$",
        },
        highlightId: "h-given-bcd",
        persistentOverlay: {
          segments: [
            { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "5", labelOffset: [0, -14] },
            { a: "B", b: "D", tone: "primary", strokeHidden: true, label: "12", labelOffset: [16, 0] },
            { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "13", labelOffset: [-16, -6] },
          ],
        },
      },
      {
        id: "dm-q18-24-outer",
        kind: "equal",
        kindLabel: { "zh-HK": "其餘邊長", en: "Other sides" },
        stemFact: { "zh-HK": "$AD=37\\text{ cm},\\ CE=9\\text{ cm}$", en: "$AD=37\\text{ cm},\\ CE=9\\text{ cm}$" },
        markNote: {
          "zh-HK": "標出斜邊 $AD=37$ 與垂邊 $CE=9$",
          en: "Label $AD=37$ and $CE=9$",
        },
        highlightId: "h-given-outer",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "37", labelOffset: [16, -12] },
            { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "9", labelOffset: [-14, 2] },
          ],
        },
      },
      {
        id: "dm-q18-24-right",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "已知直角", en: "Right angle" },
        stemFact: { "zh-HK": "$\\angle ACE = 90^{\\circ}$", en: "$\\angle ACE = 90^{\\circ}$" },
        markNote: {
          "zh-HK": "在點 $C$ 標出直角記號 $\\angle ACE=90^{\\circ}$",
          en: "Mark right angle $\\angle ACE = 90^{\\circ}$ at $C$",
        },
        highlightId: "h-given-right",
        persistentOverlay: {
          angles: [
            { vertex: "C", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 14 },
          ],
        },
      },
      {
        id: "dm-q18-24-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求周界", en: "Target" },
        stemFact: { "zh-HK": "四邊形 $ADCE$ 周界（欠 $AE$）", en: "Perimeter of $ADCE$ (missing $AE$)" },
        markNote: {
          "zh-HK": "以紅色虛線框出四邊形 $ADCE$ 外周，並在缺失斜邊 $AE$ 標「?」",
          en: "Outline perimeter of $ADCE$ and mark '?' on $AE$",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "A", b: "E", tone: "target", dashed: true, label: "AE = ?", labelOffset: [14, 18] },
            { a: "A", b: "D", tone: "target", dashed: true },
            { a: "C", b: "D", tone: "target", dashed: true },
            { a: "C", b: "E", tone: "target", dashed: true },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-converse",
        cue: {
          "zh-HK": "$BC=5,\\ BD=12,\\ CD=13$",
          en: "$BC=5,\\ BD=12,\\ CD=13$",
        },
        translation: {
          "zh-HK": "這組三邊長 $5, 12, 13$ 一出現就要立刻檢驗 $BC^2 + BD^2$ 是否等於 $CD^2$！一旦滿足 $5^2 + 12^2 = 13^2$，由畢氏定理的逆定理便證出隱藏直角 $\\angle CBD = 90^{\\circ}$！",
          en: "Seeing side lengths $5, 12, 13$ immediately prompts checking whether $BC^2 + BD^2 = CD^2$: verifying $5^2 + 12^2 = 13^2$ proves $\\angle CBD = 90^{\\circ}$ by the converse of Pythagoras' theorem!",
        },
        figureAction: {
          "zh-HK": "驗證 $\\triangle BCD$ 的 $5\\text{-}12\\text{-}13$ 比例，在交點 $B$ 找出隱藏的垂直線",
          en: "Spot $5\\text{-}12\\text{-}13$ in $\\triangle BCD$ to locate the hidden perpendicular at $B$",
        },
        highlightId: "h-t-converse",
        reasonChips: [
          {
            id: "rc-24q18-t1",
            label: { "zh-HK": "畢氏定理逆定理 / converse of Pyth. theorem", en: "Converse of Pyth. theorem" },
            highlightId: "h-t-converse",
          },
        ],
      },
      {
        id: "t-line",
        cue: {
          "zh-HK": "$ABC$ 是一條直線（配 $AD = 37$）",
          en: "$ABC$ is a straight line (with $AD = 37$)",
        },
        translation: {
          "zh-HK": "因 $ABC$ 共線，$\\angle ABD = 180^{\\circ} - \\angle CBD = 90^{\\circ}$；這令右側 $\\triangle ABD$ 變成直角三角形，用畢氏定理從 $12$ 與 $37$ 解出 $AB$，就能拼接全段 $AC = AB + 5$！",
          en: "Collinearity of $ABC$ gives $\\angle ABD = 90^{\\circ}$ inside $\\triangle ABD$, letting Pythagoras find $AB$ from $37$ and $12$ so $AC = AB + 5$!",
        },
        figureAction: {
          "zh-HK": "把直角跨過共線 $ABC$ 帶進 $\\triangle ABD$，接通整條水平底邊 $AC$",
          en: "Carry the right angle into $\\triangle ABD$ to unlock horizontal leg $AC$",
        },
        highlightId: "h-t-line",
        reasonChips: [
          {
            id: "rc-24q18-t2",
            label: { "zh-HK": "直線鄰角與畢氏定理", en: "Adj. ∠ on st. line & Pyth. theorem" },
            highlightId: "h-t-line",
          },
        ],
      },
      {
        id: "t-right",
        cue: {
          "zh-HK": "$\\angle ACE = 90^{\\circ}$ 且 $CE = 9$",
          en: "$\\angle ACE = 90^{\\circ}$ and $CE = 9$",
        },
        translation: {
          "zh-HK": "下方 $\\triangle ACE$ 已經具備直角與短邊 $CE=9$，只要等上面算好長底 $AC$，再一次畢氏定理就立刻解決斜邊 $AE$！",
          en: "Right triangle $\\triangle ACE$ already has leg $CE=9$: once $AC$ is known, one last Pythagoras gives $AE$!",
        },
        figureAction: {
          "zh-HK": "鎖定下方大直角 $\\triangle ACE$ 的斜邊 $AE$",
          en: "Focus on right $\\triangle ACE$ to calculate hypotenuse $AE$",
        },
        highlightId: "h-t-right",
        reasonChips: [
          {
            id: "rc-24q18-t3",
            label: { "zh-HK": "直角 △ACE 求斜邊 AE", en: "Right △ACE for AE" },
            highlightId: "h-t-right",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "24q18-l0",
        layer: 0,
        kind: "goal",
        targetExpr: { "zh-HK": "目標：求四邊形 $ADCE$ 周界", en: "Goal: Perimeter of $ADCE$" },
        questionPrompt: {
          "zh-HK": "周界 $= AD + DC + CE + EA = 37 + 13 + 9 + AE$，四邊已握三邊，只欠最後一條 $AE$！",
          en: "Perimeter $= 37 + 13 + 9 + AE$: three outer edges are given, leaving only $AE$!",
        },
        move: {
          "zh-HK": "把整個題目縮減成單一目標：求直角 $\\triangle ACE$ 的斜邊 $AE$。",
          en: "Reduce the whole problem to finding hypotenuse $AE$ of right $\\triangle ACE$.",
        },
        needsLabel: {
          "zh-HK": "需要 $\\triangle ACE$ 另一條直角邊 $AC = AB + 5$",
          en: "Need the horizontal leg $AC = AB + 5$",
        },
        reasoning: {
          from: {
            "zh-HK": "已知外邊 AD = 37、CD = 13、CE = 9 與直角 ∠ACE = 90°",
            en: "Given outer sides AD = 37, CD = 13, CE = 9 & right ∠ACE = 90°",
          },
          theorem: {
            "zh-HK": "周界定義與畢氏定理 (Pyth. theorem)",
            en: "Perimeter definition & Pyth. theorem in △ACE",
          },
          to: {
            "zh-HK": "求四邊形 ADCE 周界（轉求斜邊 AE，先求底邊 AC）",
            en: "Find perimeter of ADCE (reduce to hypotenuse AE via AC)",
          },
        },
        highlightId: "h-target",
        reasonChips: [
          {
            id: "rc-24q18-l0",
            label: { "zh-HK": "四邊之和只欠 AE", en: "Perimeter only misses AE" },
            highlightId: "h-target",
          },
        ],
      },
      {
        id: "24q18-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: { "zh-HK": "轉向 $\\triangle ACE$：需知 $AC$（即先求 $AB$）", en: "Subgoal: find $AC$ via $AB$" },
        questionPrompt: {
          "zh-HK": "$AC$ 由已知的 $BC=5$ 和未知的 $AB$ 組成，而 $AB$ 恰好就在上方 $\\triangle ABD$ 裡（已有 $AD=37, BD=12$）！",
          en: "$AC = AB + 5$, and $AB$ belongs to upper $\\triangle ABD$ ($AD=37, BD=12$)!",
        },
        move: {
          "zh-HK": "如果證出 $\\angle ABD = 90^{\\circ}$，就能直接在 $\\triangle ABD$ 用畢氏定理算出 $AB$！",
          en: "If $\\angle ABD = 90^{\\circ}$, Pythagoras in $\\triangle ABD$ immediately gives $AB$!",
        },
        needsLabel: {
          "zh-HK": "在旁邊 $\\triangle BCD$ 檢查是否垂直",
          en: "Verify perpendicularity in $\\triangle BCD$",
        },
        reasoning: {
          from: {
            "zh-HK": "AC = AB + BC（BC = 5），且 △ABD 已知 AD = 37、BD = 12",
            en: "AC = AB + BC (BC = 5), with AD = 37 & BD = 12 in △ABD",
          },
          theorem: {
            "zh-HK": "畢氏定理 (Pyth. theorem) 與直線上的鄰角",
            en: "Pyth. theorem & adj. ∠s on st. line",
          },
          to: {
            "zh-HK": "先證 ∠ABD = 90° 以求 AB 及整段 AC",
            en: "Prove ∠ABD = 90° to find AB and full leg AC",
          },
        },
        highlightId: "h-t-line",
        reasonChips: [
          {
            id: "rc-24q18-l1",
            label: { "zh-HK": "需證 ∠ABD = 90°", en: "Need ∠ABD = 90°" },
            highlightId: "h-t-line",
          },
        ],
      },
      {
        id: "24q18-l2",
        layer: 2,
        kind: "given",
        targetExpr: { "zh-HK": "回扣 $\\triangle BCD$：用 $5, 12, 13$ 證出直角", en: "Anchor: $5, 12, 13$ proves $BD \\perp AC$" },
        questionPrompt: {
          "zh-HK": "$\\triangle BCD$ 三邊長是 $5, 12, 13$，有沒有滿足畢氏關係？",
          en: "Do $5, 12, 13$ satisfy Pythagoras in $\\triangle BCD$?",
        },
        move: {
          "zh-HK": "驗證 $5^2 + 12^2 = 13^2$，由畢氏定理的逆定理鎖定 $BD \\perp AC$，順推 $AB \\to AC \\to AE$ 一氣呵成！",
          en: "$5^2+12^2=13^2$ unlocks $\\angle CBD=\\angle ABD=90^{\\circ}$, completing $AB \\to AC \\to AE$!",
        },
        reasoning: {
          from: {
            "zh-HK": "△BCD 已知三邊 BC = 5、BD = 12、CD = 13 及直線 ABC",
            en: "Given sides BC = 5, BD = 12, CD = 13 in △BCD & straight line ABC",
          },
          theorem: {
            "zh-HK": "畢氏定理的逆定理 (converse of Pyth. theorem)",
            en: "Converse of Pyth. theorem",
          },
          to: {
            "zh-HK": "證出 ∠CBD = ∠ABD = 90°，打通 AB → AC → AE",
            en: "Prove ∠CBD = ∠ABD = 90°, unlocking AB → AC → AE",
          },
        },
        highlightId: "h-t-converse",
        reasonChips: [
          {
            id: "rc-24q18-l2",
            label: { "zh-HK": "畢氏定理逆定理 / converse of Pyth. theorem", en: "Converse of Pyth. theorem" },
            highlightId: "h-t-converse",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "用畢氏定理逆定理證出 $BD \\perp AC$", en: "Prove $BD \\perp AC$ by converse of Pythagoras" },
        latex: [
          "BC^2 + BD^2 = 5^2 + 12^2 = 169 = 13^2 = CD^2",
          "\\therefore \\angle CBD = 90^{\\circ},\\quad \\angle ABD = 90^{\\circ}",
        ],
        explanation: {
          "zh-HK": "驗證 $5^2+12^2=13^2$ 成立後，因 $ABC$ 共線，同旁鄰角 $\\angle ABD$ 也等於 $90^{\\circ}$。",
          en: "Since $5^2+12^2=13^2$ and $ABC$ is straight, $\\angle CBD = \\angle ABD = 90^{\\circ}$.",
        },
        highlightId: "h-fwd-24q18-1",
        reasonChips: [
          {
            id: "rc-24q18-f1",
            label: { "zh-HK": "畢氏逆定理與直線鄰角", en: "Converse of Pyth. & adj. ∠s" },
            highlightId: "h-fwd-24q18-1",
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
        title: { "zh-HK": "在 $\\triangle ABD$ 求 $AB$ 並拼出 $AC$", en: "Find $AB$ and total base $AC$" },
        latex: [
          "AB = \\sqrt{37^2 - 12^2} = \\sqrt{1225} = 35\\text{ cm}",
          "AC = AB + BC = 35 + 5 = 40\\text{ cm}",
        ],
        explanation: {
          "zh-HK": "直角 $\\triangle ABD$ 湊成勾股數 $12\\text{-}35\\text{-}37$，加上 $BC=5$ 得全段 $AC=40$。",
          en: "Right $\\triangle ABD$ gives $AB=35\\text{ cm}$, so $AC = 35 + 5 = 40\\text{ cm}$.",
        },
        highlightId: "h-fwd-24q18-2",
        reasonChips: [
          {
            id: "rc-24q18-f2",
            label: { "zh-HK": "畢氏定理 (AB = 35, AC = 40)", en: "Pyth. theorem (AB = 35, AC = 40)" },
            highlightId: "h-fwd-24q18-2",
            derivedOverlay: {
              segments: [
                { a: "A", b: "B", tone: "derived", strokeHidden: true, label: "35", labelOffset: [0, -14] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在 $\\triangle ACE$ 求最後邊長 $AE$", en: "Find missing edge $AE$ in $\\triangle ACE$" },
        latex: "AE = \\sqrt{AC^2 + CE^2} = \\sqrt{40^2 + 9^2} = \\sqrt{1681} = 41\\text{ cm}",
        explanation: {
          "zh-HK": "勾股數 $9\\text{-}40\\text{-}41$ 直接算出斜邊 $AE = 41\\text{ cm}$。",
          en: "Right $\\triangle ACE$ ($9\\text{-}40\\text{-}41$) gives hypotenuse $AE = 41\\text{ cm}$.",
        },
        highlightId: "h-fwd-24q18-3",
        reasonChips: [
          {
            id: "rc-24q18-f3",
            label: { "zh-HK": "畢氏定理 (AE = 41)", en: "Pyth. theorem (AE = 41)" },
            highlightId: "h-fwd-24q18-3",
            derivedOverlay: {
              segments: [
                { a: "A", b: "E", tone: "derived", strokeHidden: true, label: "41", labelOffset: [14, 16] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "四條外邊相加求周界", en: "Sum outer edges for perimeter" },
        latex: "\\text{周界} = 37 + 13 + 9 + 41 = 100\\text{ cm}\\quad (\\text{選 C})",
        explanation: {
          "zh-HK": "只加四邊形 $ADCE$ 外周四條邊（切勿誤把內部的 $12$ 或 $40$ 加進去）！",
          en: "Sum only the four outer boundary edges: $37 + 13 + 9 + 41 = 100\\text{ cm}$ (Option C).",
        },
        highlightId: "h-fwd-24q18-4",
        reasonChips: [
          {
            id: "rc-24q18-f4",
            label: { "zh-HK": "外邊總和 (37+13+9+41 = 100)", en: "Sum outer sides (= 100)" },
            highlightId: "h-fwd-24q18-4",
            derivedOverlay: {
              polygons: [
                { points: ["A", "D", "C", "E"], tone: "target", strokeHidden: true, fillHidden: true, label: "100 cm", labelOffset: [16, -24] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "看到題幹列齊三邊而且剛好是常見勾股數（如 $5\\text{-}12\\text{-}13$），第一動作就是用畢氏定理的逆定理補出直角，順便把後面的 $12\\text{-}35\\text{-}37$ 與 $9\\text{-}40\\text{-}41$ 一網打盡。",
      en: "Whenever a small triangle shows $5\\text{-}12\\text{-}13$, the converse of Pythagoras unlocks the missing $90^{\\circ}$ right next door.",
    },
    commonTrap: {
      "zh-HK": "只算直角三角形面積、或算周界時漏掉 $AE$／誤算成別的多邊形周界（$76$ 或 $90$）。",
      en: "Forgetting to add $AE$ or adding interior lines ($AB, BD, AC$) when computing perimeter.",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把斜邊或周界拼少了一大段得到 $76\\text{ cm}$。", en: "Drops edges or confuses interior segment sums ($76\\text{ cm}$)." },
        check: { "zh-HK": "外周四邊已有 $37+13+9=59$，加上 $AE=41$ 是 $100$。", en: "Outer sides are $37 + 13 + 9 + 41 = 100$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "將 $AC=40$ 誤算或直接與其他邊拼成 $90\\text{ cm}$。", en: "Confuses total length ($90\\text{ cm}$)." },
        check: { "zh-HK": "別把內部邊加進來，且 $AE = \\sqrt{40^2+9^2} = 41$。", en: "Ensure $AE = 41$ and only outer edges are summed." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$37 + 13 + 9 + 41 = 100\\text{ cm}$。", en: "Correct: $37 + 13 + 9 + 41 = 100\\text{ cm}$." },
        check: { "zh-HK": "連續三組整數勾股數：$5\\text{-}12\\text{-}13$、$12\\text{-}35\\text{-}37$、$9\\text{-}40\\text{-}41$。", en: "Three integer triples verify $100\\text{ cm}$ cleanly." },
      },
      {
        choice: "D",
        why: { "zh-HK": "直接乘出了 $\\triangle ACE$ 面積 $\\frac{1}{2}(40)(9) = 180$！", en: "Computes $\\mathrm{Area}(\\triangle ACE) = \\frac{1}{2}(40)(9) = 180$!" },
        check: { "zh-HK": "題目問的是「四邊形周界（cm）」，不是「面積（cm²）」。", en: "Question asks for perimeter ($\\text{cm}$), not area." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：四邊形 $ADCE$ 外周四邊長總和（還差斜邊 $AE$）", en: "Target: perimeter of $ADCE$ (only missing $AE$)" },
        segments: [
          { a: "A", b: "D", tone: "target", dashed: true },
          { a: "C", b: "D", tone: "target", dashed: true },
          { a: "C", b: "E", tone: "target", dashed: true },
          { a: "A", b: "E", tone: "target", dashed: true, label: "AE = ?", labelOffset: [14, 18] },
        ],
      },
      "h-given-bcd": {
        id: "h-given-bcd",
        caption: { "zh-HK": "題幹直接資料：$BC=5,\\ BD=12,\\ CD=13$", en: "Direct stem data: $BC=5, BD=12, CD=13$" },
        polygons: [{ points: ["B", "C", "D"], tone: "primary" }],
        segments: [
          { a: "B", b: "C", tone: "primary", label: "5", labelOffset: [0, -14] },
          { a: "B", b: "D", tone: "primary", label: "12", labelOffset: [16, 0] },
          { a: "C", b: "D", tone: "primary", label: "13", labelOffset: [-16, -6] },
        ],
      },
      "h-given-outer": {
        id: "h-given-outer",
        caption: { "zh-HK": "題幹直接資料：$AD=37\\text{ cm},\\ CE=9\\text{ cm}$", en: "Direct stem data: $AD=37, CE=9$" },
        segments: [
          { a: "A", b: "D", tone: "primary", label: "37", labelOffset: [16, -12] },
          { a: "C", b: "E", tone: "primary", label: "9", labelOffset: [-14, 2] },
        ],
      },
      "h-given-right": {
        id: "h-given-right",
        caption: { "zh-HK": "題幹直接資料：$\\angle ACE = 90^{\\circ}$", en: "Direct stem data: $\\angle ACE = 90^{\\circ}$" },
        segments: [
          { a: "A", b: "C", tone: "primary" },
          { a: "C", b: "E", tone: "primary" },
        ],
        angles: [{ vertex: "C", arm1: "A", arm2: "E", tone: "primary", rightAngle: true, radius: 14 }],
      },
      "h-t-converse": {
        id: "h-t-converse",
        caption: { "zh-HK": "$5^2+12^2=13^2 \\implies \\angle CBD = 90^{\\circ}$（畢氏定理的逆定理）", en: "$5^2+12^2=13^2 \\implies \\angle CBD = 90^{\\circ}$ (converse)" },
        polygons: [{ points: ["B", "C", "D"], tone: "derived" }],
        angles: [{ vertex: "B", arm1: "C", arm2: "D", tone: "derived", rightAngle: true, radius: 13 }],
      },
      "h-t-line": {
        id: "h-t-line",
        caption: { "zh-HK": "$ABC$ 共線令 $\\angle ABD = 90^{\\circ}$，把問題帶入直角 $\\triangle ABD$", en: "Collinear $ABC$ brings the $90^{\\circ}$ into right $\\triangle ABD$" },
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        segments: [{ a: "A", b: "C", tone: "secondary" }],
        angles: [{ vertex: "B", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 }],
      },
      "h-t-right": {
        id: "h-t-right",
        caption: { "zh-HK": "下方直角 $\\triangle ACE$ 已知 $CE=9$，只需算出上底 $AC$", en: "Right $\\triangle ACE$ only needs base $AC$" },
        polygons: [{ points: ["A", "C", "E"], tone: "secondary", dashed: true }],
        angles: [{ vertex: "C", arm1: "A", arm2: "E", tone: "secondary", rightAngle: true, radius: 14 }],
      },
      "h-fwd-24q18-1": {
        id: "h-fwd-24q18-1",
        caption: { "zh-HK": "由 $5^2+12^2=13^2$ 證出 $\\angle CBD = \\angle ABD = 90^{\\circ}$", en: "Converse proves $\\angle CBD = \\angle ABD = 90^{\\circ}$" },
        polygons: [{ points: ["B", "C", "D"], tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "C", arm2: "D", tone: "secondary", rightAngle: true, radius: 13 },
          { vertex: "B", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
        ],
      },
      "h-fwd-24q18-2": {
        id: "h-fwd-24q18-2",
        caption: { "zh-HK": "$\\triangle ABD$ 得 $AB = 35\\text{ cm}$，故 $AC = 35 + 5 = 40\\text{ cm}$", en: "$\\triangle ABD$ gives $AB = 35$, so $AC = 40\\text{ cm}$" },
        polygons: [{ points: ["A", "B", "D"], tone: "derived" }],
        segments: [{ a: "A", b: "B", tone: "derived", label: "35", labelOffset: [0, -14] }],
      },
      "h-fwd-24q18-3": {
        id: "h-fwd-24q18-3",
        caption: { "zh-HK": "$\\triangle ACE$ 中 $\\sqrt{40^2+9^2} = 41\\text{ cm}$", en: "$AE = \\sqrt{40^2+9^2} = 41\\text{ cm}$" },
        polygons: [{ points: ["A", "C", "E"], tone: "derived" }],
        segments: [{ a: "A", b: "E", tone: "derived", label: "41", labelOffset: [14, 16] }],
      },
      "h-fwd-24q18-4": {
        id: "h-fwd-24q18-4",
        caption: { "zh-HK": "外周總和：$37 + 13 + 9 + 41 = 100\\text{ cm}$", en: "Perimeter: $37 + 13 + 9 + 41 = 100\\text{ cm}$" },
        polygons: [{ points: ["A", "D", "C", "E"], tone: "target", label: "100 cm", labelOffset: [16, -24] }],
      },
    },
  },
];
