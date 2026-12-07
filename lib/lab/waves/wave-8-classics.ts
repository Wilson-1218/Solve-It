import type { LabPrototype } from "../types.ts";

export const WAVE_8_CLASSICS: LabPrototype[] = [
  {
    id: "dse-2022-p2-q22",
    questionId: "dse-2022-p2-q22",
    wave: 8,
    topicIds: ["cp-11", "jr-25", "jr-22"],
    badge: {
      "zh-HK": "Wave 8 · 圓內接四邊形直角＋雙畢氏數組＋相似三角形（Section A）",
      en: "Wave 8 · Cyclic Quad 90° + Twin Triples + AAA Similarity (Section A)",
    },
    title: {
      "zh-HK": "2022 P2 Q22 · 連輔助線 $AE$：雙畢氏出 $DE = 429$，相似 $\\triangle CDE \\sim \\triangle CBA$ 解出 $728$",
      en: "2022 P2 Q22 · Join $AE$: $AE = 715 \\to DE = 429$, Similar $\\triangle CDE \\sim \\triangle CBA \\implies 728$",
    },
    topicTag: {
      "zh-HK": "cp-11 / jr-25 / jr-22 圓內接四邊形與相似 · 對角互補、畢氏定理與 AAA 相似",
      en: "cp-11 / jr-25 / jr-22 Cyclic Quad & Similarity · 90°, Pythagoras & AAA",
    },
    summary: {
      "zh-HK":
        "這題看起來數字巨大（$660, 572, 275$），其實藏著超漂亮的純幾何捷徑！第一，因 $ABED$ 是圓內接四邊形且 $\\angle ABC = 90^{\\circ}$，由圓內接四邊形對角（及外角）立得 $\\angle ADE = \\angle EDC = 90^{\\circ}$；第二，連起輔助線 $AE$，在直角 $\\triangle ABE$ 裡認出 $55 \\times (5, 12, 13)$ 得 $AE = 715$，再在直角 $\\triangle ADE$ 裡認出 $143 \\times (3, 4, 5)$ 秒出 $DE = 429$！第三，$\\triangle CDE \\sim \\triangle CBA$（AAA），對應邊比 $\\frac{DE}{AB} = \\frac{429}{660} = \\frac{13}{20}$，寫下兩條比例式一步消元即解出 $CD = 728\\,\\mathrm{cm}$！",
      en: "Big numbers hide a pure geometry gem! First, cyclic quad $ABED$ with $\\angle ABC = 90^{\\circ}$ gives $\\angle ADE = \\angle EDC = 90^{\\circ}$. Second, join $AE$: Pythagoras gives $AE = 715$ ($55 \\times (5,12,13)$) and then $DE = 429$ ($143 \\times (3,4,5)$)! Third, $\\triangle CDE \\sim \\triangle CBA$ (AAA) has ratio $429:660 = 13:20$, solving cleanly to $CD = 728\\,\\mathrm{cm}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABC$ 是一個直角三角形，其中 $\\angle ABC = 90^{\\circ}$", en: "$ABC$ is a right-angled triangle with $\\angle ABC = 90^{\\circ}$" },
        translationId: "t-pyth-ae",
      },
      { text: { "zh-HK": "。令 $D$ 及 $E$ 分別是位於 $AC$ 及 $BC$ 上的點，使得 ", en: ". Let $D$ and $E$ be points lying on $AC$ and $BC$ respectively such that " } },
      {
        text: { "zh-HK": "$ABED$ 是一個圓內接四邊形", en: "$ABED$ is a cyclic quadrilateral" },
        translationId: "t-cyclic-90",
      },
      { text: { "zh-HK": "。若 $AB = 660\\,\\mathrm{cm}$、$AD = 572\\,\\mathrm{cm}$ 及 $BE = 275\\,\\mathrm{cm}$，則 ", en: ". If $AB = 660\\,\\mathrm{cm}$, $AD = 572\\,\\mathrm{cm}$ and $BE = 275\\,\\mathrm{cm}$, then " } },
      { text: { "zh-HK": "$CD =$", en: "$CD =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q22-22-given",
        kind: "ratio",
        kindLabel: { "zh-HK": "直角與已知邊長", en: "Right angle & lengths" },
        stemFact: { "zh-HK": "$\\angle ABC = 90^{\\circ}$，$AB = 660$，$AD = 572$，$BE = 275$", en: "$\\angle ABC = 90^{\\circ}$, $AB = 660$, $AD = 572$, $BE = 275$" },
        markNote: {
          "zh-HK": "標出頂點 $B$ 直角符號，並在三條已知邊寫上 $660, 572, 275$",
          en: "Mark right angle at $B$ and lengths $660, 572, 275$",
        },
        highlightId: "h-given-sides",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 },
          ],
          segments: [
            { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "660", labelOffset: [-26, -8] },
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "572", labelOffset: [0, 18] },
            { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "275", labelOffset: [24, -14] },
          ],
        },
      },
      {
        id: "dm-q22-22-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求長度", en: "Target length" },
        stemFact: { "zh-HK": "求 $CD$", en: "Find $CD$" },
        markNote: {
          "zh-HK": "沿底邊右段 $CD$ 標上紅色虛線與「?」",
          en: "Highlight target segment $CD$ with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "C", b: "D", tone: "target", dashed: true, label: "?", labelOffset: [0, 18] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-cyclic-90",
        cue: {
          "zh-HK": "$ABED$ 圓內接四邊形配 $\\angle B = 90^{\\circ} \\implies \\angle ADE = \\angle EDC = 90^{\\circ}$",
          en: "Cyclic quad $ABED$ with $\\angle B = 90^{\\circ} \\implies \\angle ADE = \\angle EDC = 90^{\\circ}$",
        },
        translation: {
          "zh-HK": "圓內接四邊形對角互補立即給出 $\\angle ADE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ}$，外角 $\\angle EDC = 90^{\\circ}$！這個直角同時解鎖兩大神器：直角 $\\triangle ADE$（求 $DE$）與相似 $\\triangle CDE \\sim \\triangle CBA$（AAA）！",
          en: "Opposite angles of cyclic quad $ABED$ give $\\angle ADE = 90^{\\circ}$ (and $\\angle EDC = 90^{\\circ}$), unlocking both right $\\triangle ADE$ and $\\triangle CDE \\sim \\triangle CBA$ (AAA)!",
        },
        figureAction: {
          "zh-HK": "在 $D$ 點左右標出直角 $90^{\\circ}$",
          en: "Mark right angle $90^{\\circ}$ at $D$",
        },
        highlightId: "h-fwd-22q22-1",
        reasonChips: [
          {
            id: "rc-22q22-t1",
            label: { "zh-HK": "圓內接四邊形對角 (90°)", en: "opp. ∠s, cyclic quad. (90°)" },
            highlightId: "h-fwd-22q22-1",
          },
        ],
      },
      {
        id: "t-pyth-ae",
        cue: {
          "zh-HK": "$\\angle ABC = \\angle ADE = 90^{\\circ}$：連公共斜邊 $AE$ 用兩次畢氏定理求 $DE$，再由相似列比例解 $CD$",
          en: "$\\angle ABC = \\angle ADE = 90^{\\circ}$: join shared hypotenuse $AE$ for double Pythagoras ($DE$), then AAA similarity for $CD$",
        },
        translation: {
          "zh-HK": "連接 $AE$ 作為兩個直角三角形的公共斜邊：先在 $\\triangle ABE$ 配已知邊 $660, 275$ 用畢氏定理求 $AE$，再在 $\\triangle ADE$ 配 $AD = 572$ 求 $DE$；最後用相似三角形 $\\triangle CDE \\sim \\triangle CBA$（AAA）的對應邊比 $\\frac{DE}{AB}$ 列出兩條比例式即可消元解出 $CD$！",
          en: "Joining shared hypotenuse $AE$, Pythagoras in $\\triangle ABE$ ($660, 275$) finds $AE$ and in $\\triangle ADE$ ($AD = 572$) finds $DE$; then $\\triangle CDE \\sim \\triangle CBA$ (AAA) uses ratio $DE/AB$ to solve for $CD$!",
        },
        figureAction: {
          "zh-HK": "預覽公共斜邊 $AE$，標亮直角 $\\triangle ABE$、$\\triangle ADE$ 與對應邊 $DE$",
          en: "Preview hypotenuse $AE$ and highlight right $\\triangle ABE$, $\\triangle ADE$, and side $DE$",
        },
        highlightId: "h-t-ae",
        reasonChips: [
          {
            id: "rc-22q22-t2",
            label: { "zh-HK": "畢氏定理＋相似三角形 (AAA)", en: "Pyth. theorem + AAA" },
            highlightId: "h-t-ae",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "22q22-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：用相似三角形 $\\triangle CDE \\sim \\triangle CBA$（AAA）列比例式解 $CD$",
          en: "Goal: use similar $\\triangle CDE \\sim \\triangle CBA$ (AAA) to solve for $CD$",
        },
        questionPrompt: {
          "zh-HK": "$\\angle EDC = \\angle ABC = 90^{\\circ}$ 且共角 $\\angle C$ 令 $\\triangle CDE \\sim \\triangle CBA$——只差哪條邊長就能算出相似比？",
          en: "Since $\\triangle CDE \\sim \\triangle CBA$ (AAA), which missing side gives the exact scale factor $DE / AB$?",
        },
        move: {
          "zh-HK": "只要算出 $DE$，就有相似比 $k = \\frac{DE}{660}$，把 $CD$ 和 $CE$ 互相代入一次消元就能解出 $CD$！",
          en: "Finding $DE$ gives scale factor $DE/660$, which links $CD$ and $CE$ linearly to solve $CD$!",
        },
        needsLabel: {
          "zh-HK": "連輔助線 $AE$，用兩次畢氏定理求 $DE$",
          en: "Join $AE$ and apply Pythagoras twice for $DE$",
        },
        reasoning: {
          from: { "zh-HK": "∠EDC = ∠ABC = 90°、共角 ∠C、已知 AB = 660 與待求 DE", en: "∠EDC = ∠ABC = 90°, common ∠C, given AB = 660 & needed DE" },
          theorem: { "zh-HK": "相似三角形 (AAA) + 相似△對應邊 (corr. sides, ~ △s)", en: "Similar triangles (AAA) + corr. sides, ~ △s" },
          to: { "zh-HK": "比例式聯立消元解出目標 CD", en: "Linear ratio system solving target CD" },
        },
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "E", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-22q22-3",
        reasonChips: [
          {
            id: "rc-22q22-l0",
            label: { "zh-HK": "相似三角形 (AAA) 對應邊", en: "AAA + corr. sides, ~ △s" },
            highlightId: "h-fwd-22q22-3",
          },
        ],
      },
      {
        id: "22q22-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：對角互補證 $\\angle ADE = 90^{\\circ}$，連 $AE$ 經兩次畢氏定理求 $DE$，接通相似比",
          en: "Reaches givens: cyclic quad gives $\\angle ADE = 90^{\\circ}$; join $AE$ for double Pythagoras ($DE$) to unlock similarity",
        },
        questionPrompt: {
          "zh-HK": "直角 $\\triangle ABE$（$660, 275$）和直角 $\\triangle ADE$（$AD = 572$）共用斜邊 $AE$，如何用兩次畢氏定理推出 $DE$ 並代入相似比例？",
          en: "Shared hypotenuse $AE$ links $\\triangle ABE$ ($660, 275$) and $\\triangle ADE$ ($AD = 572$)—how does double Pythagoras unlock $DE$ and $CD$?",
        },
        move: {
          "zh-HK": "先由圓內接四邊形對角得 $\\angle ADE = 90^{\\circ}$，再連 $AE$ 在 $\\triangle ABE$ 求斜邊 $AE$、在 $\\triangle ADE$ 求 $DE$，最後以相似比 $\\frac{DE}{AB}$ 代入 $\\triangle CDE \\sim \\triangle CBA$ 兩式消元解出 $CD$！",
          en: "Opposite angles of cyclic quad $ABED$ give $\\angle ADE = 90^{\\circ}$; double Pythagoras via $AE$ finds $AE$ then $DE$, and ratio $DE/AB$ in $\\triangle CDE \\sim \\triangle CBA$ solves $CD$!",
        },
        reasoning: {
          from: { "zh-HK": "圓內接四邊形 ABED (∠B = 90°)、已知邊 660, 275, 572 與輔助斜邊 AE", en: "Cyclic quad ABED (∠B = 90°), given sides 660, 275, 572 & hypotenuse AE" },
          theorem: { "zh-HK": "圓內接四邊形對角 (opp. ∠s, cyclic quad.) + 畢氏定理 (Pyth. theorem)", en: "Opp. ∠s of cyclic quad + Pythagoras' theorem" },
          to: { "zh-HK": "∠ADE = 90°，依序求得公共斜邊 AE 與邊長 DE", en: "∠ADE = 90°, sequentially yielding AE and side DE" },
        },
        highlightId: "h-fwd-22q22-2",
        reasonChips: [
          {
            id: "rc-22q22-l1",
            label: { "zh-HK": "圓內接四邊形對角＋畢氏定理", en: "cyclic quad + Pyth. theorem" },
            highlightId: "h-fwd-22q22-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由圓內接四邊形對角（及外角）得 $\\angle ADE = \\angle EDC = 90^{\\circ}$", en: "Cyclic quad $ABED$ gives $\\angle ADE = \\angle EDC = 90^{\\circ}$" },
        latex: "\\angle ADE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ} \\; (\\text{圓內接四邊形對角}),\\quad \\angle EDC = 90^{\\circ} \\; (\\text{圓內接四邊形外角})",
        explanation: {
          "zh-HK": "因 $ABED$ 是圓內接四邊形且 $\\angle ABC = 90^{\\circ}$，立得 $\\angle ADE = 90^{\\circ}$ 與 $\\angle EDC = 90^{\\circ}$。",
          en: "Since $ABED$ is cyclic and $\\angle ABC = 90^{\\circ}$, both $\\angle ADE$ and $\\angle EDC$ equal $90^{\\circ}$.",
        },
        highlightId: "h-fwd-22q22-1",
        reasonChips: [
          {
            id: "rc-22q22-f1",
            label: { "zh-HK": "圓內接四邊形對角 (90°)", en: "opp. ∠s, cyclic quad. (90°)" },
            highlightId: "h-fwd-22q22-1",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "E", arm2: "C", tone: "derived", rightAngle: true, radius: 14 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連輔助線 $AE$，兩次畢氏定理求 $AE = 715$ 與 $DE = 429\\,\\mathrm{cm}$", en: "Join $AE$: double Pythagoras gives $AE = 715$ and $DE = 429\\,\\mathrm{cm}$" },
        latex: [
          "AE = \\sqrt{660^{2} + 275^{2}} = 715\\,\\mathrm{cm} \\quad (\\text{畢氏定理})",
          "DE = \\sqrt{715^{2} - 572^{2}} = 429\\,\\mathrm{cm} \\quad (\\text{畢氏定理})",
        ],
        explanation: {
          "zh-HK": "連接公共斜邊 $AE$，在直角 $\\triangle ABE$ 與直角 $\\triangle ADE$ 連續兩次用畢氏定理，精確求得 $AE = 715$ 及 $DE = 429\\,\\mathrm{cm}$。",
          en: "Joining $AE$, Pythagoras in $\\triangle ABE$ and $\\triangle ADE$ gives $AE = 715$ and $DE = 429\\,\\mathrm{cm}$.",
        },
        highlightId: "h-fwd-22q22-2",
        reasonChips: [
          {
            id: "rc-22q22-f2",
            label: { "zh-HK": "畢氏定理 (AE = 715，DE = 429)", en: "Pyth. theorem (715 & 429)" },
            highlightId: "h-fwd-22q22-2",
            derivedOverlay: {
              segments: [
                { a: "A", b: "E", tone: "derived", strokeHidden: true, label: "715", labelOffset: [-6, -16] },
                { a: "D", b: "E", tone: "derived", strokeHidden: true, label: "429", labelOffset: [26, 6] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由相似 $\\triangle CDE \\sim \\triangle CBA$（$13:20$）解出 $CD = 728\\,\\mathrm{cm}$", en: "Similar $\\triangle CDE \\sim \\triangle CBA$ ($13:20$) solves $CD = 728\\,\\mathrm{cm}$" },
        latex: [
          "\\triangle CDE \\sim \\triangle CBA \\; (\\text{AAA}),\\quad \\dfrac{DE}{AB} = \\dfrac{429}{660} = \\dfrac{13}{20}",
          "CD = \\dfrac{13}{20}(275 + CE),\\; CE = \\dfrac{13}{20}(572 + CD) \\implies \\dfrac{231}{400}CD = \\dfrac{13}{20}(646.8) \\implies CD = 728\\,\\mathrm{cm} \\; (\\text{選 C})",
        ],
        explanation: {
          "zh-HK": "由相似三角形對應邊成比例（$13:20$）寫出 $CD$ 與 $CE$ 的兩條線性方程，代入消去 $CE$ 即解出 $CD = 728\\,\\mathrm{cm}$（選 C）。",
          en: "By corresponding sides of similar $\\triangle CDE \\sim \\triangle CBA$ ($13:20$), substituting $CE$ into $CD$ solves $CD = 728\\,\\mathrm{cm}$ (Option C).",
        },
        highlightId: "h-fwd-22q22-3",
        reasonChips: [
          {
            id: "rc-22q22-f3",
            label: { "zh-HK": "相似 (AAA) 對應邊 → CD = 728", en: "AAA corr. sides → 728 cm" },
            highlightId: "h-fwd-22q22-3",
            derivedOverlay: {
              segments: [
                { a: "C", b: "D", tone: "target", strokeHidden: true, label: "728 cm", labelOffset: [0, 18] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "在直角三角形內塞進圓內接四邊形 $ABED$，幾乎必定先抓對角 $90^{\\circ}$ 造出第二個直角三角形，再連斜邊 $AE$ 玩雙畢氏＋母子相似 $\\triangle CDE \\sim \\triangle CBA$！",
      en: "A cyclic quad inside a right triangle always creates a second $90^{\\circ}$ angle at $D$—join $AE$ for double Pythagoras followed by AAA similarity!",
    },
    commonTrap: {
      "zh-HK": "算出 $DE = 429$（選 A）、$AE = 715$（選 B）或 $CE = 845$（選 D）就急著選答案！四個選項全是題目中間量，務必看清題目問的是 $CD$！",
      en: "Every distractor is an intermediate length: A is $DE = 429$, B is $AE = 715$, and D is $CE = 845$—always verify you are answering $CD = 728$!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "$429\\,\\mathrm{cm}$ 是 $DE$ 的長度，不是 $CD$。", en: "$429$ is $DE$, not $CD$." },
        check: { "zh-HK": "代入相似比 $13:20$ 解得 $CD = 728\\,\\mathrm{cm}$。", en: "Solving with $13:20$ gives $CD = 728\\,\\mathrm{cm}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "$715\\,\\mathrm{cm}$ 是輔助斜邊 $AE$ 的長度，不是 $CD$。", en: "$715$ is $AE$, not $CD$." },
        check: { "zh-HK": "續算 $DE = 429$ 與相似比得 $CD = 728\\,\\mathrm{cm}$。", en: "Continue to $DE = 429$ and $CD = 728\\,\\mathrm{cm}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$728\\,\\mathrm{cm}$。", en: "Correct: $728\\,\\mathrm{cm}$." },
        check: { "zh-HK": "驗算：直角 $\\triangle CDE$ 中 $728^2 + 429^2 = 714025 = 845^2$，且 $AC = 572 + 728 = 1300$、$BC = 1120$，完全滿足 $660^2 + 1120^2 = 1300^2$！", en: "Check: $728^2 + 429^2 = 845^2$ and $660^2 + 1120^2 = 1300^2$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "$845\\,\\mathrm{cm}$ 是斜邊 $CE$ 的長度，不是底邊 $CD$。", en: "$845$ is $CE$, not $CD$." },
        check: { "zh-HK": "題目求 $CD = \\sqrt{845^2 - 429^2} = 728\\,\\mathrm{cm}$。", en: "$CD = 728\\,\\mathrm{cm}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：線段 $CD$", en: "Target: length $CD$" },
        segments: [{ a: "C", b: "D", tone: "target", dashed: true, label: "?", labelOffset: [0, 18] }],
      },
      "h-given-sides": {
        id: "h-given-sides",
        caption: { "zh-HK": "題幹直接資料：$\\angle B = 90^{\\circ}$、$AB = 660$、$AD = 572$、$BE = 275$", en: "Direct stem data: $90^{\\circ}, 660, 572, 275$" },
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "primary", rightAngle: true, radius: 14 }],
        segments: [
          { a: "A", b: "B", tone: "primary", label: "660", labelOffset: [-26, -8] },
          { a: "A", b: "D", tone: "primary", label: "572", labelOffset: [0, 18] },
          { a: "B", b: "E", tone: "primary", label: "275", labelOffset: [24, -14] },
        ],
      },
      "h-t-ae": {
        id: "h-t-ae",
        caption: { "zh-HK": "預覽斜邊 $AE$：兩次畢氏定理求 $AE = 715$ 與 $DE = 429$", en: "Preview $AE$: $AE = 715$ and $DE = 429$" },
        segments: [
          { a: "A", b: "E", tone: "derived", dashed: true, label: "715", labelOffset: [-6, -16] },
          { a: "D", b: "E", tone: "derived", label: "429", labelOffset: [26, 6] },
        ],
      },
      "h-fwd-22q22-1": {
        id: "h-fwd-22q22-1",
        caption: { "zh-HK": "圓內接四邊形 $ABED$：$\\angle ADE = \\angle EDC = 90^{\\circ}$", en: "Cyclic quad $ABED$: $\\angle ADE = \\angle EDC = 90^{\\circ}$" },
        polygons: [{ points: ["A", "B", "E", "D"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "E", arm2: "C", tone: "derived", rightAngle: true, radius: 14 },
        ],
      },
      "h-fwd-22q22-2": {
        id: "h-fwd-22q22-2",
        caption: { "zh-HK": "雙畢氏定理：$AE = 715\\,\\mathrm{cm}$、$DE = 429\\,\\mathrm{cm}$", en: "Double Pythagoras: $AE = 715$, $DE = 429$" },
        polygons: [
          { points: ["A", "B", "E"], tone: "secondary" },
          { points: ["A", "D", "E"], tone: "derived" },
        ],
        segments: [
          { a: "A", b: "E", tone: "derived", label: "715", labelOffset: [-6, -16] },
          { a: "D", b: "E", tone: "derived", label: "429", labelOffset: [26, 6] },
        ],
      },
      "h-fwd-22q22-3": {
        id: "h-fwd-22q22-3",
        caption: { "zh-HK": "相似 $\\triangle CDE \\sim \\triangle CBA$（$13:20$）$\\implies CD = 728\\,\\mathrm{cm}$", en: "$\\triangle CDE \\sim \\triangle CBA$ ($13:20$) $\\implies CD = 728\\,\\mathrm{cm}$" },
        polygons: [{ points: ["C", "D", "E"], tone: "secondary" }],
        segments: [
          { a: "C", b: "D", tone: "target", label: "728 cm", labelOffset: [0, 18] },
        ],
      },
    },
  },
  {
    id: "dse-2020-p2-q21",
    questionId: "dse-2020-p2-q21",
    wave: 8,
    topicIds: ["jr-25", "jr-23"],
    badge: {
      "zh-HK": "Wave 8 · 畢氏定理的逆定理（8-15-17）兩步秒殺長方形面積（Section A）",
      en: "Wave 8 · Converse of Pythagoras (8-15-17) Cracks Rectangle Area (Section A)",
    },
    title: {
      "zh-HK": "2020 P2 Q21 · 認出 $8$-$15$-$17$ 畢氏逆定理得 $\\angle BEC = 90^{\\circ}$，翻倍秒出 $120\\,\\mathrm{cm}^{2}$",
      en: "2020 P2 Q21 · $8$-$15$-$17$ Converse of Pythagoras $\\implies \\triangle BCE = 60 \\implies 120\\,\\mathrm{cm}^{2}$",
    },
    topicTag: {
      "zh-HK": "jr-25 / jr-23 畢氏定理逆定理與長方形 · 8-15-17 數組與等底同高翻倍",
      en: "jr-25 / jr-23 Converse of Pythagoras & Rectangle · 8-15-17 Triple",
    },
    summary: {
      "zh-HK":
        "這題千萬別設長方形高 $h$ 解聯立方程！一眼認出 $\\triangle BCE$ 的三邊 $8, 15, 17$ 滿足 $8^2 + 15^2 = 64 + 225 = 289 = 17^2$：第一步由畢氏定理的逆定理立證 $\\angle BEC = 90^{\\circ}$；第二步直接算出 $\\mathrm{Area}(\\triangle BCE) = \\frac{1}{2} \\times 8 \\times 15 = 60\\,\\mathrm{cm}^{2}$；第三步因為點 $E$ 落在對邊 $AD$ 上，長方形 $ABCD$ 與 $\\triangle BCE$ 同底 $BC$ 等高，所以長方形面積剛好是三角形的兩倍：$2 \\times 60 = 120\\,\\mathrm{cm}^{2}$！",
      en: "Skip solving for height $h$! Spot the $8$-$15$-$17$ triple in $\\triangle BCE$: $8^2 + 15^2 = 289 = 17^2$, so the converse of Pythagoras gives $\\angle BEC = 90^{\\circ}$ and $\\mathrm{Area}(\\triangle BCE) = \\frac{1}{2}(8)(15) = 60\\,\\mathrm{cm}^{2}$. Since $E$ lies on opposite side $AD$, rectangle $ABCD$ has the same base $BC$ and height, so $\\mathrm{Area}(ABCD) = 2 \\times 60 = 120\\,\\mathrm{cm}^{2}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是一個長方形。設 $E$ 為 $AD$ 上的一點", en: "$ABCD$ is a rectangle. Let $E$ be a point lying on $AD$" },
        translationId: "t-double-rect",
      },
      { text: { "zh-HK": "，使得 ", en: " such that " } },
      {
        text: { "zh-HK": "$BE = 8\\,\\mathrm{cm}$ 及 $CE = 15\\,\\mathrm{cm}$。若 $BC = 17\\,\\mathrm{cm}$", en: "$BE = 8\\,\\mathrm{cm}$ and $CE = 15\\,\\mathrm{cm}$. If $BC = 17\\,\\mathrm{cm}$" },
        translationId: "t-converse-81517",
      },
      { text: { "zh-HK": "，", en: ", " } },
      { text: { "zh-HK": "求長方形 $ABCD$ 的面積。", en: "find the area of the rectangle $ABCD$." }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q21-20-sides",
        kind: "ratio",
        kindLabel: { "zh-HK": "已知三邊", en: "Three given sides" },
        stemFact: { "zh-HK": "$BE = 8$，$CE = 15$，$BC = 17$", en: "$BE = 8$, $CE = 15$, $BC = 17$" },
        markNote: {
          "zh-HK": "在 $\\triangle BCE$ 三條邊標出 $8, 15, 17$",
          en: "Label sides $8, 15, 17$ of $\\triangle BCE$",
        },
        highlightId: "h-given-sides",
        persistentOverlay: {
          segments: [
            { a: "B", b: "E", tone: "primary", strokeHidden: true, label: "8", labelOffset: [-18, -4] },
            { a: "C", b: "E", tone: "primary", strokeHidden: true, label: "15", labelOffset: [16, -12] },
            { a: "B", b: "C", tone: "primary", strokeHidden: true, label: "17", labelOffset: [0, 18] },
          ],
        },
      },
      {
        id: "dm-q21-20-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target area" },
        stemFact: { "zh-HK": "求長方形 $ABCD$ 面積", en: "Find $\\mathrm{Area}(ABCD)$" },
        markNote: {
          "zh-HK": "在右側區域標上紅色「?」",
          en: "Mark target rectangle area '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, label: "?", labelOffset: [160, -68] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-converse-81517",
        cue: {
          "zh-HK": "三邊 $8, 15, 17$ 滿足 $BE^2 + CE^2 = BC^2 \\implies$ 畢氏定理的逆定理證得 $\\angle BEC = 90^{\\circ}$",
          en: "Sides $8, 15, 17$ satisfy $BE^2 + CE^2 = BC^2 \\implies$ converse of Pythagoras proves $\\angle BEC = 90^{\\circ}$",
        },
        translation: {
          "zh-HK": "一眼認出經典 $8$-$15$-$17$ 畢氏數組！由畢氏定理的逆定理立得 $\\angle BEC = 90^{\\circ}$，於是不用找長方形的高就能直接以兩條直角邊 $BE, CE$ 寫出 $\\mathrm{Area}(\\triangle BCE) = \\frac{1}{2} \\times BE \\times CE$！",
          en: "Spot the $8$-$15$-$17$ triple! The converse of Pythagoras proves $\\angle BEC = 90^{\\circ}$, so perpendicular legs $BE$ and $CE$ directly give $\\mathrm{Area}(\\triangle BCE) = \\frac{1}{2} \\cdot BE \\cdot CE$!",
        },
        figureAction: {
          "zh-HK": "在頂點 $E$ 標出直角符號，鎖定直角 $\\triangle BCE$",
          en: "Mark right angle at $E$ and highlight right $\\triangle BCE$",
        },
        highlightId: "h-fwd-20q21-1",
        reasonChips: [
          {
            id: "rc-20q21-t1",
            label: { "zh-HK": "畢氏定理的逆定理 (∠BEC = 90°)", en: "converse of Pyth. theorem" },
            highlightId: "h-fwd-20q21-1",
          },
        ],
      },
      {
        id: "t-double-rect",
        cue: {
          "zh-HK": "長方形對邊 $AD \\parallel BC$：$\\triangle BCE$ 與長方形同底等高，面積為一半",
          en: "Opposite sides $AD \\parallel BC$: $\\triangle BCE$ shares base and height with rectangle $ABCD$",
        },
        translation: {
          "zh-HK": "因為 $E$ 在長方形對邊 $AD$ 上，$\\triangle BCE$ 的底就是長方形的長 $BC$、高就是長方形的寬 $AB$！因此長方形面積正好是 $\\triangle BCE$ 的 $2$ 倍：$\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle BCE)$！",
          en: "Since $E$ lies on opposite side $AD$, $\\triangle BCE$ has base $BC$ and height $AB$, so $\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle BCE)$!",
        },
        figureAction: {
          "zh-HK": "標亮 $\\triangle BCE$ 與整個長方形 $ABCD$ 的兩倍面積關係",
          en: "Highlight the $2\\times$ area relation between $\\triangle BCE$ and rectangle $ABCD$",
        },
        highlightId: "h-fwd-20q21-3",
        reasonChips: [
          {
            id: "rc-20q21-t2",
            label: { "zh-HK": "長方形對邊等高翻倍", en: "prop. of rectangle (2× area)" },
            highlightId: "h-fwd-20q21-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "20q21-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把長方形面積寫成 $2 \\times \\mathrm{Area}(\\triangle BCE)$，免求寬度 $AB$",
          en: "Goal: rewrite $\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle BCE)$ without finding $AB$",
        },
        questionPrompt: {
          "zh-HK": "長方形面積是 $BC \\times AB$，而 $\\triangle BCE$ 面積是 $\\frac{1}{2} \\times BC \\times AB$——所以只要先求甚麼？",
          en: "Since $\\mathrm{Area}(ABCD) = BC \\cdot AB$ and $\\mathrm{Area}(\\triangle BCE) = \\frac{1}{2} BC \\cdot AB$, what is all we need?",
        },
        move: {
          "zh-HK": "只要先求 $\\mathrm{Area}(\\triangle BCE)$ 再乘以 $2$！完全不用去硬算長方形的寬度 $AB$！",
          en: "Just find $\\mathrm{Area}(\\triangle BCE)$ and double it—no need to compute the rectangle's width $AB$!",
        },
        needsLabel: {
          "zh-HK": "檢驗 $BE^2 + CE^2 = BC^2$ 證明直角 $\\angle BEC = 90^{\\circ}$",
          en: "Check $BE^2 + CE^2 = BC^2$ to prove $\\angle BEC = 90^{\\circ}$",
        },
        reasoning: {
          from: { "zh-HK": "點 E 在長方形對邊 AD 上，△BCE 與 ABCD 同底 BC 等高", en: "E lies on AD; △BCE shares base BC & height with rectangle ABCD" },
          theorem: { "zh-HK": "長方形對邊平行等高 (prop. of rectangle)", en: "Rectangle parallel sides & equal height (prop. of rectangle)" },
          to: { "zh-HK": "目標 Area(ABCD) = 2 × Area(△BCE)", en: "Target Area(ABCD) = 2 × Area(△BCE)" },
        },
        highlightId: "h-fwd-20q21-3",
        reasonChips: [
          {
            id: "rc-20q21-l0",
            label: { "zh-HK": "長方形對邊等高翻倍", en: "prop. of rectangle" },
            highlightId: "h-fwd-20q21-3",
          },
        ],
      },
      {
        id: "20q21-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：由 $BE = 8, CE = 15, BC = 17$ 用畢氏定理的逆定理證 $\\angle BEC = 90^{\\circ}$",
          en: "Reaches givens: $BE = 8, CE = 15, BC = 17$ prove $\\angle BEC = 90^{\\circ}$ via converse of Pythagoras",
        },
        questionPrompt: {
          "zh-HK": "檢查 $BE^2 + CE^2$ 是否等於 $BC^2$？證得 $\\angle BEC = 90^{\\circ}$ 後，如何由兩條直角邊推出整個長方形面積？",
          en: "Check whether $BE^2 + CE^2 = BC^2$—once $\\angle BEC = 90^{\\circ}$ is proved, how do the two legs give $\\mathrm{Area}(ABCD)$?",
        },
        move: {
          "zh-HK": "檢驗 $BE^2 + CE^2 = BC^2$，由畢氏定理的逆定理證得 $\\angle BEC = 90^{\\circ}$，於是 $\\mathrm{Area}(\\triangle BCE) = \\frac{1}{2} \\times BE \\times CE$，再乘以 $2$ 即得長方形面積！",
          en: "Verifying $BE^2 + CE^2 = BC^2$ proves $\\angle BEC = 90^{\\circ}$ (converse of Pythagoras), giving $\\mathrm{Area}(\\triangle BCE) = \\frac{1}{2} \\cdot BE \\cdot CE$, and doubling yields $\\mathrm{Area}(ABCD)$!",
        },
        reasoning: {
          from: { "zh-HK": "△BCE 已知三邊 BE = 8、CE = 15、BC = 17", en: "Given sides BE = 8, CE = 15 & BC = 17 of △BCE" },
          theorem: { "zh-HK": "畢氏定理的逆定理 (converse of Pyth. theorem)", en: "Converse of Pythagoras' theorem (converse of Pyth. theorem)" },
          to: { "zh-HK": "∠BEC = 90°，直接算出 Area(△BCE)", en: "∠BEC = 90°, directly giving Area(△BCE)" },
        },
        highlightId: "h-fwd-20q21-1",
        reasonChips: [
          {
            id: "rc-20q21-l1",
            label: { "zh-HK": "畢氏定理的逆定理 (90°)", en: "converse of Pyth. theorem" },
            highlightId: "h-fwd-20q21-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由畢氏定理的逆定理證明 $\\angle BEC = 90^{\\circ}$", en: "Converse of Pythagoras proves $\\angle BEC = 90^{\\circ}$" },
        latex: "BE^{2} + CE^{2} = 8^{2} + 15^{2} = 289 = 17^{2} = BC^{2} \\implies \\angle BEC = 90^{\\circ} \\quad (\\text{畢氏定理的逆定理})",
        explanation: {
          "zh-HK": "檢驗三邊平方和 $8^2 + 15^2 = 17^2$，由畢氏定理的逆定理證得 $\\triangle BCE$ 是直角三角形（$\\angle BEC = 90^{\\circ}$）。",
          en: "Since $8^2 + 15^2 = 17^2$, the converse of Pythagoras proves $\\angle BEC = 90^{\\circ}$.",
        },
        highlightId: "h-fwd-20q21-1",
        reasonChips: [
          {
            id: "rc-20q21-f1",
            label: { "zh-HK": "畢氏定理的逆定理 (∠BEC = 90°)", en: "converse of Pyth. theorem" },
            highlightId: "h-fwd-20q21-1",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "B", arm2: "C", tone: "derived", rightAngle: true, radius: 14 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "算出直角 $\\triangle BCE$ 面積 $= 60\\,\\mathrm{cm}^{2}$", en: "Compute $\\mathrm{Area}(\\triangle BCE) = 60\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(\\triangle BCE) = \\dfrac{1}{2} \\times BE \\times CE = \\dfrac{1}{2} \\times 8 \\times 15 = 60\\,\\mathrm{cm}^{2}",
        explanation: {
          "zh-HK": "以兩條互相垂直的直角邊 $BE = 8$ 與 $CE = 15$ 作為底和高，立即算出面積 $60\\,\\mathrm{cm}^{2}$。",
          en: "Using perpendicular legs $BE = 8$ and $CE = 15$, $\\mathrm{Area}(\\triangle BCE) = 60\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-20q21-2",
        reasonChips: [
          {
            id: "rc-20q21-f2",
            label: { "zh-HK": "Area(△BCE) = 60 cm²", en: "Area(△BCE) = 60 cm²" },
            highlightId: "h-fwd-20q21-2",
            derivedOverlay: {
              polygons: [
                { points: ["B", "C", "E"], tone: "derived", strokeHidden: true, label: "60" },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "同底等高翻倍得出長方形面積 $120\\,\\mathrm{cm}^{2}$", en: "Double for rectangle area $120\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle BCE) = 2 \\times 60 = 120\\,\\mathrm{cm}^{2} \\quad (\\text{長方形對邊，選 C})",
        explanation: {
          "zh-HK": "因 $E$ 在長方形對邊 $AD$ 上，長方形 $ABCD$ 與 $\\triangle BCE$ 同底 $BC$ 等高，面積為 $2 \\times 60 = 120\\,\\mathrm{cm}^{2}$（選 C）。",
          en: "Sharing base $BC$ and height with rectangle $ABCD$, $\\mathrm{Area}(ABCD) = 2 \\times 60 = 120\\,\\mathrm{cm}^{2}$ (Option C).",
        },
        highlightId: "h-fwd-20q21-3",
        reasonChips: [
          {
            id: "rc-20q21-f3",
            label: { "zh-HK": "長方形對邊翻倍 (120 cm²)", en: "prop. of rectangle (120 cm²)" },
            highlightId: "h-fwd-20q21-3",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, fillHidden: true, label: "120 cm²", labelOffset: [160, -68] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "DSE 非常喜歡把「畢氏定理的逆定理（$8$-$15$-$17$）」藏在長方形裡！一旦發現三角形三邊是畢氏數組，面積翻倍兩秒完題，完勝解方程。",
      en: "Whenever a triangle inside a rectangle has Pythagorean sides ($8$-$15$-$17$), converse of Pythagoras + doubling cracks the area in 2 seconds!",
    },
    commonTrap: {
      "zh-HK": "算出 $\\triangle BCE = 60\\,\\mathrm{cm}^{2}$ 就忘記乘以 $2$（誤選 A $60$），或錯拿 $17 \\times 8 = 136$（選 D）！",
      en: "Forgetting to double $60$ picks A ($60$), and multiplying $17 \\times 8$ picks D ($136$)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算出 $\\triangle BCE = 60$ 就停手，忘記翻倍成整個長方形。", en: "Stopped at $\\triangle BCE = 60$ without doubling." },
        check: { "zh-HK": "長方形面積 $= 2 \\times 60 = 120\\,\\mathrm{cm}^{2}$。", en: "$2 \\times 60 = 120\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤算 $\\frac{1}{2} \\times 17 \\times 8 = 68$。", en: "Computed $\\frac{1}{2}(17)(8) = 68$." },
        check: { "zh-HK": "直角在 $E$ 而不是 $B$，正確面積是 $8 \\times 15 = 120\\,\\mathrm{cm}^{2}$。", en: "Right angle is at $E$: $8 \\times 15 = 120\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$120\\,\\mathrm{cm}^{2}$。", en: "Correct: $120\\,\\mathrm{cm}^{2}$." },
        check: { "zh-HK": "驗算高 $h = \\frac{8 \\times 15}{17} = \\frac{120}{17}$，故面積 $= 17 \\times \\frac{120}{17} = 120\\,\\mathrm{cm}^{2}$！", en: "Check: $h = 120/17 \\implies 17h = 120\\,\\mathrm{cm}^{2}$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "把斜邊 $BE = 8$ 誤當長方形的寬，錯算 $17 \\times 8 = 136$。", en: "Treated $BE = 8$ as rectangle height ($136$)." },
        check: { "zh-HK": "$BE$ 是斜放的邊，正確面積為 $120\\,\\mathrm{cm}^{2}$。", en: "True area is $120\\,\\mathrm{cm}^{2}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：長方形 $ABCD$ 面積", en: "Target: $\\mathrm{Area}(ABCD)$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "target", label: "?", labelOffset: [160, -68] }],
      },
      "h-given-sides": {
        id: "h-given-sides",
        caption: { "zh-HK": "題幹直接資料：$BE = 8$、$CE = 15$、$BC = 17$", en: "Direct stem data: $8, 15, 17$" },
        segments: [
          { a: "B", b: "E", tone: "primary", label: "8", labelOffset: [-18, -4] },
          { a: "C", b: "E", tone: "primary", label: "15", labelOffset: [16, -12] },
          { a: "B", b: "C", tone: "primary", label: "17", labelOffset: [0, 18] },
        ],
      },
      "h-fwd-20q21-1": {
        id: "h-fwd-20q21-1",
        caption: { "zh-HK": "畢氏定理的逆定理：$8^2 + 15^2 = 17^2 \\implies \\angle BEC = 90^{\\circ}$", en: "Converse of Pythagoras: $\\angle BEC = 90^{\\circ}$" },
        polygons: [{ points: ["B", "C", "E"], tone: "secondary" }],
        angles: [{ vertex: "E", arm1: "B", arm2: "C", tone: "derived", rightAngle: true, radius: 14 }],
      },
      "h-fwd-20q21-2": {
        id: "h-fwd-20q21-2",
        caption: { "zh-HK": "$\\mathrm{Area}(\\triangle BCE) = \\frac{1}{2} \\times 8 \\times 15 = 60\\,\\mathrm{cm}^{2}$", en: "$\\mathrm{Area}(\\triangle BCE) = 60\\,\\mathrm{cm}^{2}$" },
        polygons: [{ points: ["B", "C", "E"], tone: "derived", label: "60" }],
      },
      "h-fwd-20q21-3": {
        id: "h-fwd-20q21-3",
        caption: { "zh-HK": "長方形 $ABCD = 2 \\times 60 = 120\\,\\mathrm{cm}^{2}$", en: "$\\mathrm{Area}(ABCD) = 120\\,\\mathrm{cm}^{2}$" },
        polygons: [
          { points: ["B", "C", "E"], tone: "secondary", label: "60" },
          { points: ["A", "B", "C", "D"], tone: "target", fillHidden: true, label: "120 cm²", labelOffset: [160, -68] },
        ],
      },
    },
  },
  {
    id: "dse-2014-p2-q21",
    questionId: "dse-2014-p2-q21",
    wave: 8,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 8 · 等弦與圓心等距 → 隱藏內心秒殺（Section A）",
      en: "Wave 8 · Equal Chords Equidistant from Centre → Hidden In-centre (Section A)",
    },
    title: {
      "zh-HK": "2014 P2 Q21 · $AB = CD = EF$ 揭露 $O$ 是內心：$a + b = 71^{\\circ} \\implies \\angle QOR = 109^{\\circ}$",
      en: "2014 P2 Q21 · $AB = CD = EF$ Makes $O$ the In-centre: $a + b = 71^{\\circ} \\implies 109^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 等弦與圓心等距、內心角平分線與三角形內角和",
      en: "cp-11 Basic Properties of Circles · Equal Chords Equidistant & In-centre",
    },
    summary: {
      "zh-HK":
        "這題是 DSE 圓形概念題天花板，完全不需加輔助線！關鍵一步翻譯「$AB = CD = EF$」：同圓內等弦與圓心等距，代表圓心 $O$ 到 $\\triangle PQR$ 三條邊 $PQ, QR, RP$ 的垂直距離完全相等——所以 $O$ 就是 $\\triangle PQR$ 的內心！因此 $OQ$ 和 $OR$ 分別平分 $\\angle PQR$ 與 $\\angle PRQ$（設半角為 $a$ 與 $b$）。在 $\\triangle PQR$ 內角和得 $2a + 2b = 180^{\\circ} - 38^{\\circ} = 142^{\\circ} \\implies a + b = 71^{\\circ}$，最後在 $\\triangle OQR$ 內角和立得 $\\angle QOR = 180^{\\circ} - 71^{\\circ} = 109^{\\circ}$！",
      en: "A conceptual HKDSE classic with zero auxiliary lines! Equal chords $AB = CD = EF$ are equidistant from centre $O$, meaning $O$ is equidistant from all three sides of $\\triangle PQR$—so $O$ is the in-centre of $\\triangle PQR$! Thus $OQ$ and $OR$ bisect $\\angle Q$ and $\\angle R$ (halves $a, b$). Angle sum of $\\triangle PQR$ gives $2(a + b) = 142^{\\circ} \\implies a + b = 71^{\\circ}$, and in $\\triangle OQR$, $\\angle QOR = 180^{\\circ} - 71^{\\circ} = 109^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "在圖中，$O$ 為圓 $ABCDEF$ 的圓心。$\\triangle PQR$ 與該圓相交於 $A$、$B$、$C$、$D$、$E$ 及 $F$。若 ", en: "In the figure, $O$ is the centre of the circle $ABCDEF$. $\\triangle PQR$ intersects the circle at $A$, $B$, $C$, $D$, $E$ and $F$. If " } },
      {
        text: { "zh-HK": "$\\angle QPR = 38^{\\circ}$", en: "$\\angle QPR = 38^{\\circ}$" },
        translationId: "t-sum-ab",
      },
      { text: { "zh-HK": " 且 ", en: " and " } },
      {
        text: { "zh-HK": "$AB = CD = EF$", en: "$AB = CD = EF$" },
        translationId: "t-eq-chords-incentre",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle QOR =$", en: "$\\angle QOR =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q21-14-qpr",
        kind: "angle",
        kindLabel: { "zh-HK": "已知頂角", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle QPR = 38^{\\circ}$", en: "$\\angle QPR = 38^{\\circ}$" },
        markNote: {
          "zh-HK": "在頂端頂點 $P$ 標出 $\\angle QPR = 38^{\\circ}$",
          en: "Mark $\\angle QPR = 38^{\\circ}$ at vertex $P$",
        },
        highlightId: "h-given-qpr",
        persistentOverlay: {
          angles: [
            { vertex: "P", arm1: "R", arm2: "Q", tone: "primary", label: "38°", radius: 34 },
          ],
        },
      },
      {
        id: "dm-q21-14-chords",
        kind: "equal",
        kindLabel: { "zh-HK": "三條等弦", en: "Three equal chords" },
        stemFact: { "zh-HK": "$AB = CD = EF$", en: "$AB = CD = EF$" },
        markNote: {
          "zh-HK": "在三條等長弦 $AB, CD, EF$ 上標上藍色單等號",
          en: "Mark equal ticks on chords $AB, CD, EF$",
        },
        highlightId: "h-given-chords",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "C", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "E", b: "F", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q21-14-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle QOR$", en: "Find $\\angle QOR$" },
        markNote: {
          "zh-HK": "在圓心 $O$ 下方標上紅色「?」",
          en: "Mark target $\\angle QOR$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "O", arm1: "R", arm2: "Q", tone: "target", label: "?", radius: 26 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-eq-chords-incentre",
        cue: {
          "zh-HK": "等弦 $AB = CD = EF \\implies$ 等弦與圓心等距 $\\implies O$ 是 $\\triangle PQR$ 的內心",
          en: "Equal chords $AB = CD = EF \\implies$ equidistant from $O \\implies O$ is the in-centre",
        },
        translation: {
          "zh-HK": "同圓內等弦與圓心等距！這意味著圓心 $O$ 到三條邊 $PQ, QR, RP$ 的垂直距離完全相等，所以 $O$ 正是 $\\triangle PQR$ 的內心，$OQ, OR$ 均是角平分線！",
          en: "Equal chords are equidistant from centre $O$, so $O$ is equidistant from all three sides of $\\triangle PQR$—making $O$ the in-centre, with $OQ, OR$ as angle bisectors!",
        },
        figureAction: {
          "zh-HK": "在底角處標出平分後的半角 $a$ 與 $b$",
          en: "Label bisected half-angles $a$ and $b$ at $Q$ and $R$",
        },
        highlightId: "h-fwd-14q21-1",
        reasonChips: [
          {
            id: "rc-14q21-t1",
            label: { "zh-HK": "等弦與圓心等距＋角平分線", en: "equal chords equidistant + bisector" },
            highlightId: "h-fwd-14q21-1",
          },
        ],
      },
      {
        id: "t-sum-ab",
        cue: {
          "zh-HK": "已知頂角 $\\angle QPR = 38^{\\circ}$：大三角形 $\\triangle PQR$ 整體求 $a + b$，再代入 $\\triangle OQR$",
          en: "Given $\\angle QPR = 38^{\\circ}$: use $\\triangle PQR$ for the sum $a + b$, then substitute into $\\triangle OQR$",
        },
        translation: {
          "zh-HK": "不必分別求 $a$ 和 $b$，整體代入就夠！大三角形 $\\triangle PQR$ 內角和給出 $2(a + b) = 180^{\\circ} - \\angle QPR$，除以 $2$ 得出 $a + b$，立即代入 $\\triangle OQR$ 內角和即可求出 $\\angle QOR = 180^{\\circ} - (a + b)$！",
          en: "No need to find $a$ and $b$ individually: angle sum of $\\triangle PQR$ gives $2(a + b) = 180^{\\circ} - \\angle QPR$, halving gives $a + b$, and $\\triangle OQR$ yields $\\angle QOR = 180^{\\circ} - (a + b)$!",
        },
        figureAction: {
          "zh-HK": "標亮 $\\triangle PQR$ 與 $\\triangle OQR$，建立整體和 $a + b$ 與 $\\angle QOR$ 的關係",
          en: "Highlight $\\triangle PQR$ and $\\triangle OQR$ to link the sum $a + b$ to $\\angle QOR$",
        },
        highlightId: "h-fwd-14q21-3",
        reasonChips: [
          {
            id: "rc-14q21-t2",
            label: { "zh-HK": "三角形內角和 (整體求 a + b)", en: "∠ sum of △ (sum a + b)" },
            highlightId: "h-fwd-14q21-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "14q21-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：在 $\\triangle OQR$ 中由內角和寫出 $\\angle QOR = 180^{\\circ} - (\\angle OQR + \\angle ORQ)$",
          en: "Goal: in $\\triangle OQR$, write $\\angle QOR = 180^{\\circ} - (\\angle OQR + \\angle ORQ)$",
        },
        questionPrompt: {
          "zh-HK": "只要算出哪兩隻角的「總和」，就能在 $\\triangle OQR$ 裡用 $180^{\\circ}$ 一減得 $\\angle QOR$？",
          en: "Which angle sum inside $\\triangle OQR$ immediately determines $\\angle QOR$?",
        },
        move: {
          "zh-HK": "只需要 $\\angle OQR + \\angle ORQ$（即 $a + b$）的整體和！不需要單獨知道 $a$ 或 $b$！",
          en: "We only need the sum $a + b = \\angle OQR + \\angle ORQ$—never $a$ or $b$ separately!",
        },
        needsLabel: {
          "zh-HK": "用等弦 $AB = CD = EF$ 證明 $OQ, OR$ 是角平分線",
          en: "Show $OQ, OR$ bisect $\\angle Q, \\angle R$ via $AB = CD = EF$",
        },
        reasoning: {
          from: { "zh-HK": "△OQR 內兩隻底角之和 ∠OQR + ∠ORQ (= a + b)", en: "Sum of base angles ∠OQR + ∠ORQ (= a + b) in △OQR" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △)", en: "Angle sum of △OQR (∠ sum of △)" },
          to: { "zh-HK": "目標角 ∠QOR = 180° − (a + b)", en: "Target angle ∠QOR = 180° − (a + b)" },
        },
        highlightId: "h-fwd-14q21-3",
        reasonChips: [
          {
            id: "rc-14q21-l0",
            label: { "zh-HK": "△OQR 內角和", en: "∠ sum of △OQR" },
            highlightId: "h-fwd-14q21-3",
          },
        ],
      },
      {
        id: "14q21-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：等弦與圓心等距 $\\implies O$ 為內心，$\\triangle PQR$ 內角和整體決定 $a + b$",
          en: "Reaches givens: equal chords equidistant $\\implies O$ is in-centre; $\\triangle PQR$ fixes the sum $a + b$",
        },
        questionPrompt: {
          "zh-HK": "三條弦 $AB = CD = EF$ 相等，推導出圓心 $O$ 到三邊距離怎樣？所以 $O$ 是 $\\triangle PQR$ 的甚麼心？",
          en: "Since $AB = CD = EF$, what does equal distance from $O$ tell us about $O$ in $\\triangle PQR$?",
        },
        move: {
          "zh-HK": "等弦與圓心等距 $\\implies O$ 是 $\\triangle PQR$ 內心（$OQ, OR$ 平分兩底角）！於是在 $\\triangle PQR$ 由 $38^{\\circ} + 2a + 2b = 180^{\\circ}$ 整體求出 $a + b$，代入 $\\triangle OQR$ 內角和即解出 $\\angle QOR$！",
          en: "Equal chords equidistant from centre $\\implies O$ is the in-centre ($OQ, OR$ bisect $\\angle Q, \\angle R$); $38^{\\circ} + 2a + 2b = 180^{\\circ}$ fixes $a + b$, and $\\triangle OQR$ yields $\\angle QOR$!",
        },
        reasoning: {
          from: { "zh-HK": "三條等弦 AB = CD = EF 與已知頂角 ∠QPR = 38°", en: "Three equal chords AB = CD = EF & given ∠QPR = 38°" },
          theorem: { "zh-HK": "等弦與圓心等距 (equal chords, equidistant from centre) + △內角和", en: "Equal chords equidistant from centre + ∠ sum of △PQR" },
          to: { "zh-HK": "O 為內心 (角平分線)，整體決定 a + b", en: "O is in-centre (angle bisectors), fixing a + b" },
        },
        highlightId: "h-fwd-14q21-1",
        reasonChips: [
          {
            id: "rc-14q21-l1",
            label: { "zh-HK": "等弦與圓心等距 → 內心角平分線", en: "equal chords equidistant → bisectors" },
            highlightId: "h-fwd-14q21-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由等弦與圓心等距證得 $O$ 是 $\\triangle PQR$ 內心，$OQ, OR$ 為角平分線", en: "Equal chords equidistant from centre $\\implies O$ is in-centre ($OQ, OR$ bisect $\\angle Q, \\angle R$)" },
        latex: [
          "AB = CD = EF \\implies O\\text{ 至 } PQ, QR, RP\\text{ 等距} \\quad (\\text{等弦與圓心等距})",
          "\\therefore O\\text{ 為 }\\triangle PQR\\text{ 的內心，設 } \\angle OQP = \\angle OQR = a,\\; \\angle ORP = \\angle ORQ = b \\quad (\\text{角平分線})",
        ],
        explanation: {
          "zh-HK": "因 $AB = CD = EF$，由等弦與圓心等距知 $O$ 到三邊等距，故 $O$ 為內心，$OQ$ 與 $OR$ 分別平分 $\\angle PQR$ 及 $\\angle PRQ$，即 $\\angle OQP = \\angle OQR = a$、$\\angle ORP = \\angle ORQ = b$。",
          en: "Equal chords $AB = CD = EF$ are equidistant from $O$, so $O$ is the in-centre of $\\triangle PQR$: $OQ$ and $OR$ bisect $\\angle Q$ and $\\angle R$, giving $\\angle OQP = \\angle OQR = a$ and $\\angle ORP = \\angle ORQ = b$.",
        },
        highlightId: "h-fwd-14q21-1",
        calloutOffset: [5, -170],
        reasonChips: [
          {
            id: "rc-14q21-f1",
            label: { "zh-HK": "等弦與圓心等距＋角平分線", en: "equal chords equidistant + bisector" },
            highlightId: "h-fwd-14q21-1",
            derivedOverlay: {
              angles: [
                { vertex: "Q", arm1: "P", arm2: "O", tone: "derived", label: "a", radius: 64 },
                { vertex: "Q", arm1: "O", arm2: "R", tone: "derived", label: "a", radius: 64 },
                { vertex: "R", arm1: "P", arm2: "O", tone: "derived", label: "b", radius: 44, doubleArc: true },
                { vertex: "R", arm1: "O", arm2: "Q", tone: "derived", label: "b", radius: 54, doubleArc: true },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在 $\\triangle PQR$ 內角和整體求出 $a + b = 71^{\\circ}$", en: "Angle sum of $\\triangle PQR$ yields $a + b = 71^{\\circ}$" },
        latex: "38^{\\circ} + 2a + 2b = 180^{\\circ} \\; (\\triangle\\text{內角和}) \\implies 2(a + b) = 142^{\\circ} \\implies a + b = 71^{\\circ}",
        explanation: {
          "zh-HK": "在 $\\triangle PQR$ 用三角形內角和，不必分開求 $a$ 與 $b$，直接除以 $2$ 得 $a + b = 71^{\\circ}$。",
          en: "By angle sum of $\\triangle PQR$, $2(a + b) = 142^{\\circ} \\implies a + b = 71^{\\circ}$.",
        },
        highlightId: "h-fwd-14q21-2",
        reasonChips: [
          {
            id: "rc-14q21-f2",
            label: { "zh-HK": "△PQR 內角和 (a + b = 71°)", en: "∠ sum of △PQR (a + b = 71°)" },
            highlightId: "h-fwd-14q21-2",
            derivedOverlay: {
              segments: [
                { a: "Q", b: "R", tone: "derived", strokeHidden: true, label: "a + b = 71°", labelOffset: [0, 18] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在 $\\triangle OQR$ 內角和算出 $\\angle QOR = 109^{\\circ}$", en: "Angle sum of $\\triangle OQR$ gives $\\angle QOR = 109^{\\circ}$" },
        latex: "\\angle QOR = 180^{\\circ} - (a + b) = 180^{\\circ} - 71^{\\circ} = 109^{\\circ} \\quad (\\triangle\\text{內角和，選 A})",
        explanation: {
          "zh-HK": "把 $a + b = 71^{\\circ}$ 代入 $\\triangle OQR$ 內角和，直接得出 $\\angle QOR = 109^{\\circ}$（選 A）。",
          en: "Substituting $a + b = 71^{\\circ}$ into $\\triangle OQR$ gives $\\angle QOR = 109^{\\circ}$ (Option A).",
        },
        highlightId: "h-fwd-14q21-3",
        reasonChips: [
          {
            id: "rc-14q21-f3",
            label: { "zh-HK": "△OQR 內角和 (109°)", en: "∠ sum of △OQR (109°)" },
            highlightId: "h-fwd-14q21-3",
            derivedOverlay: {
              angles: [
                { vertex: "O", arm1: "R", arm2: "Q", tone: "target", label: "109°", radius: 26 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "看到「圓截三角形三邊出三條等弦」，立刻反射 $O$ 是內心！而且凡是內心都有速算公式 $\\angle QOR = 90^{\\circ} + \\frac{1}{2}\\angle P = 90^{\\circ} + 19^{\\circ} = 109^{\\circ}$！",
      en: "Three equal chords cut on a triangle's sides always mean $O$ is the in-centre, giving the classic instant formula $\\angle QOR = 90^{\\circ} + \\frac{1}{2}\\angle P = 109^{\\circ}$!",
    },
    commonTrap: {
      "zh-HK": "錯把 $O$ 當成「圓心角兩倍於圓周角」或外心，誤算 $180^{\\circ} - 38^{\\circ} = 142^{\\circ}$（選 D）！注意 $P, Q, R$ 都不在圓上！",
      en: "Computing $180^{\\circ} - 38^{\\circ} = 142^{\\circ}$ (Option D) forgets $P, Q, R$ are outside the circle; $O$ is the in-centre!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "正確答案：$109^{\\circ}$。", en: "Correct: $109^{\\circ}$." },
        check: { "zh-HK": "驗算內心公式：$90^{\\circ} + 38^{\\circ} \\div 2 = 109^{\\circ}$！", en: "Check: $90^{\\circ} + 38^{\\circ}/2 = 109^{\\circ}$!" },
      },
      {
        choice: "B",
        why: { "zh-HK": "計算失誤得 $117^{\\circ}$。", en: "Arithmetic slip ($117^{\\circ}$)." },
        check: { "zh-HK": "$180^{\\circ} - 71^{\\circ} = 109^{\\circ}$。", en: "$180^{\\circ} - 71^{\\circ} = 109^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "算錯 $180^{\\circ} - 57^{\\circ} = 123^{\\circ}$。", en: "Miscalculated half-sum ($123^{\\circ}$)." },
        check: { "zh-HK": "$a + b = 71^{\\circ}$，故 $\\angle QOR = 109^{\\circ}$。", en: "$a + b = 71^{\\circ} \\implies 109^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤用 $180^{\\circ} - 38^{\\circ} = 142^{\\circ}$（忘了除以 $2$，那是 $2a + 2b$）。", en: "Forgot to halve $142^{\\circ}$ ($2a + 2b$)." },
        check: { "zh-HK": "要減的是 $a + b = 71^{\\circ}$，故 $180^{\\circ} - 71^{\\circ} = 109^{\\circ}$。", en: "$180^{\\circ} - 71^{\\circ} = 109^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle QOR$", en: "Target: $\\angle QOR$" },
        angles: [{ vertex: "O", arm1: "R", arm2: "Q", tone: "target", label: "?", radius: 26 }],
      },
      "h-given-qpr": {
        id: "h-given-qpr",
        caption: { "zh-HK": "題幹直接資料：$\\angle QPR = 38^{\\circ}$", en: "Direct stem data: $\\angle QPR = 38^{\\circ}$" },
        angles: [{ vertex: "P", arm1: "R", arm2: "Q", tone: "primary", label: "38°", radius: 34 }],
      },
      "h-given-chords": {
        id: "h-given-chords",
        caption: { "zh-HK": "題幹直接資料：三條等弦 $AB = CD = EF$", en: "Direct stem data: $AB = CD = EF$" },
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
          { a: "E", b: "F", tone: "primary", tickCount: 1 },
        ],
      },
      "h-fwd-14q21-1": {
        id: "h-fwd-14q21-1",
        caption: { "zh-HK": "等弦與圓心等距 $\\implies O$ 為內心，角平分線得 $\\angle OQP = \\angle OQR = a$、$\\angle ORP = \\angle ORQ = b$", en: "In-centre $O$: angle bisectors give $\\angle OQP = \\angle OQR = a$ and $\\angle ORP = \\angle ORQ = b$" },
        angles: [
          { vertex: "Q", arm1: "P", arm2: "O", tone: "derived", label: "a", radius: 64 },
          { vertex: "Q", arm1: "O", arm2: "R", tone: "derived", label: "a", radius: 64 },
          { vertex: "R", arm1: "P", arm2: "O", tone: "derived", label: "b", radius: 44, doubleArc: true },
          { vertex: "R", arm1: "O", arm2: "Q", tone: "derived", label: "b", radius: 54, doubleArc: true },
        ],
      },
      "h-fwd-14q21-2": {
        id: "h-fwd-14q21-2",
        caption: { "zh-HK": "$\\triangle PQR$ 內角和：$2(a + b) = 142^{\\circ} \\implies a + b = 71^{\\circ}$", en: "$\\angle$ sum of $\\triangle PQR$: $a + b = 71^{\\circ}$" },
        polygons: [{ points: ["P", "Q", "R"], tone: "secondary" }],
        segments: [
          { a: "Q", b: "R", tone: "derived", label: "a + b = 71°", labelOffset: [0, 18] },
        ],
      },
      "h-fwd-14q21-3": {
        id: "h-fwd-14q21-3",
        caption: { "zh-HK": "$\\triangle OQR$ 內角和：$\\angle QOR = 180^{\\circ} - 71^{\\circ} = 109^{\\circ}$", en: "$\\angle$ sum of $\\triangle OQR$: $\\angle QOR = 109^{\\circ}$" },
        polygons: [{ points: ["O", "Q", "R"], tone: "secondary" }],
        angles: [
          { vertex: "O", arm1: "R", arm2: "Q", tone: "target", label: "109°", radius: 26 },
        ],
      },
    },
  },
];
