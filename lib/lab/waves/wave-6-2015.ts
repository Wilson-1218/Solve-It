import type { LabPrototype } from "../types.ts";

export const WAVE_6_2015: LabPrototype[] = [
  {
    id: "dse-2015-p2-q40",
    questionId: "dse-2015-p2-q40",
    wave: 6,
    topicIds: ["cp-11", "jr-25"],
    badge: {
      "zh-HK": "Wave 6 · 雙切線、直徑直角與相似求半徑（Section B）",
      en: "Wave 6 · Double Tangents, Diameter & Similar Right △s (Section B)",
    },
    title: {
      "zh-HK": "2015 P2 Q40 · 切線垂直得 $6\\text{-}8\\text{-}10$ 算 $CE = 4$，連 $OC$ 相似得 $r = 3 \\implies BD = 6$",
      en: "2015 P2 Q40 · Right $\\triangle ABE$ ($6\\text{-}8\\text{-}10$) & $CE = 4$, Join $OC$ Similar → $r = 3 \\implies BD = 6\\text{ cm}$",
    },
    topicTag: {
      "zh-HK": "cp-11 / jr-25 圓與切線 · 切線性質、切線垂直於半徑與相似三角形",
      en: "cp-11 / jr-25 Circles & Tangents · Tangent Properties, Tangent ⊥ Radius & Similarity",
    },
    summary: {
      "zh-HK":
        "這題把圓切線性質與畢氏定理、AAA 相似完美結合！先由切線垂直於半徑得 $\\angle ABE = 90^{\\circ}$，在直角 $\\triangle ABE$ 用畢氏定理算出 $BE = \\sqrt{10^2 - 6^2} = 8\\text{ cm}$；再由切線性質得 $AC = AB = 6\\text{ cm}$，故 $CE = 10 - 6 = 4\\text{ cm}$。連輔助半徑 $OC$（設半徑為 $r$），由切線垂直於半徑得 $\\angle OCE = 90^{\\circ}$，立即鎖定母子相似 $\\triangle OCE \\sim \\triangle ABE$（AAA）：$\\frac{r}{6} = \\frac{4}{8} \\implies r = 3\\text{ cm}$，故直徑 $BD = 2r = 6\\text{ cm}$！",
      en: "Tangent $AB \\perp$ diameter $BD$ gives $\\angle ABE = 90^{\\circ}$, so Pythagoras yields $BE = \\sqrt{10^2 - 6^2} = 8\\text{ cm}$. Tangent properties give $AC = AB = 6\\text{ cm}$, leaving $CE = 10 - 6 = 4\\text{ cm}$. Join radius $OC = r$; since $\\angle OCE = 90^{\\circ}$, $\\triangle OCE \\sim \\triangle ABE$ (AAA) gives $\\frac{r}{6} = \\frac{4}{8} \\implies r = 3\\text{ cm}$ and diameter $BD = 6\\text{ cm}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AB$ 及 $AC$ 分別是該圓在 $B$ 及 $C$ 的切線", en: "$AB$ and $AC$ are the tangents to the circle at $B$ and $C$ respectively" },
        translationId: "t-tan-ac6",
      },
      { text: { "zh-HK": "。", en: ". " } },
      {
        text: { "zh-HK": "$BD$ 是該圓的直徑", en: "$BD$ is a diameter of the circle" },
        translationId: "t-diam-abe",
      },
      { text: { "zh-HK": "。$AC$ 的延長線與 $BD$ 的延長線相交於點 $E$。若 ", en: ". $AC$ produced and $BD$ produced meet at the point $E$. If " } },
      {
        text: { "zh-HK": "$AB = 6\\,\\mathrm{cm}$ 及 $AE = 10\\,\\mathrm{cm}$", en: "$AB = 6\\,\\mathrm{cm}$ and $AE = 10\\,\\mathrm{cm}$" },
        translationId: "t-sim-oce",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$BD =$", en: "$BD =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q40-15-len",
        kind: "ratio",
        kindLabel: { "zh-HK": "已知長度", en: "Given lengths" },
        stemFact: { "zh-HK": "$AB = 6\\text{ cm}$，$AE = 10\\text{ cm}$", en: "$AB = 6\\text{ cm}$, $AE = 10\\text{ cm}$" },
        markNote: {
          "zh-HK": "在切線 $AB$ 標 $6$，在斜邊 $AE$ 上方標 $10$",
          en: "Label $6$ on $AB$ and $10$ along $AE$",
        },
        highlightId: "h-given-len",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", strokeHidden: true, label: "6", labelOffset: [16, 0] },
            { a: "A", b: "E", tone: "primary", strokeHidden: true, label: "AE = 10", labelOffset: [-42, -46] },
          ],
        },
      },
      {
        id: "dm-q40-15-tan",
        kind: "equal",
        kindLabel: { "zh-HK": "雙切線等長", en: "Equal tangents" },
        stemFact: { "zh-HK": "$AC = AB$（切線性質）", en: "$AC = AB$ (tangent properties)" },
        markNote: {
          "zh-HK": "在兩條切線 $AB$ 與 $AC$ 加上單等號記號",
          en: "Place single ticks on equal tangents $AB$ and $AC$",
        },
        highlightId: "h-given-tan",
        persistentOverlay: {
          segments: [
            { a: "A", b: "B", tone: "primary", tickCount: 1, strokeHidden: true, tickPos: 0.72 },
            { a: "A", b: "C", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q40-15-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求直徑", en: "Target diameter" },
        stemFact: { "zh-HK": "求直徑 $BD$", en: "Find diameter $BD$" },
        markNote: {
          "zh-HK": "在水平直徑 $BD$ 下方標上紅色「?」",
          en: "Mark target diameter $BD$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          segments: [
            { a: "B", b: "D", tone: "target", dashed: true, label: "?", labelOffset: [0, 20] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-diam-abe",
        cue: {
          "zh-HK": "切線 $AB$ 遇上直徑 $BD \\implies \\angle ABE = 90^{\\circ}$，鎖定直角 $\\triangle ABE$",
          en: "Tangent $AB \\perp$ diameter $BD \\implies \\angle ABE = 90^{\\circ}$ inside right $\\triangle ABE$",
        },
        translation: {
          "zh-HK": "切線垂直於半徑得 $\\angle ABE = 90^{\\circ}$！直角 $\\triangle ABE$ 已知股 $AB = 6\\text{ cm}$ 與斜邊 $AE = 10\\text{ cm}$，由畢氏定理即可求得整條底邊 $BE$！",
          en: "Tangent $\\perp$ radius gives $\\angle ABE = 90^{\\circ}$; with $AB = 6\\text{ cm}$ and hypotenuse $AE = 10\\text{ cm}$, Pythagoras determines base $BE$!",
        },
        figureAction: {
          "zh-HK": "在 $B$ 標直角 $90^{\\circ}$，鎖定直角 $\\triangle ABE$ 求底邊 $BE$",
          en: "Mark $90^{\\circ}$ at $B$ and target base $BE$ in right $\\triangle ABE$",
        },
        highlightId: "h-fwd-15q40-1",
        reasonChips: [
          {
            id: "rc-15q40-t1",
            label: { "zh-HK": "切線垂直半徑＋畢氏定理 (求 BE)", en: "tangent ⊥ radius + Pyth. (find BE)" },
            highlightId: "h-fwd-15q40-1",
          },
        ],
      },
      {
        id: "t-tan-ac6",
        cue: {
          "zh-HK": "圓外一點切線等長：$AC = AB = 6\\text{ cm}$，進而扣出 $CE$",
          en: "Equal tangents from $A$: $AC = AB = 6\\text{ cm}$, yielding $CE = AE - AC$",
        },
        translation: {
          "zh-HK": "由切線性質知 $AC = AB = 6\\text{ cm}$！配合整條斜邊 $AE = 10\\text{ cm}$，沿直線相減即可得出剩餘段 $CE = AE - AC$！",
          en: "By tangent properties, $AC = AB = 6\\text{ cm}$; subtracting along $AE = 10\\text{ cm}$ immediately determines $CE = AE - AC$!",
        },
        figureAction: {
          "zh-HK": "在 $AC$ 標等長於 $AB$，以 $CE = AE - AC$ 鎖定 $CE$",
          en: "Mark $AC = AB$ and express $CE = AE - AC$",
        },
        highlightId: "h-fwd-15q40-2",
        reasonChips: [
          {
            id: "rc-15q40-t2",
            label: { "zh-HK": "切線性質 (AC = AB → 求 CE)", en: "tangent prop. (AC = AB → find CE)" },
            highlightId: "h-fwd-15q40-2",
          },
        ],
      },
      {
        id: "t-sim-oce",
        cue: {
          "zh-HK": "連半徑 $OC$ 得直角 $\\angle OCE = 90^{\\circ}$，相似 $\\triangle OCE \\sim \\triangle ABE$ 求半徑 $r$",
          en: "Join radius $OC$: $\\angle OCE = 90^{\\circ}$ gives $\\triangle OCE \\sim \\triangle ABE$ to find $r$",
        },
        translation: {
          "zh-HK": "連輔助半徑 $OC = r$！由切線垂直於半徑得 $\\angle OCE = 90^{\\circ}$，與大三角形共用尖角 $\\angle E$，馬上得 $\\triangle OCE \\sim \\triangle ABE$（AAA）！由對應邊比例 $\\frac{OC}{AB} = \\frac{CE}{BE}$ 即可解出半徑 $r$，再乘以 $2$ 得直徑 $BD$！",
          en: "Join radius $OC = r$. Since $\\angle OCE = \\angle ABE = 90^{\\circ}$ and $\\angle E$ is common, $\\triangle OCE \\sim \\triangle ABE$ (AAA) gives $\\frac{OC}{AB} = \\frac{CE}{BE}$ to solve for $r$, then double for diameter $BD$!",
        },
        figureAction: {
          "zh-HK": "連虛線半徑 $OC$ 標直角，由相似對應邊比列式求 $r$ 與 $BD = 2r$",
          en: "Join $OC$, mark $90^{\\circ}$, and set up similar-side ratio for $r$ and $BD = 2r$",
        },
        highlightId: "h-fwd-15q40-3",
        reasonChips: [
          {
            id: "rc-15q40-t3",
            label: { "zh-HK": "連 OC 相似 (AAA) → 求 r 與 BD", en: "Join OC + AAA → find r & BD" },
            highlightId: "h-fwd-15q40-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "15q40-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：求直徑 $BD = 2r$，轉求半徑 $OC = r$",
          en: "Goal: find diameter $BD = 2r$ by finding radius $OC = r$",
        },
        questionPrompt: {
          "zh-HK": "直徑 $BD$ 就在圓心 $O$ 兩側，連哪條輔助半徑能把半徑 $r$ 放進跟大直角 $\\triangle ABE$ 共角的相似三角形裡？",
          en: "Which auxiliary radius puts $r$ inside a right triangle similar to $\\triangle ABE$?",
        },
        move: {
          "zh-HK": "連輔助半徑 $OC$（至切點 $C$）！由切線垂直於半徑得 $\\angle OCE = 90^{\\circ}$，馬上觸發 $\\triangle OCE \\sim \\triangle ABE$（AAA），再用相似三角形對應邊列比例 $\\frac{OC}{AB} = \\frac{CE}{BE}$，只要先算出 $BE$ 與 $CE$ 就能解出 $r$！",
          en: "Join radius $OC$ to tangent point $C$! Tangent $\\perp$ radius gives $\\angle OCE = 90^{\\circ}$ and $\\triangle OCE \\sim \\triangle ABE$ (AAA), so corresponding sides of similar triangles give $\\frac{OC}{AB} = \\frac{CE}{BE}$—just find $BE$ and $CE$!",
        },
        needsLabel: {
          "zh-HK": "分兩支求底邊 $BE$（支線 A）與線段 $CE$（支線 B）",
          en: "Find $BE$ (A) and $CE$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "連半徑 OC = r；∠OCE = ∠ABE = 90° 及公共角 ∠E", en: "Join radius OC = r; ∠OCE = ∠ABE = 90° & common ∠E" },
          theorem: { "zh-HK": "切線垂直於半徑 (tangent ⊥ radius) + 相似三角形 (AAA) + 相似三角形對應邊 (corr. sides, ∼ △s)", en: "Tangent ⊥ radius + similar △s (AAA) + corr. sides, ∼ △s" },
          to: { "zh-HK": "OC / AB = CE / BE → 求 r 並得 BD = 2r", en: "OC / AB = CE / BE → find r & BD = 2r" },
        },
        highlightId: "h-fwd-15q40-3",
        unlockAuxOps: [
          { op: "addSegment", a: "O", b: "C", role: "solution", solutionStep: 1 },
        ],
        reasonChips: [
          {
            id: "rc-15q40-l0",
            label: { "zh-HK": "連 OC 觸發 △OCE ~ △ABE (AAA)", en: "Join OC → AAA similarity" },
            highlightId: "h-fwd-15q40-3",
          },
        ],
      },
      {
        id: "15q40-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：由 $\\angle ABE = 90^{\\circ}$ 與畢氏定理求底邊 $BE$",
          en: "Branch A reaches givens: $\\angle ABE = 90^{\\circ}$ + Pythagoras determines $BE$",
        },
        questionPrompt: {
          "zh-HK": "直角 $\\triangle ABE$ 已知 $AB = 6\\text{ cm}$、斜邊 $AE = 10\\text{ cm}$，如何求底邊 $BE$？",
          en: "With $AB = 6\\text{ cm}$ and $AE = 10\\text{ cm}$ in right $\\triangle ABE$, how do we determine $BE$?",
        },
        move: {
          "zh-HK": "切線垂直於半徑得 $\\angle ABE = 90^{\\circ}$，由畢氏定理即鎖定 $BE = \\sqrt{AE^2 - AB^2}$！",
          en: "Tangent $\\perp$ radius gives $\\angle ABE = 90^{\\circ}$, so Pythagoras determines $BE = \\sqrt{AE^2 - AB^2}$!",
        },
        reasoning: {
          from: { "zh-HK": "切線 AB ⊥ 直徑 BD；已知 AB = 6、AE = 10", en: "Tangent AB ⊥ diameter BD; given AB = 6, AE = 10" },
          theorem: { "zh-HK": "切線垂直於半徑 (tangent ⊥ radius) + 畢氏定理 (Pyth. theorem)", en: "Tangent ⊥ radius + Pythagoras' theorem (Pyth. theorem)" },
          to: { "zh-HK": "∠ABE = 90° → 底邊 BE = √(AE² − AB²)", en: "∠ABE = 90° → base BE = √(AE² − AB²)" },
        },
        highlightId: "h-fwd-15q40-1",
        reasonChips: [
          {
            id: "rc-15q40-l1a",
            label: { "zh-HK": "切線垂直半徑＋畢氏定理 (求 BE)", en: "tangent ⊥ radius + Pyth. (BE)" },
            highlightId: "h-fwd-15q40-1",
          },
        ],
      },
      {
        id: "15q40-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：由切線性質 $AC = AB = 6\\text{ cm}$ 扣出線段 $CE$",
          en: "Branch B reaches givens: tangent properties $AC = AB = 6\\text{ cm}$ determine $CE$",
        },
        questionPrompt: {
          "zh-HK": "已知 $AB = 6\\text{ cm}$、$AE = 10\\text{ cm}$，由切線性質得 $AC$ 後怎樣表示 $CE$？",
          en: "With $AB = 6\\text{ cm}$ and $AE = 10\\text{ cm}$, how do tangent properties give $CE$?",
        },
        move: {
          "zh-HK": "由切線性質得 $AC = AB = 6\\text{ cm}$，沿斜邊 $AE$ 相減即鎖定 $CE = AE - AC$！",
          en: "By tangent properties, $AC = AB = 6\\text{ cm}$, so subtracting along $AE$ directly determines $CE = AE - AC$!",
        },
        reasoning: {
          from: { "zh-HK": "圓外一點雙切線 AB、AC 及已知 AB = 6、AE = 10", en: "Tangents AB, AC from A & given AB = 6, AE = 10" },
          theorem: { "zh-HK": "切線性質 (tangent properties) + 線段相減", en: "Tangent properties + segment subtraction" },
          to: { "zh-HK": "AC = AB → CE = AE − AC", en: "AC = AB → CE = AE − AC" },
        },
        highlightId: "h-fwd-15q40-2",
        reasonChips: [
          {
            id: "rc-15q40-l1b",
            label: { "zh-HK": "切線性質 → 求 CE", en: "tangent prop. → find CE" },
            highlightId: "h-fwd-15q40-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "由切線垂直於半徑與畢氏定理求 $BE = 8\\text{ cm}$", en: "Tangent $\\perp$ radius & Pythagoras give $BE = 8\\text{ cm}$" },
        latex: [
          "\\angle ABE = 90^{\\circ} \\quad (\\text{切線垂直於半徑})",
          "BE = \\sqrt{AE^2 - AB^2} = \\sqrt{10^2 - 6^2} = 8\\text{ cm} \\quad (\\text{畢氏定理})",
        ],
        explanation: {
          "zh-HK": "$AB$ 為切線、$BD$ 為直徑，故 $\\angle ABE = 90^{\\circ}$；由畢氏定理（6-8-10）算出 $BE = 8\\text{ cm}$。",
          en: "Since tangent $AB \\perp$ diameter $BD$, $\\angle ABE = 90^{\\circ}$, and Pythagoras gives $BE = 8\\text{ cm}$.",
        },
        highlightId: "h-fwd-15q40-1",
        reasonChips: [
          {
            id: "rc-15q40-f1",
            label: { "zh-HK": "切線垂直半徑＋畢氏定理 (BE = 8)", en: "tangent ⊥ radius + Pyth. (8)" },
            highlightId: "h-fwd-15q40-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "E", tone: "derived", rightAngle: true, radius: 13 },
              ],
              segments: [
                { a: "B", b: "E", tone: "derived", strokeHidden: true, label: "BE = 8", labelOffset: [0, -18] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由切線性質得 $AC = 6\\text{ cm}$，相減求 $CE = 4\\text{ cm}$", en: "Tangent properties give $AC = 6\\text{ cm}$ and $CE = 4\\text{ cm}$" },
        latex: [
          "AC = AB = 6\\text{ cm} \\quad (\\text{切線性質})",
          "CE = AE - AC = 10 - 6 = 4\\text{ cm}",
        ],
        explanation: {
          "zh-HK": "圓外一點 $A$ 引出的兩條切線等長，故 $AC = 6\\text{ cm}$，剩餘段 $CE = 10 - 6 = 4\\text{ cm}$。",
          en: "Tangents from $A$ are equal ($AC = AB = 6\\text{ cm}$), so $CE = 10 - 6 = 4\\text{ cm}$.",
        },
        highlightId: "h-fwd-15q40-2",
        reasonChips: [
          {
            id: "rc-15q40-f2",
            label: { "zh-HK": "切線性質 (CE = 4 cm)", en: "tangent prop. (CE = 4)" },
            highlightId: "h-fwd-15q40-2",
            derivedOverlay: {
              segments: [
                { a: "A", b: "C", tone: "derived", strokeHidden: true, label: "6", labelOffset: [-12, -14] },
                { a: "C", b: "E", tone: "derived", strokeHidden: true, label: "4", labelOffset: [-12, -14] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "連半徑 $OC$ 得直角 $\\angle OCE = 90^{\\circ}$，證得 $\\triangle OCE \\sim \\triangle ABE$（AAA）", en: "Join radius $OC$ for $\\angle OCE = 90^{\\circ}$ and prove $\\triangle OCE \\sim \\triangle ABE$ (AAA)" },
        latex: [
          "\\angle OCE = 90^{\\circ} = \\angle ABE \\quad (\\text{切線垂直於半徑})",
          "\\angle OEC = \\angle AEB \\; (\\text{公共角}) \\implies \\triangle OCE \\sim \\triangle ABE \\quad (\\text{AAA})",
        ],
        explanation: {
          "zh-HK": "連接圓心 $O$ 至切點 $C$。由切線垂直於半徑得 $\\angle OCE = 90^{\\circ} = \\angle ABE$，加上兩直角三角形共用銳角 $\\angle E$，故 $\\triangle OCE \\sim \\triangle ABE$（AAA）。",
          en: "Join centre $O$ to tangent point $C$. By tangent $\\perp$ radius, $\\angle OCE = 90^{\\circ} = \\angle ABE$, and with common $\\angle E$ we obtain $\\triangle OCE \\sim \\triangle ABE$ (AAA).",
        },
        highlightId: "h-fwd-15q40-3a",
        proofReasons: [
          { id: "tangent-perp-radius", zh: "切線垂直於半徑", en: "tangent ⊥ radius" },
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
        ],
        reasonChips: [
          {
            id: "rc-15q40-f3a",
            label: { "zh-HK": "切線垂直於半徑＋相似三角形 (AAA)", en: "tangent ⊥ radius + similar △s (AAA)" },
            highlightId: "h-fwd-15q40-3a",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "O", arm2: "E", tone: "derived", rightAngle: true, radius: 13 },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由相似三角形對應邊列比例，解出半徑 $r = 3\\text{ cm}$", en: "Set up corresponding sides of $\\triangle OCE \\sim \\triangle ABE$ to find $r = 3\\text{ cm}$" },
        latex: [
          "\\text{設半徑 } OC = r,\\quad \\dfrac{OC}{AB} = \\dfrac{CE}{BE} \\quad (\\text{相似三角形對應邊})",
          "\\dfrac{r}{6} = \\dfrac{4}{8} \\implies r = 3\\text{ cm}",
        ],
        explanation: {
          "zh-HK": "由 $\\triangle OCE \\sim \\triangle ABE$ 的相似三角形對應邊成比例，代入 $AB = 6$、$CE = 4$ 與 $BE = 8$，解出半徑 $r = 3\\text{ cm}$。",
          en: "By corresponding sides of similar triangles $\\triangle OCE \\sim \\triangle ABE$, $\\frac{r}{6} = \\frac{4}{8}$, yielding radius $r = 3\\text{ cm}$.",
        },
        highlightId: "h-fwd-15q40-3",
        proofReasons: [
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
        ],
        reasonChips: [
          {
            id: "rc-15q40-f3",
            label: { "zh-HK": "相似三角形對應邊 (r = 3 cm)", en: "corr. sides, ~ △s (r = 3)" },
            highlightId: "h-fwd-15q40-3",
            derivedOverlay: {
              segments: [
                { a: "O", b: "C", tone: "derived", strokeHidden: true, label: "r = 3", labelOffset: [22, -6] },
              ],
            },
          },
        ],
      },
      {
        step: 5,
        title: { "zh-HK": "乘以 $2$ 得出直徑 $BD = 6\\text{ cm}$", en: "Double the radius to conclude $BD = 6\\text{ cm}$" },
        latex: "BD = 2r = 2 \\times 3 = 6\\text{ cm} \\quad (\\text{選 C})",
        explanation: {
          "zh-HK": "題目求的是直徑 $BD$，別忘了將半徑 $r = 3$ 乘以 $2$，得 $BD = 6\\text{ cm}$（選 C）。",
          en: "Remember $BD$ is the diameter: $BD = 2r = 2 \\times 3 = 6\\text{ cm}$ (Option C).",
        },
        highlightId: "h-fwd-15q40-4",
        reasonChips: [
          {
            id: "rc-15q40-f4",
            label: { "zh-HK": "直徑 BD = 2r = 6 cm", en: "BD = 2r = 6 cm" },
            highlightId: "h-fwd-15q40-4",
            derivedOverlay: {
              segments: [
                { a: "B", b: "D", tone: "target", strokeHidden: true, label: "6 cm", labelOffset: [0, 20] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "切線題看到「求半徑／直徑＋已知兩邊長」，連半徑到切點 $OC$ 召喚 $\\angle OCE = 90^{\\circ}$，立刻出現 AAA 相似（亦可用畢氏方程 $r^2 + 4^2 = (8-r)^2 \\implies r = 3$ 交叉驗算）！",
      en: "Always connect centre $O$ to tangent point $C$ for $\\angle OCE = 90^{\\circ}$—it immediately gives $\\triangle OCE \\sim \\triangle ABE$ (and checks cleanly with $r^2 + 4^2 = (8-r)^2 \\implies r = 3$)! ",
    },
    commonTrap: {
      "zh-HK": "算出半徑 $r = 3\\text{ cm}$ 就直接選 A，忘了題目問的是直徑 $BD = 2r = 6\\text{ cm}$！",
      en: "Stopping at radius $r = 3\\text{ cm}$ picks A—don't forget to double it for diameter $BD = 6\\text{ cm}$!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算出半徑 $r = 3\\text{ cm}$ 就停手，忘了乘以 $2$ 變直徑 $BD$！", en: "Picked radius $r = 3\\text{ cm}$ instead of diameter $BD$." },
        check: { "zh-HK": "直徑 $BD = 2r = 6\\text{ cm}$。", en: "Diameter $BD = 2r = 6\\text{ cm}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "誤把斜邊 $OE = 5\\text{ cm}$ 當作直徑。", en: "Picked $OE = 5\\text{ cm}$ instead of $BD$." },
        check: { "zh-HK": "$OE = 8 - 3 = 5\\text{ cm}$，直徑 $BD = 2 \\times 3 = 6\\text{ cm}$。", en: "$OE = 5$, whereas $BD = 2r = 6\\text{ cm}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$6\\text{ cm}$。", en: "Correct: $6\\text{ cm}$." },
        check: { "zh-HK": "畢氏驗算 $\\triangle OCE$：$3^2 + 4^2 = 5^2 = (8 - 3)^2$，精確吻合！", en: "Check $\\triangle OCE$: $3^2 + 4^2 = 5^2 = (8 - 3)^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "把整條 $BE = 8\\text{ cm}$ 誤當成直徑 $BD$。", en: "Picked full length $BE = 8\\text{ cm}$." },
        check: { "zh-HK": "$BE = BD + DE = 6 + 2 = 8\\text{ cm}$，直徑為 $6\\text{ cm}$。", en: "$BE = 8$ includes $DE = 2$; $BD = 6\\text{ cm}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：直徑 $BD$ 的長度", en: "Target: diameter $BD$" },
        segments: [{ a: "B", b: "D", tone: "target", dashed: true, label: "?", labelOffset: [0, 20] }],
      },
      "h-given-len": {
        id: "h-given-len",
        caption: { "zh-HK": "題幹直接資料：$AB = 6\\text{ cm}$，$AE = 10\\text{ cm}$", en: "Direct stem data: $AB = 6$, $AE = 10$" },
        segments: [
          { a: "A", b: "B", tone: "primary", label: "6", labelOffset: [16, 0] },
          { a: "A", b: "E", tone: "primary", label: "AE = 10", labelOffset: [-42, -46] },
        ],
      },
      "h-given-tan": {
        id: "h-given-tan",
        caption: { "zh-HK": "題幹直接資料：切線性質 $AB = AC$", en: "Direct stem data: tangents $AB = AC$" },
        segments: [
          { a: "A", b: "B", tone: "primary", tickCount: 1, tickPos: 0.72 },
          { a: "A", b: "C", tone: "primary", tickCount: 1 },
        ],
      },
      "h-fwd-15q40-1": {
        id: "h-fwd-15q40-1",
        caption: { "zh-HK": "切線垂直半徑 $\\angle ABE = 90^{\\circ}$，畢氏定理得 $BE = 8$", en: "Right $\\triangle ABE$ gives $BE = 8$" },
        polygons: [{ points: ["A", "B", "E"], tone: "secondary" }],
        angles: [{ vertex: "B", arm1: "A", arm2: "E", tone: "derived", rightAngle: true, radius: 13 }],
        segments: [{ a: "B", b: "E", tone: "derived", label: "BE = 8", labelOffset: [0, -18] }],
      },
      "h-fwd-15q40-2": {
        id: "h-fwd-15q40-2",
        caption: { "zh-HK": "切線性質 $AC = AB = 6 \\implies CE = 10 - 6 = 4$", en: "Tangent prop.: $AC = 6 \\implies CE = 4$" },
        segments: [
          { a: "A", b: "C", tone: "derived", label: "6", labelOffset: [-12, -14] },
          { a: "C", b: "E", tone: "derived", label: "4", labelOffset: [-12, -14] },
        ],
      },
      "h-fwd-15q40-3a": {
        id: "h-fwd-15q40-3a",
        caption: { "zh-HK": "連半徑 $OC$ 得 $\\angle OCE = 90^{\\circ} = \\angle ABE$ 與公共角 $\\angle E \\implies \\triangle OCE \\sim \\triangle ABE$（AAA）", en: "$\\angle OCE = \\angle ABE = 90^{\\circ}$ & common $\\angle E \\implies \\triangle OCE \\sim \\triangle ABE$ (AAA)" },
        polygons: [
          { points: ["A", "B", "E"], tone: "secondary" },
          { points: ["O", "C", "E"], tone: "derived" },
        ],
        angles: [
          { vertex: "B", arm1: "A", arm2: "E", tone: "secondary", rightAngle: true, radius: 13 },
          { vertex: "C", arm1: "O", arm2: "E", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "E", arm1: "C", arm2: "O", tone: "derived", radius: 26 },
        ],
      },
      "h-fwd-15q40-3": {
        id: "h-fwd-15q40-3",
        caption: { "zh-HK": "由 $\\triangle OCE \\sim \\triangle ABE$ 對應邊比 $\\frac{r}{6} = \\frac{4}{8}$ 解得 $r = 3$", en: "Corr. sides of $\\triangle OCE \\sim \\triangle ABE \\implies r = 3$" },
        polygons: [{ points: ["O", "C", "E"], tone: "secondary" }],
        angles: [{ vertex: "C", arm1: "O", arm2: "E", tone: "derived", rightAngle: true, radius: 13 }],
        segments: [{ a: "O", b: "C", tone: "derived", label: "r = 3", labelOffset: [22, -6] }],
      },
      "h-fwd-15q40-4": {
        id: "h-fwd-15q40-4",
        caption: { "zh-HK": "直徑 $BD = 2r = 6\\text{ cm}$", en: "Diameter $BD = 6\\text{ cm}$" },
        segments: [{ a: "B", b: "D", tone: "target", dashed: true, label: "6 cm", labelOffset: [0, 20] }],
      },
    },
  },
  {
    id: "dse-2015-p2-q20",
    questionId: "dse-2015-p2-q20",
    wave: 6,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 6 · 直徑半圓直角、等弦對等角與同弓形圓周角（Section A）",
      en: "Wave 6 · Diameter 90°, Equal Chords & Same Segment (Section A)",
    },
    title: {
      "zh-HK": "2015 P2 Q20 · 連 $AC$ 平分 $58^{\\circ}$ 得 $29^{\\circ}$，半圓直角求 $\\angle ADC = 61^{\\circ} = \\angle AEC$",
      en: "2015 P2 Q20 · Join $AC$: Equal Chords Halve $58^{\\circ}$ to $29^{\\circ}$ → $\\angle ADC = 61^{\\circ} = \\angle AEC$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 等弦對等圓周角、半圓上的圓周角與同弓形圓周角",
      en: "cp-11 Circle Properties · Equal Chords, Semi-circle & Same Segment",
    },
    summary: {
      "zh-HK":
        "這題只需連一條輔助弦 $AC$ 就一路暢通！因 $BC = CD$，由等弦對等圓周角知 $AC$ 剛好平分 $\\angle BAD = 58^{\\circ}$，立得 $\\angle CAD = 58^{\\circ} \\div 2 = 29^{\\circ}$；同時 $AD$ 是直徑，由半圓上的圓周角得 $\\angle ACD = 90^{\\circ}$！在直角 $\\triangle ACD$ 算出 $\\angle ADC = 90^{\\circ} - 29^{\\circ} = 61^{\\circ}$，最後由同弓形內的圓周角（同對弧 $ABC$）直接得 $\\angle AEC = \\angle ADC = 61^{\\circ}$！",
      en: "Join chord $AC$! Since $BC = CD$, equal chords subtend equal angles, so $AC$ bisects $\\angle BAD = 58^{\\circ}$ into $\\angle CAD = 29^{\\circ}$. Diameter $AD$ gives $\\angle ACD = 90^{\\circ}$ ($\\angle$ in semi-circle), so $\\angle ADC = 90^{\\circ} - 29^{\\circ} = 61^{\\circ}$. Finally, $\\angle$s in the same segment (on arc $ABC$) give $\\angle AEC = \\angle ADC = 61^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AD$ 是圓 $ABCDE$ 的直徑", en: "$AD$ is a diameter of the circle $ABCDE$" },
        translationId: "t-diam-acd",
      },
      { text: { "zh-HK": "。若 $\\angle BAD = 58^{\\circ}$ 及 ", en: ". If $\\angle BAD = 58^{\\circ}$ and " } },
      {
        text: { "zh-HK": "$BC = CD$", en: "$BC = CD$" },
        translationId: "t-eq-chords-ac",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle AEC =$", en: "$\\angle AEC =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-15-eq",
        kind: "equal",
        kindLabel: { "zh-HK": "等弦條件", en: "Equal chords" },
        stemFact: { "zh-HK": "$BC = CD$", en: "$BC = CD$" },
        markNote: {
          "zh-HK": "在右上兩弦 $BC$ 與 $CD$ 標上單等號記號",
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
        id: "dm-q20-15-bad",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BAD = 58^{\\circ}$（原圖已標）", en: "$\\angle BAD = 58^{\\circ}$ (shown on figure)" },
        markNote: {
          "zh-HK": "標亮左側已知角 $\\angle BAD = 58^{\\circ}$",
          en: "Highlight given angle $\\angle BAD = 58^{\\circ}$ at $A$",
        },
        highlightId: "h-given-bad",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "B", arm2: "D", tone: "primary", radius: 28 },
          ],
        },
      },
      {
        id: "dm-q20-15-diam",
        kind: "parallel",
        kindLabel: { "zh-HK": "圓的直徑", en: "Diameter" },
        stemFact: { "zh-HK": "$AD$ 是直徑", en: "$AD$ is a diameter" },
        markNote: {
          "zh-HK": "在水平直徑 $AD$ 下方標註「直徑」",
          en: "Label $AD$ as diameter",
        },
        highlightId: "h-given-diam",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "直徑", labelOffset: [-26, 16] },
          ],
        },
      },
      {
        id: "dm-q20-15-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle AEC$", en: "Find $\\angle AEC$" },
        markNote: {
          "zh-HK": "在底部頂點 $E$ 標上紅色「?」",
          en: "Mark target $\\angle AEC$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "E", arm1: "A", arm2: "C", tone: "target", label: "?", radius: 28 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-eq-chords-ac",
        cue: {
          "zh-HK": "等弦 $BC = CD$ 連輔助弦 $AC$：將 $\\angle BAD = 58^{\\circ}$ 一分為二",
          en: "Equal chords $BC = CD$ + chord $AC$ bisect $\\angle BAD = 58^{\\circ}$",
        },
        translation: {
          "zh-HK": "連輔助弦 $AC$！因為 $BC = CD$，等弦對等圓周角得 $\\angle BAC = \\angle CAD$，所以 $AC$ 正好平分 $\\angle BAD = 58^{\\circ}$，立得 $\\angle CAD = \\frac{1}{2}\\angle BAD$！",
          en: "Join chord $AC$. Equal chords $BC = CD$ subtend equal angles at $A$, so $AC$ bisects $\\angle BAD = 58^{\\circ}$ into $\\angle CAD = \\frac{1}{2}\\angle BAD$!",
        },
        figureAction: {
          "zh-HK": "連輔助弦 $AC$，標出被平分的等角 $\\angle BAC = \\angle CAD$",
          en: "Join chord $AC$ and mark equal angles $\\angle BAC = \\angle CAD$",
        },
        highlightId: "h-t-eq-ac",
        reasonChips: [
          {
            id: "rc-15q20-t1",
            label: { "zh-HK": "等弦對等圓周角 (平分 ∠BAD)", en: "equal chords, equal ∠s (bisect ∠BAD)" },
            highlightId: "h-t-eq-ac",
          },
        ],
      },
      {
        id: "t-diam-acd",
        cue: {
          "zh-HK": "直徑 $AD$ 送來半圓直角 $\\angle ACD = 90^{\\circ}$，再由同弓形圓周角連到 $\\angle AEC$",
          en: "Diameter $AD$ gives $\\angle ACD = 90^{\\circ}$, then same segment transfers $\\angle ADC$ to $\\angle AEC$",
        },
        translation: {
          "zh-HK": "連 $AC$ 一石二鳥：由直徑 $AD$ 得半圓上的圓周角 $\\angle ACD = 90^{\\circ}$，在直角 $\\triangle ACD$ 可由 $\\angle CAD$ 求出 $\\angle ADC = 90^{\\circ} - \\angle CAD$；再由同弓形內的圓周角直接得 $\\angle AEC = \\angle ADC$！",
          en: "Diameter $AD$ gives $\\angle ACD = 90^{\\circ}$ so $\\angle ADC = 90^{\\circ} - \\angle CAD$, and $\\angle$s in the same segment give $\\angle AEC = \\angle ADC$!",
        },
        figureAction: {
          "zh-HK": "在 $C$ 標直角 $90^{\\circ}$，於 $\\triangle ACD$ 鎖定 $\\angle ADC$ 並搬至 $\\angle AEC$",
          en: "Mark $90^{\\circ}$ at $C$, lock $\\angle ADC$ in $\\triangle ACD$, and transfer to $\\angle AEC$",
        },
        highlightId: "h-fwd-15q20-2",
        reasonChips: [
          {
            id: "rc-15q20-t2",
            label: { "zh-HK": "半圓直角 (90°)＋同弓形圓周角", en: "semi-circle (90°) + same segment" },
            highlightId: "h-fwd-15q20-2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "15q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：由同弓形內的圓周角，把底部的 $\\angle AEC$ 搬到右側 $\\angle ADC$",
          en: "Goal: redirect $\\angle AEC$ to $\\angle ADC$ via angles in the same segment",
        },
        questionPrompt: {
          "zh-HK": "$\\angle AEC$ 的兩邊對著上方弧 $ABC$——圓上哪隻角也對著同一段弧 $ABC$，又落在直徑 $AD$ 上？",
          en: "Which angle on the circle stands on the same arc $ABC$ as $\\angle AEC$ and touches diameter $AD$?",
        },
        move: {
          "zh-HK": "就是 $\\angle ADC$！由同弓形內的圓周角知 $\\angle AEC = \\angle ADC$，只差先求 $\\angle ADC$！",
          en: "By $\\angle$s in the same segment on arc $ABC$, $\\angle AEC = \\angle ADC$—so find $\\angle ADC$ first!",
        },
        needsLabel: {
          "zh-HK": "連輔助弦 $AC$ 封出直角 $\\triangle ACD$ 求 $\\angle ADC$",
          en: "Join $AC$ to form right $\\triangle ACD$ and find $\\angle ADC$",
        },
        reasoning: {
          from: { "zh-HK": "∠AEC 與 ∠ADC 同對上方弧 ABC", en: "∠AEC & ∠ADC both stand on arc ABC" },
          theorem: { "zh-HK": "同弓形內的圓周角 (∠s in the same segment)", en: "Angles in the same segment (∠s in the same segment)" },
          to: { "zh-HK": "目標角 ∠AEC = ∠ADC", en: "Target ∠AEC = ∠ADC" },
        },
        highlightId: "h-fwd-15q20-3",
        reasonChips: [
          {
            id: "rc-15q20-l0",
            label: { "zh-HK": "同弓形內的圓周角 (∠AEC = ∠ADC)", en: "∠s in the same segment" },
            highlightId: "h-fwd-15q20-3",
          },
        ],
      },
      {
        id: "15q20-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "連輔助弦 $AC$ 召喚半圓直角 $\\angle ACD = 90^{\\circ}$，只需先找 $\\angle CAD$",
          en: "Join chord $AC$ for $\\angle ACD = 90^{\\circ}$—only need $\\angle CAD$",
        },
        questionPrompt: {
          "zh-HK": "連了 $AC$ 後，$\\angle ACD$ 由直徑 $AD$ 直接給出 $90^{\\circ}$，在直角 $\\triangle ACD$ 裡還需要哪隻銳角？",
          en: "With $\\angle ACD = 90^{\\circ}$ from diameter $AD$, which acute angle of $\\triangle ACD$ do we need?",
        },
        move: {
          "zh-HK": "只需要 $\\angle CAD$！只要算出 $\\angle CAD$，用 $90^{\\circ}$ 一減就得 $\\angle ADC$！",
          en: "We only need $\\angle CAD$, because $\\angle ADC = 90^{\\circ} - \\angle CAD$!",
        },
        needsLabel: {
          "zh-HK": "用等弦 $BC = CD$ 平分 $\\angle BAD = 58^{\\circ}$",
          en: "Use equal chords $BC = CD$ to halve $\\angle BAD = 58^{\\circ}$",
        },
        reasoning: {
          from: { "zh-HK": "連輔助弦 AC；直徑 AD 得 ∠ACD = 90° 及銳角 ∠CAD", en: "Join chord AC; diameter AD gives ∠ACD = 90° & ∠CAD" },
          theorem: { "zh-HK": "半圓上的圓周角 (∠ in semi-circle) + 三角形內角和", en: "Angle in semi-circle + angle sum of △ACD" },
          to: { "zh-HK": "∠ADC = 90° − ∠CAD", en: "∠ADC = 90° − ∠CAD" },
        },
        highlightId: "h-fwd-15q20-2",
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 },
        ],
        reasonChips: [
          {
            id: "rc-15q20-l1",
            label: { "zh-HK": "連 AC 得半圓直角 ∠ACD = 90°", en: "Join AC → ∠ACD = 90°" },
            highlightId: "h-fwd-15q20-2",
          },
        ],
      },
      {
        id: "15q20-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：等弦 $BC = CD$ 平分 $\\angle BAD = 58^{\\circ}$ 鎖定 $\\angle CAD$",
          en: "Reaches givens: equal chords $BC = CD$ bisect $\\angle BAD = 58^{\\circ}$ to give $\\angle CAD$",
        },
        questionPrompt: {
          "zh-HK": "等弦對等圓周角得 $\\angle BAC = \\angle CAD$，如何由已知 $\\angle BAD = 58^{\\circ}$ 求出 $\\angle CAD$ 並完成整條鏈？",
          en: "Since $\\angle BAC = \\angle CAD$, how does given $\\angle BAD = 58^{\\circ}$ determine $\\angle CAD$ and complete the chain?",
        },
        move: {
          "zh-HK": "由等弦對等圓周角知 $\\angle CAD = \\frac{1}{2}\\angle BAD$，代回直角 $\\triangle ACD$ 得 $\\angle ADC = 90^{\\circ} - \\angle CAD = \\angle AEC$，整條推理鏈貫通！",
          en: "Equal chords give $\\angle CAD = \\frac{1}{2}\\angle BAD$, which feeds right $\\triangle ACD$ for $\\angle ADC = 90^{\\circ} - \\angle CAD = \\angle AEC$!",
        },
        reasoning: {
          from: { "zh-HK": "等弦 BC = CD 及已知 ∠BAD = 58°", en: "Equal chords BC = CD & given ∠BAD = 58°" },
          theorem: { "zh-HK": "等弦對等圓周角 (equal chords, equal ∠s)", en: "Equal chords subtend equal angles (equal chords, equal ∠s)" },
          to: { "zh-HK": "∠BAC = ∠CAD = ½ ∠BAD", en: "∠BAC = ∠CAD = ½ ∠BAD" },
        },
        highlightId: "h-fwd-15q20-1",
        reasonChips: [
          {
            id: "rc-15q20-l2",
            label: { "zh-HK": "等弦對等圓周角 (∠CAD = ½∠BAD)", en: "equal chords → ∠CAD = ½∠BAD" },
            highlightId: "h-fwd-15q20-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助弦 $AC$，由等弦對等圓周角求 $\\angle CAD = 29^{\\circ}$", en: "Join $AC$: equal chords give $\\angle CAD = 29^{\\circ}$" },
        latex: [
          "\\because BC = CD \\implies \\angle BAC = \\angle CAD \\quad (\\text{等弦對等圓周角})",
          "\\angle CAD = \\dfrac{\\angle BAD}{2} = \\dfrac{58^{\\circ}}{2} = 29^{\\circ}",
        ],
        explanation: {
          "zh-HK": "連弦 $AC$。因 $BC = CD$，兩等弦在 $A$ 點所對的圓周角相等，故 $\\angle CAD = 58^{\\circ} \\div 2 = 29^{\\circ}$。",
          en: "Join chord $AC$. Equal chords $BC = CD$ give $\\angle BAC = \\angle CAD = 58^{\\circ}/2 = 29^{\\circ}$.",
        },
        highlightId: "h-fwd-15q20-1",
        reasonChips: [
          {
            id: "rc-15q20-f1",
            label: { "zh-HK": "等弦對等圓周角 (∠CAD = 29°)", en: "equal chords, equal ∠s (29°)" },
            highlightId: "h-fwd-15q20-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "29°", radius: 74, labelOffset: [8, 4] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由半圓上的圓周角得 $\\angle ACD = 90^{\\circ}$，算出 $\\angle ADC = 61^{\\circ}$", en: "Angle in semi-circle gives $\\angle ACD = 90^{\\circ}$ and $\\angle ADC = 61^{\\circ}$" },
        latex: [
          "\\angle ACD = 90^{\\circ} \\quad (\\text{半圓上的圓周角})",
          "\\angle ADC = 180^{\\circ} - 90^{\\circ} - 29^{\\circ} = 61^{\\circ} \\quad (\\triangle\\text{內角和})",
        ],
        explanation: {
          "zh-HK": "$AD$ 為直徑得 $\\angle ACD = 90^{\\circ}$，在直角 $\\triangle ACD$ 內角和立得 $\\angle ADC = 61^{\\circ}$。",
          en: "Diameter $AD$ gives $\\angle ACD = 90^{\\circ}$, so in right $\\triangle ACD$, $\\angle ADC = 90^{\\circ} - 29^{\\circ} = 61^{\\circ}$.",
        },
        highlightId: "h-fwd-15q20-2",
        reasonChips: [
          {
            id: "rc-15q20-f2",
            label: { "zh-HK": "半圓直角＋△ACD 內角和 (61°)", en: "semi-circle + ∠ sum (61°)" },
            highlightId: "h-fwd-15q20-2",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
                { vertex: "D", arm1: "C", arm2: "A", tone: "derived", label: "61°", radius: 30 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由同弓形內的圓周角得 $\\angle AEC = 61^{\\circ}$", en: "Angles in the same segment conclude $\\angle AEC = 61^{\\circ}$" },
        latex: "\\angle AEC = \\angle ADC = 61^{\\circ} \\quad (\\text{同弓形內的圓周角，選 C})",
        explanation: {
          "zh-HK": "$\\angle AEC$ 與 $\\angle ADC$ 同對上方弧 $ABC$，由同弓形內的圓周角直接得出 $\\angle AEC = 61^{\\circ}$（選 C）。",
          en: "Standing on arc $ABC$, $\\angle$s in the same segment give $\\angle AEC = \\angle ADC = 61^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-15q20-3",
        reasonChips: [
          {
            id: "rc-15q20-f3",
            label: { "zh-HK": "同弓形內的圓周角 (61°)", en: "∠s in the same segment (61°)" },
            highlightId: "h-fwd-15q20-3",
            derivedOverlay: {
              angles: [
                { vertex: "E", arm1: "A", arm2: "C", tone: "target", label: "61°", radius: 28 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "看到「直徑 $AD$＋等弦 $BC = CD$」，連輔助弦 $AC$ 一石二鳥：立刻平分頂角 $58^{\\circ}$ 成 $29^{\\circ}$ 又召喚出半圓直角 $90^{\\circ}$，三步收工！",
      en: "With diameter $AD$ and equal chords $BC = CD$, joining $AC$ simultaneously bisects $\\angle BAD$ into $29^{\\circ}$ and creates $\\angle ACD = 90^{\\circ}$!",
    },
    commonTrap: {
      "zh-HK": "忘記把 $58^{\\circ}$ 除以 $2$，直接算 $90^{\\circ} - 58^{\\circ} = 32^{\\circ}$（選 A），或誤以為 $\\angle AEC = \\angle BAD = 58^{\\circ}$（選 B）！",
      en: "Computing $90^{\\circ} - 58^{\\circ} = 32^{\\circ}$ picks A (that's $\\angle ADB$, missing $\\angle BDC = 29^{\\circ}$), and assuming $\\angle AEC = 58^{\\circ}$ picks B!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算出了 $\\angle ADB = 90^{\\circ} - 58^{\\circ} = 32^{\\circ}$，忘了加上 $\\angle BDC = 29^{\\circ}$！", en: "Found $\\angle ADB = 32^{\\circ}$ without adding $\\angle BDC = 29^{\\circ}$." },
        check: { "zh-HK": "$\\angle AEC = \\angle ADC = 32^{\\circ} + 29^{\\circ} = 61^{\\circ}$。", en: "$32^{\\circ} + 29^{\\circ} = 61^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "直接把已知角 $58^{\\circ}$ 當作答案。", en: "Assumed $\\angle AEC = \\angle BAD = 58^{\\circ}$." },
        check: { "zh-HK": "$\\angle AEC$ 對弧 $ABC$ 而非弧 $BCD$，應等於 $\\angle ADC = 61^{\\circ}$。", en: "$\\angle AEC = \\angle ADC = 61^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$61^{\\circ}$。", en: "Correct: $61^{\\circ}$." },
        check: { "zh-HK": "另法驗算：圓內接四邊形 $ABCD$ 得 $\\angle BCD = 122^{\\circ} \\implies$ 等腰底角 $\\angle BDC = 29^{\\circ}$，加上 $\\angle ADB = 32^{\\circ}$ 得 $61^{\\circ}$！", en: "Alt check: $32^{\\circ} + 29^{\\circ} = 61^{\\circ}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "把 $32^{\\circ} \\times 2 = 64^{\\circ}$ 誤當成答案。", en: "Doubled $32^{\\circ}$ to $64^{\\circ}$." },
        check: { "zh-HK": "$\\angle ADC = 90^{\\circ} - 29^{\\circ} = 61^{\\circ}$。", en: "$90^{\\circ} - 29^{\\circ} = 61^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle AEC$", en: "Target: $\\angle AEC$" },
        angles: [{ vertex: "E", arm1: "A", arm2: "C", tone: "target", label: "?", radius: 28 }],
      },
      "h-given-eq": {
        id: "h-given-eq",
        caption: { "zh-HK": "題幹直接資料：等弦 $BC = CD$", en: "Direct stem data: $BC = CD$" },
        segments: [
          { a: "B", b: "C", tone: "primary", tickCount: 1 },
          { a: "C", b: "D", tone: "primary", tickCount: 1 },
        ],
      },
      "h-given-bad": {
        id: "h-given-bad",
        caption: { "zh-HK": "題幹直接資料：$\\angle BAD = 58^{\\circ}$", en: "Direct stem data: $\\angle BAD = 58^{\\circ}$" },
        angles: [{ vertex: "A", arm1: "B", arm2: "D", tone: "primary", radius: 28 }],
      },
      "h-given-diam": {
        id: "h-given-diam",
        caption: { "zh-HK": "題幹直接資料：直徑 $AD$", en: "Direct stem data: diameter $AD$" },
        segments: [{ a: "A", b: "D", tone: "primary", label: "直徑", labelOffset: [-26, 16] }],
      },
      "h-t-eq-ac": {
        id: "h-t-eq-ac",
        caption: { "zh-HK": "預覽輔助弦 $AC$：等弦 $BC = CD$ 平分 $58^{\\circ}$ 得 $\\angle CAD = 29^{\\circ}$", en: "Preview chord $AC$: equal chords halve $58^{\\circ}$ to $\\angle CAD = 29^{\\circ}$" },
        segments: [{ a: "A", b: "C", tone: "secondary", dashed: true }],
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "29°", radius: 74, labelOffset: [8, 4] },
        ],
      },
      "h-fwd-15q20-1": {
        id: "h-fwd-15q20-1",
        caption: { "zh-HK": "連 $AC$：等弦 $BC = CD$ 平分 $58^{\\circ}$ 得 $\\angle CAD = 29^{\\circ}$", en: "Equal chords halve $58^{\\circ}$ to $\\angle CAD = 29^{\\circ}$" },
        angles: [
          { vertex: "A", arm1: "C", arm2: "D", tone: "derived", label: "29°", radius: 74, labelOffset: [8, 4] },
        ],
      },
      "h-fwd-15q20-2": {
        id: "h-fwd-15q20-2",
        caption: { "zh-HK": "半圓直角 $\\angle ACD = 90^{\\circ} \\implies \\angle ADC = 61^{\\circ}$", en: "$\\angle ACD = 90^{\\circ} \\implies \\angle ADC = 61^{\\circ}$" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary" }],
        angles: [
          { vertex: "C", arm1: "A", arm2: "D", tone: "derived", rightAngle: true, radius: 13 },
          { vertex: "D", arm1: "C", arm2: "A", tone: "derived", label: "61°", radius: 30 },
        ],
      },
      "h-fwd-15q20-3": {
        id: "h-fwd-15q20-3",
        caption: { "zh-HK": "同弓形內的圓周角：$\\angle AEC = \\angle ADC = 61^{\\circ}$", en: "$\\angle$s in the same segment: $\\angle AEC = 61^{\\circ}$" },
        angles: [
          { vertex: "D", arm1: "C", arm2: "A", tone: "secondary", label: "61°", radius: 30 },
          { vertex: "E", arm1: "A", arm2: "C", tone: "target", label: "61°", radius: 28 },
        ],
      },
    },
  },
  {
    id: "dse-2015-p2-q17",
    questionId: "dse-2015-p2-q17",
    wave: 6,
    topicIds: ["jr-22", "jr-23"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 6 · 平行四邊形雙蝴蝶與同高面積接力（Section A）",
      en: "Wave 6 · Parallelogram Twin Butterflies & Equal-Height Relay (Section A)",
    },
    title: {
      "zh-HK": "2015 P2 Q17 · 蝴蝶 $2:3$ 先得 $\\triangle CEB = 18$，再由底邊比 $CG:BC = 3:2$ 推出 $27$",
      en: "2015 P2 Q17 · $2:3$ Butterfly Gives $\\triangle CEB = 18$, Then $CG:BC = 3:2 \\implies \\triangle CEG = 27\\text{ cm}^2$",
    },
    topicTag: {
      "zh-HK": "jr-22 / jr-23 相似與平行四邊形 · 雙蝴蝶相似與同高面積比",
      en: "jr-22 / jr-23 Similarity & Parallelograms · Twin Butterflies & Equal Heights",
    },
    summary: {
      "zh-HK":
        "這題把兩組 $2:3$ 蝴蝶相似配一次同高比串成超流暢的三步接力！因 $ABCD$ 是平行四邊形（$AD \\parallel BC$ 且 $AD = BC$），先看蝴蝶 $\\triangle DEF \\sim \\triangle CEB$（邊比 $DE:EC = 2:3 \\implies$ 面積比 $4:9$），從 $\\triangle DEF = 8$ 瞬間得 $\\triangle CEB = 8 \\times \\frac{9}{4} = 18\\text{ cm}^2$；再看另一組蝴蝶 $\\triangle ADE \\sim \\triangle GCE$（邊比 $2:3$），讀出 $CG : AD = 3 : 2$（即 $CG : BC = 3 : 2$）！最後沿底邊 $BG$ 同高比立得 $\\mathrm{Area}(\\triangle CEG) = 18 \\times \\frac{3}{2} = 27\\text{ cm}^2$！",
      en: "Chain two $2:3$ butterflies with one equal-height step! First, butterfly $\\triangle DEF \\sim \\triangle CEB$ ($2:3 \\implies$ area ratio $4:9$) scales $\\mathrm{Area}(\\triangle DEF) = 8$ to $\\mathrm{Area}(\\triangle CEB) = 18$. Second, butterfly $\\triangle ADE \\sim \\triangle GCE$ ($2:3$) gives $CG : AD = 3 : 2$, so $CG : BC = 3 : 2$. By equal heights along $BG$, $\\mathrm{Area}(\\triangle CEG) = 18 \\times \\frac{3}{2} = 27\\text{ cm}^2$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$ABCD$ 是平行四邊形", en: "$ABCD$ is a parallelogram" },
        translationId: "t-bf-ceb",
      },
      { text: { "zh-HK": "。$E$ 是 $CD$ 上的一點，使得 ", en: ". $E$ is a point lying on $CD$ such that " } },
      {
        text: { "zh-HK": "$DE : EC = 2 : 3$", en: "$DE : EC = 2 : 3$" },
        translationId: "t-bf-cg",
      },
      { text: { "zh-HK": "。$AD$ 的延長線與 $BE$ 的延長線相交於 $F$。$AE$ 的延長線與 $BC$ 的延長線相交於 $G$。若 ", en: ". $AD$ produced and $BE$ produced meet at $F$. $AE$ produced and $BC$ produced meet at $G$. If " } },
      {
        text: { "zh-HK": "$\\triangle DEF$ 的面積是 $8\\,\\mathrm{cm}^{2}$", en: "the area of $\\triangle DEF$ is $8\\,\\mathrm{cm}^{2}$" },
        translationId: "t-eq-height-27",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\triangle CEG$ 的面積是", en: "the area of $\\triangle CEG$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q17-15-ratio",
        kind: "ratio",
        kindLabel: { "zh-HK": "邊長比例", en: "Side ratio" },
        stemFact: { "zh-HK": "$DE : EC = 2 : 3$", en: "$DE : EC = 2 : 3$" },
        markNote: {
          "zh-HK": "在斜邊 $DE$ 與 $EC$ 左側分別標出 $2$ 與 $3$",
          en: "Label $2$ on $DE$ and $3$ on $EC$",
        },
        highlightId: "h-given-ratio",
        persistentOverlay: {
          segments: [
            { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "2", labelOffset: [-14, 4] },
            { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3", labelOffset: [-14, 4] },
          ],
        },
      },
      {
        id: "dm-q17-15-par",
        kind: "parallel",
        kindLabel: { "zh-HK": "對邊平行", en: "Parallel sides" },
        stemFact: { "zh-HK": "$AF \\parallel BG$（平行四邊形對邊延長）", en: "$AF \\parallel BG$ (parallelogram opposite sides)" },
        markNote: {
          "zh-HK": "在頂底兩條平行線 $AD$ 與 $BC$ 標出單平行箭頭",
          en: "Mark parallel chevrons on $AD$ and $BC$",
        },
        highlightId: "h-given-par",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.45 },
            { a: "B", b: "C", tone: "primary", parallelCount: 1, strokeHidden: true, parallelPos: 0.45 },
          ],
        },
      },
      {
        id: "dm-q17-15-area",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle DEF) = 8\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle DEF) = 8\\text{ cm}^2$" },
        markNote: {
          "zh-HK": "在上方 $\\triangle DEF$ 標上藍色 $8$",
          en: "Shade $\\triangle DEF$ in blue and label $8$",
        },
        highlightId: "h-given-area",
        persistentOverlay: {
          polygons: [
            { points: ["D", "E", "F"], tone: "primary", strokeHidden: true, label: "8" },
          ],
        },
      },
      {
        id: "dm-q17-15-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(\\triangle CEG)$", en: "Find $\\mathrm{Area}(\\triangle CEG)$" },
        markNote: {
          "zh-HK": "在右側 $\\triangle CEG$ 標上紅色「?」",
          en: "Highlight target $\\triangle CEG$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["C", "E", "G"], tone: "target", strokeHidden: true, label: "?" },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-bf-ceb",
        cue: {
          "zh-HK": "第一組蝴蝶 $\\triangle DEF \\sim \\triangle CEB$（邊比 $DE:EC = 2:3$）",
          en: "First butterfly $\\triangle DEF \\sim \\triangle CEB$ (side ratio $DE:EC = 2:3$)",
        },
        translation: {
          "zh-HK": "因 $DF \\parallel CB$，蝴蝶相似 $\\triangle DEF \\sim \\triangle CEB$（AAA）的對應邊比為 $DE : EC = 2 : 3$，面積比等於對應邊長比的平方！由已知 $\\mathrm{Area}(\\triangle DEF) = 8\\text{ cm}^2$ 即可算出跳板 $\\mathrm{Area}(\\triangle CEB)$！",
          en: "Since $DF \\parallel CB$, butterfly $\\triangle DEF \\sim \\triangle CEB$ (AAA) has side ratio $DE:EC = 2:3$, so its area ratio is the square of the side ratio—determining $\\mathrm{Area}(\\triangle CEB)$ from $\\mathrm{Area}(\\triangle DEF) = 8\\text{ cm}^2$!",
        },
        figureAction: {
          "zh-HK": "標出蝴蝶相似 $\\triangle DEF \\sim \\triangle CEB$，用邊比平方求 $\\mathrm{Area}(\\triangle CEB)$",
          en: "Highlight butterfly $\\triangle DEF \\sim \\triangle CEB$ and scale area by $(EC/DE)^2$",
        },
        highlightId: "h-fwd-15q17-1",
        reasonChips: [
          {
            id: "rc-15q17-t1",
            label: { "zh-HK": "蝴蝶相似面積比 (求 △CEB)", en: "AAA area ratio (find △CEB)" },
            highlightId: "h-fwd-15q17-1",
          },
        ],
      },
      {
        id: "t-bf-cg",
        cue: {
          "zh-HK": "第二組蝴蝶 $\\triangle ADE \\sim \\triangle GCE$（邊比 $2:3$）讀出 $CG : BC$",
          en: "Second butterfly $\\triangle ADE \\sim \\triangle GCE$ ($2:3$) gives $CG : BC$",
        },
        translation: {
          "zh-HK": "再由 $AD \\parallel CG$ 得第二組蝴蝶相似 $\\triangle ADE \\sim \\triangle GCE$（AAA），邊比 $CG : AD = CE : DE = 3 : 2$；因平行四邊形對邊 $AD = BC$，立得底邊比 $CG : BC = CE : DE = 3 : 2$！",
          en: "Butterfly $\\triangle ADE \\sim \\triangle GCE$ gives $CG : AD = CE : DE = 3 : 2$; since $AD = BC$ (opp. sides of //gram), we immediately get $CG : BC = 3 : 2$!",
        },
        figureAction: {
          "zh-HK": "沿底邊 $BG$ 標出由對邊相等轉來的比 $BC : CG = 2 : 3$",
          en: "Transfer $2:3$ to base ratio $BC : CG$ along $BG$",
        },
        highlightId: "h-fwd-15q17-2",
        reasonChips: [
          {
            id: "rc-15q17-t2",
            label: { "zh-HK": "第二組蝴蝶＋對邊相等 (BC:CG = 2:3)", en: "AAA + opp. sides (BC:CG = 2:3)" },
            highlightId: "h-fwd-15q17-2",
          },
        ],
      },
      {
        id: "t-eq-height-27",
        cue: {
          "zh-HK": "沿底邊 $BG$ 同高三角形面積比：由 $\\mathrm{Area}(\\triangle CEB)$ 推至 $\\mathrm{Area}(\\triangle CEG)$",
          en: "Equal heights along $BG$: scale $\\mathrm{Area}(\\triangle CEB)$ to $\\mathrm{Area}(\\triangle CEG)$",
        },
        translation: {
          "zh-HK": "$\\triangle CEB$ 與目標 $\\triangle CEG$ 共頂點 $E$、底邊共線於 $BG$（同高三角形面積比等於底邊比），只要把 $\\mathrm{Area}(\\triangle CEB)$ 乘以 $\\frac{CG}{BC}$ 即可算出目標 $\\mathrm{Area}(\\triangle CEG)$！",
          en: "$\\triangle CEB$ and $\\triangle CEG$ share height from $E$ along $BG$, so multiplying $\\mathrm{Area}(\\triangle CEB)$ by $\\frac{CG}{BC}$ yields $\\mathrm{Area}(\\triangle CEG)$!",
        },
        figureAction: {
          "zh-HK": "沿直線 $BG$ 用同高面積比把 $\\triangle CEB$ 接力至目標 $\\triangle CEG$",
          en: "Use equal-height ratio along $BG$ to relay $\\triangle CEB$ to $\\triangle CEG$",
        },
        highlightId: "h-fwd-15q17-3",
        reasonChips: [
          {
            id: "rc-15q17-t3",
            label: { "zh-HK": "同高三角形面積比 (求 △CEG)", en: "equal heights (find △CEG)" },
            highlightId: "h-fwd-15q17-3",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "15q17-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把 $\\mathrm{Area}(\\triangle CEG)$ 透過同高比連回相鄰的 $\\mathrm{Area}(\\triangle CEB)$",
          en: "Goal: link $\\mathrm{Area}(\\triangle CEG)$ to adjacent $\\mathrm{Area}(\\triangle CEB)$ via equal heights",
        },
        questionPrompt: {
          "zh-HK": "目標 $\\triangle CEG$ 跟左邊哪塊三角形共用頂點 $E$、底邊共線於 $BCG$？需要哪兩項資料？",
          en: "Which adjacent triangle shares vertex $E$ with $\\triangle CEG$ along line $BG$, and what two items do we need?",
        },
        move: {
          "zh-HK": "跟 $\\triangle CEB$ 同高！只要分兩支：支線 A 算出 $\\mathrm{Area}(\\triangle CEB)$，支線 B 找出底邊比 $CG : BC$，相乘立即得 $\\mathrm{Area}(\\triangle CEG)$！",
          en: "It shares height from $E$ with $\\triangle CEB$! Branch A finds $\\mathrm{Area}(\\triangle CEB)$ and Branch B finds $CG : BC$!",
        },
        needsLabel: {
          "zh-HK": "分兩支求 $\\mathrm{Area}(\\triangle CEB)$ 與底邊比 $CG : BC$",
          en: "Find $\\mathrm{Area}(\\triangle CEB)$ (A) and $CG : BC$ (B)",
        },
        reasoning: {
          from: { "zh-HK": "共頂點 E、底邊共線於 BG 的 Area(△CEB) 與底邊比 CG : BC", en: "Shared vertex E along BG: Area(△CEB) & base ratio CG : BC" },
          theorem: { "zh-HK": "同高三角形面積比 (triangles with equal height)", en: "Triangles with equal height (ratio of bases)" },
          to: { "zh-HK": "目標 Area(△CEG) = Area(△CEB) × (CG / BC)", en: "Target Area(△CEG) = Area(△CEB) × (CG / BC)" },
        },
        highlightId: "h-fwd-15q17-3",
        reasonChips: [
          {
            id: "rc-15q17-l0",
            label: { "zh-HK": "沿 BG 同高三角形面積比", en: "equal heights along BG" },
            highlightId: "h-fwd-15q17-3",
          },
        ],
      },
      {
        id: "15q17-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：蝴蝶 $\\triangle DEF \\sim \\triangle CEB$（邊比 $DE:EC = 2:3$）鎖定 $\\mathrm{Area}(\\triangle CEB)$",
          en: "Branch A reaches givens: butterfly $\\triangle DEF \\sim \\triangle CEB$ ($2:3$) determines $\\mathrm{Area}(\\triangle CEB)$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle CEB$ 與已知面積 $8\\text{ cm}^2$ 的 $\\triangle DEF$ 是什麼關係？怎樣由邊比 $2:3$ 推出面積比？",
          en: "How does $\\triangle CEB$ relate to $\\triangle DEF = 8\\text{ cm}^2$, and how does $2:3$ give their area ratio?",
        },
        move: {
          "zh-HK": "因 $DF \\parallel CB$，蝴蝶相似 $\\triangle DEF \\sim \\triangle CEB$（AAA）的面積比等於對應邊比平方 $(EC:DE)^2$，即可由 $\\mathrm{Area}(\\triangle DEF) = 8\\text{ cm}^2$ 算出 $\\mathrm{Area}(\\triangle CEB)$！",
          en: "Since $DF \\parallel CB$, butterfly $\\triangle DEF \\sim \\triangle CEB$ (AAA) scales area by $(EC/DE)^2$, determining $\\mathrm{Area}(\\triangle CEB)$ from $8\\text{ cm}^2$!",
        },
        reasoning: {
          from: { "zh-HK": "DF // CB、DE : EC = 2 : 3 及已知 Area(△DEF) = 8 cm²", en: "DF // CB, DE : EC = 2 : 3 & given Area(△DEF) = 8 cm²" },
          theorem: { "zh-HK": "相似三角形面積比 (AAA, ratio of areas)", en: "Ratio of areas of similar △s (AAA)" },
          to: { "zh-HK": "Area(△CEB) = Area(△DEF) × (EC / DE)²", en: "Area(△CEB) = Area(△DEF) × (EC / DE)²" },
        },
        highlightId: "h-fwd-15q17-1",
        reasonChips: [
          {
            id: "rc-15q17-l1a",
            label: { "zh-HK": "蝴蝶相似面積比 (鎖定 △CEB)", en: "AAA area ratio (find △CEB)" },
            highlightId: "h-fwd-15q17-1",
          },
        ],
      },
      {
        id: "15q17-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：蝴蝶 $\\triangle ADE \\sim \\triangle GCE$ 與 $AD = BC$ 得底邊比 $CG : BC = 3 : 2$",
          en: "Branch B reaches givens: butterfly $\\triangle ADE \\sim \\triangle GCE$ + $AD = BC$ give $CG : BC = 3 : 2$",
        },
        questionPrompt: {
          "zh-HK": "怎樣用另一組蝴蝶把 $CG$ 跟 $AD$（即 $BC$）比出來？",
          en: "Which butterfly compares $CG$ to $AD$ (which equals $BC$)?",
        },
        move: {
          "zh-HK": "由 $AD \\parallel CG$ 得蝴蝶 $\\triangle ADE \\sim \\triangle GCE$（AAA），給出 $CG : AD = CE : DE = 3 : 2$；因平行四邊形對邊 $AD = BC$，即得 $CG : BC = 3 : 2$，與支線 A 匯合即可算目標面積！",
          en: "Butterfly $\\triangle ADE \\sim \\triangle GCE$ gives $CG : AD = CE : DE = 3 : 2$; since $AD = BC$, we get $CG : BC = 3 : 2$, uniting with Branch A for $\\mathrm{Area}(\\triangle CEG)$!",
        },
        reasoning: {
          from: { "zh-HK": "AD // CG、DE : EC = 2 : 3 及平行四邊形對邊 AD = BC", en: "AD // CG, DE : EC = 2 : 3 & opp. sides AD = BC" },
          theorem: { "zh-HK": "相似三角形 (AAA) + 平行四邊形對邊相等 (opp. sides of //gram)", en: "Similar △s (AAA) + opp. sides of //gram" },
          to: { "zh-HK": "底邊比 CG : BC = CE : DE = 3 : 2", en: "Base ratio CG : BC = CE : DE = 3 : 2" },
        },
        highlightId: "h-fwd-15q17-2",
        reasonChips: [
          {
            id: "rc-15q17-l1b",
            label: { "zh-HK": "第二組蝴蝶＋對邊相等 (CG:BC = 3:2)", en: "2nd butterfly + opp. sides (CG:BC = 3:2)" },
            highlightId: "h-fwd-15q17-2",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-15q17-1",
        title: {
          "zh-HK": "第一組蝴蝶相似 $\\triangle DEF \\sim \\triangle CEB$（AAA，邊比 $2 : 3$）",
          en: "First hourglass $\\triangle DEF \\sim \\triangle CEB$ (AAA, side ratio $2 : 3$)",
        },
        formula: {
          "zh-HK": "AD // BC ⟹ △DEF ∼ △CEB (AAA)，邊比 DE : EC = 2 : 3",
          en: "AD // BC ⟹ △DEF ∼ △CEB (AAA), side ratio DE : EC = 2 : 3",
        },
        detail: {
          "zh-HK":
            "因平行四邊形對邊延長得 $DF // CB$（即 $AD // BC$），在交點 $E$ 處形成第一組蝴蝶相似 $\\triangle DEF \\sim \\triangle CEB$（AAA），對應邊長比正是已知的 $DE : EC = 2 : 3$。",
          en: "Since $DF // CB$ (from $AD // BC$ in //gram $ABCD$), the first hourglass $\\triangle DEF \\sim \\triangle CEB$ (AAA) at $E$ has side ratio $DE : EC = 2 : 3$.",
        },
        figureAction: {
          "zh-HK": "鎖定第一組蝴蝶 $\\triangle DEF \\sim \\triangle CEB$ 與邊比 $DE : EC = 2 : 3$",
          en: "Frame first hourglass $\\triangle DEF \\sim \\triangle CEB$ with side ratio $DE : EC = 2 : 3$",
        },
        highlightId: "h-rs-15q17-1",
        scaleOverlay: {
          segments: [
            { a: "D", b: "E", tone: "primary", strokeHidden: true, label: "2", labelOffset: [-14, 4] },
            { a: "E", b: "C", tone: "primary", strokeHidden: true, label: "3", labelOffset: [-14, 4] },
          ],
        },
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
        ],
        reasonChips: [
          {
            id: "rc-15q17-rs1",
            label: { "zh-HK": "第一組蝴蝶相似 (AAA，2 : 3)", en: "1st AAA hourglass (2 : 3)" },
            highlightId: "h-rs-15q17-1",
          },
        ],
      },
      {
        id: "rs-15q17-2",
        title: {
          "zh-HK": "第二組蝴蝶相似 $\\triangle ADE \\sim \\triangle GCE$＋對邊相等得 $BC : CG = 2 : 3$",
          en: "Second hourglass $\\triangle ADE \\sim \\triangle GCE$ + opp. sides give $BC : CG = 2 : 3$",
        },
        formula: {
          "zh-HK": "AD // BG ⟹ △ADE ∼ △GCE (AAA) ⟹ AD : CG = DE : EC = 2 : 3；又 AD = BC ⟹ BC : CG = 2 : 3",
          en: "AD // BG ⟹ △ADE ∼ △GCE (AAA) ⟹ AD : CG = DE : EC = 2 : 3; AD = BC ⟹ BC : CG = 2 : 3",
        },
        detail: {
          "zh-HK":
            "同由 $AD // BG$ 得第二組蝴蝶相似 $\\triangle ADE \\sim \\triangle GCE$（AAA），對應邊比例給出 $AD : CG = DE : EC = 2 : 3$；再由平行四邊形對邊相等（$AD = BC$），立即把比例搬到底邊直線 $BG$ 上：$BC : CG = 2 : 3$。",
          en: "Since $AD // BG$, the second hourglass $\\triangle ADE \\sim \\triangle GCE$ (AAA) yields $AD : CG = DE : EC = 2 : 3$. By opp. sides of //gram ($AD = BC$), we immediately get $BC : CG = 2 : 3$ along $BG$.",
        },
        figureAction: {
          "zh-HK": "由第二組蝴蝶與 $AD = BC$，沿底邊 $BG$ 標出 $BC : CG = 2 : 3$",
          en: "Transfer $2 : 3$ via $AD = BC$ to mark $BC : CG = 2 : 3$ along base $BG$",
        },
        highlightId: "h-rs-15q17-2",
        calloutOffset: [135, 4],
        scaleOverlay: {
          segments: [
            { a: "B", b: "C", tone: "auxiliary", strokeHidden: true, label: "2", labelOffset: [0, 16] },
            { a: "C", b: "G", tone: "auxiliary", strokeHidden: true, label: "3", labelOffset: [0, 16] },
          ],
        },
        proofReasons: [
          { id: "similar-aaa", zh: "相似三角形 (AAA)", en: "AAA" },
          { id: "corr-sides-sim", zh: "相似三角形對應邊", en: "corr. sides, ~ △s" },
          { id: "opp-sides-pgram", zh: "平行四邊形對邊", en: "opp. sides of //gram" },
        ],
        reasonChips: [
          {
            id: "rc-15q17-rs2",
            label: { "zh-HK": "第二組蝴蝶＋對邊相等 (BC : CG = 2 : 3)", en: "2nd hourglass + opp. sides (BC : CG = 2 : 3)" },
            highlightId: "h-rs-15q17-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: {
          "zh-HK": "相似・面積比 $2:3$：由 $\\triangle DEF \\sim \\triangle CEB$ 求 $\\mathrm{Area}(\\triangle CEB) = 18\\text{ cm}^2$",
          en: "Similar area ratio ($2:3$): $\\triangle DEF \\sim \\triangle CEB$ gives $\\mathrm{Area}(\\triangle CEB) = 18\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(\\triangle CEB) = 8 \\times \\left(\\dfrac{EC}{DE}\\right)^2 = 8 \\times \\left(\\dfrac{3}{2}\\right)^2 = 8 \\times \\dfrac{9}{4} = 18\\text{ cm}^2 \\quad (\\text{相似三角形面積比})",
        explanation: {
          "zh-HK":
            "由第一組蝴蝶相似 $\\triangle DEF \\sim \\triangle CEB$，邊比 $2:3$ 得面積比 $4:9$，由已知 $\\mathrm{Area}(\\triangle DEF) = 8\\text{ cm}^2$ 立得 $\\mathrm{Area}(\\triangle CEB) = 18\\text{ cm}^2$。",
          en: "From hourglass $\\triangle DEF \\sim \\triangle CEB$ with side ratio $2:3$, the area ratio is $4:9$, scaling $\\mathrm{Area}(\\triangle DEF) = 8\\text{ cm}^2$ to $\\mathrm{Area}(\\triangle CEB) = 18\\text{ cm}^2$.",
        },
        highlightId: "h-fwd-15q17-1",
        proofReasons: [
          { id: "area-ratio-sim", zh: "相似三角形面積比", en: "ratio of areas of ~ △s = (ratio of sides)²" },
        ],
        reasonChips: [
          {
            id: "rc-15q17-f1",
            label: { "zh-HK": "相似・面積比 2:3 → △CEB = 18 cm²", en: "similar area ratio 2:3 (18 cm²)" },
            highlightId: "h-fwd-15q17-1",
            derivedOverlay: {
              polygons: [
                { points: ["C", "E", "B"], tone: "derived", strokeHidden: true, label: "18" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: {
          "zh-HK": "同高・底比 $2:3$（沿 $BG$）：算出 $\\mathrm{Area}(\\triangle CEG) = 27\\text{ cm}^2$",
          en: "Equal heights ($2:3$ along $BG$): conclude $\\mathrm{Area}(\\triangle CEG) = 27\\text{ cm}^2$",
        },
        latex: "\\mathrm{Area}(\\triangle CEG) = \\mathrm{Area}(\\triangle CEB) \\times \\dfrac{CG}{BC} = 18 \\times \\dfrac{3}{2} = 27\\text{ cm}^2 \\quad (\\text{同高三角形面積比，選 D})",
        explanation: {
          "zh-HK":
            "$\\triangle CEG$ 與 $\\triangle CEB$ 共頂點 $E$（同高），沿底邊 $BG$ 的底邊比 $BC:CG = 2:3$，立得 $18 \\times \\frac{3}{2} = 27\\text{ cm}^2$（選 D）。",
          en: "Sharing height from $E$ along $BG$ with $BC:CG = 2:3$, $\\mathrm{Area}(\\triangle CEG) = 18 \\times \\frac{3}{2} = 27\\text{ cm}^2$ (Option D).",
        },
        highlightId: "h-fwd-15q17-3",
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
        reasonChips: [
          {
            id: "rc-15q17-f2",
            label: { "zh-HK": "同高・底比 2:3 → △CEG = 27 cm²", en: "equal heights 2:3 (27 cm²)" },
            highlightId: "h-fwd-15q17-3",
            derivedOverlay: {
              polygons: [
                { points: ["C", "E", "G"], tone: "target", strokeHidden: true, label: "27 cm²" },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "平行四邊形兩邊同時延長交出雙蝴蝶時，兩組蝴蝶共用同一比例 $DE:EC = 2:3$，所以目標面積正是已知面積的三次方比放大：$8 \\times (\\frac{3}{2})^3 = 27\\text{ cm}^2$！",
      en: "With twin extended butterflies sharing $DE:EC = 2:3$, one squared step ($\\times (3/2)^2$) plus one equal-height step ($\\times 3/2$) scales $8$ cleanly by $(3/2)^3$ to $27\\text{ cm}^2$!",
    },
    commonTrap: {
      "zh-HK": "只做完第一步算出 $\\triangle CEB = 18\\text{ cm}^2$ 就選 B，或誤把 $\\triangle ADE = 12\\text{ cm}^2$ 當作答案（選 A）！",
      en: "Stopping at $\\mathrm{Area}(\\triangle CEB) = 18$ picks B, and stopping at $\\mathrm{Area}(\\triangle ADE) = 12$ picks A!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算出了 $\\mathrm{Area}(\\triangle ADE) = 8 \\times \\frac{3}{2} = 12\\text{ cm}^2$ 就停手。", en: "Stopped at $\\mathrm{Area}(\\triangle ADE) = 12\\text{ cm}^2$." },
        check: { "zh-HK": "再由 $\\triangle ADE \\sim \\triangle GCE$（面積比 $4:9$）得 $12 \\times \\frac{9}{4} = 27\\text{ cm}^2$。", en: "Scale $12$ by $9/4$ to get $27\\text{ cm}^2$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "停在第 1 步算出的 $\\mathrm{Area}(\\triangle CEB) = 18\\text{ cm}^2$。", en: "Stopped at $\\mathrm{Area}(\\triangle CEB) = 18\\text{ cm}^2$." },
        check: { "zh-HK": "還須沿底邊 $BG$ 乘以同高比 $\\frac{3}{2}$ 得 $27\\text{ cm}^2$。", en: "Multiply $18$ by $3/2$ to get $27\\text{ cm}^2$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "錯把 $8 + 12 = 20\\text{ cm}^2$（$\\triangle AEF$ 的面積）當成目標。", en: "Computed $\\mathrm{Area}(\\triangle AEF) = 20\\text{ cm}^2$." },
        check: { "zh-HK": "目標是右下角的 $\\triangle CEG = 27\\text{ cm}^2$。", en: "Target $\\triangle CEG$ has area $27\\text{ cm}^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$27\\text{ cm}^2$。", en: "Correct: $27\\text{ cm}^2$." },
        check: { "zh-HK": "另法驗算：$\\triangle ADE = 8 \\times \\frac{3}{2} = 12 \\implies \\triangle CEG = 12 \\times (\\frac{3}{2})^2 = 27\\text{ cm}^2$，完全吻合！", en: "Alt check: $12 \\times (3/2)^2 = 27\\text{ cm}^2$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\mathrm{Area}(\\triangle CEG)$", en: "Target: $\\mathrm{Area}(\\triangle CEG)$" },
        polygons: [{ points: ["C", "E", "G"], tone: "target", label: "?" }],
      },
      "h-given-ratio": {
        id: "h-given-ratio",
        caption: { "zh-HK": "題幹直接資料：$DE : EC = 2 : 3$", en: "Direct stem data: $DE : EC = 2 : 3$" },
        segments: [
          { a: "D", b: "E", tone: "primary", label: "2", labelOffset: [-14, 4] },
          { a: "E", b: "C", tone: "primary", label: "3", labelOffset: [-14, 4] },
        ],
      },
      "h-given-par": {
        id: "h-given-par",
        caption: { "zh-HK": "題幹直接資料：平行四邊形 $ABCD$（$AD \\parallel BC$）", en: "Direct stem data: $AD \\parallel BC$" },
        segments: [
          { a: "A", b: "D", tone: "primary", parallelCount: 1, parallelPos: 0.45 },
          { a: "B", b: "C", tone: "primary", parallelCount: 1, parallelPos: 0.45 },
        ],
      },
      "h-given-area": {
        id: "h-given-area",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle DEF) = 8\\text{ cm}^2$", en: "Direct stem data: $\\mathrm{Area}(\\triangle DEF) = 8$" },
        polygons: [{ points: ["D", "E", "F"], tone: "primary", label: "8" }],
      },
      "h-rs-15q17-1": {
        id: "h-rs-15q17-1",
        caption: { "zh-HK": "第一組蝴蝶相似 $\\triangle DEF \\sim \\triangle CEB$（邊比 $DE : EC = 2 : 3$）", en: "First hourglass $\\triangle DEF \\sim \\triangle CEB$ ($DE : EC = 2 : 3$)" },
        polygons: [
          { points: ["D", "E", "F"], tone: "primary" },
          { points: ["C", "E", "B"], tone: "secondary" },
        ],
        segments: [
          { a: "D", b: "E", tone: "auxiliary", label: "2", labelOffset: [-14, 4] },
          { a: "E", b: "C", tone: "auxiliary", label: "3", labelOffset: [-14, 4] },
        ],
      },
      "h-rs-15q17-2": {
        id: "h-rs-15q17-2",
        caption: { "zh-HK": "第二組蝴蝶 $\\triangle ADE \\sim \\triangle GCE$ 及 $BC = AD$ 得底邊比 $BC : CG = 2 : 3$", en: "Second hourglass $\\triangle ADE \\sim \\triangle GCE$ & $BC = AD$ give $BC : CG = 2 : 3$" },
        polygons: [
          { points: ["A", "D", "E"], tone: "secondary" },
          { points: ["G", "C", "E"], tone: "primary" },
        ],
        segments: [
          { a: "B", b: "C", tone: "auxiliary", label: "2", labelOffset: [0, 16] },
          { a: "C", b: "G", tone: "auxiliary", label: "3", labelOffset: [0, 16] },
        ],
      },
      "h-fwd-15q17-1": {
        id: "h-fwd-15q17-1",
        caption: { "zh-HK": "蝴蝶 $\\triangle DEF \\sim \\triangle CEB$（$4:9$）：$\\triangle CEB = 18\\text{ cm}^2$", en: "Butterfly $4:9$ gives $\\mathrm{Area}(\\triangle CEB) = 18$" },
        polygons: [
          { points: ["D", "E", "F"], tone: "secondary" },
          { points: ["C", "E", "B"], tone: "derived", label: "18" },
        ],
      },
      "h-fwd-15q17-2": {
        id: "h-fwd-15q17-2",
        caption: { "zh-HK": "蝴蝶 $\\triangle ADE \\sim \\triangle GCE$ 及 $BC = AD$ 得 $BC : CG = 2 : 3$", en: "Second butterfly gives $BC : CG = 2 : 3$" },
        polygons: [
          { points: ["A", "D", "E"], tone: "secondary" },
          { points: ["G", "C", "E"], tone: "derived" },
        ],
        segments: [
          { a: "B", b: "C", tone: "derived", label: "2", labelOffset: [0, 16] },
          { a: "C", b: "G", tone: "derived", label: "3", labelOffset: [0, 16] },
        ],
      },
      "h-fwd-15q17-3": {
        id: "h-fwd-15q17-3",
        caption: { "zh-HK": "沿 $BG$ 同高比：$18 \\times \\frac{3}{2} = 27\\text{ cm}^2$", en: "Equal heights along $BG$: $27\\text{ cm}^2$" },
        polygons: [
          { points: ["C", "E", "B"], tone: "secondary", label: "18" },
          { points: ["C", "E", "G"], tone: "target", label: "27 cm²" },
        ],
      },
    },
  },
  {
    id: "dse-2015-p2-q15",
    questionId: "dse-2015-p2-q15",
    wave: 6,
    topicIds: ["jr-25", "jr-18"],
    badge: {
      "zh-HK": "Wave 6 · 三連畢氏數組（6-8-10 / 5-12-13 / 12-16-20）求面積（Section A）",
      en: "Wave 6 · Triple Pythagorean Chain for Right Triangle Area (Section A)",
    },
    title: {
      "zh-HK": "2015 P2 Q15 · 連用三次畢氏定理：$CN = 8, AN = 12 \\implies AC = 20 \\implies AB = 12 \\implies 96$",
      en: "2015 P2 Q15 · Triple Pythagoras: $CN = 8$, $AN = 12 \\implies AC = 20 \\implies AB = 12 \\implies 96\\text{ cm}^2$",
    },
    topicTag: {
      "zh-HK": "jr-25 / jr-18 畢氏定理與面積 · 常見畢氏數組與直角三角形面積",
      en: "jr-25 / jr-18 Pythagoras & Area · Pythagorean Triples & Right Triangle Area",
    },
    summary: {
      "zh-HK":
        "整道題就是三組經典畢氏數組的大串聯！先在左上直角 $\\triangle CDN$ 用 $6\\text{-}8\\text{-}10$ 得 $CN = 8\\text{ cm}$；再由直線 $AC$ 鄰角得 $\\angle ANE = 90^{\\circ}$，在上方直角 $\\triangle AEN$ 用 $5\\text{-}12\\text{-}13$ 得 $AN = 12\\text{ cm}$！合併斜邊 $AC = 12 + 8 = 20\\text{ cm}$ 後，在右下直角 $\\triangle ABC$ 用 $12\\text{-}16\\text{-}20$ 得高 $AB = 12\\text{ cm}$，最後面積 $= \\frac{1}{2} \\times 16 \\times 12 = 96\\text{ cm}^2$！",
      en: "Three classic Pythagorean triples in a row! In right $\\triangle CDN$ ($6\\text{-}8\\text{-}10$), $CN = 8\\text{ cm}$; by straight line $AC$, $\\angle ANE = 90^{\\circ}$ and right $\\triangle AEN$ ($5\\text{-}12\\text{-}13$) gives $AN = 12\\text{ cm}$. Combining gives $AC = 12 + 8 = 20\\text{ cm}$, so right $\\triangle ABC$ ($12\\text{-}16\\text{-}20$) gives $AB = 12\\text{ cm}$ and $\\mathrm{Area}(\\triangle ABC) = \\frac{1}{2}(16)(12) = 96\\text{ cm}^2$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$N$ 是 $AC$ 上的一點，$E$ 是 $DN$ 上的一點。已知 ", en: "In the figure, $N$ is a point lying on $AC$ and $E$ is a point lying on $DN$. It is given that " } },
      {
        text: { "zh-HK": "$DN = 6\\,\\mathrm{cm}$", en: "$DN = 6\\,\\mathrm{cm}$" },
        translationId: "t-pyth-cn",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$EN = 5\\,\\mathrm{cm}$", en: "$EN = 5\\,\\mathrm{cm}$" },
        translationId: "t-pyth-an",
      },
      { text: { "zh-HK": "。求 ", en: ". Find " } },
      { text: { "zh-HK": "$\\triangle ABC$ 的面積", en: "the area of $\\triangle ABC$" }, isTarget: true },
      { text: { "zh-HK": "。", en: "." } },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q15-15-dn",
        kind: "ratio",
        kindLabel: { "zh-HK": "已知垂線長", en: "Given perpendiculars" },
        stemFact: { "zh-HK": "$DN = 6\\text{ cm}$，$EN = 5\\text{ cm}$", en: "$DN = 6\\text{ cm}$, $EN = 5\\text{ cm}$" },
        markNote: {
          "zh-HK": "在線段 $DN$ 兩側分別標上 $DN = 6$ 與 $EN = 5$",
          en: "Label $DN = 6$ and $EN = 5$ on opposite sides of $DN$",
        },
        highlightId: "h-given-dn",
        persistentOverlay: {
          segments: [
            { a: "D", b: "N", tone: "primary", strokeHidden: true, label: "DN = 6", labelOffset: [-34, 14] },
            { a: "E", b: "N", tone: "primary", strokeHidden: true, label: "EN = 5", labelOffset: [34, -8] },
          ],
        },
      },
      {
        id: "dm-q15-15-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target area" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(\\triangle ABC)$", en: "Find $\\mathrm{Area}(\\triangle ABC)$" },
        markNote: {
          "zh-HK": "在右下直角 $\\triangle ABC$ 標上紅色「?」",
          en: "Highlight target right $\\triangle ABC$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "C"], tone: "target", strokeHidden: true, label: "?", labelOffset: [22, 16] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-pyth-cn",
        cue: {
          "zh-HK": "直角 $\\triangle CDN$（已知 $CD = 10, DN = 6$）：用畢氏定理求 $CN$",
          en: "Right $\\triangle CDN$ ($CD = 10, DN = 6$): apply Pythagoras to find $CN$",
        },
        translation: {
          "zh-HK": "原圖已標 $\\angle DNC = 90^{\\circ}$ 及斜邊 $CD = 10\\text{ cm}$，配合題給 $DN = 6\\text{ cm}$，由畢氏定理即可求出斜邊左下段 $CN = \\sqrt{CD^2 - DN^2}$！",
          en: "With $\\angle DNC = 90^{\\circ}$, $CD = 10\\text{ cm}$, and $DN = 6\\text{ cm}$, Pythagoras directly determines $CN = \\sqrt{CD^2 - DN^2}$!",
        },
        figureAction: {
          "zh-HK": "在直角 $\\triangle CDN$ 鎖定用畢氏定理求出的線段 $CN$",
          en: "Target segment $CN$ in right $\\triangle CDN$ via Pythagoras",
        },
        highlightId: "h-fwd-15q15-1",
        reasonChips: [
          {
            id: "rc-15q15-t1",
            label: { "zh-HK": "畢氏定理 (求 CN)", en: "Pyth. theorem (find CN)" },
            highlightId: "h-fwd-15q15-1",
          },
        ],
      },
      {
        id: "t-pyth-an",
        cue: {
          "zh-HK": "直線 $AC$ 鄰角得 $\\angle ANE = 90^{\\circ}$，直角 $\\triangle AEN$ 用畢氏定理求 $AN$",
          en: "Adj. $\\angle$s on $AC$ give $\\angle ANE = 90^{\\circ}$, so Pythagoras in $\\triangle AEN$ finds $AN$",
        },
        translation: {
          "zh-HK": "$A$-$N$-$C$ 共線，直線上的鄰角得 $\\angle ANE = 90^{\\circ}$！配合圖中 $AE = 13\\text{ cm}$ 與題給 $EN = 5\\text{ cm}$，由畢氏定理求出 $AN = \\sqrt{AE^2 - EN^2}$，再與 $CN$ 相加即得整條斜邊 $AC$！",
          en: "Adj. $\\angle$s on $AC$ give $\\angle ANE = 90^{\\circ}$; with $AE = 13\\text{ cm}$ and $EN = 5\\text{ cm}$, Pythagoras determines $AN$, and adding $CN$ yields the full hypotenuse $AC$!",
        },
        figureAction: {
          "zh-HK": "在 $N$ 點標直角 $\\angle ANE = 90^{\\circ}$，求 $AN$ 並合併得斜邊 $AC = AN + CN$",
          en: "Mark $\\angle ANE = 90^{\\circ}$, find $AN$, and combine $AC = AN + CN$",
        },
        highlightId: "h-fwd-15q15-2",
        reasonChips: [
          {
            id: "rc-15q15-t2",
            label: { "zh-HK": "直線鄰角＋畢氏定理 (求 AN 與 AC)", en: "adj. ∠s + Pyth. (find AN & AC)" },
            highlightId: "h-fwd-15q15-2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "15q15-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：$\\mathrm{Area}(\\triangle ABC) = \\frac{1}{2} \\times 16 \\times AB$，需要先求高 $AB$",
          en: "Goal: $\\mathrm{Area}(\\triangle ABC) = \\frac{1}{2} \\times 16 \\times AB$—need height $AB$",
        },
        questionPrompt: {
          "zh-HK": "直角 $\\triangle ABC$ 已在圖中給出底邊 $BC = 16\\text{ cm}$，要算面積還缺哪條邊？",
          en: "Right $\\triangle ABC$ already has base $BC = 16\\text{ cm}$—which side do we need?",
        },
        move: {
          "zh-HK": "還缺高 $AB$！在直角 $\\triangle ABC$ 中用畢氏定理求 $AB$，必須先知道斜邊 $AC$ 的長度！",
          en: "We need height $AB$, which comes from Pythagoras in $\\triangle ABC$ once we know hypotenuse $AC$!",
        },
        needsLabel: {
          "zh-HK": "先求出斜邊全長 $AC = AN + CN$",
          en: "Find hypotenuse $AC = AN + CN$ first",
        },
        reasoning: {
          from: { "zh-HK": "直角 △ABC 已知底 BC = 16 及斜邊 AC = AN + CN", en: "Right △ABC: given base BC = 16 & hypotenuse AC = AN + CN" },
          theorem: { "zh-HK": "畢氏定理 (Pyth. theorem) + 三角形面積公式", en: "Pythagoras' theorem + triangle area formula" },
          to: { "zh-HK": "高 AB = √(AC² − BC²) → Area(△ABC)", en: "Height AB = √(AC² − BC²) → Area(△ABC)" },
        },
        highlightId: "h-fwd-15q15-3",
        reasonChips: [
          {
            id: "rc-15q15-l0",
            label: { "zh-HK": "先求斜邊 AC 再算高 AB", en: "Find AC → AB → Area" },
            highlightId: "h-fwd-15q15-3",
          },
        ],
      },
      {
        id: "15q15-l1-a",
        layer: 1,
        branch: "A",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 A 到達已知：直角 $\\triangle CDN$（$DN = 6, CD = 10$）由畢氏定理求 $CN$",
          en: "Branch A reaches givens: right $\\triangle CDN$ ($DN = 6, CD = 10$) determines $CN$",
        },
        questionPrompt: {
          "zh-HK": "左下直角 $\\triangle CDN$ 已知 $CD = 10\\text{ cm}$、$DN = 6\\text{ cm}$，如何用畢氏定理求 $CN$？",
          en: "With $CD = 10\\text{ cm}$ and $DN = 6\\text{ cm}$ in right $\\triangle CDN$, how do we express $CN$?",
        },
        move: {
          "zh-HK": "由畢氏定理立即鎖定 $CN = \\sqrt{CD^2 - DN^2}$！",
          en: "By Pyth. theorem, $CN = \\sqrt{CD^2 - DN^2}$!",
        },
        reasoning: {
          from: { "zh-HK": "∠DNC = 90° 及已知 CD = 10、DN = 6", en: "∠DNC = 90° & given CD = 10, DN = 6" },
          theorem: { "zh-HK": "畢氏定理 (Pyth. theorem)", en: "Pythagoras' theorem (Pyth. theorem)" },
          to: { "zh-HK": "線段 CN = √(CD² − DN²)", en: "Segment CN = √(CD² − DN²)" },
        },
        highlightId: "h-fwd-15q15-1",
        reasonChips: [
          {
            id: "rc-15q15-l1a",
            label: { "zh-HK": "畢氏定理 (鎖定 CN)", en: "Pyth. theorem (find CN)" },
            highlightId: "h-fwd-15q15-1",
          },
        ],
      },
      {
        id: "15q15-l1-b",
        layer: 1,
        branch: "B",
        kind: "given",
        targetExpr: {
          "zh-HK": "支線 B 到達已知：直角 $\\triangle AEN$（$EN = 5, AE = 13$）由畢氏定理求 $AN$",
          en: "Branch B reaches givens: right $\\triangle AEN$ ($EN = 5, AE = 13$) determines $AN$",
        },
        questionPrompt: {
          "zh-HK": "由直線鄰角得 $\\angle ANE = 90^{\\circ}$，已知 $AE = 13\\text{ cm}$、$EN = 5\\text{ cm}$，如何求 $AN$ 並收尾？",
          en: "With $\\angle ANE = 90^{\\circ}$, $AE = 13\\text{ cm}$, and $EN = 5\\text{ cm}$, how do we find $AN$ and finish?",
        },
        move: {
          "zh-HK": "由畢氏定理鎖定 $AN = \\sqrt{AE^2 - EN^2}$！與支線 A 合併得斜邊 $AC = AN + CN$，再於直角 $\\triangle ABC$ 求高 $AB$ 與面積 $\\frac{1}{2} \\times BC \\times AB$，整條推理鏈貫通！",
          en: "By Pyth. theorem, $AN = \\sqrt{AE^2 - EN^2}$; combining with $CN$ gives hypotenuse $AC$, unlocking height $AB$ and $\\mathrm{Area}(\\triangle ABC) = \\frac{1}{2} \\times BC \\times AB$!",
        },
        reasoning: {
          from: { "zh-HK": "直線 AC 得 ∠ANE = 90°，及已知 AE = 13、EN = 5", en: "Straight line AC gives ∠ANE = 90°; given AE = 13, EN = 5" },
          theorem: { "zh-HK": "直線上的鄰角 + 畢氏定理 (adj. ∠s on st. line + Pyth. theorem)", en: "Adj. ∠s on st. line + Pythagoras' theorem" },
          to: { "zh-HK": "線段 AN = √(AE² − EN²) → 合併 AC", en: "Segment AN = √(AE² − EN²) → full AC" },
        },
        highlightId: "h-fwd-15q15-2",
        reasonChips: [
          {
            id: "rc-15q15-l1b",
            label: { "zh-HK": "直線鄰角＋畢氏定理 (鎖定 AN → AC)", en: "adj. ∠s + Pyth. (AN → AC)" },
            highlightId: "h-fwd-15q15-2",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "在直角 $\\triangle CDN$ 用畢氏定理求 $CN = 8\\text{ cm}$", en: "Pythagoras in right $\\triangle CDN$ gives $CN = 8\\text{ cm}$" },
        latex: "CN = \\sqrt{CD^2 - DN^2} = \\sqrt{10^2 - 6^2} = 8\\text{ cm} \\quad (\\text{畢氏定理})",
        explanation: {
          "zh-HK": "由原圖 $\\angle DNC = 90^{\\circ}$ 與 $CD = 10$、$DN = 6$，用 $6\\text{-}8\\text{-}10$ 畢氏數組得 $CN = 8\\text{ cm}$。",
          en: "In right $\\triangle CDN$ with $CD = 10$ and $DN = 6$, Pythagoras gives $CN = 8\\text{ cm}$.",
        },
        highlightId: "h-fwd-15q15-1",
        reasonChips: [
          {
            id: "rc-15q15-f1",
            label: { "zh-HK": "畢氏定理 (CN = 8 cm)", en: "Pyth. theorem (CN = 8)" },
            highlightId: "h-fwd-15q15-1",
            derivedOverlay: {
              segments: [
                { a: "C", b: "N", tone: "derived", strokeHidden: true, label: "8", labelOffset: [10, 14] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在直角 $\\triangle AEN$ 用畢氏定理求 $AN = 12\\text{ cm}$，得 $AC = 20\\text{ cm}$", en: "Pythagoras in right $\\triangle AEN$ gives $AN = 12\\text{ cm}$, so $AC = 20\\text{ cm}$" },
        latex: [
          "\\angle ANE = 180^{\\circ} - 90^{\\circ} = 90^{\\circ} \\quad (\\text{直線上的鄰角})",
          "AN = \\sqrt{AE^2 - EN^2} = \\sqrt{13^2 - 5^2} = 12\\text{ cm} \\quad (\\text{畢氏定理})",
          "\\therefore AC = AN + CN = 12 + 8 = 20\\text{ cm}",
        ],
        explanation: {
          "zh-HK": "直線上的鄰角給出 $\\angle ANE = 90^{\\circ}$，由 $5\\text{-}12\\text{-}13$ 得 $AN = 12\\text{ cm}$，相加得斜邊 $AC = 20\\text{ cm}$。",
          en: "Adj. $\\angle$s on $AC$ give $\\angle ANE = 90^{\\circ}$; Pythagoras ($5\\text{-}12\\text{-}13$) gives $AN = 12\\text{ cm}$, so $AC = 12 + 8 = 20\\text{ cm}$.",
        },
        highlightId: "h-fwd-15q15-2",
        reasonChips: [
          {
            id: "rc-15q15-f2",
            label: { "zh-HK": "直線鄰角＋畢氏定理 (AN = 12 → AC = 20)", en: "AN = 12 → AC = 20" },
            highlightId: "h-fwd-15q15-2",
            derivedOverlay: {
              segments: [
                { a: "A", b: "N", tone: "derived", strokeHidden: true, label: "12", labelOffset: [12, 14] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在直角 $\\triangle ABC$ 用畢氏定理求高 $AB = 12\\text{ cm}$", en: "Pythagoras in right $\\triangle ABC$ gives height $AB = 12\\text{ cm}$" },
        latex: "AB = \\sqrt{AC^2 - BC^2} = \\sqrt{20^2 - 16^2} = \\sqrt{144} = 12\\text{ cm} \\quad (\\text{畢氏定理})",
        explanation: {
          "zh-HK": "直角 $\\triangle ABC$ 斜邊 $AC = 20$、底邊 $BC = 16$，由 $12\\text{-}16\\text{-}20$ 得高 $AB = 12\\text{ cm}$。",
          en: "In right $\\triangle ABC$ with $AC = 20$ and $BC = 16$, Pythagoras ($12\\text{-}16\\text{-}20$) gives $AB = 12\\text{ cm}$.",
        },
        highlightId: "h-fwd-15q15-3",
        reasonChips: [
          {
            id: "rc-15q15-f3",
            label: { "zh-HK": "畢氏定理 (AB = 12 cm)", en: "Pyth. theorem (AB = 12)" },
            highlightId: "h-fwd-15q15-3",
            derivedOverlay: {
              segments: [
                { a: "A", b: "B", tone: "derived", strokeHidden: true, label: "12", labelOffset: [18, 0] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "代入面積公式得出 $\\mathrm{Area}(\\triangle ABC) = 96\\text{ cm}^2$", en: "Compute $\\mathrm{Area}(\\triangle ABC) = 96\\text{ cm}^2$" },
        latex: "\\mathrm{Area}(\\triangle ABC) = \\dfrac{1}{2} \\times BC \\times AB = \\dfrac{1}{2} \\times 16 \\times 12 = 96\\text{ cm}^2 \\quad (\\text{選 C})",
        explanation: {
          "zh-HK": "代入底 $16$、高 $12$，別忘乘以 $\\frac{1}{2}$，得出面積為 $96\\text{ cm}^2$（選 C）。",
          en: "With base $16$ and height $12$, $\\mathrm{Area}(\\triangle ABC) = \\frac{1}{2} \\times 16 \\times 12 = 96\\text{ cm}^2$ (Option C).",
        },
        highlightId: "h-fwd-15q15-4",
        reasonChips: [
          {
            id: "rc-15q15-f4",
            label: { "zh-HK": "½ × 16 × 12 = 96 cm²", en: "½ × 16 × 12 = 96 cm²" },
            highlightId: "h-fwd-15q15-4",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "C"], tone: "target", strokeHidden: true, label: "96 cm²", labelOffset: [22, 16] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "熟背四大常用畢氏數組（$3\\text{-}4\\text{-}5$、$5\\text{-}12\\text{-}13$、$8\\text{-}15\\text{-}17$、$7\\text{-}24\\text{-}25$），像這題三組數組（$6\\text{-}8\\text{-}10$、$5\\text{-}12\\text{-}13$、$12\\text{-}16\\text{-}20$）連計算機都不用按！",
      en: "Knowing the classic triples ($3\\text{-}4\\text{-}5$ and $5\\text{-}12\\text{-}13$) lets you read $CN = 8$, $AN = 12$, $AB = 12$, and $\\mathrm{Area} = 96\\text{ cm}^2$ almost instantly!",
    },
    commonTrap: {
      "zh-HK": "算面積時忘記乘以 $\\frac{1}{2}$ 而算成 $16 \\times 12 = 192\\text{ cm}^2$（選 D），或看錯題目問成 $\\triangle CDN = 24$（選 A）／$\\triangle AEN = 30$（選 B）！",
      en: "Forgetting the $\\frac{1}{2}$ gives $16 \\times 12 = 192$ (Option D), while computing $\\triangle CDN = 24$ or $\\triangle AEN = 30$ picks A or B!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "算成了左上小三角形 $\\mathrm{Area}(\\triangle CDN) = \\frac{1}{2} \\times 6 \\times 8 = 24\\text{ cm}^2$。", en: "Computed $\\mathrm{Area}(\\triangle CDN) = 24\\text{ cm}^2$." },
        check: { "zh-HK": "題目求的是大直角三角形 $\\triangle ABC = 96\\text{ cm}^2$。", en: "Target is $\\triangle ABC = 96\\text{ cm}^2$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "算成了上方三角形 $\\mathrm{Area}(\\triangle AEN) = \\frac{1}{2} \\times 5 \\times 12 = 30\\text{ cm}^2$。", en: "Computed $\\mathrm{Area}(\\triangle AEN) = 30\\text{ cm}^2$." },
        check: { "zh-HK": "須合併 $AC = 20$ 求 $AB = 12$，得 $\\triangle ABC = 96\\text{ cm}^2$。", en: "$AC = 20 \\implies AB = 12 \\implies 96\\text{ cm}^2$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$96\\text{ cm}^2$。", en: "Correct: $96\\text{ cm}^2$." },
        check: { "zh-HK": "驗算三組直角：$6^2+8^2=10^2$、$5^2+12^2=13^2$、$12^2+16^2=20^2$，面積 $= \\frac{1}{2}(16)(12) = 96\\text{ cm}^2$！", en: "All three right triangles check out: $\\mathrm{Area} = 96\\text{ cm}^2$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "忘了乘以 $\\frac{1}{2}$，直接用 $16 \\times 12 = 192\\text{ cm}^2$！", en: "Forgot $\\frac{1}{2}$ and computed $16 \\times 12 = 192\\text{ cm}^2$." },
        check: { "zh-HK": "三角形面積須除以 $2$：$192 \\div 2 = 96\\text{ cm}^2$。", en: "Divide by $2$ for triangle area: $96\\text{ cm}^2$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\mathrm{Area}(\\triangle ABC)$", en: "Target: $\\mathrm{Area}(\\triangle ABC)$" },
        polygons: [{ points: ["A", "B", "C"], tone: "target", label: "?", labelOffset: [22, 16] }],
      },
      "h-given-dn": {
        id: "h-given-dn",
        caption: { "zh-HK": "題幹直接資料：$DN = 6\\text{ cm}$，$EN = 5\\text{ cm}$", en: "Direct stem data: $DN = 6$, $EN = 5$" },
        segments: [
          { a: "D", b: "N", tone: "primary", label: "DN = 6", labelOffset: [-34, 14] },
          { a: "E", b: "N", tone: "primary", label: "EN = 5", labelOffset: [34, -8] },
        ],
      },
      "h-fwd-15q15-1": {
        id: "h-fwd-15q15-1",
        caption: { "zh-HK": "直角 $\\triangle CDN$（$6\\text{-}8\\text{-}10$）：$CN = 8\\text{ cm}$", en: "Right $\\triangle CDN$: $CN = 8\\text{ cm}$" },
        polygons: [{ points: ["C", "D", "N"], tone: "secondary" }],
        segments: [{ a: "C", b: "N", tone: "derived", label: "8", labelOffset: [10, 14] }],
      },
      "h-fwd-15q15-2": {
        id: "h-fwd-15q15-2",
        caption: { "zh-HK": "直角 $\\triangle AEN$（$5\\text{-}12\\text{-}13$）：$AN = 12 \\implies AC = 20$", en: "Right $\\triangle AEN$: $AN = 12 \\implies AC = 20$" },
        polygons: [{ points: ["A", "E", "N"], tone: "secondary" }],
        segments: [{ a: "A", b: "N", tone: "derived", label: "12", labelOffset: [12, 14] }],
      },
      "h-fwd-15q15-3": {
        id: "h-fwd-15q15-3",
        caption: { "zh-HK": "直角 $\\triangle ABC$（$12\\text{-}16\\text{-}20$）：高 $AB = 12\\text{ cm}$", en: "Right $\\triangle ABC$: $AB = 12\\text{ cm}$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
        segments: [{ a: "A", b: "B", tone: "derived", label: "12", labelOffset: [18, 0] }],
      },
      "h-fwd-15q15-4": {
        id: "h-fwd-15q15-4",
        caption: { "zh-HK": "$\\mathrm{Area}(\\triangle ABC) = \\frac{1}{2} \\times 16 \\times 12 = 96\\text{ cm}^2$", en: "$\\mathrm{Area}(\\triangle ABC) = 96\\text{ cm}^2$" },
        polygons: [{ points: ["A", "B", "C"], tone: "target", label: "96 cm²", labelOffset: [22, 16] }],
      },
    },
  },
];
