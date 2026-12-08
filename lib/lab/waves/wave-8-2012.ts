import type { LabPrototype } from "../types.ts";

export const WAVE_8_2012: LabPrototype[] = [
  {
    id: "dse-2012-p2-q41",
    questionId: "dse-2012-p2-q41",
    wave: 8,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 8 · 雙圓切線配圓內接四邊形（Section B）",
      en: "Wave 8 · Semicircle Tangent + Cyclic Quadrilateral (Section B)",
    },
    title: {
      "zh-HK": "2012 P2 Q41 · 連輔助線 $OB, OC$：外角 $24^{\\circ} \\to$ 交錯弓形角 $24^{\\circ} \\to$ 對角互補秒出 $36^{\\circ}$",
      en: "2012 P2 Q41 · Join $OB, OC$: Ext. $24^{\\circ} \\to$ Alt. Segment $24^{\\circ} \\to$ Cyclic Quad $36^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 交錯弓形的圓周角與圓內接四邊形對角",
      en: "cp-11 Basic Properties of Circles · Angle in Alt. Segment & Cyclic Quad",
    },
    summary: {
      "zh-HK":
        "2012 乙部壓軸雙圓題，連起底部兩條短短的輔助線 $OB$ 和 $OC$ 立即四步破關！第一，$O$ 是半圓 $PBQ$ 的圓心，半徑相等 $OP = OB$ 得等腰底角 $\\angle OBP = 12^{\\circ}$，由 $\\triangle OBP$ 外角得 $\\angle BOQ = 24^{\\circ}$；第二，切線 $PQ$ 切圓 $ABC$ 於 $O$，由交錯弓形的圓周角把 $\\angle BOQ = 24^{\\circ}$ 直接搬成 $\\angle OCB = 24^{\\circ}$；第三，在 $\\triangle OBC$ 內角和得 $\\angle BOC = 180^{\\circ} - 12^{\\circ} - 24^{\\circ} = 144^{\\circ}$；第四，$A, B, O, C$ 共圓，圓內接四邊形對角互補立得 $\\angle BAC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ}$！",
      en: "Join two short auxiliary chords $OB$ and $OC$ to unlock the whole figure! First, semicircle radii $OP = OB$ give $\\angle OBP = 12^{\\circ}$ and exterior angle $\\angle BOQ = 24^{\\circ}$. Second, tangent $PQ$ to circle $ABOC$ at $O$ gives $\\angle OCB = \\angle BOQ = 24^{\\circ}$ ($\\angle$ in alt. segment). Third, in $\\triangle OBC$, $\\angle BOC = 180^{\\circ} - 12^{\\circ} - 24^{\\circ} = 144^{\\circ}$. Fourth, opposite angles of cyclic quadrilateral $ABOC$ give $\\angle BAC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$PQ$ 是圓 $ABC$ 在 $O$ 的切線", en: "$PQ$ is the tangent to the circle $ABC$ at $O$" },
        translationId: "t-alt-ocb",
      },
      { text: { "zh-HK": "，其中 ", en: ", where " } },
      {
        text: { "zh-HK": "$O$ 是半圓 $PBQ$ 的圓心。已知 $BCP$ 是一條直線。若 $\\angle BPQ = 12^{\\circ}$", en: "$O$ is the centre of the semicircle $PBQ$. It is given that $BCP$ is a straight line. If $\\angle BPQ = 12^{\\circ}$" },
        translationId: "t-semi-obp",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle BAC =$", en: "$\\angle BAC =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q41-12-bpq",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角度", en: "Given angle" },
        stemFact: { "zh-HK": "$\\angle BPQ = 12^{\\circ}$", en: "$\\angle BPQ = 12^{\\circ}$" },
        markNote: {
          "zh-HK": "在左端頂點 $P$ 狹角標出 $\\angle BPQ = 12^{\\circ}$",
          en: "Mark $\\angle BPQ = 12^{\\circ}$ at $P$",
        },
        highlightId: "h-given-bpq",
        persistentOverlay: {
          angles: [
            { vertex: "P", arm1: "B", arm2: "Q", tone: "primary", label: "12°", radius: 78, labelOffset: [-34, 22] },
          ],
        },
      },
      {
        id: "dm-q41-12-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle BAC$", en: "Find $\\angle BAC$" },
        markNote: {
          "zh-HK": "在頂端頂點 $A$ 標上紅色「?」",
          en: "Mark target $\\angle BAC$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "A", arm1: "C", arm2: "B", tone: "target", label: "?", radius: 36 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-semi-obp",
        cue: {
          "zh-HK": "$O$ 是半圓 $PBQ$ 的圓心，$\\angle BPQ = 12^{\\circ}$",
          en: "$O$ is the centre of semicircle $PBQ$, $\\angle BPQ = 12^{\\circ}$",
        },
        translation: {
          "zh-HK": "半圓 $PBQ$ 的半徑 $OP = OB$！連起輔助線 $OB$ 後，由等腰三角形底角得 $\\angle OBP = \\angle BPQ = 12^{\\circ}$，再由 $\\triangle OBP$ 外角立即把切線旁夾角 $\\angle BOQ$ 表示為 $\\angle OPB + \\angle OBP$（即兩倍於已知底角）！",
          en: "Joining semicircle radius $OB$, equal radii $OP = OB$ give $\\angle OBP = \\angle BPQ = 12^{\\circ}$, and the exterior angle of $\\triangle OBP$ expresses tangent-chord angle $\\angle BOQ = \\angle OPB + \\angle OBP$!",
        },
        figureAction: {
          "zh-HK": "預覽半徑 $OB$，標出等腰底角 $\\angle OBP$ 與外角 $\\angle BOQ$",
          en: "Preview $OB$ and mark base angle $\\angle OBP$ and exterior angle $\\angle BOQ$",
        },
        highlightId: "h-t-obp",
        reasonChips: [
          {
            id: "rc-12q41-t1",
            label: { "zh-HK": "等腰底角＋△外角 (∠BOQ)", en: "isos. △ + ext. ∠ of △ (∠BOQ)" },
            highlightId: "h-t-obp",
          },
        ],
      },
      {
        id: "t-alt-ocb",
        cue: {
          "zh-HK": "$PQ$ 是圓 $ABC$ 在 $O$ 的切線，連弦 $OC$ 構建圓內接四邊形 $ABOC$",
          en: "$PQ$ is tangent to circle $ABC$ at $O$; join chord $OC$ to form cyclic quad $ABOC$",
        },
        translation: {
          "zh-HK": "$O$ 也在圓 $ABC$ 上且 $PQ$ 是切線！補上弦 $OC$ 後，由交錯弓形的圓周角直接把切線夾角搬到 $\\angle OCB = \\angle BOQ$；於 $\\triangle OBC$ 內角和可得 $\\angle BOC$，最後由圓內接四邊形 $ABOC$ 對角互補即解出 $\\angle BAC = 180^{\\circ} - \\angle BOC$！",
          en: "Joining chord $OC$, $\\angle$ in alt. segment transfers the tangent-chord angle to $\\angle OCB = \\angle BOQ$; angle sum of $\\triangle OBC$ then determines $\\angle BOC$, and opposite angles of cyclic quad $ABOC$ give $\\angle BAC = 180^{\\circ} - \\angle BOC$!",
        },
        figureAction: {
          "zh-HK": "預覽弦 $OC$，把 $\\angle BOQ$ 搬到 $\\angle OCB$ 並標亮圓內接四邊形 $ABOC$",
          en: "Preview $OC$, transfer $\\angle BOQ$ to $\\angle OCB$, and highlight cyclic quad $ABOC$",
        },
        highlightId: "h-t-alt-ocb",
        reasonChips: [
          {
            id: "rc-12q41-t2",
            label: { "zh-HK": "交錯弓形的圓周角＋圓內接四邊形對角", en: "alt. seg. + opp. ∠s, cyclic quad." },
            highlightId: "h-t-alt-ocb",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "12q41-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連輔助線 $OB, OC$ 組成圓內接四邊形 $ABOC$，把 $\\angle BAC$ 轉成找對角 $\\angle BOC$",
          en: "Goal: join $OB, OC$ to form cyclic quad $ABOC$ so $\\angle BAC = 180^{\\circ} - \\angle BOC$",
        },
        questionPrompt: {
          "zh-HK": "切點 $O$ 就在圓 $ABC$ 上！連起哪兩條線可以把頂端目標 $\\angle BAC$ 直接接到下方的切點 $O$？",
          en: "Which two auxiliary chords connect $B$ and $C$ to point of tangency $O$ to form a cyclic quad?",
        },
        move: {
          "zh-HK": "連 $OB$ 和 $OC$！四點 $A, B, O, C$ 共圓，由圓內接四邊形對角知 $\\angle BAC = 180^{\\circ} - \\angle BOC$，只要先求出對角 $\\angle BOC$ 就完事！",
          en: "Join $OB$ and $OC$! Opposite angles of cyclic quad $ABOC$ give $\\angle BAC = 180^{\\circ} - \\angle BOC$, so we only need $\\angle BOC$!",
        },
        needsLabel: {
          "zh-HK": "在 $\\triangle OBC$ 中求 $\\angle BOC$",
          en: "Find $\\angle BOC$ inside $\\triangle OBC$",
        },
        reasoning: {
          from: { "zh-HK": "圓內接四邊形 ABOC 的對角 ∠BOC", en: "Opposite angle ∠BOC of cyclic quad ABOC" },
          theorem: { "zh-HK": "圓內接四邊形對角 (opp. ∠s, cyclic quad.)", en: "Opposite angles of cyclic quad (opp. ∠s, cyclic quad.)" },
          to: { "zh-HK": "目標角 ∠BAC = 180° − ∠BOC", en: "Target angle ∠BAC = 180° − ∠BOC" },
        },
        unlockAuxOps: [
          { op: "addSegment", a: "O", b: "B", role: "solution", solutionStep: 1 },
          { op: "addSegment", a: "O", b: "C", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-12q41-4",
        reasonChips: [
          {
            id: "rc-12q41-l0",
            label: { "zh-HK": "圓內接四邊形對角 (∠BAC = 180° − ∠BOC)", en: "opp. ∠s, cyclic quad." },
            highlightId: "h-fwd-12q41-4",
          },
        ],
      },
      {
        id: "12q41-l1",
        layer: 1,
        kind: "subgoal",
        targetExpr: {
          "zh-HK": "在 $\\triangle OBC$ 由內角和寫出 $\\angle BOC = 180^{\\circ} - \\angle OBC - \\angle OCB$，再由交錯弓形的圓周角轉化 $\\angle OCB = \\angle BOQ$",
          en: "In $\\triangle OBC$, $\\angle BOC = 180^{\\circ} - \\angle OBC - \\angle OCB$, with $\\angle OCB = \\angle BOQ$ by $\\angle$ in alt. segment",
        },
        questionPrompt: {
          "zh-HK": "在 $\\triangle OBC$ 中求 $\\angle BOC$ 需要 $\\angle OBC$ 與 $\\angle OCB$——切線 $PQ$ 切圓於 $O$，哪個圓定理能把 $\\angle OCB$ 接到切線旁的 $\\angle BOQ$？",
          en: "To find $\\angle BOC$ in $\\triangle OBC$, which circle theorem links $\\angle OCB$ to tangent-chord angle $\\angle BOQ$?",
        },
        move: {
          "zh-HK": "由三角形內角和得 $\\angle BOC = 180^{\\circ} - \\angle OBC - \\angle OCB$；又 $PQ$ 切圓 $ABOC$ 於 $O$，由交錯弓形的圓周角得 $\\angle OCB = \\angle BOQ$，只差先求 $\\angle OBC$ 與 $\\angle BOQ$！",
          en: "Angle sum of $\\triangle OBC$ gives $\\angle BOC = 180^{\\circ} - \\angle OBC - \\angle OCB$, and $\\angle$ in alt. segment gives $\\angle OCB = \\angle BOQ$, leaving only $\\angle OBC$ and $\\angle BOQ$!",
        },
        needsLabel: {
          "zh-HK": "在等腰 $\\triangle OBP$ 求 $\\angle OBC$ 與外角 $\\angle BOQ$",
          en: "Find $\\angle OBC$ and exterior $\\angle BOQ$ in isosceles $\\triangle OBP$",
        },
        reasoning: {
          from: { "zh-HK": "切線 PQ 切圓於 O、弦 OB 及待求的 ∠OBC 與 ∠BOQ", en: "Tangent PQ at O, chord OB & needed angles ∠OBC and ∠BOQ" },
          theorem: { "zh-HK": "三角形內角和 (∠ sum of △) + 交錯弓形的圓周角 (∠ in alt. segment)", en: "Angle sum of △OBC + ∠ in alt. segment" },
          to: { "zh-HK": "∠OCB = ∠BOQ 且 ∠BOC = 180° − ∠OBC − ∠OCB", en: "∠OCB = ∠BOQ & ∠BOC = 180° − ∠OBC − ∠OCB" },
        },
        highlightId: "h-fwd-12q41-2",
        reasonChips: [
          {
            id: "rc-12q41-l1",
            label: { "zh-HK": "△OBC 內角和＋交錯弓形的圓周角 (∠OCB = ∠BOQ)", en: "∠ sum of △ + ∠ in alt. segment" },
            highlightId: "h-fwd-12q41-2",
          },
        ],
        proofReasons: [
          { id: "angle-sum-tri", zh: "三角形內角和", en: "∠ sum of △" },
          { id: "alt-segment", zh: "交錯弓形的圓周角", en: "∠ in alt. segment" },
        ],
      },
      {
        id: "12q41-l2",
        layer: 2,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：半圓半徑 $OP = OB$ 配 $\\angle BPQ = 12^{\\circ}$，同時推出 $\\angle OBC$ 與外角 $\\angle BOQ$",
          en: "Reaches givens: semicircle radii $OP = OB$ and $\\angle BPQ = 12^{\\circ}$ determine both $\\angle OBC$ and ext. $\\angle BOQ$",
        },
        questionPrompt: {
          "zh-HK": "在等腰 $\\triangle OBP$（$OP = OB$）中，由題幹已知 $\\angle BPQ = 12^{\\circ}$ 如何同時推出 $\\angle OBC$ 與外角 $\\angle BOQ$？",
          en: "In isosceles $\\triangle OBP$ ($OP = OB$), how does given $\\angle BPQ = 12^{\\circ}$ determine both $\\angle OBC$ and exterior angle $\\angle BOQ$?",
        },
        move: {
          "zh-HK": "由同圓半徑相等 $OP = OB$ 與等腰三角形底角得 $\\angle OBC = \\angle OPB = 12^{\\circ}$，再由 $\\triangle OBP$ 的三角形外角把 $\\angle BOQ$ 寫成 $\\angle OPB + \\angle OBP$，全鏈至此接通已知！",
          en: "Equal radii $OP = OB$ and base angles of isosceles $\\triangle OBP$ give $\\angle OBC = \\angle OPB = 12^{\\circ}$, and exterior angle of $\\triangle OBP$ gives $\\angle BOQ = \\angle OPB + \\angle OBP$, connecting the chain to the givens!",
        },
        reasoning: {
          from: { "zh-HK": "半圓半徑 OP = OB 與題幹已知 ∠BPQ = 12°", en: "Semicircle radii OP = OB & given ∠BPQ = 12°" },
          theorem: { "zh-HK": "同圓半徑相等 (radii) + 等腰△底角 (base ∠s, isos. △) + △外角 (ext. ∠ of △)", en: "Equal radii + base ∠s of isos. △ + ext. ∠ of △" },
          to: { "zh-HK": "∠OBC = 12° 及 ∠BOQ = ∠OPB + ∠OBP", en: "∠OBC = 12° & ∠BOQ = ∠OPB + ∠OBP" },
        },
        highlightId: "h-fwd-12q41-1",
        reasonChips: [
          {
            id: "rc-12q41-l2",
            label: { "zh-HK": "同圓半徑相等＋等腰底角＋△外角 (∠OBC, ∠BOQ)", en: "radii + base ∠s, isos. △ + ext. ∠" },
            highlightId: "h-fwd-12q41-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連半徑 $OB$，由等腰底角與外角求 $\\angle OBC = 12^{\\circ}$、$\\angle BOQ = 24^{\\circ}$", en: "Join $OB$: isosceles base angles and ext. angle give $12^{\\circ}$ and $24^{\\circ}$" },
        latex: [
          "OP = OB \\; (\\text{半徑相等}) \\implies \\angle OBC = \\angle BPQ = 12^{\\circ} \\quad (\\text{等腰}\\triangle\\text{底角})",
          "\\angle BOQ = 12^{\\circ} + 12^{\\circ} = 24^{\\circ} \\quad (\\triangle\\text{外角})",
        ],
        explanation: {
          "zh-HK": "連接半圓半徑 $OB$（與 $OP$ 相等），由等腰三角形底角得 $\\angle OBC = 12^{\\circ}$，再由 $\\triangle OBP$ 外角得 $\\angle BOQ = 24^{\\circ}$。",
          en: "Join radius $OB = OP$: base angles give $\\angle OBC = 12^{\\circ}$ and exterior angle of $\\triangle OBP$ gives $\\angle BOQ = 24^{\\circ}$.",
        },
        highlightId: "h-fwd-12q41-1",
        reasonChips: [
          {
            id: "rc-12q41-f1",
            label: { "zh-HK": "等腰底角 (12°) ＋ △外角 (24°)", en: "isos. (12°) + ext. ∠ (24°)" },
            highlightId: "h-fwd-12q41-1",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "O", arm2: "C", tone: "derived", label: "12°", radius: 64, labelOffset: [58, -32] },
                { vertex: "O", arm1: "B", arm2: "Q", tone: "derived", label: "24°", radius: 52, labelOffset: [4, 2] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連弦 $OC$，由交錯弓形的圓周角得 $\\angle OCB = 24^{\\circ}$", en: "Join $OC$: angle in alternate segment gives $\\angle OCB = 24^{\\circ}$" },
        latex: "\\angle OCB = \\angle BOQ = 24^{\\circ} \\quad (\\text{交錯弓形的圓周角})",
        explanation: {
          "zh-HK": "連接弦 $OC$。$PQ$ 為圓 $ABOC$ 在 $O$ 的切線，由交錯弓形的圓周角立得 $\\angle OCB = \\angle BOQ = 24^{\\circ}$。",
          en: "Join $OC$. Since $PQ$ is tangent to circle $ABOC$ at $O$, $\\angle$ in alt. segment gives $\\angle OCB = \\angle BOQ = 24^{\\circ}$.",
        },
        highlightId: "h-fwd-12q41-2",
        calloutOffset: [-155, -115],
        reasonChips: [
          {
            id: "rc-12q41-f2",
            label: { "zh-HK": "交錯弓形的圓周角 (∠OCB = 24°)", en: "∠ in alt. segment (24°)" },
            highlightId: "h-fwd-12q41-2",
            derivedOverlay: {
              angles: [
                { vertex: "C", arm1: "O", arm2: "B", tone: "derived", label: "24°", radius: 50, labelOffset: [-48, -22] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "在 $\\triangle OBC$ 內角和求出 $\\angle BOC = 144^{\\circ}$", en: "Angle sum of $\\triangle OBC$ gives $\\angle BOC = 144^{\\circ}$" },
        latex: "\\angle BOC = 180^{\\circ} - 12^{\\circ} - 24^{\\circ} = 144^{\\circ} \\quad (\\triangle\\text{內角和})",
        explanation: {
          "zh-HK": "在 $\\triangle OBC$ 中以 $180^{\\circ}$ 減去 $12^{\\circ}$ 與 $24^{\\circ}$，求得鈍角 $\\angle BOC = 144^{\\circ}$。",
          en: "By angle sum of $\\triangle OBC$, $\\angle BOC = 180^{\\circ} - 12^{\\circ} - 24^{\\circ} = 144^{\\circ}$.",
        },
        highlightId: "h-fwd-12q41-3",
        calloutOffset: [129, -229],
        reasonChips: [
          {
            id: "rc-12q41-f3",
            label: { "zh-HK": "△OBC 內角和 (144°)", en: "∠ sum of △OBC (144°)" },
            highlightId: "h-fwd-12q41-3",
            derivedOverlay: {
              angles: [
                { vertex: "O", arm1: "C", arm2: "B", tone: "derived", label: "144°", radius: 22, labelOffset: [4, -18] },
              ],
            },
          },
        ],
      },
      {
        step: 4,
        title: { "zh-HK": "由圓內接四邊形 $ABOC$ 對角互補算出 $\\angle BAC = 36^{\\circ}$", en: "Opposite angles of cyclic quad $ABOC$ give $\\angle BAC = 36^{\\circ}$" },
        latex: "\\angle BAC = 180^{\\circ} - \\angle BOC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ} \\quad (\\text{圓內接四邊形對角，選 C})",
        explanation: {
          "zh-HK": "$A, B, O, C$ 四點共圓，由圓內接四邊形對角互補得出 $\\angle BAC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ}$（選 C）。",
          en: "Since $ABOC$ is cyclic, $\\angle BAC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-12q41-4",
        reasonChips: [
          {
            id: "rc-12q41-f4",
            label: { "zh-HK": "圓內接四邊形對角 (36°)", en: "opp. ∠s, cyclic quad. (36°)" },
            highlightId: "h-fwd-12q41-4",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "C", arm2: "B", tone: "target", label: "36°", radius: 36 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "這題藏了雙重身份：點 $O$ 既是半圓 $PBQ$ 的圓心（送等腰 $OP = OB$），又是圓 $ABOC$ 上的切點！連 $OB, OC$ 後直接轉進圓內接四邊形對角互補，比算弧度快一倍！",
      en: "Point $O$ plays two roles: centre of semicircle $PBQ$ ($OP = OB$) and point of tangency on circle $ABOC$—joining $OB, OC$ closes the loop via cyclic quad $ABOC$!",
    },
    commonTrap: {
      "zh-HK": "把 $\\angle BOQ = 24^{\\circ}$ 誤當 $\\angle BAC$（選 B），忘記 $24^{\\circ}$ 只是 $\\angle OAB$（還缺 $\\angle OAC = 12^{\\circ}$），或停在 $24^{\\circ}$ 的一半 $18^{\\circ}$（選 A）！",
      en: "Picking $\\angle BOQ = 24^{\\circ}$ (Option B) forgets that $\\angle BAC$ equals $\\angle OAB + \\angle OAC = 24^{\\circ} + 12^{\\circ} = 36^{\\circ}$!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤將 $36^{\\circ}$ 除以 $2$ 得 $18^{\\circ}$。", en: "Halved $36^{\\circ}$ to $18^{\\circ}$." },
        check: { "zh-HK": "圓內接四邊形對角互補得 $180^{\\circ} - 144^{\\circ} = 36^{\\circ}$。", en: "$180^{\\circ} - 144^{\\circ} = 36^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "錯將 $\\angle BOQ = 24^{\\circ}$ 直接當作整個 $\\angle BAC$。", en: "Used $\\angle BOQ = 24^{\\circ}$ directly." },
        check: { "zh-HK": "$\\angle BAC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ}$。", en: "$\\angle BAC = 36^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$36^{\\circ}$。", en: "Correct: $36^{\\circ}$." },
        check: { "zh-HK": "驗算：$\\angle BAC = \\angle OAB + \\angle OAC = 24^{\\circ} + 12^{\\circ} = 36^{\\circ}$，雙法完全一致！", en: "Check: $\\angle OAB + \\angle OAC = 24^{\\circ} + 12^{\\circ} = 36^{\\circ}$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "錯用 $90^{\\circ} - 36^{\\circ} = 54^{\\circ}$。", en: "Subtracted $36^{\\circ}$ from $90^{\\circ}$ ($54^{\\circ}$)." },
        check: { "zh-HK": "目標角是 $180^{\\circ} - 144^{\\circ} = 36^{\\circ}$。", en: "$180^{\\circ} - 144^{\\circ} = 36^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle BAC$", en: "Target: $\\angle BAC$" },
        angles: [{ vertex: "A", arm1: "C", arm2: "B", tone: "target", label: "?", radius: 36 }],
      },
      "h-given-bpq": {
        id: "h-given-bpq",
        caption: { "zh-HK": "題幹直接資料：$\\angle BPQ = 12^{\\circ}$", en: "Direct stem data: $\\angle BPQ = 12^{\\circ}$" },
        angles: [{ vertex: "P", arm1: "B", arm2: "Q", tone: "primary", label: "12°", radius: 78, labelOffset: [-34, 22] }],
      },
      "h-t-obp": {
        id: "h-t-obp",
        caption: { "zh-HK": "預覽半徑 $OB$：等腰 $\\triangle OBP$ 得 $12^{\\circ}$ 與外角 $\\angle BOQ = 24^{\\circ}$", en: "Preview $OB$: $12^{\\circ}$ and ext. $\\angle BOQ = 24^{\\circ}$" },
        segments: [{ a: "O", b: "B", tone: "secondary", dashed: true }],
        polygons: [{ points: ["O", "B", "P"], tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "O", arm2: "C", tone: "derived", label: "12°", radius: 64, labelOffset: [58, -32] },
          { vertex: "O", arm1: "B", arm2: "Q", tone: "derived", label: "24°", radius: 52, labelOffset: [4, 2] },
        ],
      },
      "h-t-alt-ocb": {
        id: "h-t-alt-ocb",
        caption: { "zh-HK": "預覽弦 $OC$：交錯弓形的圓周角得 $\\angle OCB = 24^{\\circ}$", en: "Preview $OC$: $\\angle OCB = 24^{\\circ}$" },
        segments: [
          { a: "O", b: "B", tone: "secondary", dashed: true },
          { a: "O", b: "C", tone: "secondary", dashed: true },
        ],
        angles: [
          { vertex: "O", arm1: "B", arm2: "Q", tone: "secondary", label: "24°", radius: 52, labelOffset: [4, 2] },
          { vertex: "C", arm1: "O", arm2: "B", tone: "derived", label: "24°", radius: 50, labelOffset: [-48, -22] },
        ],
      },
      "h-fwd-12q41-1": {
        id: "h-fwd-12q41-1",
        caption: { "zh-HK": "等腰 $\\triangle OBP$ 底角 $12^{\\circ}$ 與外角 $\\angle BOQ = 24^{\\circ}$", en: "Isos. $\\triangle OBP$: $12^{\\circ}$ and $\\angle BOQ = 24^{\\circ}$" },
        polygons: [{ points: ["O", "B", "P"], tone: "secondary" }],
        angles: [
          { vertex: "B", arm1: "O", arm2: "C", tone: "derived", label: "12°", radius: 64, labelOffset: [58, -32] },
          { vertex: "O", arm1: "B", arm2: "Q", tone: "derived", label: "24°", radius: 52, labelOffset: [4, 2] },
        ],
      },
      "h-fwd-12q41-2": {
        id: "h-fwd-12q41-2",
        caption: { "zh-HK": "交錯弓形的圓周角：$\\angle OCB = \\angle BOQ = 24^{\\circ}$", en: "$\\angle$ in alt. segment: $\\angle OCB = 24^{\\circ}$" },
        angles: [
          { vertex: "O", arm1: "B", arm2: "Q", tone: "secondary", label: "24°", radius: 52, labelOffset: [4, 2] },
          { vertex: "C", arm1: "O", arm2: "B", tone: "derived", label: "24°", radius: 50, labelOffset: [-48, -22] },
        ],
      },
      "h-fwd-12q41-3": {
        id: "h-fwd-12q41-3",
        caption: { "zh-HK": "$\\triangle OBC$ 內角和：$\\angle BOC = 180^{\\circ} - 12^{\\circ} - 24^{\\circ} = 144^{\\circ}$", en: "$\\angle$ sum of $\\triangle OBC$: $\\angle BOC = 144^{\\circ}$" },
        polygons: [{ points: ["O", "B", "C"], tone: "secondary" }],
        angles: [
          { vertex: "O", arm1: "C", arm2: "B", tone: "derived", label: "144°", radius: 22, labelOffset: [4, -18] },
        ],
      },
      "h-fwd-12q41-4": {
        id: "h-fwd-12q41-4",
        caption: { "zh-HK": "圓內接四邊形 $ABOC$ 對角互補：$\\angle BAC = 180^{\\circ} - 144^{\\circ} = 36^{\\circ}$", en: "Cyclic quad $ABOC$: $\\angle BAC = 36^{\\circ}$" },
        polygons: [{ points: ["A", "C", "O", "B"], tone: "secondary" }],
        angles: [
          { vertex: "O", arm1: "C", arm2: "B", tone: "secondary", label: "144°", radius: 22, labelOffset: [4, -18] },
          { vertex: "A", arm1: "C", arm2: "B", tone: "target", label: "36°", radius: 36 },
        ],
      },
    },
  },
  {
    id: "dse-2012-p2-q21",
    questionId: "dse-2012-p2-q21",
    wave: 8,
    topicIds: ["cp-11", "jr-16"],
    badge: {
      "zh-HK": "Wave 8 · 連雙半徑造等邊三角形求陰影面積（Section A）",
      en: "Wave 8 · Radii Form Equilateral △ for Shaded Area (Section A)",
    },
    title: {
      "zh-HK": "2012 P2 Q21 · 連半徑 $OC, OD$ 藏著等邊 $60^{\\circ}$：半圓減弓形得 $(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$",
      en: "2012 P2 Q21 · Join $OC, OD$ ($60^{\\circ}$ Equil. △): Semicircle $-$ Segment $= 12\\pi + 9\\sqrt{3}$",
    },
    topicTag: {
      "zh-HK": "cp-11 / jr-16 圓形與扇形面積 · 等邊三角形與弓形面積差",
      en: "cp-11 / jr-16 Circles & Sectors · Equilateral △ & Segment Area",
    },
    summary: {
      "zh-HK":
        "看到直徑 $AB = 12\\,\\mathrm{cm}$ 立刻反應半徑 $r = 6\\,\\mathrm{cm}$——竟然跟弦長 $CD = 6\\,\\mathrm{cm}$ 完全一樣！連起兩條輔助半徑 $OC, OD$，瞬間浮現邊長 $6$ 的等邊三角形 $\\triangle OCD$（圓心角 $\\angle COD = 60^{\\circ}$）！陰影區域就是「整個下半圓 $18\\pi$」扣掉底部那小塊「白色弓形（扇形 $6\\pi$ 減去等邊三角形 $9\\sqrt{3}$）」，小心去括號變號：$\\text{陰影} = 18\\pi - (6\\pi - 9\\sqrt{3}) = (12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$！",
      en: "Diameter $AB = 12$ gives radius $r = 6$, matching chord $CD = 6$! Joining radii $OC$ and $OD$ forms equilateral $\\triangle OCD$ ($\\angle COD = 60^{\\circ}$). The shaded area is the semicircle ($18\\pi$) minus the white minor segment ($6\\pi - 9\\sqrt{3}$), which simplifies to $18\\pi - (6\\pi - 9\\sqrt{3}) = (12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$AB$ 是圓 $ABCD$ 的直徑。若 $AB = 12\\,\\mathrm{cm}$", en: "$AB$ is a diameter of the circle $ABCD$. If $AB = 12\\,\\mathrm{cm}$" },
        translationId: "t-radius-6",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$CD = 6\\,\\mathrm{cm}$", en: "$CD = 6\\,\\mathrm{cm}$" },
        translationId: "t-equil-60",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "陰影區域的面積是", en: "the area of the shaded region is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q21-12-ab",
        kind: "ratio",
        kindLabel: { "zh-HK": "直徑與半徑", en: "Diameter & radius" },
        stemFact: { "zh-HK": "$AB = 12\\,\\mathrm{cm} \\implies r = 6\\,\\mathrm{cm}$", en: "$AB = 12\\,\\mathrm{cm} \\implies r = 6\\,\\mathrm{cm}$" },
        markNote: {
          "zh-HK": "在直徑 $AB$ 上標出 $OA = 6$ 與 $OB = 6$",
          en: "Mark radii $OA = 6$ and $OB = 6$ along diameter $AB$",
        },
        highlightId: "h-given-ab",
        persistentOverlay: {
          segments: [
            { a: "A", b: "O", tone: "primary", strokeHidden: true, label: "6", labelOffset: [-6, -16] },
            { a: "O", b: "B", tone: "primary", strokeHidden: true, label: "6", labelOffset: [-6, -16] },
          ],
        },
      },
      {
        id: "dm-q21-12-cd",
        kind: "equal",
        kindLabel: { "zh-HK": "等長弦", en: "Chord length" },
        stemFact: { "zh-HK": "$CD = 6\\,\\mathrm{cm}$", en: "$CD = 6\\,\\mathrm{cm}$" },
        markNote: {
          "zh-HK": "在底部弦 $CD$ 下方標出長度 $6$",
          en: "Mark chord $CD = 6$",
        },
        highlightId: "h-given-cd",
        persistentOverlay: {
          segments: [
            { a: "C", b: "D", tone: "primary", strokeHidden: true, label: "6", labelOffset: [8, 18] },
          ],
        },
      },
      {
        id: "dm-q21-12-target",
        kind: "target",
        kindLabel: { "zh-HK": "陰影面積", en: "Shaded area" },
        stemFact: { "zh-HK": "求陰影區域面積 $= \\text{半圓} - \\text{白色弓形}$", en: "Find shaded area $= \\text{semicircle} - \\text{minor segment}$" },
        markNote: {
          "zh-HK": "在陰影區域標上「陰影 = ?」",
          en: "Mark shaded region target '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, fillHidden: true, label: "?", labelOffset: [-62, -6] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-radius-6",
        cue: {
          "zh-HK": "直徑 $AB = 12\\,\\mathrm{cm}$（半徑 $r = 6\\,\\mathrm{cm}$），陰影為下半圓扣去底部弓形",
          en: "Diameter $AB = 12\\,\\mathrm{cm}$ ($r = 6\\,\\mathrm{cm}$): shaded region is semicircle minus minor segment",
        },
        translation: {
          "zh-HK": "半徑 $r = 6\\,\\mathrm{cm}$ 決定整個下半圓的面積 $\\frac{1}{2}\\pi r^2$，而陰影區域正好是「整個下半圓」切掉最底下那小塊白色弓形！只要求出白色弓形面積再相減即可。",
          en: "Radius $r = 6\\,\\mathrm{cm}$ fixes the lower semicircle area $\\frac{1}{2}\\pi r^2$, and the shaded region is that semicircle minus the white minor segment under chord $CD$!",
        },
        figureAction: {
          "zh-HK": "標出圓心 $O$ 與兩條半徑 $6$",
          en: "Highlight centre $O$ and radii $6$",
        },
        highlightId: "h-fwd-12q21-1",
        reasonChips: [
          {
            id: "rc-12q21-t1",
            label: { "zh-HK": "半圓面積 − 白色弓形", en: "Semicircle − minor segment" },
            highlightId: "h-fwd-12q21-1",
          },
        ],
      },
      {
        id: "t-equil-60",
        cue: {
          "zh-HK": "弦長 $CD = 6\\,\\mathrm{cm} = r$：連半徑 $OC, OD$ 造等邊三角形 $\\triangle OCD$",
          en: "Chord $CD = 6\\,\\mathrm{cm} = r$: join radii $OC, OD$ for equilateral $\\triangle OCD$",
        },
        translation: {
          "zh-HK": "因為 $OC = OD = CD = 6\\,\\mathrm{cm}$，三邊相等必是等邊三角形（等邊三角形性質），所以圓心角 $\\angle COD = 60^{\\circ}$！白色弓形就是「$60^{\\circ}$ 扇形 $OCD$ 減去等邊 $\\triangle OCD$」！",
          en: "Since $OC = OD = CD = 6\\,\\mathrm{cm}$, $\\triangle OCD$ is equilateral ($\\angle COD = 60^{\\circ}$)! The minor segment equals $60^{\\circ}$ sector $OCD$ minus equilateral $\\triangle OCD$.",
        },
        figureAction: {
          "zh-HK": "預覽半徑 $OC, OD$，標出等邊 $\\triangle OCD$ 與 $60^{\\circ}$",
          en: "Preview $OC, OD$ and mark equilateral $\\triangle OCD$ ($60^{\\circ}$)",
        },
        highlightId: "h-t-ocd",
        reasonChips: [
          {
            id: "rc-12q21-t2",
            label: { "zh-HK": "同圓半徑相等＋等邊三角形性質 (60°)", en: "radii + prop. of equil. △ (60°)" },
            highlightId: "h-t-ocd",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "12q21-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：把陰影面積拆成「半圓面積 $-$ 底部白色弓形 $CD$」",
          en: "Goal: write shaded area as semicircle area minus minor segment $CD$",
        },
        questionPrompt: {
          "zh-HK": "陰影形狀不規則，但加上底部那塊白色弓形剛好變成甚麼標準圖形？要怎麼連輔助線去算那塊白色弓形？",
          en: "What standard shape does the shaded region plus the white segment form, and which lines measure that segment?",
        },
        move: {
          "zh-HK": "合起來就是整個半圓！由同圓半徑相等連起輔助半徑 $OC$ 和 $OD$，就可以把白色弓形寫成「扇形 $OCD - \\triangle OCD$」！",
          en: "Together they form the whole semicircle! Join equal radii $OC$ and $OD$ so minor segment $CD =$ sector $OCD - \\triangle OCD$!",
        },
        needsLabel: {
          "zh-HK": "先由等邊三角形 $\\triangle OCD$ 求扇形與三角形面積",
          en: "Find sector $OCD$ and equilateral $\\triangle OCD$",
        },
        reasoning: {
          from: { "zh-HK": "半圓面積與半徑 OC, OD 圍成的扇形及 △OCD", en: "Semicircle area, sector OCD & △OCD via radii OC, OD" },
          theorem: { "zh-HK": "面積割補法 (半圓 − 弓形，弓形 = 扇形 − △)", en: "Area decomposition (semicircle − segment; segment = sector − △)" },
          to: { "zh-HK": "陰影面積 = 半圓 − (扇形 OCD − △OCD)", en: "Shaded area = semicircle − (sector OCD − △OCD)" },
        },
        unlockAuxOps: [
          { op: "addSegment", a: "O", b: "C", role: "solution", solutionStep: 1 },
          { op: "addSegment", a: "O", b: "D", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-12q21-2",
        reasonChips: [
          {
            id: "rc-12q21-l0",
            label: { "zh-HK": "同圓半徑相等：連 OC, OD 算弓形", en: "radii: join OC, OD for segment" },
            highlightId: "h-fwd-12q21-2",
          },
        ],
      },
      {
        id: "12q21-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：$OC = OD = CD = 6\\,\\mathrm{cm} \\implies \\angle COD = 60^{\\circ}$，鎖定扇形與等邊三角形面積",
          en: "Reaches givens: $OC = OD = CD = 6\\,\\mathrm{cm} \\implies \\angle COD = 60^{\\circ}$, fixing sector & triangle areas",
        },
        questionPrompt: {
          "zh-HK": "三邊同為 $6\\,\\mathrm{cm}$ 令 $\\triangle OCD$ 是甚麼三角形、圓心角 $\\angle COD$ 是多少度？特別留意半圓減去「扇形 $-$ 三角形」時去括號會怎樣變號？",
          en: "With all three sides equal to $6\\,\\mathrm{cm}$, what angle $\\angle COD$ follows, and what happens to the signs when subtracting (sector $-$ triangle) from the semicircle?",
        },
        move: {
          "zh-HK": "等邊三角形性質給出 $\\angle COD = 60^{\\circ}$，代入公式即可算半圓、扇形 $OCD$ 與 $\\triangle OCD$ 面積；去括號負負得正，變成「半圓 $-$ 扇形 $+ \\triangle OCD$」！",
          en: "Equilateral $\\triangle OCD$ gives $\\angle COD = 60^{\\circ}$, determining the semicircle, sector $OCD$, and $\\triangle OCD$; distributing the minus sign gives semicircle $-$ sector $+ \\triangle OCD$!",
        },
        reasoning: {
          from: { "zh-HK": "半徑 OC = OD = 6 cm 及已知弦長 CD = 6 cm", en: "Radii OC = OD = 6 cm & given chord CD = 6 cm" },
          theorem: { "zh-HK": "等邊三角形性質 (prop. of equil. △)", en: "Property of equilateral triangle (prop. of equil. △)" },
          to: { "zh-HK": "∠COD = 60°，決定扇形 OCD 與 △OCD 面積", en: "∠COD = 60°, determining sector OCD & △OCD areas" },
        },
        highlightId: "h-fwd-12q21-1",
        reasonChips: [
          {
            id: "rc-12q21-l1",
            label: { "zh-HK": "等邊三角形性質 (60°)", en: "prop. of equil. △ (60°)" },
            highlightId: "h-fwd-12q21-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連半徑 $OC, OD$，證等邊 $\\triangle OCD$ 得 $\\angle COD = 60^{\\circ}$", en: "Join $OC, OD$: equilateral $\\triangle OCD$ gives $\\angle COD = 60^{\\circ}$" },
        latex: [
          "r = \\dfrac{AB}{2} = 6\\,\\mathrm{cm} \\implies OC = OD = CD = 6\\,\\mathrm{cm} \\quad (\\text{同圓半徑相等})",
          "\\therefore \\triangle OCD\\text{ 為等邊三角形} \\implies \\angle COD = 60^{\\circ} \\quad (\\text{等邊三角形性質})",
        ],
        explanation: {
          "zh-HK": "連接半徑 $OC, OD$，三邊均為 $6\\,\\mathrm{cm}$，由等邊三角形性質得圓心角 $\\angle COD = 60^{\\circ}$。",
          en: "Joining $OC, OD$ gives $OC = OD = CD = 6\\,\\mathrm{cm}$, so equilateral $\\triangle OCD$ has $\\angle COD = 60^{\\circ}$.",
        },
        highlightId: "h-fwd-12q21-1",
        reasonChips: [
          {
            id: "rc-12q21-f1",
            label: { "zh-HK": "半徑相等＋等邊三角形性質 (60°)", en: "radii + prop. of equil. △ (60°)" },
            highlightId: "h-fwd-12q21-1",
            derivedOverlay: {
              angles: [
                { vertex: "O", arm1: "D", arm2: "C", tone: "derived", label: "60°", radius: 28 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "算出底部白色弓形面積 $= 6\\pi - 9\\sqrt{3}\\,\\mathrm{cm}^{2}$", en: "Compute white minor segment area $= 6\\pi - 9\\sqrt{3}\\,\\mathrm{cm}^{2}$" },
        latex: [
          "\\text{扇形 } OCD = \\dfrac{60^{\\circ}}{360^{\\circ}}\\pi(6)^{2} = 6\\pi\\,\\mathrm{cm}^{2},\\quad \\mathrm{Area}(\\triangle OCD) = \\dfrac{1}{2}(6)(6)\\sin 60^{\\circ} = 9\\sqrt{3}\\,\\mathrm{cm}^{2}",
          "\\text{白色弓形面積} = 6\\pi - 9\\sqrt{3}\\,\\mathrm{cm}^{2}",
        ],
        explanation: {
          "zh-HK": "用 $60^{\\circ}$ 扇形面積（$6\\pi$）減去等邊三角形 $\\triangle OCD$ 面積（$9\\sqrt{3}$），即得底部白色弓形為 $6\\pi - 9\\sqrt{3}\\,\\mathrm{cm}^{2}$。",
          en: "Subtracting equilateral $\\triangle OCD$ ($9\\sqrt{3}$) from sector $OCD$ ($6\\pi$) gives minor segment $6\\pi - 9\\sqrt{3}\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-12q21-2",
        reasonChips: [
          {
            id: "rc-12q21-f2",
            label: { "zh-HK": "△OCD = 9√3，扇形 = 6π", en: "△OCD = 9√3, sector = 6π" },
            highlightId: "h-fwd-12q21-2",
            derivedOverlay: {
              polygons: [
                { points: ["O", "C", "D"], tone: "derived", strokeHidden: true, label: "9√3", labelOffset: [8, 22] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "半圓減白色弓形，去括號變號得 $(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$", en: "Semicircle minus segment gives $(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$" },
        latex: [
          "\\text{陰影面積} = \\dfrac{1}{2}\\pi(6)^{2} - (6\\pi - 9\\sqrt{3})",
          "= 18\\pi - 6\\pi + 9\\sqrt{3} = (12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2} \\quad (\\text{選 D})",
        ],
        explanation: {
          "zh-HK": "半圓面積 $18\\pi$ 減去 $(6\\pi - 9\\sqrt{3})$，負負得正變成加號，算出 $(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$（選 D）。",
          en: "Subtracting $(6\\pi - 9\\sqrt{3})$ from $18\\pi$ flips the sign to $(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$ (Option D).",
        },
        highlightId: "h-fwd-12q21-3",
        reasonChips: [
          {
            id: "rc-12q21-f3",
            label: { "zh-HK": "18π − (6π − 9√3) = 12π + 9√3", en: "12π + 9√3 cm²" },
            highlightId: "h-fwd-12q21-3",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, fillHidden: true, label: "12π + 9√3", labelOffset: [-62, -6] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "見到「弦長剛好等於半徑」必藏 $60^{\\circ}$ 等邊三角形！求這類面積時把陰影寫成「$120^{\\circ}$ 扇形 $+ \\triangle OCD$」（$12\\pi + 9\\sqrt{3}$）更能一眼看出一定是加號，永不出錯！",
      en: "Chord $=$ radius always hides a $60^{\\circ}$ equilateral triangle—and viewing the shaded region as ($120^{\\circ}$ of sectors) $+$ $\\triangle OCD$ guarantees you never miss the plus sign!",
    },
    commonTrap: {
      "zh-HK": "去括號忘記變號，錯寫成 $18\\pi - 6\\pi - 9\\sqrt{3} = 12\\pi - 9\\sqrt{3}$（選 C）！這是這題最致命的陷阱。",
      en: "Forgetting to flip the minus sign in $18\\pi - (6\\pi - 9\\sqrt{3})$ picks C ($12\\pi - 9\\sqrt{3}$) instead of D!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "錯把 $\\sin 60^{\\circ}$ 漏寫 $\\sqrt{3}$ 且去括號寫錯負號。", en: "Dropped $\\sqrt{3}$ and missed the sign flip." },
        check: { "zh-HK": "$\\triangle OCD = 9\\sqrt{3}$，故為 $12\\pi + 9\\sqrt{3}$。", en: "Correct answer is $12\\pi + 9\\sqrt{3}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "漏寫 $\\sin 60^{\\circ} = \\frac{\\sqrt{3}}{2}$ 的 $\\sqrt{3}$。", en: "Dropped $\\sqrt{3}$ from $\\sin 60^{\\circ}$." },
        check: { "zh-HK": "$\\frac{1}{2}(6)(6)\\sin 60^{\\circ} = 9\\sqrt{3}$，故選 D。", en: "$\\mathrm{Area}(\\triangle OCD) = 9\\sqrt{3}$, Option D." },
      },
      {
        choice: "C",
        why: { "zh-HK": "最常見失誤：$18\\pi - (6\\pi - 9\\sqrt{3})$ 去括號忘記負負得正！", en: "Sign error: wrote $18\\pi - 6\\pi - 9\\sqrt{3}$." },
        check: { "zh-HK": "陰影包含整個 $\\triangle OCD$，所以必定是 $+9\\sqrt{3}$（選 D）。", en: "The shaded region includes $\\triangle OCD$, so it must be $+9\\sqrt{3}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "正確答案：$(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$。", en: "Correct: $(12\\pi + 9\\sqrt{3})\\,\\mathrm{cm}^{2}$." },
        check: { "zh-HK": "驗算：左右兩隻扇形（合共 $180^{\\circ} - 60^{\\circ} = 120^{\\circ} \\implies 12\\pi$）加上中間等邊 $\\triangle OCD$（$9\\sqrt{3}$）$= 12\\pi + 9\\sqrt{3}$！", en: "Check: $120^{\\circ}$ sectors ($12\\pi$) $+$ $\\triangle OCD$ ($9\\sqrt{3}$) $= 12\\pi + 9\\sqrt{3}$!" },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：陰影區域面積（半圓減白色弓形）", en: "Target: shaded area (semicircle minus minor segment)" },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "C", b: "D", tone: "target" },
        ],
        circleArcs: [
          { centerId: "O", from: "A", to: "D", tone: "target" },
          { centerId: "O", from: "B", to: "C", tone: "target" },
        ],
        polygons: [{ points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, fillHidden: true, label: "?", labelOffset: [-62, -6] }],
      },
      "h-given-ab": {
        id: "h-given-ab",
        caption: { "zh-HK": "題幹直接資料：直徑 $AB = 12 \\implies r = 6$", en: "Direct stem data: $AB = 12 \\implies r = 6$" },
        segments: [
          { a: "A", b: "O", tone: "primary", label: "6", labelOffset: [-6, -16] },
          { a: "O", b: "B", tone: "primary", label: "6", labelOffset: [-6, -16] },
        ],
      },
      "h-given-cd": {
        id: "h-given-cd",
        caption: { "zh-HK": "題幹直接資料：弦長 $CD = 6\\,\\mathrm{cm}$", en: "Direct stem data: $CD = 6\\,\\mathrm{cm}$" },
        segments: [{ a: "C", b: "D", tone: "primary", label: "6", labelOffset: [8, 18] }],
      },
      "h-t-ocd": {
        id: "h-t-ocd",
        caption: { "zh-HK": "預覽半徑 $OC, OD$：等邊 $\\triangle OCD$（$60^{\\circ}$）", en: "Preview $OC, OD$: equilateral $\\triangle OCD$ ($60^{\\circ}$)" },
        segments: [
          { a: "O", b: "C", tone: "secondary", dashed: true },
          { a: "O", b: "D", tone: "secondary", dashed: true },
        ],
        polygons: [{ points: ["O", "C", "D"], tone: "secondary" }],
        angles: [{ vertex: "O", arm1: "D", arm2: "C", tone: "derived", label: "60°", radius: 28 }],
      },
      "h-fwd-12q21-1": {
        id: "h-fwd-12q21-1",
        caption: { "zh-HK": "等邊三角形 $\\triangle OCD$：$\\angle COD = 60^{\\circ}$", en: "Equilateral $\\triangle OCD$: $\\angle COD = 60^{\\circ}$" },
        polygons: [{ points: ["O", "C", "D"], tone: "secondary" }],
        angles: [{ vertex: "O", arm1: "D", arm2: "C", tone: "derived", label: "60°", radius: 28 }],
      },
      "h-fwd-12q21-2": {
        id: "h-fwd-12q21-2",
        caption: { "zh-HK": "扇形 $OCD = 6\\pi$、等邊 $\\triangle OCD = 9\\sqrt{3}$", en: "Sector $OCD = 6\\pi$, $\\triangle OCD = 9\\sqrt{3}$" },
        polygons: [{ points: ["O", "C", "D"], tone: "derived", label: "9√3", labelOffset: [8, 22] }],
      },
      "h-fwd-12q21-3": {
        id: "h-fwd-12q21-3",
        caption: { "zh-HK": "陰影面積 $= 18\\pi - (6\\pi - 9\\sqrt{3}) = 12\\pi + 9\\sqrt{3}$", en: "Shaded area $= 12\\pi + 9\\sqrt{3}$" },
        segments: [
          { a: "A", b: "B", tone: "target" },
          { a: "C", b: "D", tone: "target" },
        ],
        circleArcs: [
          { centerId: "O", from: "A", to: "D", tone: "target" },
          { centerId: "O", from: "B", to: "C", tone: "target" },
        ],
        polygons: [
          { points: ["O", "C", "D"], tone: "secondary", label: "9√3", labelOffset: [8, 22] },
          { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, fillHidden: true, label: "12π + 9√3", labelOffset: [-62, -6] },
        ],
      },
    },
  },
  {
    id: "dse-2012-p2-q20",
    questionId: "dse-2012-p2-q20",
    wave: 8,
    topicIds: ["cp-11"],
    badge: {
      "zh-HK": "Wave 8 · 連弦 $AD$ 兩次圓內接四邊形對角互補（Section A）",
      en: "Wave 8 · Join $AD$: Cyclic Quad + Equal Radii (Section A)",
    },
    title: {
      "zh-HK": "2012 P2 Q20 · 連輔助弦 $AD$：對角互補得 $38^{\\circ} \\to$ 等腰雙 $38^{\\circ} \\to \\angle ABC = 100^{\\circ}$",
      en: "2012 P2 Q20 · Join $AD$: Cyclic Quad $66^{\\circ} \\to$ Isosceles $38^{\\circ} \\to \\angle ABC = 100^{\\circ}$",
    },
    topicTag: {
      "zh-HK": "cp-11 圓的基本性質 · 圓內接四邊形對角與同圓半徑相等",
      en: "cp-11 Basic Properties of Circles · Opp. Angles of Cyclic Quad & Radii",
    },
    summary: {
      "zh-HK":
        "連起一條輔助弦 $AD$，四點 $A, B, C, D$ 立刻變成圓內接四邊形，同時底部的 $OA = OD$ 變成等腰三角形！第一步由圓內接四邊形對角互補得 $\\angle BAD = 180^{\\circ} - 114^{\\circ} = 66^{\\circ}$，減去 $28^{\\circ}$ 得 $\\angle OAD = 38^{\\circ}$；第二步同圓半徑 $OA = OD$ 給出等腰底角 $\\angle ODA = 38^{\\circ}$；第三步加起來得 $\\angle ADC = 38^{\\circ} + 42^{\\circ} = 80^{\\circ}$，再用一次圓內接四邊形對角互補立得 $\\angle ABC = 180^{\\circ} - 80^{\\circ} = 100^{\\circ}$！",
      en: "Joining chord $AD$ creates both cyclic quad $ABCD$ and isosceles $\\triangle OAD$ ($OA = OD$)! First, opposite angles of cyclic quad $ABCD$ give $\\angle BAD = 180^{\\circ} - 114^{\\circ} = 66^{\\circ}$, so $\\angle OAD = 66^{\\circ} - 28^{\\circ} = 38^{\\circ}$. Second, equal radii give $\\angle ODA = 38^{\\circ}$. Third, $\\angle ADC = 38^{\\circ} + 42^{\\circ} = 80^{\\circ}$, and opposite angles of cyclic quad $ABCD$ give $\\angle ABC = 180^{\\circ} - 80^{\\circ} = 100^{\\circ}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "$O$ 是圓 $ABCD$ 的圓心", en: "$O$ is the centre of the circle $ABCD$" },
        translationId: "t-isos-oad",
      },
      { text: { "zh-HK": "。若 ", en: ". If " } },
      {
        text: { "zh-HK": "$\\angle BAO = 28^{\\circ}$、$\\angle BCD = 114^{\\circ}$ 及 $\\angle CDO = 42^{\\circ}$", en: "$\\angle BAO = 28^{\\circ}$, $\\angle BCD = 114^{\\circ}$ and $\\angle CDO = 42^{\\circ}$" },
        translationId: "t-cyclic-twice",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "$\\angle ABC =$", en: "$\\angle ABC =$" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q20-12-radii",
        kind: "equal",
        kindLabel: { "zh-HK": "半徑相等", en: "Equal radii" },
        stemFact: { "zh-HK": "$OA = OD$（同圓半徑）", en: "$OA = OD$ (radii)" },
        markNote: {
          "zh-HK": "在兩條半徑 $OA, OD$ 標上藍色單等號，並標亮原圖三隻已知角",
          en: "Mark equal radii $OA = OD$ and highlight printed angles",
        },
        highlightId: "h-given-radii",
        persistentOverlay: {
          segments: [
            { a: "O", b: "A", tone: "primary", tickCount: 1, strokeHidden: true },
            { a: "O", b: "D", tone: "primary", tickCount: 1, strokeHidden: true },
          ],
          angles: [
            { vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 22 },
          ],
        },
      },
      {
        id: "dm-q20-12-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求目標", en: "Target" },
        stemFact: { "zh-HK": "求 $\\angle ABC$", en: "Find $\\angle ABC$" },
        markNote: {
          "zh-HK": "在頂端頂點 $B$ 標上紅色「?」",
          en: "Mark target $\\angle ABC$ in red with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          angles: [
            { vertex: "B", arm1: "A", arm2: "C", tone: "target", label: "?", radius: 26 },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-cyclic-twice",
        cue: {
          "zh-HK": "連底弦 $AD$ 封閉圓內接四邊形 $ABCD$：兩次對角互補貫穿全題",
          en: "Join chord $AD$ to close cyclic quad $ABCD$ and apply opposite angles twice",
        },
        translation: {
          "zh-HK": "補上輔助弦 $AD$ 後，圓內接四邊形 $ABCD$ 對角互補立即由已知 $\\angle BCD = 114^{\\circ}$ 鎖定 $\\angle BAD = 180^{\\circ} - \\angle BCD$，再扣掉已知 $\\angle BAO = 28^{\\circ}$ 就能求出 $\\angle OAD$！",
          en: "Joining $AD$, opposite angles of cyclic quad $ABCD$ fix $\\angle BAD = 180^{\\circ} - \\angle BCD$ from given $114^{\\circ}$, and subtracting $\\angle BAO = 28^{\\circ}$ gives $\\angle OAD$!",
        },
        figureAction: {
          "zh-HK": "預覽輔助弦 $AD$，標出待求內角 $\\angle OAD$",
          en: "Preview chord $AD$ and mark $\\angle OAD$",
        },
        highlightId: "h-t-ad",
        reasonChips: [
          {
            id: "rc-12q20-t1",
            label: { "zh-HK": "圓內接四邊形對角 (∠BAD → ∠OAD)", en: "opp. ∠s, cyclic quad. (∠BAD → ∠OAD)" },
            highlightId: "h-t-ad",
          },
        ],
      },
      {
        id: "t-isos-oad",
        cue: {
          "zh-HK": "半徑相等 $OA = OD \\implies$ 等腰底角 $\\angle ODA = \\angle OAD$，合角後再用對角互補",
          en: "Equal radii $OA = OD \\implies$ base angles $\\angle ODA = \\angle OAD$, then cyclic quad for $\\angle ABC$",
        },
        translation: {
          "zh-HK": "在等腰 $\\triangle OAD$ 裡，底角 $\\angle ODA = \\angle OAD$！加上已知 $\\angle CDO = 42^{\\circ}$ 拼出完整 $\\angle ADC$，再用一次圓內接四邊形對角互補即得 $\\angle ABC = 180^{\\circ} - \\angle ADC$！",
          en: "Base angles of isosceles $\\triangle OAD$ give $\\angle ODA = \\angle OAD$; adding given $\\angle CDO = 42^{\\circ}$ forms $\\angle ADC$, and opposite angles of cyclic quad $ABCD$ give $\\angle ABC = 180^{\\circ} - \\angle ADC$!",
        },
        figureAction: {
          "zh-HK": "標出等腰底角 $\\angle ODA = \\angle OAD$，再用對角互補接通 $\\angle ABC$",
          en: "Mark equal base angles $\\angle ODA = \\angle OAD$ and link $\\angle ADC$ to $\\angle ABC$",
        },
        highlightId: "h-fwd-12q20-2",
        reasonChips: [
          {
            id: "rc-12q20-t2",
            label: { "zh-HK": "同圓半徑相等＋等腰底角 (∠ODA = ∠OAD)", en: "radii + base ∠s, isos. △" },
            highlightId: "h-fwd-12q20-2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "12q20-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連輔助弦 $AD$ 封閉圓內接四邊形 $ABCD$，把 $\\angle ABC$ 轉成找對角 $\\angle ADC$",
          en: "Goal: join $AD$ to close cyclic quad $ABCD$, turning $\\angle ABC$ into $180^{\\circ} - \\angle ADC$",
        },
        questionPrompt: {
          "zh-HK": "圖中缺了哪一條邊才構成圓內接四邊形 $ABCD$？補上它之後，求 $\\angle ABC$ 只要先算哪隻對角？",
          en: "Which single chord closes cyclic quad $ABCD$ so $\\angle ABC = 180^{\\circ} - \\angle ADC$?",
        },
        move: {
          "zh-HK": "連輔助弦 $AD$！由圓內接四邊形對角知 $\\angle ABC = 180^{\\circ} - \\angle ADC$，而 $\\angle ADC = 42^{\\circ} + \\angle ODA$，只差先求出 $\\angle ODA$！",
          en: "Join $AD$! By opp. $\\angle$s of cyclic quad $ABCD$, $\\angle ABC = 180^{\\circ} - (42^{\\circ} + \\angle ODA)$, leaving only $\\angle ODA$!",
        },
        needsLabel: {
          "zh-HK": "在等腰 $\\triangle OAD$ 求底角 $\\angle ODA$",
          en: "Find base angle $\\angle ODA$ in isosceles $\\triangle OAD$",
        },
        reasoning: {
          from: { "zh-HK": "圓內接四邊形 ABCD 的對角 ∠ADC = 42° + ∠ODA", en: "Opposite angle ∠ADC = 42° + ∠ODA in cyclic quad ABCD" },
          theorem: { "zh-HK": "圓內接四邊形對角 (opp. ∠s, cyclic quad.)", en: "Opposite angles of cyclic quad (opp. ∠s, cyclic quad.)" },
          to: { "zh-HK": "目標角 ∠ABC = 180° − ∠ADC", en: "Target angle ∠ABC = 180° − ∠ADC" },
        },
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "D", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-12q20-3",
        reasonChips: [
          {
            id: "rc-12q20-l0",
            label: { "zh-HK": "圓內接四邊形對角 (∠ABC = 180° − ∠ADC)", en: "opp. ∠s, cyclic quad." },
            highlightId: "h-fwd-12q20-3",
          },
        ],
      },
      {
        id: "12q20-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：對角互補由 $\\angle BCD = 114^{\\circ}$ 得 $\\angle BAD$，減 $28^{\\circ}$ 得 $\\angle OAD = \\angle ODA$",
          en: "Reaches givens: cyclic quad gives $\\angle BAD$ from $114^{\\circ}$, subtract $28^{\\circ}$ for $\\angle OAD = \\angle ODA$",
        },
        questionPrompt: {
          "zh-HK": "由已知 $\\angle BCD = 114^{\\circ}$ 與對角互補求出 $\\angle BAD$，再減去已知 $28^{\\circ}$ 後，怎樣把 $\\angle OAD$ 傳到等腰底角 $\\angle ODA$？",
          en: "From given $\\angle BCD = 114^{\\circ}$, use cyclic quad and subtract $28^{\\circ}$ to get $\\angle OAD$—how does it mirror to $\\angle ODA$?",
        },
        move: {
          "zh-HK": "由對角互補求出 $\\angle BAD = 180^{\\circ} - \\angle BCD$ 並減去 $\\angle BAO$ 得 $\\angle OAD$，同圓半徑 $OA = OD$ 給出等腰底角 $\\angle ODA = \\angle OAD$，加上 $\\angle CDO$ 得 $\\angle ADC$ 後再互補即得 $\\angle ABC$！",
          en: "Cyclic quad gives $\\angle BAD = 180^{\\circ} - \\angle BCD$, subtracting $\\angle BAO$ gives $\\angle OAD = \\angle ODA$ (isosceles radii), adding $\\angle CDO$ gives $\\angle ADC$, and its supplement yields $\\angle ABC$!",
        },
        reasoning: {
          from: { "zh-HK": "已知 ∠BCD = 114°、∠BAO = 28° 與等長半徑 OA = OD", en: "Given ∠BCD = 114°, ∠BAO = 28° & radii OA = OD" },
          theorem: { "zh-HK": "圓內接四邊形對角 (opp. ∠s, cyclic quad.) + 等腰△底角 (base ∠s, isos. △)", en: "Opp. ∠s of cyclic quad + base ∠s of isos. △" },
          to: { "zh-HK": "∠OAD = ∠ODA，串接 ∠ADC 與目標 ∠ABC", en: "∠OAD = ∠ODA, completing ∠ADC and target ∠ABC" },
        },
        highlightId: "h-fwd-12q20-1",
        reasonChips: [
          {
            id: "rc-12q20-l1",
            label: { "zh-HK": "對角互補 → 等腰底角 (∠ODA = ∠OAD)", en: "cyclic quad → base ∠s, isos. △" },
            highlightId: "h-fwd-12q20-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助弦 $AD$，由圓內接四邊形對角求 $\\angle OAD = 38^{\\circ}$", en: "Join $AD$: opposite angles of cyclic quad give $\\angle OAD = 38^{\\circ}$" },
        latex: [
          "\\angle BAD = 180^{\\circ} - 114^{\\circ} = 66^{\\circ} \\quad (\\text{圓內接四邊形對角})",
          "\\angle OAD = 66^{\\circ} - 28^{\\circ} = 38^{\\circ}",
        ],
        explanation: {
          "zh-HK": "連輔助弦 $AD$ 封閉圓內接四邊形 $ABCD$，對角互補得 $\\angle BAD = 66^{\\circ}$，減去 $28^{\\circ}$ 得 $\\angle OAD = 38^{\\circ}$。",
          en: "Join $AD$. Opp. $\\angle$s of cyclic quad $ABCD$ give $\\angle BAD = 66^{\\circ}$, so $\\angle OAD = 38^{\\circ}$.",
        },
        highlightId: "h-fwd-12q20-1",
        reasonChips: [
          {
            id: "rc-12q20-f1",
            label: { "zh-HK": "圓內接四邊形對角 (∠OAD = 38°)", en: "opp. ∠s, cyclic quad. (38°)" },
            highlightId: "h-fwd-12q20-1",
            derivedOverlay: {
              angles: [
                { vertex: "A", arm1: "O", arm2: "D", tone: "derived", label: "38°", radius: 60 },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "由同圓半徑相等 $OA = OD$ 得等腰底角 $\\angle ODA = 38^{\\circ}$", en: "Equal radii $OA = OD$ give base angle $\\angle ODA = 38^{\\circ}$" },
        latex: "\\angle ODA = \\angle OAD = 38^{\\circ} \\quad (OA = OD\\text{ 半徑相等，等腰}\\triangle\\text{底角})",
        explanation: {
          "zh-HK": "$OA = OD$ 為同圓半徑，由等腰三角形底角立得 $\\angle ODA = 38^{\\circ}$。",
          en: "Equal radii $OA = OD$ make $\\triangle OAD$ isosceles, so $\\angle ODA = 38^{\\circ}$.",
        },
        highlightId: "h-fwd-12q20-2",
        reasonChips: [
          {
            id: "rc-12q20-f2",
            label: { "zh-HK": "半徑相等＋等腰底角 (38°)", en: "radii + base ∠s, isos. △ (38°)" },
            highlightId: "h-fwd-12q20-2",
            derivedOverlay: {
              angles: [
                { vertex: "D", arm1: "O", arm2: "A", tone: "derived", label: "38°", radius: 60 },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "由 $\\angle ADC = 80^{\\circ}$ 與圓內接四邊形對角求 $\\angle ABC = 100^{\\circ}$", en: "$\\angle ADC = 80^{\\circ}$ and cyclic quad give $\\angle ABC = 100^{\\circ}$" },
        latex: [
          "\\angle ADC = 38^{\\circ} + 42^{\\circ} = 80^{\\circ}",
          "\\angle ABC = 180^{\\circ} - 80^{\\circ} = 100^{\\circ} \\quad (\\text{圓內接四邊形對角，選 C})",
        ],
        explanation: {
          "zh-HK": "合得 $\\angle ADC = 80^{\\circ}$，再由圓內接四邊形對角互補求出 $\\angle ABC = 100^{\\circ}$（選 C）。",
          en: "Summing to $\\angle ADC = 80^{\\circ}$, opp. $\\angle$s of cyclic quad $ABCD$ conclude $\\angle ABC = 100^{\\circ}$ (Option C).",
        },
        highlightId: "h-fwd-12q20-3",
        reasonChips: [
          {
            id: "rc-12q20-f3",
            label: { "zh-HK": "圓內接四邊形對角 (100°)", en: "opp. ∠s, cyclic quad. (100°)" },
            highlightId: "h-fwd-12q20-3",
            derivedOverlay: {
              angles: [
                { vertex: "B", arm1: "A", arm2: "C", tone: "target", label: "100°", radius: 26 },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "圓周上四點 $A, B, C, D$ 只畫了三條邊時，補上最後一條弦 $AD$ 就同時解鎖「圓內接四邊形對角互補」與「雙半徑等腰三角形」！",
      en: "When four concyclic points are missing one edge, drawing chord $AD$ simultaneously unlocks cyclic-quadrilateral supplements and an isosceles triangle on the radii!",
    },
    commonTrap: {
      "zh-HK": "把五邊形 $OABCD$ 內角和算錯，或誤以為 $AO \\parallel CD$ 錯算 $180^{\\circ} - 42^{\\circ} = 138^{\\circ}$（選 D）！",
      en: "Assuming $AO \\parallel CD$ picks D ($138^{\\circ}$), whereas the clean cyclic-quad path gives $100^{\\circ}$ (Option C)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "憑圖猜測直角 $90^{\\circ}$。", en: "Visual guess ($90^{\\circ}$)." },
        check: { "zh-HK": "$\\angle ABC = 180^{\\circ} - 80^{\\circ} = 100^{\\circ}$。", en: "$180^{\\circ} - 80^{\\circ} = 100^{\\circ}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "算錯 $\\angle OAD = 42^{\\circ}$ 而得 $180^{\\circ} - 84^{\\circ} = 96^{\\circ}$。", en: "Used $42^{\\circ}$ instead of $38^{\\circ}$ ($96^{\\circ}$)." },
        check: { "zh-HK": "$\\angle OAD = 66^{\\circ} - 28^{\\circ} = 38^{\\circ}$，故 $\\angle ABC = 100^{\\circ}$。", en: "$\\angle OAD = 38^{\\circ} \\implies \\angle ABC = 100^{\\circ}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "正確答案：$100^{\\circ}$。", en: "Correct: $100^{\\circ}$." },
        check: { "zh-HK": "驗算五邊形 $OABCD$ 內角和：$100^{\\circ} + 114^{\\circ} + 42^{\\circ} + 28^{\\circ} + (360^{\\circ} - 104^{\\circ}) = 540^{\\circ}$，完全吻合！", en: "Check pentagon sum $= 540^{\\circ}$!" },
      },
      {
        choice: "D",
        why: { "zh-HK": "誤以為 $180^{\\circ} - 42^{\\circ} = 138^{\\circ}$。", en: "Computed $180^{\\circ} - 42^{\\circ} = 138^{\\circ}$." },
        check: { "zh-HK": "還須加上 $\\angle ODA = 38^{\\circ}$，即 $180^{\\circ} - 80^{\\circ} = 100^{\\circ}$。", en: "$180^{\\circ} - 80^{\\circ} = 100^{\\circ}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：$\\angle ABC$", en: "Target: $\\angle ABC$" },
        angles: [{ vertex: "B", arm1: "A", arm2: "C", tone: "target", label: "?", radius: 26 }],
      },
      "h-given-radii": {
        id: "h-given-radii",
        caption: { "zh-HK": "題幹與原圖直接資料：$OA = OD$、$28^{\\circ}$、$114^{\\circ}$、$42^{\\circ}$", en: "Given radii $OA = OD$ and printed angles" },
        segments: [
          { a: "O", b: "A", tone: "primary", tickCount: 1 },
          { a: "O", b: "D", tone: "primary", tickCount: 1 },
        ],
        angles: [{ vertex: "C", arm1: "B", arm2: "D", tone: "primary", radius: 22 }],
      },
      "h-t-ad": {
        id: "h-t-ad",
        caption: { "zh-HK": "預覽輔助弦 $AD$：圓內接四邊形對角得 $\\angle OAD = 38^{\\circ}$", en: "Preview $AD$: $\\angle OAD = 38^{\\circ}$" },
        segments: [{ a: "A", b: "D", tone: "secondary", dashed: true }],
        angles: [{ vertex: "A", arm1: "O", arm2: "D", tone: "derived", label: "38°", radius: 60 }],
      },
      "h-fwd-12q20-1": {
        id: "h-fwd-12q20-1",
        caption: { "zh-HK": "圓內接四邊形對角：$\\angle BAD = 66^{\\circ} \\implies \\angle OAD = 38^{\\circ}$", en: "Cyclic quad: $\\angle OAD = 38^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        angles: [{ vertex: "A", arm1: "O", arm2: "D", tone: "derived", label: "38°", radius: 60 }],
      },
      "h-fwd-12q20-2": {
        id: "h-fwd-12q20-2",
        caption: { "zh-HK": "等腰 $\\triangle OAD$ 底角：$\\angle ODA = \\angle OAD = 38^{\\circ}$", en: "Isos. $\\triangle OAD$: $\\angle ODA = 38^{\\circ}$" },
        polygons: [{ points: ["O", "A", "D"], tone: "secondary" }],
        angles: [
          { vertex: "A", arm1: "O", arm2: "D", tone: "secondary", label: "38°", radius: 60 },
          { vertex: "D", arm1: "O", arm2: "A", tone: "derived", label: "38°", radius: 60 },
        ],
      },
      "h-fwd-12q20-3": {
        id: "h-fwd-12q20-3",
        caption: { "zh-HK": "圓內接四邊形對角：$\\angle ABC = 180^{\\circ} - 80^{\\circ} = 100^{\\circ}$", en: "Cyclic quad: $\\angle ABC = 100^{\\circ}$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "secondary" }],
        angles: [
          { vertex: "D", arm1: "O", arm2: "A", tone: "secondary", label: "38°", radius: 60 },
          { vertex: "B", arm1: "A", arm2: "C", tone: "target", label: "100°", radius: 26 },
        ],
      },
    },
  },
  {
    id: "dse-2012-p2-q17",
    questionId: "dse-2012-p2-q17",
    wave: 8,
    topicIds: ["jr-22", "jr-23"],
    strategy: "ratio-area",
    strategyVariant: "A",
    badge: {
      "zh-HK": "Wave 8 · 兩條輔助線秒破平行四邊形面積比（Section A）",
      en: "Wave 8 · Two Aux Lines Unlock Parallelogram Area (Section A)",
    },
    title: {
      "zh-HK": "2012 P2 Q17 · 連輔助線 $AF, AC$：兩次同高面積比 $3 \\to 3 \\to 4$，對角線加倍秒出 $14\\,\\mathrm{cm}^{2}$",
      en: "2012 P2 Q17 · Join $AF, AC$: Equal Heights $3 \\to 3 \\to 4$, Double to $14\\,\\mathrm{cm}^{2}$",
    },
    topicTag: {
      "zh-HK": "jr-22 / jr-23 面積比與平行四邊形 · 同高三角形面積比與對角線平分面積",
      en: "jr-22 / jr-23 Area Ratios & Parallelogram · Equal Heights & Diagonal Halving",
    },
    summary: {
      "zh-HK":
        "這題甚至連蝴蝶相似都不用算！只要從頂點 $A$ 連出兩條紅線 $AF$ 和對角線 $AC$，三個整數一路滾下去：第一步，沿直線 $ADG$（$AD:DG = 1:1$），$\\triangle ADF$ 與 $\\triangle DFG$ 同高且等底，立得 $\\mathrm{Area}(\\triangle ADF) = 3\\,\\mathrm{cm}^{2}$；第二步，沿邊 $DFC$（$DF:FC = 3:4$），$\\triangle AFC$ 與 $\\triangle ADF$ 同高，立得 $\\mathrm{Area}(\\triangle AFC) = 4\\,\\mathrm{cm}^{2}$，合起來半塊平行四邊形 $\\triangle ADC = 3 + 4 = 7\\,\\mathrm{cm}^{2}$；第三步，對角線 $AC$ 平分平行四邊形，乘以 $2$ 即得 $14\\,\\mathrm{cm}^{2}$！",
      en: "No similarity algebra needed! Draw $AF$ and diagonal $AC$ from $A$: first, equal bases $AD = DG$ along $AG$ give $\\mathrm{Area}(\\triangle ADF) = \\mathrm{Area}(\\triangle DFG) = 3\\,\\mathrm{cm}^{2}$. Second, $DF:FC = 3:4$ along $DC$ gives $\\mathrm{Area}(\\triangle AFC) = 4\\,\\mathrm{cm}^{2}$, so $\\mathrm{Area}(\\triangle ADC) = 7\\,\\mathrm{cm}^{2}$. Third, diagonal $AC$ halves parallelogram $ABCD$, yielding $2 \\times 7 = 14\\,\\mathrm{cm}^{2}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，$ABCD$ 是平行四邊形。$E$ 及 $F$ 分別是 $AB$ 及 $CD$ 上的點。$AD$ 的延線與 $EF$ 的延線相交於 $G$。已知 ", en: "In the figure, $ABCD$ is a parallelogram. $E$ and $F$ are points lying on $AB$ and $CD$ respectively. $AD$ produced and $EF$ produced meet at $G$. It is given that " } },
      {
        text: { "zh-HK": "$DF:FC = 3:4$", en: "$DF:FC = 3:4$" },
        translationId: "t-ratio-dc",
      },
      { text: { "zh-HK": " 及 ", en: " and " } },
      {
        text: { "zh-HK": "$AD:DG = 1:1$。若 $\\triangle DFG$ 的面積是 $3\\,\\mathrm{cm}^{2}$", en: "$AD:DG = 1:1$. If the area of $\\triangle DFG$ is $3\\,\\mathrm{cm}^{2}$" },
        translationId: "t-ratio-ag",
      },
      { text: { "zh-HK": "，則 ", en: ", then " } },
      { text: { "zh-HK": "平行四邊形 $ABCD$ 的面積是", en: "the area of the parallelogram $ABCD$ is" }, isTarget: true },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q17-12-ratios",
        kind: "ratio",
        kindLabel: { "zh-HK": "線段比", en: "Segment ratios" },
        stemFact: { "zh-HK": "$AD:DG = 1:1$，$DF:FC = 3:4$", en: "$AD:DG = 1:1$, $DF:FC = 3:4$" },
        markNote: {
          "zh-HK": "沿 $AD, DG$ 標上 $1, 1$，沿 $DF, FC$ 標上 $3, 4$",
          en: "Mark ratios $1, 1$ on $AD, DG$ and $3, 4$ on $DF, FC$",
        },
        highlightId: "h-given-ratios",
        persistentOverlay: {
          segments: [
            { a: "A", b: "D", tone: "primary", strokeHidden: true, label: "1", labelOffset: [-18, -6] },
            { a: "D", b: "G", tone: "primary", strokeHidden: true, label: "1", labelOffset: [-18, -6] },
            { a: "D", b: "F", tone: "primary", strokeHidden: true, label: "3", labelOffset: [0, -14] },
            { a: "F", b: "C", tone: "primary", strokeHidden: true, label: "4", labelOffset: [0, -14] },
          ],
        },
      },
      {
        id: "dm-q17-12-dfg",
        kind: "area",
        kindLabel: { "zh-HK": "已知面積", en: "Given area" },
        stemFact: { "zh-HK": "$\\mathrm{Area}(\\triangle DFG) = 3\\,\\mathrm{cm}^{2}$", en: "$\\mathrm{Area}(\\triangle DFG) = 3\\,\\mathrm{cm}^{2}$" },
        markNote: {
          "zh-HK": "在頂端 $\\triangle DFG$ 標上藍色面積 $3$",
          en: "Mark $\\mathrm{Area}(\\triangle DFG) = 3$",
        },
        highlightId: "h-given-dfg",
        persistentOverlay: {
          polygons: [
            { points: ["D", "F", "G"], tone: "primary", strokeHidden: true, label: "3" },
          ],
        },
      },
      {
        id: "dm-q17-12-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target area" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(ABCD)$", en: "Find $\\mathrm{Area}(ABCD)$" },
        markNote: {
          "zh-HK": "標亮平行四邊形 $ABCD$，於右下角標上紅色「?」",
          en: "Highlight target parallelogram $ABCD$ with '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, label: "?", labelOffset: [92, 46] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-ratio-ag",
        cue: {
          "zh-HK": "$AD:DG = 1:1$ 且 $\\mathrm{Area}(\\triangle DFG) = 3\\,\\mathrm{cm}^{2}$：連輔助線 $AF$ 傳遞同高面積",
          en: "$AD:DG = 1:1$ and $\\mathrm{Area}(\\triangle DFG) = 3\\,\\mathrm{cm}^{2}$: join $AF$ for equal-height triangles",
        },
        translation: {
          "zh-HK": "連起 $AF$ 把頂端面積搬進平行四邊形！$\\triangle ADF$ 與 $\\triangle DFG$ 共頂點 $F$ 且底邊 $AD = DG$（$1:1$），由同高三角形面積比立得 $\\mathrm{Area}(\\triangle ADF) = \\mathrm{Area}(\\triangle DFG)$！",
          en: "Join $AF$ to bring the area inside the parallelogram! Sharing vertex $F$ with equal bases $AD = DG$ ($1:1$), $\\mathrm{Area}(\\triangle ADF) = \\mathrm{Area}(\\triangle DFG)$!",
        },
        figureAction: {
          "zh-HK": "預覽 $AF$，標亮沿 $ADG$ 同高的 $\\triangle DFG$ 與 $\\triangle ADF$",
          en: "Preview $AF$ and highlight equal-height $\\triangle DFG$ and $\\triangle ADF$",
        },
        highlightId: "h-t-af",
        reasonChips: [
          {
            id: "rc-12q17-t1",
            label: { "zh-HK": "同高三角形面積比 (AD:DG = 1:1)", en: "equal heights (AD:DG = 1:1)" },
            highlightId: "h-t-af",
          },
        ],
      },
      {
        id: "t-ratio-dc",
        cue: {
          "zh-HK": "$DF:FC = 3:4$：連對角線 $AC$ 切出同高比，再由對角線平分平行四邊形",
          en: "$DF:FC = 3:4$: join diagonal $AC$ for equal-height ratio, then double half-parallelogram",
        },
        translation: {
          "zh-HK": "補上對角線 $AC$ 後，$\\triangle ADF$ 與 $\\triangle AFC$ 共頂點 $A$ 且底邊比 $DF:FC = 3:4$，由同高三角形面積比可求出 $\\mathrm{Area}(\\triangle AFC)$ 並合出半塊平行四邊形 $\\triangle ADC$，最後乘以 $2$ 即得平行四邊形 $ABCD$ 面積！",
          en: "Joining diagonal $AC$, $\\triangle ADF$ and $\\triangle AFC$ share vertex $A$ with base ratio $DF:FC = 3:4$, determining $\\mathrm{Area}(\\triangle AFC)$ and half-parallelogram $\\triangle ADC$, which doubles to $\\mathrm{Area}(ABCD)$!",
        },
        figureAction: {
          "zh-HK": "預覽對角線 $AC$，標亮 $\\triangle ADF$、$\\triangle AFC$ 與平行四邊形 $ABCD$",
          en: "Preview diagonal $AC$ and highlight $\\triangle ADF$, $\\triangle AFC$, and $ABCD$",
        },
        highlightId: "h-t-ac",
        reasonChips: [
          {
            id: "rc-12q17-t2",
            label: { "zh-HK": "同高面積比 (3:4) ＋ 對角線平分平行四邊形", en: "equal heights (3:4) + prop. of //gram" },
            highlightId: "h-t-ac",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "12q17-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：連對角線 $AC$，由對角線平分平行四邊形把目標變成 $2 \\times \\mathrm{Area}(\\triangle ADC)$",
          en: "Goal: join diagonal $AC$ so $\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle ADC)$",
        },
        questionPrompt: {
          "zh-HK": "平行四邊形的對角線 $AC$ 把它平分成兩半，再連哪一條線可以把 $\\triangle ADC$ 沿 $DF:FC = 3:4$ 切開？",
          en: "Diagonal $AC$ halves $ABCD$—which second line splits $\\triangle ADC$ along $DF:FC = 3:4$?",
        },
        move: {
          "zh-HK": "同時連出 $AF$ 和 $AC$！$\\triangle ADC$ 被切為 $\\triangle ADF$ 與 $\\triangle AFC$（比 $3:4$），只要先求 $\\triangle ADF$ 就全部解開！",
          en: "Draw $AF$ and $AC$! $\\triangle ADC$ splits into $3:4$ along $DF:FC$, so finding $\\mathrm{Area}(\\triangle ADF)$ solves everything!",
        },
        needsLabel: {
          "zh-HK": "沿 $ADG$ 用 $1:1$ 同高比把已知面積搬進 $\\triangle ADF$",
          en: "Transfer given area into $\\triangle ADF$ via $AD = DG$",
        },
        reasoning: {
          from: { "zh-HK": "對角線 AC 平分平行四邊形 ABCD 成兩半，△ADC = △ADF + △AFC", en: "Diagonal AC halves //gram ABCD; △ADC = △ADF + △AFC" },
          theorem: { "zh-HK": "平行四邊形對角線平分面積 (prop. of //gram)", en: "Diagonal halves parallelogram area (prop. of //gram)" },
          to: { "zh-HK": "目標 Area(ABCD) = 2 × Area(△ADC)", en: "Target Area(ABCD) = 2 × Area(△ADC)" },
        },
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "F", role: "solution", solutionStep: 1 },
          { op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-fwd-12q17-3",
        reasonChips: [
          {
            id: "rc-12q17-l0",
            label: { "zh-HK": "對角線平分平行四邊形", en: "prop. of //gram" },
            highlightId: "h-fwd-12q17-3",
          },
        ],
      },
      {
        id: "12q17-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：$AD:DG = 1:1$ 把 $\\mathrm{Area}(\\triangle DFG)$ 搬進 $\\triangle ADF$，再沿 $DF:FC = 3:4$ 推至 $\\triangle AFC$ 與 $ABCD$",
          en: "Reaches givens: $AD:DG = 1:1$ transfers $\\triangle DFG$ to $\\triangle ADF$, then $DF:FC = 3:4$ reaches $\\triangle AFC$ and $ABCD$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle ADF$ 與已知 $\\triangle DFG$（$3\\,\\mathrm{cm}^{2}$）底邊比為 $1:1$，接著沿 $DF:FC = 3:4$ 怎樣一路把面積推到整個平行四邊形 $ABCD$？",
          en: "With $AD:DG = 1:1$ from given $\\triangle DFG$ ($3\\,\\mathrm{cm}^{2}$) and $DF:FC = 3:4$, how do equal-height ratios chain to $\\mathrm{Area}(ABCD)$?",
        },
        move: {
          "zh-HK": "先沿 $ADG$ 由 $1:1$ 同高比得 $\\mathrm{Area}(\\triangle ADF) = \\mathrm{Area}(\\triangle DFG)$，再沿 $DFC$ 由 $3:4$ 同高比求 $\\mathrm{Area}(\\triangle AFC)$，兩塊相加得 $\\triangle ADC$，最後乘以 $2$ 即出 $ABCD$！",
          en: "Equal heights along $ADG$ ($1:1$) give $\\mathrm{Area}(\\triangle ADF) = \\mathrm{Area}(\\triangle DFG)$; equal heights along $DFC$ ($3:4$) give $\\mathrm{Area}(\\triangle AFC)$; sum for $\\triangle ADC$ and double for $ABCD$!",
        },
        reasoning: {
          from: { "zh-HK": "已知 Area(△DFG) = 3 cm²、AD:DG = 1:1 及 DF:FC = 3:4", en: "Given Area(△DFG) = 3 cm², AD:DG = 1:1 & DF:FC = 3:4" },
          theorem: { "zh-HK": "同高三角形面積比 (area ratio of △s with equal height)", en: "Area ratio of triangles with equal height" },
          to: { "zh-HK": "依序推得 Area(△ADF)、Area(△AFC) 與 Area(△ADC)", en: "Chain Area(△ADF), Area(△AFC) & Area(△ADC)" },
        },
        highlightId: "h-fwd-12q17-1",
        reasonChips: [
          {
            id: "rc-12q17-l1",
            label: { "zh-HK": "同高三角形面積比 (1:1 → 3:4)", en: "equal heights (1:1 → 3:4)" },
            highlightId: "h-fwd-12q17-1",
          },
        ],
      },
    ],
    ratioScaleSteps: [
      {
        id: "rs-12q17-1",
        title: {
          "zh-HK": "連輔助線 $AF$：沿直線 $ADG$ 建立底邊比 $AD : DG = 1 : 1$",
          en: "Join aux line $AF$: equal-height ratio $AD : DG = 1 : 1$ along $ADG$",
        },
        formula: {
          "zh-HK": "連 AF，沿 ADG：AD : DG = 1 : 1 ⟹ Area(△ADF) : Area(△DFG) = 1 : 1",
          en: "Join AF; along ADG: AD : DG = 1 : 1 ⟹ Area(△ADF) : Area(△DFG) = 1 : 1",
        },
        detail: {
          "zh-HK": "從頂點 $A$ 連出輔助線 $AF$，把外側圖形接進平行四邊形內部。$\\triangle ADF$ 與 $\\triangle DFG$ 共頂點 $F$、底邊同在直線 $ADG$ 上，高相同，故同高三角形面積比等於底邊比 $AD : DG = 1 : 1$。",
          en: "Draw auxiliary segment $AF$ to connect into the parallelogram. Sharing vertex $F$ along line $ADG$, $\\triangle ADF$ and $\\triangle DFG$ have equal heights, so $\\mathrm{Area}(\\triangle ADF) : \\mathrm{Area}(\\triangle DFG) = AD : DG = 1 : 1$.",
        },
        figureAction: {
          "zh-HK": "連出輔助線 $AF$，標亮沿 $ADG$ 共頂點 $F$ 且底比 $1 : 1$ 的 $\\triangle DFG$ 與 $\\triangle ADF$",
          en: "Draw aux line $AF$ and highlight $\\triangle DFG$ & $\\triangle ADF$ along $ADG$ ($1 : 1$)",
        },
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "F", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-rs-12q17-1",
        calloutLabel: { "zh-HK": "同高・底比 1:1", en: "equal heights (1:1)" },
        reasonChips: [
          {
            id: "rc-12q17-rs1",
            label: { "zh-HK": "添輔助線 AF ＋ 同高面積比 (1:1)", en: "aux line AF + equal heights (1:1)" },
            highlightId: "h-rs-12q17-1",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
        ],
      },
      {
        id: "rs-12q17-2",
        title: {
          "zh-HK": "連對角線 $AC$：沿 $DFC$ 建立底比 $DF : FC = 3 : 4$ 並平分平行四邊形",
          en: "Join diagonal $AC$: ratio $DF : FC = 3 : 4$ along $DFC$ & bisect //gram $ABCD$",
        },
        formula: {
          "zh-HK": "連 AC：Area(△ADF) : Area(△AFC) = DF : FC = 3 : 4；Area(ABCD) = 2 × Area(△ACD)",
          en: "Join AC: Area(△ADF) : Area(△AFC) = DF : FC = 3 : 4; Area(ABCD) = 2 × Area(△ACD)",
        },
        detail: {
          "zh-HK": "再連出對角線 $AC$。$\\triangle ADF$ 與 $\\triangle AFC$ 共頂點 $A$、底邊同在 $DFC$ 上，同高面積比等於底邊比 $DF : FC = 3 : 4$，兩塊合併為 $\\triangle ACD$；且對角線 $AC$ 平分平行四邊形 $ABCD$，故 $\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle ACD)$。",
          en: "Draw diagonal $AC$. Sharing vertex $A$ along $DFC$, $\\triangle ADF$ and $\\triangle AFC$ have equal heights with $\\mathrm{Area}(\\triangle ADF) : \\mathrm{Area}(\\triangle AFC) = DF : FC = 3 : 4$, combining into $\\triangle ACD$. Since diagonal $AC$ bisects //gram $ABCD$, $\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle ACD)$.",
        },
        figureAction: {
          "zh-HK": "連出對角線 $AC$，標亮沿 $DFC$ 同高比 $3 : 4$ 的兩塊三角形與對角線平分的平行四邊形",
          en: "Draw diagonal $AC$, highlighting the $3 : 4$ equal-height pair on $DFC$ and halved //gram $ABCD$",
        },
        unlockAuxOps: [
          { op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 },
        ],
        highlightId: "h-rs-12q17-2",
        calloutLabel: { "zh-HK": "同高・底比 3:4 / 對角線平分", en: "equal heights (3:4) / diag. halves" },
        reasonChips: [
          {
            id: "rc-12q17-rs2",
            label: { "zh-HK": "對角線 AC ＋ 同高比 (3:4) ＋ 平分平行四邊形", en: "diagonal AC + equal heights (3:4) + prop. of //gram" },
            highlightId: "h-rs-12q17-2",
          },
        ],
        proofReasons: [
          { id: "equal-height-area", zh: "同高三角形面積比", en: "equal heights, area ratio = base ratio" },
          { id: "prop-pgram", zh: "平行四邊形性質", en: "prop. of //gram" },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "連輔助線 $AF$，沿 $ADG$ 由同高面積比得 $\\mathrm{Area}(\\triangle ADF) = 3\\,\\mathrm{cm}^{2}$", en: "Join $AF$: equal heights along $ADG$ give $\\mathrm{Area}(\\triangle ADF) = 3\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(\\triangle ADF) = \\mathrm{Area}(\\triangle DFG) \\times \\dfrac{AD}{DG} = 3 \\times \\dfrac{1}{1} = 3\\,\\mathrm{cm}^{2} \\quad (\\text{同高三角形面積比})",
        explanation: {
          "zh-HK": "連接 $AF$。$\\triangle ADF$ 與 $\\triangle DFG$ 共頂點 $F$ 且底邊 $AD = DG$，故面積同為 $3\\,\\mathrm{cm}^{2}$。",
          en: "Join $AF$. Equal heights from $F$ and $AD = DG$ give $\\mathrm{Area}(\\triangle ADF) = 3\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-12q17-1",
        calloutLabel: { "zh-HK": "同高・底比 1:1", en: "equal heights (1:1)" },
        reasonChips: [
          {
            id: "rc-12q17-f1",
            label: { "zh-HK": "同高三角形面積比 (3)", en: "equal heights (3)" },
            highlightId: "h-fwd-12q17-1",
            derivedOverlay: {
              polygons: [
                { points: ["A", "D", "F"], tone: "derived", strokeHidden: true, label: "3" },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "連對角線 $AC$，沿 $DFC$ 由同高面積比得 $\\mathrm{Area}(\\triangle AFC) = 4\\,\\mathrm{cm}^{2}$", en: "Join $AC$: equal heights along $DFC$ give $\\mathrm{Area}(\\triangle AFC) = 4\\,\\mathrm{cm}^{2}$" },
        latex: [
          "\\mathrm{Area}(\\triangle AFC) = \\mathrm{Area}(\\triangle ADF) \\times \\dfrac{FC}{DF} = 3 \\times \\dfrac{4}{3} = 4\\,\\mathrm{cm}^{2} \\quad (\\text{同高三角形面積比})",
          "\\mathrm{Area}(\\triangle ACD) = 3 + 4 = 7\\,\\mathrm{cm}^{2}",
        ],
        explanation: {
          "zh-HK": "連接對角線 $AC$。$\\triangle AFC$ 與 $\\triangle ADF$ 共頂點 $A$ 且底邊比 $FC:DF = 4:3$，得 $4\\,\\mathrm{cm}^{2}$，合得 $\\triangle ACD = 7\\,\\mathrm{cm}^{2}$。",
          en: "Join $AC$. Equal heights from $A$ ($FC:DF = 4:3$) give $\\mathrm{Area}(\\triangle AFC) = 4$, so $\\mathrm{Area}(\\triangle ACD) = 7\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-12q17-2",
        calloutLabel: { "zh-HK": "同高・底比 3:4", en: "equal heights (3:4)" },
        reasonChips: [
          {
            id: "rc-12q17-f2",
            label: { "zh-HK": "同高三角形面積比 (4)", en: "equal heights (4)" },
            highlightId: "h-fwd-12q17-2",
            derivedOverlay: {
              polygons: [
                { points: ["A", "F", "C"], tone: "derived", strokeHidden: true, label: "4" },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "對角線平分平行四邊形，乘以 $2$ 得 $14\\,\\mathrm{cm}^{2}$", en: "Diagonal halves parallelogram: double $7$ for $14\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle ACD) = 2 \\times 7 = 14\\,\\mathrm{cm}^{2} \\quad (\\text{對角線平分平行四邊形，選 B})",
        explanation: {
          "zh-HK": "對角線 $AC$ 將平行四邊形 $ABCD$ 平分成兩塊全等三角形，故總面積為 $2 \\times 7 = 14\\,\\mathrm{cm}^{2}$（選 B）。",
          en: "Diagonal $AC$ bisects parallelogram $ABCD$, giving $2 \\times 7 = 14\\,\\mathrm{cm}^{2}$ (Option B).",
        },
        highlightId: "h-fwd-12q17-3",
        calloutLabel: { "zh-HK": "對角線平分面積", en: "diagonal halves area" },
        reasonChips: [
          {
            id: "rc-12q17-f3",
            label: { "zh-HK": "對角線平分平行四邊形 (14 cm²)", en: "prop. of //gram (14 cm²)" },
            highlightId: "h-fwd-12q17-3",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "C", "D"], tone: "target", strokeHidden: true, label: "14 cm²", labelOffset: [92, 46] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "平行四邊形配外側共線比（$AD:DG$）與邊上分點（$DF:FC$），連 $AF$ 與對角線 $AC$ 直接用兩次「同高三角形面積比」，全程口算不費吹灰之力！",
      en: "Joining $AF$ and diagonal $AC$ converts a parallelogram ratio problem into two instant equal-height steps ($3 \\to 3 \\to 4$) and a single doubling!",
    },
    commonTrap: {
      "zh-HK": "以為要先用 $AE:EB$ 算相似三角形而兜遠路，或把 $DF:FC = 3:4$ 錯算成 $3 \\times 4 = 12$（選 A）！",
      en: "Multiplying $3 \\times 4 = 12$ (Option A) or getting tangled in $E$, which isn't even needed!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "誤算 $3 \\times 4 = 12\\,\\mathrm{cm}^{2}$。", en: "Computed $3 \\times 4 = 12$." },
        check: { "zh-HK": "$\\triangle ADC = 3 + 4 = 7$，乘 $2$ 得 $14\\,\\mathrm{cm}^{2}$。", en: "$2 \\times (3 + 4) = 14\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "正確答案：$14\\,\\mathrm{cm}^{2}$。", en: "Correct: $14\\,\\mathrm{cm}^{2}$." },
        check: { "zh-HK": "驗算底高公式：$\\triangle DFG$ 底 $3$、高 $h$ 面積 $= 3$；平行四邊形底 $7$、同高 $h$ 面積 $= 2 \\times 7 = 14\\,\\mathrm{cm}^{2}$！", en: "Check: base $7$ vs triangle base $3$ with equal height gives $2 \\times 7 = 14\\,\\mathrm{cm}^{2}$!" },
      },
      {
        choice: "C",
        why: { "zh-HK": "錯把 $DF:DC$ 當成 $1:3$ 算出 $18\\,\\mathrm{cm}^{2}$。", en: "Used wrong fraction ($18$)." },
        check: { "zh-HK": "$DF:DC = 3:7$，故面積為 $14\\,\\mathrm{cm}^{2}$。", en: "$DF:DC = 3:7 \\implies 14\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "多乘了一倍或錯算 $3 \\times 7 = 21\\,\\mathrm{cm}^{2}$。", en: "Computed $3 \\times 7 = 21$." },
        check: { "zh-HK": "三角形面積有 $\\frac{1}{2}$，$\\triangle ADC = 7 \\implies ABCD = 14\\,\\mathrm{cm}^{2}$。", en: "$\\mathrm{Area}(ABCD) = 14\\,\\mathrm{cm}^{2}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：平行四邊形 $ABCD$ 面積", en: "Target: $\\mathrm{Area}(ABCD)$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "target", label: "?", labelOffset: [92, 46] }],
      },
      "h-given-ratios": {
        id: "h-given-ratios",
        caption: { "zh-HK": "題幹直接資料：$AD:DG = 1:1$、$DF:FC = 3:4$", en: "Direct stem data: $1:1$ and $3:4$" },
        segments: [
          { a: "A", b: "D", tone: "primary", label: "1", labelOffset: [-18, -6] },
          { a: "D", b: "G", tone: "primary", label: "1", labelOffset: [-18, -6] },
          { a: "D", b: "F", tone: "primary", label: "3", labelOffset: [0, -14] },
          { a: "F", b: "C", tone: "primary", label: "4", labelOffset: [0, -14] },
        ],
      },
      "h-given-dfg": {
        id: "h-given-dfg",
        caption: { "zh-HK": "題幹直接資料：$\\mathrm{Area}(\\triangle DFG) = 3\\,\\mathrm{cm}^{2}$", en: "Direct stem data: $\\mathrm{Area}(\\triangle DFG) = 3$" },
        polygons: [{ points: ["D", "F", "G"], tone: "primary", label: "3" }],
      },
      "h-rs-12q17-1": {
        id: "h-rs-12q17-1",
        caption: {
          "zh-HK": "連輔助線 $AF$：沿直線 $ADG$ 共頂點 $F$，底邊比 $AD : DG = 1 : 1$",
          en: "Aux line $AF$: equal heights from $F$ along $ADG$ with $AD : DG = 1 : 1$",
        },
        segments: [
          { a: "A", b: "F", tone: "auxiliary", dashed: true },
          { a: "A", b: "D", tone: "primary", label: "1", labelOffset: [-18, -6] },
          { a: "D", b: "G", tone: "primary", label: "1", labelOffset: [-18, -6] },
        ],
        polygons: [
          { points: ["D", "F", "G"], tone: "primary" },
          { points: ["A", "D", "F"], tone: "secondary" },
        ],
      },
      "h-rs-12q17-2": {
        id: "h-rs-12q17-2",
        caption: {
          "zh-HK": "連對角線 $AC$：沿 $DFC$ 底邊比 $DF : FC = 3 : 4$，且 $\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle ACD)$",
          en: "Diagonal $AC$: $DF : FC = 3 : 4$ along $DFC$, and $\\mathrm{Area}(ABCD) = 2 \\times \\mathrm{Area}(\\triangle ACD)$",
        },
        segments: [
          { a: "A", b: "F", tone: "auxiliary", dashed: true },
          { a: "A", b: "C", tone: "auxiliary", dashed: true },
          { a: "D", b: "F", tone: "primary", label: "3", labelOffset: [0, -14] },
          { a: "F", b: "C", tone: "primary", label: "4", labelOffset: [0, -14] },
        ],
        polygons: [
          { points: ["A", "D", "F"], tone: "secondary" },
          { points: ["A", "F", "C"], tone: "auxiliary" },
        ],
      },
      "h-t-af": {
        id: "h-t-af",
        caption: { "zh-HK": "預覽 $AF$：沿 $ADG$ 同高比 $1:1$ 得 $\\triangle ADF = 3$", en: "Preview $AF$: $\\triangle ADF = 3$" },
        segments: [{ a: "A", b: "F", tone: "secondary", dashed: true }],
        polygons: [
          { points: ["D", "F", "G"], tone: "secondary", label: "3" },
          { points: ["A", "D", "F"], tone: "derived", label: "3" },
        ],
      },
      "h-t-ac": {
        id: "h-t-ac",
        caption: { "zh-HK": "預覽 $AC$：沿 $DFC$ 同高比 $3:4$ 得 $\\triangle AFC = 4$", en: "Preview $AC$: $\\triangle AFC = 4$" },
        segments: [
          { a: "A", b: "F", tone: "secondary", dashed: true },
          { a: "A", b: "C", tone: "secondary", dashed: true },
        ],
        polygons: [
          { points: ["A", "D", "F"], tone: "secondary", label: "3" },
          { points: ["A", "F", "C"], tone: "derived", label: "4" },
        ],
      },
      "h-fwd-12q17-1": {
        id: "h-fwd-12q17-1",
        caption: { "zh-HK": "沿 $ADG$ 同高比 $1:1$：$\\mathrm{Area}(\\triangle ADF) = 3$", en: "Equal heights $1:1$: $\\mathrm{Area}(\\triangle ADF) = 3$" },
        polygons: [
          { points: ["D", "F", "G"], tone: "secondary", label: "3" },
          { points: ["A", "D", "F"], tone: "derived", label: "3" },
        ],
      },
      "h-fwd-12q17-2": {
        id: "h-fwd-12q17-2",
        caption: { "zh-HK": "沿 $DFC$ 同高比 $3:4$：$\\mathrm{Area}(\\triangle AFC) = 4 \\implies \\triangle ACD = 7$", en: "Equal heights $3:4$: $\\mathrm{Area}(\\triangle AFC) = 4$" },
        polygons: [
          { points: ["A", "D", "F"], tone: "secondary", label: "3" },
          { points: ["A", "F", "C"], tone: "derived", label: "4" },
        ],
      },
      "h-fwd-12q17-3": {
        id: "h-fwd-12q17-3",
        caption: { "zh-HK": "對角線 $AC$ 平分平行四邊形：$2 \\times 7 = 14\\,\\mathrm{cm}^{2}$", en: "Diagonal halves //gram: $14\\,\\mathrm{cm}^{2}$" },
        polygons: [
          { points: ["A", "D", "C"], tone: "secondary" },
          { points: ["A", "B", "C", "D"], tone: "target", fillHidden: true, label: "14 cm²", labelOffset: [92, 46] },
        ],
      },
    },
  },
  {
    id: "dse-2012-p2-q15",
    questionId: "dse-2012-p2-q15",
    wave: 8,
    topicIds: ["jr-25", "jr-18"],
    badge: {
      "zh-HK": "Wave 8 · 雙畢氏數組（6-8-10 配 10-24-26）（Section A）",
      en: "Wave 8 · Twin Pythagorean Triples: 6-8-10 & 10-24-26 (Section A)",
    },
    title: {
      "zh-HK": "2012 P2 Q15 · 兩次畢氏定理：$AC = 10 \\to AB = 24$，兩直角三角形相加得 $144\\,\\mathrm{cm}^{2}$",
      en: "2012 P2 Q15 · Double Pythagoras: $AC = 10 \\to AB = 24 \\implies \\mathrm{Area}(ABCD) = 144\\,\\mathrm{cm}^{2}$",
    },
    topicTag: {
      "zh-HK": "jr-25 / jr-18 畢氏定理與面積 · 6-8-10 與 5-12-13 畢氏數組",
      en: "jr-25 / jr-18 Pythagoras & Area · 6-8-10 and 5-12-13 Triples",
    },
    summary: {
      "zh-HK":
        "四邊形 $ABCD$ 已被對角線 $AC$ 切開成兩個直角三角形！第一步在右側直角 $\\triangle ACD$ 用 $6$-$8$-$10$ 畢氏數組秒出公共邊 $AC = 10\\,\\mathrm{cm}$，同時算出面積 $= \\frac{1}{2}(6)(8) = 24\\,\\mathrm{cm}^{2}$；第二步在左側直角 $\\triangle ABC$ 用 $2 \\times (5, 12, 13) = (10, 24, 26)$ 秒出 $AB = 24\\,\\mathrm{cm}$，算出面積 $= \\frac{1}{2}(24)(10) = 120\\,\\mathrm{cm}^{2}$；最後兩塊相加 $24 + 120 = 144\\,\\mathrm{cm}^{2}$！",
      en: "Diagonal $AC$ splits quadrilateral $ABCD$ into two right triangles! First, in $\\triangle ACD$, Pythagoras ($6$-$8$-$10$) gives $AC = 10\\,\\mathrm{cm}$ and area $24\\,\\mathrm{cm}^{2}$. Second, in $\\triangle ABC$, Pythagoras ($10$-$24$-$26$) gives $AB = 24\\,\\mathrm{cm}$ and area $120\\,\\mathrm{cm}^{2}$. Total area $= 24 + 120 = 144\\,\\mathrm{cm}^{2}$!",
    },
    stemSegments: [
      { text: { "zh-HK": "圖中，", en: "In the figure, " } },
      {
        text: { "zh-HK": "四邊形 $ABCD$ 的面積是", en: "the area of quadrilateral $ABCD$ is" },
        isTarget: true,
        translationId: "t-split-two",
      },
    ],
    targetHighlightId: "h-target",
    directMarks: [
      {
        id: "dm-q15-12-rt",
        kind: "rightAngle",
        kindLabel: { "zh-HK": "兩個直角三角形", en: "Two right triangles" },
        stemFact: { "zh-HK": "原圖已標 $\\angle BAC = \\angle ADC = 90^{\\circ}$ 與三邊 $6, 8, 26$", en: "Shown: right angles at $A, D$ and sides $6, 8, 26$" },
        markNote: {
          "zh-HK": "標亮右側 $\\triangle ACD$（已知兩直角邊 $6, 8$）作為破題起點",
          en: "Highlight right $\\triangle ACD$ ($6, 8$) as the entry point",
        },
        highlightId: "h-given-acd",
        persistentOverlay: {
          polygons: [
            { points: ["A", "C", "D"], tone: "primary", strokeHidden: true },
          ],
        },
      },
      {
        id: "dm-q15-12-target",
        kind: "target",
        kindLabel: { "zh-HK": "所求面積", en: "Target area" },
        stemFact: { "zh-HK": "求 $\\mathrm{Area}(ABCD) = \\triangle ABC + \\triangle ACD$", en: "Find $\\mathrm{Area}(ABCD) = \\triangle ABC + \\triangle ACD$" },
        markNote: {
          "zh-HK": "在左側 $\\triangle ABC$ 標上紅色「?」",
          en: "Mark target area '?'",
        },
        highlightId: "h-target",
        persistentOverlay: {
          polygons: [
            { points: ["A", "B", "C"], tone: "target", strokeHidden: true, label: "?", labelOffset: [26, 20] },
          ],
        },
      },
    ],
    translations: [
      {
        id: "t-split-two",
        cue: {
          "zh-HK": "兩個相連的直角三角形 $\\triangle ACD$（兩邊 $6, 8$）與 $\\triangle ABC$（斜邊 $26$）共用邊 $AC$",
          en: "Two linked right triangles $\\triangle ACD$ (legs $6, 8$) and $\\triangle ABC$ (hypotenuse $26$) share bridge $AC$",
        },
        translation: {
          "zh-HK": "兩塊直角三角形靠公共邊 $AC$ 相連！先在直角 $\\triangle ACD$ 用畢氏定理求出斜邊 $AC$，就能進入左側直角 $\\triangle ABC$ 配斜邊 $26$ 再用畢氏定理求另一直角邊 $AB$，最後把兩塊直角三角形的面積相加即得四邊形 $ABCD$ 面積！",
          en: "Both right triangles share bridge $AC$: apply Pythagoras in $\\triangle ACD$ for $AC$, then again in $\\triangle ABC$ with hypotenuse $26$ for leg $AB$, and sum both triangle areas!",
        },
        figureAction: {
          "zh-HK": "先標亮公共邊 $AC$，再鎖定底邊 $AB$ 與兩塊直角三角形",
          en: "Highlight shared bridge $AC$, then leg $AB$ and both right triangles",
        },
        highlightId: "h-fwd-12q15-2",
        reasonChips: [
          {
            id: "rc-12q15-t1",
            label: { "zh-HK": "雙次畢氏定理 (AC → AB)", en: "Pyth. theorem twice (AC → AB)" },
            highlightId: "h-fwd-12q15-2",
          },
        ],
      },
    ],
    backwardNodes: [
      {
        id: "12q15-l0",
        layer: 0,
        kind: "goal",
        targetExpr: {
          "zh-HK": "目標：分別寫出 $\\mathrm{Area}(\\triangle ACD) = \\frac{1}{2} \\times AD \\times CD$ 與 $\\mathrm{Area}(\\triangle ABC) = \\frac{1}{2} \\times AB \\times AC$",
          en: "Goal: sum $\\mathrm{Area}(\\triangle ACD) = \\frac{1}{2} \\cdot AD \\cdot CD$ and $\\mathrm{Area}(\\triangle ABC) = \\frac{1}{2} \\cdot AB \\cdot AC$",
        },
        questionPrompt: {
          "zh-HK": "$\\triangle ACD$ 兩條直角邊 $6, 8$ 都有了，但左側 $\\triangle ABC$ 只知斜邊 $26$——要先找哪條公共邊？",
          en: "To find the legs of right $\\triangle ABC$, which shared bridge segment must we find first?",
        },
        move: {
          "zh-HK": "必須先找公共邊 $AC$！一旦求得 $AC$，就能在直角 $\\triangle ABC$ 配合斜邊 $26$ 用畢氏定理算出另一直角邊 $AB$！",
          en: "Find shared bridge $AC$ first! Once $AC$ is known, Pythagoras in right $\\triangle ABC$ with hypotenuse $26$ determines leg $AB$!",
        },
        needsLabel: {
          "zh-HK": "在右側直角 $\\triangle ACD$ 用畢氏定理求 $AC$",
          en: "Apply Pythagoras in $\\triangle ACD$ for $AC$",
        },
        reasoning: {
          from: { "zh-HK": "直角 △ABC 的斜邊 BC = 26 與待求公共邊 AC", en: "Hypotenuse BC = 26 & needed bridge AC in right △ABC" },
          theorem: { "zh-HK": "畢氏定理 (Pyth. theorem) + 直角三角形面積公式", en: "Pythagoras' theorem + right triangle area" },
          to: { "zh-HK": "直角邊 AB 及目標 Area(ABCD) = Area(△ABC) + Area(△ACD)", en: "Leg AB & target Area(ABCD) = Area(△ABC) + Area(△ACD)" },
        },
        highlightId: "h-fwd-12q15-2",
        reasonChips: [
          {
            id: "rc-12q15-l0",
            label: { "zh-HK": "畢氏定理求 AB", en: "Pyth. theorem for AB" },
            highlightId: "h-fwd-12q15-2",
          },
        ],
      },
      {
        id: "12q15-l1",
        layer: 1,
        kind: "given",
        targetExpr: {
          "zh-HK": "到達已知：在直角 $\\triangle ACD$（兩邊 $6, 8$）用畢氏定理求公共邊 $AC$，貫通兩塊面積",
          en: "Reaches givens: right $\\triangle ACD$ (legs $6, 8$) gives bridge $AC$ via Pythagoras, unlocking both areas",
        },
        questionPrompt: {
          "zh-HK": "右側 $\\triangle ACD$ 已知兩直角邊 $6$ 與 $8$，如何經由公共邊 $AC$ 連續兩次用畢氏定理求出 $AB$ 並合算四邊形面積？",
          en: "From legs $6$ and $8$ in right $\\triangle ACD$, how does double Pythagoras via bridge $AC$ unlock $AB$ and the total area?",
        },
        move: {
          "zh-HK": "先在 $\\triangle ACD$ 用畢氏定理求 $AC$，再在 $\\triangle ABC$ 用畢氏定理配斜邊 $26$ 求 $AB$，最後用「$\\frac{1}{2} \\times \\text{底} \\times \\text{高}$」把兩塊直角三角形面積相加！",
          en: "Apply Pythagoras in $\\triangle ACD$ for $AC$, then in $\\triangle ABC$ with hypotenuse $26$ for $AB$, and add both right-triangle areas using $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$!",
        },
        reasoning: {
          from: { "zh-HK": "直角 △ACD 的已知兩直角邊 6 與 8", en: "Given legs 6 & 8 of right △ACD" },
          theorem: { "zh-HK": "畢氏定理 (Pyth. theorem)", en: "Pythagoras' theorem (Pyth. theorem)" },
          to: { "zh-HK": "公共邊 AC（進而由 BC = 26 求 AB）", en: "Bridge AC (which yields AB with BC = 26)" },
        },
        highlightId: "h-fwd-12q15-1",
        reasonChips: [
          {
            id: "rc-12q15-l1",
            label: { "zh-HK": "畢氏定理求公共邊 AC", en: "Pyth. theorem for bridge AC" },
            highlightId: "h-fwd-12q15-1",
          },
        ],
      },
    ],
    forwardSteps: [
      {
        step: 1,
        title: { "zh-HK": "在直角 $\\triangle ACD$ 用畢氏定理求 $AC = 10\\,\\mathrm{cm}$ 與面積 $24\\,\\mathrm{cm}^{2}$", en: "Pythagoras in $\\triangle ACD$ gives $AC = 10\\,\\mathrm{cm}$ and area $24\\,\\mathrm{cm}^{2}$" },
        latex: [
          "AC = \\sqrt{6^{2} + 8^{2}} = 10\\,\\mathrm{cm} \\quad (\\text{畢氏定理})",
          "\\mathrm{Area}(\\triangle ACD) = \\dfrac{1}{2} \\times 6 \\times 8 = 24\\,\\mathrm{cm}^{2}",
        ],
        explanation: {
          "zh-HK": "在直角 $\\triangle ACD$ 中由畢氏定理（$6$-$8$-$10$）得 $AC = 10\\,\\mathrm{cm}$，面積為 $24\\,\\mathrm{cm}^{2}$。",
          en: "By Pythagoras in right $\\triangle ACD$, $AC = 10\\,\\mathrm{cm}$ and $\\mathrm{Area}(\\triangle ACD) = 24\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-12q15-1",
        reasonChips: [
          {
            id: "rc-12q15-f1",
            label: { "zh-HK": "畢氏定理 (AC = 10，面積 24)", en: "Pyth. theorem (10, area 24)" },
            highlightId: "h-fwd-12q15-1",
            derivedOverlay: {
              segments: [
                { a: "A", b: "C", tone: "derived", strokeHidden: true, label: "10", labelOffset: [-18, 0] },
              ],
              polygons: [
                { points: ["A", "C", "D"], tone: "derived", strokeHidden: true, fillHidden: true, label: "24", labelOffset: [8, 0] },
              ],
            },
          },
        ],
      },
      {
        step: 2,
        title: { "zh-HK": "在直角 $\\triangle ABC$ 用畢氏定理求 $AB = 24\\,\\mathrm{cm}$ 與面積 $120\\,\\mathrm{cm}^{2}$", en: "Pythagoras in $\\triangle ABC$ gives $AB = 24\\,\\mathrm{cm}$ and area $120\\,\\mathrm{cm}^{2}$" },
        latex: [
          "AB = \\sqrt{26^{2} - 10^{2}} = 24\\,\\mathrm{cm} \\quad (\\text{畢氏定理})",
          "\\mathrm{Area}(\\triangle ABC) = \\dfrac{1}{2} \\times 24 \\times 10 = 120\\,\\mathrm{cm}^{2}",
        ],
        explanation: {
          "zh-HK": "在直角 $\\triangle ABC$ 中由畢氏定理（$10$-$24$-$26$）得 $AB = 24\\,\\mathrm{cm}$，面積為 $120\\,\\mathrm{cm}^{2}$。",
          en: "By Pythagoras in right $\\triangle ABC$, $AB = 24\\,\\mathrm{cm}$ and $\\mathrm{Area}(\\triangle ABC) = 120\\,\\mathrm{cm}^{2}$.",
        },
        highlightId: "h-fwd-12q15-2",
        reasonChips: [
          {
            id: "rc-12q15-f2",
            label: { "zh-HK": "畢氏定理 (AB = 24，面積 120)", en: "Pyth. theorem (24, area 120)" },
            highlightId: "h-fwd-12q15-2",
            derivedOverlay: {
              segments: [
                { a: "A", b: "B", tone: "derived", strokeHidden: true, label: "24", labelOffset: [0, 18] },
              ],
              polygons: [
                { points: ["A", "B", "C"], tone: "derived", strokeHidden: true, label: "120", labelOffset: [-26, 20] },
              ],
            },
          },
        ],
      },
      {
        step: 3,
        title: { "zh-HK": "兩塊相加得出四邊形面積 $144\\,\\mathrm{cm}^{2}$", en: "Sum both triangles for $\\mathrm{Area}(ABCD) = 144\\,\\mathrm{cm}^{2}$" },
        latex: "\\mathrm{Area}(ABCD) = 24 + 120 = 144\\,\\mathrm{cm}^{2} \\quad (\\text{選 A})",
        explanation: {
          "zh-HK": "把兩塊直角三角形面積 $24$ 與 $120$ 相加，得出總面積 $144\\,\\mathrm{cm}^{2}$（選 A）。",
          en: "Adding $24$ and $120$ gives $\\mathrm{Area}(ABCD) = 144\\,\\mathrm{cm}^{2}$ (Option A).",
        },
        highlightId: "h-fwd-12q15-3",
        reasonChips: [
          {
            id: "rc-12q15-f3",
            label: { "zh-HK": "24 + 120 = 144 cm²", en: "24 + 120 = 144 cm²" },
            highlightId: "h-fwd-12q15-3",
            derivedOverlay: {
              polygons: [
                { points: ["A", "B", "C"], tone: "target", strokeHidden: true, fillHidden: true, label: "144 cm²", labelOffset: [26, 20] },
              ],
            },
          },
        ],
      },
    ],
    takeaway: {
      "zh-HK": "熟背四組常考畢氏數組（$3$-$4$-$5$、$5$-$12$-$13$、$8$-$15$-$17$、$7$-$24$-$25$）的整數倍，像這題 $6$-$8$-$10$ 接 $10$-$24$-$26$ 幾乎不用按計算機！",
      en: "Recognizing scaled Pythagorean triples ($6$-$8$-$10$ into $10$-$24$-$26$) lets you solve this mentally in seconds!",
    },
    commonTrap: {
      "zh-HK": "算面積忘記乘 $\\frac{1}{2}$ 而誤選兩倍的 $288\\,\\mathrm{cm}^{2}$（選 D）！",
      en: "Forgetting the $\\frac{1}{2}$ in triangle area doubles the answer to $288\\,\\mathrm{cm}^{2}$ (Option D)!",
    },
    distractors: [
      {
        choice: "A",
        why: { "zh-HK": "正確答案：$144\\,\\mathrm{cm}^{2}$。", en: "Correct: $144\\,\\mathrm{cm}^{2}$." },
        check: { "zh-HK": "$24 + 120 = 144\\,\\mathrm{cm}^{2}$。", en: "$24 + 120 = 144\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "B",
        why: { "zh-HK": "把底高代入錯邊長得出 $160\\,\\mathrm{cm}^{2}$。", en: "Substituted wrong leg ($160$)." },
        check: { "zh-HK": "$\\triangle ABC = \\frac{1}{2}(24)(10) = 120$，加 $24$ 得 $144\\,\\mathrm{cm}^{2}$。", en: "$120 + 24 = 144\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "C",
        why: { "zh-HK": "錯用斜邊 $26$ 當高算面積。", en: "Used hypotenuse $26$ as height." },
        check: { "zh-HK": "直角邊是 $24$ 與 $10$，合計 $144\\,\\mathrm{cm}^{2}$。", en: "Legs are $24$ and $10$, total $144\\,\\mathrm{cm}^{2}$." },
      },
      {
        choice: "D",
        why: { "zh-HK": "忘記三角形面積公式要乘以 $\\frac{1}{2}$，算出 $240 + 48 = 288$。", en: "Forgot the $\\frac{1}{2}$ factor ($288$)." },
        check: { "zh-HK": "除以 $2$ 得 $144\\,\\mathrm{cm}^{2}$。", en: "Halve $288$ to get $144\\,\\mathrm{cm}^{2}$." },
      },
    ],
    highlights: {
      "h-target": {
        id: "h-target",
        caption: { "zh-HK": "所求目標：四邊形 $ABCD$ 面積", en: "Target: $\\mathrm{Area}(ABCD)$" },
        polygons: [{ points: ["A", "B", "C", "D"], tone: "target", label: "?", labelOffset: [-26, 20] }],
      },
      "h-given-acd": {
        id: "h-given-acd",
        caption: { "zh-HK": "原圖直接資料：直角 $\\triangle ACD$（兩邊 $6, 8$）", en: "Given right $\\triangle ACD$ ($6, 8$)" },
        polygons: [{ points: ["A", "C", "D"], tone: "primary" }],
      },
      "h-fwd-12q15-1": {
        id: "h-fwd-12q15-1",
        caption: { "zh-HK": "畢氏定理得 $AC = 10\\,\\mathrm{cm}$，面積 $= 24\\,\\mathrm{cm}^{2}$", en: "Pyth. theorem: $AC = 10$, area $= 24$" },
        polygons: [{ points: ["A", "C", "D"], tone: "secondary", label: "24", labelOffset: [8, 0] }],
        segments: [{ a: "A", b: "C", tone: "derived", label: "10", labelOffset: [-18, 0] }],
      },
      "h-fwd-12q15-2": {
        id: "h-fwd-12q15-2",
        caption: { "zh-HK": "畢氏定理得 $AB = 24\\,\\mathrm{cm}$，面積 $= 120\\,\\mathrm{cm}^{2}$", en: "Pyth. theorem: $AB = 24$, area $= 120$" },
        polygons: [{ points: ["A", "B", "C"], tone: "secondary", label: "120", labelOffset: [-26, 20] }],
        segments: [{ a: "A", b: "B", tone: "derived", label: "24", labelOffset: [0, 18] }],
      },
      "h-fwd-12q15-3": {
        id: "h-fwd-12q15-3",
        caption: { "zh-HK": "總面積 $= 24 + 120 = 144\\,\\mathrm{cm}^{2}$", en: "Total area $= 144\\,\\mathrm{cm}^{2}$" },
        polygons: [
          { points: ["A", "C", "D"], tone: "secondary", label: "24", labelOffset: [8, 0] },
          { points: ["A", "B", "C"], tone: "target", label: "144 cm²", labelOffset: [26, 20] },
        ],
      },
    },
  },
];
