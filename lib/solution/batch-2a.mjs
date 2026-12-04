/** Batch 2A solutions. Figure ids are the template vertices and segments. */

function arc(step, vertex, arm1, arm2, size) {
  return { op: "addAngleArc", vertex, arm1, arm2, size, role: "solution", solutionStep: step };
}

function text(step, x, y, value) {
  return { op: "addText", x, y, text: value, role: "solution", solutionStep: step };
}

function seg(step, a, b) {
  return { op: "addSegment", a, b, role: "solution", solutionStep: step };
}

function parallel(step, a, b, pos, count = 1) {
  return { op: "addParallelMark", a, b, count, pos, role: "solution", solutionStep: step };
}

function tick(step, a, b, pos, count = 1) {
  return { op: "addTickMark", a, b, count, pos, role: "solution", solutionStep: step };
}

function right(step, vertex, arm1, arm2, size = 14) {
  return { op: "addRightAngle", vertex, arm1, arm2, size, role: "solution", solutionStep: step };
}

function point(step, id, x, y, label, ox, oy) {
  const op = { op: "addPoint", id, x, y, role: "solution", solutionStep: step };
  if (label) {
    op.label = label;
    if (ox != null) op.labelOx = ox;
    if (oy != null) op.labelOy = oy;
  } else {
    op.marker = "none";
  }
  return op;
}

function foot(step, pointId, a, b, footId) {
  return {
    op: "addFoot",
    pointId,
    a,
    b,
    footId,
    role: "solution",
    solutionStep: step,
  };
}

function st(step, title, explanation, latex, reason, markCode) {
  return { step, title, explanation, latex, reason, markCode };
}

const given = "已知條件 / given";
const corr = "同位角，平行線 / corr. ∠s, // lines";
const alt = "內錯角，平行線 / alt. ∠s, // lines";
const similar = "相似三角形 / similar △s";
const cong = "全等三角形 / ≅ △s";

export const batch2a = {
  "dse-2026-p1-q8": {
    leaves: {
      q8a: {
        steps: [
          st(1, "標出平行與等長", "$BD // EF$，$BC=EF$。先標 $BD=8\\,\\mathrm{cm}$、$BE=6\\,\\mathrm{cm}$。", ["BD // EF", "BC=EF", "BD=8", "BE=6"], given, "1M"),
          st(2, "相似", "$\\angle CBD=\\angle CEF$（同位角），$\\angle BCD=\\angle ECF$。所以 $\\triangle CBD\\sim\\triangle CEF$。", "\\triangle CBD\\sim\\triangle CEF", corr, "1M"),
          st(3, "對應邊", "設 $BC=x$。$\\dfrac{x}{x+6}=\\dfrac{8}{x}$，所以 $x=12$。", ["\\dfrac{x}{x+6}=\\dfrac{8}{x}", "x=12"], similar, "1A"),
        ],
        solutionOps: [
          parallel(1, "B", "D", 0.42),
          parallel(1, "E", "F", 0.48),
          tick(1, "B", "C", 0.45),
          tick(1, "E", "F", 0.42),
          text(1, 309, 286, "8"),
          text(1, 402, 334, "6"),
        ],
        commonTrap: "把 $BE=6$ 當成 $BC$，或把相似比寫成 $\\dfrac{x}{6}=\\dfrac{8}{x}$。",
      },
      q8b: {
        steps: [
          st(1, "標出已知長度", "$AD=10\\,\\mathrm{cm}$。由 (a)，$BC=12\\,\\mathrm{cm}$。", ["AD=10", "BC=12"], given, "1M"),
          st(2, "兩組對應邊", "$D$ 在 $AB$ 上，所以 $AB=10+8=18$。$C,B,E$ 共線，$CE=12+6=18$。又 $EF=BC=12$。", ["AB=CE=18", "EF=BC=12"], "線段和 / seg. sum", "1M"),
          st(3, "SAS", "$BD // EF$，所以 $\\angle ABC=\\angle CEF$。$\\triangle ABC\\cong\\triangle CEF$（SAS）。", "\\triangle ABC\\cong\\triangle CEF", cong, "1A"),
        ],
        solutionOps: [
          parallel(3, "B", "D", 0.42),
          parallel(3, "E", "F", 0.48),
          tick(2, "A", "B", 0.62, 2),
          tick(2, "C", "E", 0.55, 2),
          tick(2, "B", "C", 0.4),
          tick(2, "E", "F", 0.55),
          text(1, 248, 176, "10"),
          text(1, 245, 298, "12"),
        ],
        commonTrap: "用 $AD=10$ 直接當成 $AB$，漏加 $BD=8$。",
      },
    },
  },
  "dse-2026-p2-q18": {
    steps: [
      st(1, "同高的兩個三角形", "$AB // DC$，$AB:CD=3:5$。$\\triangle ABD$ 與 $\\triangle BCD$ 同高，所以 $\\mathrm{Area}(\\triangle BCD)=\\dfrac{5}{3}\\times 225=375$。", "\\mathrm{Area}(\\triangle BCD)=375", given, "1M"),
      st(2, "相似截出 EF", "$BE:ED=2:3$，所以 $BE:BD=2:5$。$\\triangle BEF\\sim\\triangle BDA$，$EF=\\dfrac{2}{5}AB=\\dfrac{6}{25}CD$。", "EF=\\dfrac{6}{25}CD", similar, "1M"),
      st(3, "梯形 CDEF", "梯形的高是 $\\dfrac{3}{5}h$。$\\dfrac{1}{2}\\left(\\dfrac{6}{25}+1\\right)CD\\cdot\\dfrac{3}{5}h=\\dfrac{93}{125}\\times 375=279$，選 C。", ["\\dfrac{93}{125}\\times 375=279", "\\mathrm{C}"], "梯形面積 / area of trapezium", "1A"),
    ],
    solutionOps: [
      parallel(1, "A", "B", 0.5),
      parallel(1, "D", "C", 0.55),
      parallel(1, "E", "F", 0.5),
      parallel(1, "A", "D", 0.45, 2),
      parallel(1, "B", "F", 0.45, 2),
      text(1, 300, 150, "3:5"),
      text(1, 250, 250, "2:3"),
      text(1, 328, 156, "225"),
    ],
    commonTrap: "把 $BE:ED=2:3$ 當成高的比是 $\\dfrac{2}{3}$，面積少算一段。",
    distractors: [
      { choice: "A", why: "用 $\\dfrac{3}{5}$ 去乘 $375$ 後再減一小塊。", check: "$222$ 不是 $\\dfrac{93}{125}\\times 375$。" },
      { choice: "B", why: "把 $EF$ 佔 $CD$ 的比例寫成 $\\dfrac{2}{5}$。", check: "$260$ 左右漏了 $\\dfrac{6}{25}$ 這段。" },
      { choice: "C", why: "正確答案：$279\\,\\mathrm{cm}^{2}$。", check: "$\\dfrac{93}{125}\\times 375=279$。" },
      { choice: "D", why: "把梯形兩底都當成 $CD$。", check: "$285$ 接近 $\\dfrac{3}{5}\\times 375$ 再加一點，沒有用 $\\dfrac{6}{25}$。" },
    ],
  },
  "dse-2026-p2-q20": {
    steps: [
      st(1, "標出直角與三邊", "矩形的 $\\angle C=\\angle B=90^\\circ$。$AB=CD=3$，$BE=12$，$CE=4$。", ["AB=3", "BE=12", "CE=4"], given, "1M"),
      st(2, "畢氏定理", "$DE=\\sqrt{3^{2}+4^{2}}=5$。", "DE=5", "畢氏定理 / Pyth. theorem", "1M"),
      st(3, "相似", "$\\triangle FBE\\sim\\triangle DCE$，$\\dfrac{EF}{DE}=\\dfrac{BE}{CE}=3$，所以 $EF=15$，選 B。", ["EF=15", "\\mathrm{B}"], similar, "1A"),
    ],
    solutionOps: [
      right(1, "C", "D", "B"),
      right(1, "B", "A", "C"),
      text(1, 132, 292, "3"),
      text(1, 350, 248, "12"),
      text(1, 190, 248, "4"),
      text(3, 360, 156, "15"),
    ],
    commonTrap: "把 $BE=12$ 當成 $EF$，或用 $13$（$5$-$12$-$13$）去套斜邊。",
    distractors: [
      { choice: "A", why: "把 $5$-$12$-$13$ 套在 $\\triangle FBE$。", check: "$13$ 不是 $3\\times 5$。" },
      { choice: "B", why: "正確答案：$EF=15\\,\\mathrm{cm}$。", check: "$DE=5$，$EF=3\\times 5=15$。" },
      { choice: "C", why: "把 $12$ 與 $4$ 相加。", check: "$16$ 不是相似比 $3:1$。" },
      { choice: "D", why: "把 $BE$ 與 $CE$ 的和再加 $4$。", check: "$20$ 是 $12+4+4$，不是 $EF$。" },
    ],
  },
  "dse-2026-p2-q22": {
    steps: [
      st(1, "上下兩邊平行", "$\\angle TL$ 與 $\\angle BL$ 都是直角，所以上邊 $//$ 下邊。原有的角弧不必再畫。", "TL\\text{-}TR // BL\\text{-}BR", "同垂直於一直線 / lines ⊥ to the same line", "1M"),
      st(2, "水平輔助線", "過 $M$ 作水平線 $//$ 上下兩邊，把 $\\angle q$ 分成兩份。", "MN // TL\\text{-}TR", corr, "1M"),
      st(3, "內錯角", "內錯角分別等於 $p$ 與 $r$，所以 $p+r=q$，選 C。", ["p+r=q", "\\mathrm{C}"], alt, "1A"),
    ],
    solutionOps: [
      point(2, "N", 460, 185),
      seg(2, "M", "N"),
      parallel(2, "TL", "TR", 0.55),
      parallel(2, "BL", "BR", 0.45),
      parallel(2, "M", "N", 0.55),
    ],
    commonTrap: "把 $q$ 當成直角，或把 $p,q,r$ 當成三角形內角。",
    distractors: [
      { choice: "A", why: "以為兩塊內錯角一定相等。", check: "$p=r$ 沒有圖上的條件。" },
      { choice: "B", why: "把中間的角當成直角。", check: "$q=90^\\circ$ 只在 $p+r=90^\\circ$ 時才成立。" },
      { choice: "C", why: "正確答案：$p+r=q$。", check: "水平線把 $q$ 拆成與 $p$、$r$ 相等的內錯角。" },
      { choice: "D", why: "把三個角當成三角形的內角和。", check: "$p+q+r=180^\\circ$ 不是這條截線的關係。" },
    ],
  },
  "dse-2025-p1-q8": {
    leaves: {
      q8a: {
        steps: [
          st(1, "標出平行與中點", "$SU // VT$，$W$ 是 $ST$ 的中點，所以 $SW=TW$。", ["SU // VT", "SW=TW"], given, "1M"),
          st(2, "一組內錯角與一組對頂角", "$\\angle USW=\\angle VTW$（內錯角），$\\angle SWU=\\angle TWV$（對頂角）。", ["\\angle USW=\\angle VTW", "\\angle SWU=\\angle TWV"], alt, "1M"),
          st(3, "AAS", "所以 $\\triangle SUW\\cong\\triangle TVW$。", "\\triangle SUW\\cong\\triangle TVW", cong, "1A"),
        ],
        solutionOps: [
          parallel(1, "S", "U", 0.45),
          parallel(1, "T", "V", 0.45),
          tick(1, "S", "W", 0.5),
          tick(1, "T", "W", 0.5),
          arc(2, "S", "U", "W", 16),
          arc(2, "T", "V", "W", 16),
        ],
        commonTrap: "只用對頂角，沒有用 $SU // VT$ 的內錯角，條件不夠 AAS。",
      },
      q8b: {
        steps: [
          st(1, "標出 X 與已知長度", "$X$ 在 $TW$ 上，$WX=7$，$SW=63$，$SU=57$。連 $VX$。", ["SU=57", "SW=63", "WX=7"], given, "1M"),
          st(2, "求出 VW", "由 (a)，$VW=UW$。$\\dfrac{SW}{VW}=\\dfrac{UW}{WX}$，所以 $VW^{2}=63\\times 7=441$，$VW=21$。", ["VW^{2}=441", "VW=21"], similar, "1M"),
          st(3, "周界", "$VX=57\\times\\dfrac{7}{21}=19$。$TV=57$，$TX=63-7=56$。周界 $=57+56+19=132$。", ["VX=19", "132\\,\\mathrm{cm}"], "相似比 / corr. sides, similar △s", "1A"),
        ],
        solutionOps: [
          point(1, "X", 291, 239),
          seg(1, "V", "X"),
          text(1, 430, 180, "57"),
          text(1, 387, 152, "63"),
          text(1, 297, 249, "7"),
          text(1, 275, 239, "X"),
        ],
        commonTrap: "把 $WX=7$ 當成 $TX$，或用 $63-7=56$ 直接當周界的一邊後漏加 $VX$。",
      },
    },
  },
  "dse-2025-p2-q17": {
    steps: [
      st(1, "標出比例與已知面積", "平行四邊形 $ABCD$。$BE=3AE$，$DG=2CG$，$\\mathrm{Area}(\\triangle CGH)=16$。", ["BE=3AE", "DG=2CG", "\\mathrm{Area}(\\triangle CGH)=16"], given, "1M"),
      st(2, "相似三角形 BEH", "$\\triangle CGH\\sim\\triangle BEH$，邊比 $\\dfrac{1}{3}:\\dfrac{3}{4}=4:9$。面積比 $16:81$，所以 $\\mathrm{Area}(\\triangle BEH)=81$，梯形 $BCGE$ 的面積 $=65$。", ["\\mathrm{Area}(\\triangle BEH)=81", "\\mathrm{Area}(BCGE)=65"], similar, "1M"),
      st(3, "平行四邊形與角落", "梯形佔平行四邊形 $\\dfrac{1}{2}\\left(\\dfrac{1}{3}+\\dfrac{3}{4}\\right)=\\dfrac{13}{24}$，所以面積 $=120$。$\\mathrm{Area}(\\triangle AEF)=6$。$120-65-6=49$，選 B。", ["120-65-6=49", "\\mathrm{B}"], "平行四邊形面積 / area of parallelogram", "1A"),
    ],
    solutionOps: [
      parallel(1, "A", "B", 0.72),
      parallel(1, "D", "C", 0.55),
      parallel(1, "A", "D", 0.5, 2),
      parallel(1, "B", "C", 0.35, 2),
      text(1, 180, 328, "1"),
      text(1, 320, 328, "3"),
      text(1, 450, 150, "16"),
    ],
    commonTrap: "用面積比 $4:9$ 而不是 $16:81$，把 $\\triangle BEH$ 算成 $36$。",
    distractors: [
      { choice: "A", why: "少減了 $\\triangle AEF$ 的一半。", check: "$46$ 不是 $120-65-6$。" },
      { choice: "B", why: "正確答案：$49\\,\\mathrm{cm}^{2}$。", check: "$120-65-6=49$。" },
      { choice: "C", why: "把平行四邊形 $120$ 減去 $16$ 後再加一點。", check: "$105$ 沒有減去梯形 $65$。" },
      { choice: "D", why: "停在 $81+34$ 一類的和。", check: "$115$ 不是 $120-65-6$。" },
    ],
  },
  "dse-2025-p2-q18": {
    steps: [
      st(1, "標出三邊並用畢氏定理", "$WX=65$，$WZ=25$，$XZ=60$。$25^{2}+60^{2}=65^{2}$，所以 $\\angle WZX=90^\\circ$。", ["WX=65", "WZ=25", "XZ=60", "\\angle WZX=90^{\\circ}"], "畢氏定理的逆定理 / converse of Pyth. theorem", "1M"),
      st(2, "相似", "$WY:XY=XY:YZ$，且 $\\angle WYX=\\angle XYZ$。$\\triangle WXY\\sim\\triangle XYZ$，所以 $\\angle WXY=\\angle XZY=90^\\circ$。", "\\triangle WXY\\sim\\triangle XYZ", similar, "1M"),
      st(3, "幾何平均", "$60^{2}=25\\cdot YZ$，所以 $YZ=144$。$XY=\\sqrt{60^{2}+144^{2}}=156$，選 C。", ["YZ=144", "XY=156", "\\mathrm{C}"], "畢氏定理 / Pyth. theorem", "1A"),
    ],
    solutionOps: [
      text(1, 175, 230, "65"),
      text(1, 198, 350, "25"),
      text(1, 272, 230, "60"),
      right(1, "Z", "W", "X"),
      right(2, "Z", "X", "Y"),
      right(2, "X", "W", "Y"),
    ],
    commonTrap: "把 $YZ=144$ 當成所求的 $XY$。",
    distractors: [
      { choice: "A", why: "把 $65$ 加倍後再減一點。", check: "$131$ 不是 $\\sqrt{60^{2}+144^{2}}$。" },
      { choice: "B", why: "停在 $YZ$。", check: "$144$ 是 $YZ$，$XY$ 是斜邊。" },
      { choice: "C", why: "正確答案：$XY=156\\,\\mathrm{cm}$。", check: "$\\sqrt{3600+20736}=156$。" },
      { choice: "D", why: "把 $144$ 與 $25$ 相加。", check: "$169=144+25$，不是畢氏定理的斜邊。" },
    ],
  },
  "dse-2025-p2-q19": {
    steps: [
      st(1, "標出平行與菱形", "$AF // BG$，菱形 $CDEF$ 四邊相等。", ["AF // BG", "CD=DE=EF=FC"], given, "1M"),
      st(2, "三句都成立", "$F$ 在 $AC$ 的延長線上，截線把 $DF$ 分成與 $FG$ 相等的兩段，I 真。平行線與等腰給出 $\\triangle BFG\\sim\\triangle DEF$，II 真。同旁內角 $\\angle ABG+\\angle BFD=180^\\circ$，III 真。", ["DF=FG", "\\triangle BFG\\sim\\triangle DEF", "\\angle ABG+\\angle BFD=180^{\\circ}"], alt, "1M"),
      st(3, "選擇", "I、II、III 都真，選 D。", "\\mathrm{D}", "同旁內角 / int. ∠s, // lines", "1A"),
    ],
    solutionOps: [
      parallel(1, "A", "F", 0.35),
      parallel(1, "B", "G", 0.45),
      tick(1, "C", "D", 0.5),
      tick(1, "D", "E", 0.5),
      tick(1, "E", "F", 0.5),
      tick(1, "F", "C", 0.55),
      right(1, "A", "B", "D"),
    ],
    commonTrap: "只看到菱形等邊，就否定 III 的同旁內角。",
    distractors: [
      { choice: "A", why: "漏了同旁內角。", check: "III 由 $AF // BG$ 成立。" },
      { choice: "B", why: "漏了相似。", check: "II 由平行線與等腰成立。" },
      { choice: "C", why: "漏了 $DF=FG$。", check: "I 由截線與 $AF // BG$ 成立。" },
      { choice: "D", why: "正確答案：I、II 和 III。", check: "三句都跟平行線與菱形等邊一致。" },
    ],
  },
  "dse-2025-p2-q21": {
    steps: [
      st(1, "標出直角與斜邊", "$\\angle AED=90^\\circ$，$AE=20$，$\\mathrm{Area}(\\triangle ADE)=150$。", ["\\angle AED=90^{\\circ}", "AE=20"], given, "1M"),
      st(2, "兩條直角邊", "$\\dfrac{1}{2}\\times AE\\times DE=150$，所以 $DE=15$。$AD=\\sqrt{20^{2}+15^{2}}=25$。", ["DE=15", "AD=25"], "三角形面積 / area of △", "1M"),
      st(3, "垂距", "作 $E$ 到 $CD$、$AD$ 的垂線。相似得 $DN=\\dfrac{15^{2}}{25}=9$。$E$ 到 $CD$ 的距離是 $9$，選 B。", ["DN=9", "\\mathrm{B}"], similar, "1A"),
    ],
    solutionOps: [
      right(1, "E", "A", "D"),
      text(1, 248, 292, "20"),
      text(2, 420, 270, "15"),
      foot(3, "E", "C", "D", "N"),
      foot(3, "E", "A", "D", "K"),
      text(3, 408, 186, "9"),
    ],
    commonTrap: "把 $DE=15$ 或 $AD$ 的一段 $15$ 當成到 $CD$ 的垂距。",
    distractors: [
      { choice: "A", why: "把 $20$ 與 $15$ 的差再折半附近的數。", check: "$8$ 不是 $\\dfrac{15^{2}}{25}$。" },
      { choice: "B", why: "正確答案：$9\\,\\mathrm{cm}$。", check: "$\\dfrac{225}{25}=9$。" },
      { choice: "C", why: "把 $20$ 與 $15$ 的差當成垂距。", check: "$12$ 不是 $\\dfrac{15^{2}}{25}$。" },
      { choice: "D", why: "停在 $DE$。", check: "$15$ 是 $DE$，垂距是 $9$。" },
    ],
  },
  "dse-2024-p1-q8": {
    leaves: {
      q8a: {
        steps: [
          st(1, "標出直角與等邊", "$\\angle ACB=\\angle ADB=90^\\circ$，$AD=BC$。", ["\\angle ACB=\\angle ADB=90^{\\circ}", "AD=BC"], given, "1M"),
          st(2, "公共斜邊", "$AB$ 是兩個直角三角形的公共斜邊。", "AB=AB", "公共邊 / common side", "1M"),
          st(3, "RHS", "$\\triangle ABC\\cong\\triangle BAD$。", "\\triangle ABC\\cong\\triangle BAD", "RHS / RHS", "1A"),
        ],
        solutionOps: [
          right(1, "C", "A", "B"),
          right(1, "D", "A", "B"),
          tick(1, "A", "D", 0.45),
          tick(1, "B", "C", 0.45),
        ],
        commonTrap: "用 SAS 而不是 RHS，因為直角不是夾角。",
      },
      q8b: {
        steps: [
          st(1, "標出兩段", "$AD=12$，$DE=9$。", ["AD=12", "DE=9"], given, "1M"),
          st(2, "由全等轉移", "由 (a)，$AE=BE$，$CE=DE=9$。$AE=\\sqrt{12^{2}+9^{2}}=15$，所以 $BD=AE+ED=24$。", ["AE=15", "BD=24"], "畢氏定理 / Pyth. theorem", "1M"),
          st(3, "五邊形面積", "$\\dfrac{1}{2}\\times 12\\times 24+\\dfrac{1}{2}\\times 12\\times 9=144+54=198$。", "198\\,\\mathrm{cm}^{2}", "三角形面積 / area of △", "1A"),
        ],
        solutionOps: [
          text(1, 139, 229, "12"),
          text(1, 270, 140, "9"),
        ],
        commonTrap: "把 $BD$ 當成 $15$，只算一個三角形的面積 $90$。",
      },
    },
  },
  "dse-2024-p2-q17": {
    steps: [
      st(1, "設邊長並標比例", "設正方形邊長為 $4$。$M$ 是 $BC$ 中點，$AE:ED=3:1$，$EF // AM$，$\\mathrm{Area}(\\triangle BMH)=4$。", ["AE:ED=3:1", "EF // AM"], given, "1M"),
      st(2, "平行四邊形 AMFE", "$MF=3$，所以 $CF=1$，$BF=5$。$\\triangle BMH\\sim\\triangle BFG$，邊比 $2:5$。面積 $4$ 對 $25$，四邊形 $MGFH$ 的面積 $=21$。", ["BF=5", "\\mathrm{Area}(MGFH)=21"], similar, "1M"),
      st(3, "換成平方厘米", "$CG=2$。$\\triangle BFG$ 是 $5$ 個單位、面積 $25$，所以 $1$ 單位 $=5$。平行四邊形 $AMFE$ 是 $12$ 單位 $=60$。$60-21=39$，選 C。", ["60-21=39", "\\mathrm{C}"], "平行四邊形面積 / area of parallelogram", "1A"),
    ],
    solutionOps: [
      tick(1, "B", "M", 0.5),
      tick(1, "M", "C", 0.5),
      parallel(1, "E", "F", 0.45),
      parallel(1, "A", "M", 0.55),
      right(1, "A", "B", "D"),
      text(1, 200, 298, "4"),
      text(1, 220, 82, "3:1"),
    ],
    commonTrap: "用邊比 $2:5$ 直接當面積比，得到 $10$ 而不是 $25$。",
    distractors: [
      { choice: "A", why: "只取了 $\\triangle BMH$ 的三倍。", check: "$12$ 不是 $60-21$。" },
      { choice: "B", why: "把 $60$ 減去 $25$ 再減一點。", check: "$33$ 減的是 $\\triangle BFG$，不是四邊形 $21$。" },
      { choice: "C", why: "正確答案：$39\\,\\mathrm{cm}^{2}$。", check: "$60-21=39$。" },
      { choice: "D", why: "把 $21$ 加回 $60$ 的一半附近。", check: "$45$ 不是 $60-21$。" },
    ],
  },
  "dse-2024-p2-q19": {
    steps: [
      st(1, "一組平行", "$P_0P_1 // P_5P_4$。原有的優角與角弧不必再畫，也不再標度數。", "P0P1 // P5P4", given, "1M"),
      st(2, "兩條輔助平行線", "過 $P_2$、$P_3$ 各作一條 $//\\,P_0P_1$ 的直線。", "P2\\text{-line} // P3\\text{-line} // P0P1", corr, "1M"),
      st(3, "同旁內角", "$(360^\\circ-p)+(360^\\circ-r)-q+s=180^\\circ$，所以 $p+q+r-s=540^\\circ$，選 D。", ["p+q+r-s=540^{\\circ}", "\\mathrm{D}"], "同旁內角 / int. ∠s, // lines", "1A"),
    ],
    solutionOps: [
      point(2, "L2", 177, 214),
      point(2, "R2", 462, 156),
      point(2, "L3", 231, 259),
      point(2, "R3", 530, 198),
      seg(2, "L2", "R2"),
      seg(2, "L3", "R3"),
      parallel(2, "P0", "P1", 0.5),
      parallel(2, "L2", "R2", 0.62),
      parallel(2, "L3", "R3", 0.4),
    ],
    commonTrap: "把優角 $p$、$r$ 當成劣角，少減了兩個 $360^\\circ$。",
    distractors: [
      { choice: "A", why: "只留一組同旁內角。", check: "$p+q-r=90^\\circ$ 沒有把兩個優角補成 $360^\\circ$。" },
      { choice: "B", why: "漏了 $q$，把兩條平行線的同旁內角寫成平角。", check: "$p-r+s=180^\\circ$ 少了中間的 $q$。" },
      { choice: "C", why: "把一個 $360^\\circ$ 寫成 $270^\\circ$。", check: "$p+q-r+s=270^\\circ$ 與 $(360-p)+(360-r)-q+s=180$ 不符。" },
      { choice: "D", why: "正確答案：$p+q+r-s=540^\\circ$。", check: "由 $720-(p+r)-q+s=180$ 整理而來。" },
    ],
  },
  "dse-2024-p2-q21": {
    steps: [
      st(1, "標出垂直與平行", "菱形的對角線互相垂直。$BH // EF$，矩形 $CFHG$ 有直角。", ["AC \\perp BD", "BH // EF"], given, "1M"),
      st(2, "I 與 III", "$EF // BC // AD$，$E$ 是 $AC$ 中點，所以 $I$ 是 $CD$ 中點，$CI=FI$，I 真。$\\triangle ADE\\cong\\triangle CBE\\cong\\triangle HCF$，III 真。", ["CI=FI", "\\triangle ADE\\cong\\triangle HCF"], cong, "1M"),
      st(3, "II 不成立", "$\\angle GCH=\\angle ACB$，一般不等於 $\\angle ABE$。只有 I 和 III，選 B。", "\\mathrm{B}", "菱形對角線 / diags. of rhombus", "1A"),
    ],
    solutionOps: [
      right(1, "E", "A", "B"),
      right(1, "F", "C", "H"),
      parallel(1, "E", "F", 0.5),
      parallel(1, "B", "C", 0.4),
      tick(1, "A", "B", 0.5),
      tick(1, "B", "C", 0.55),
      tick(1, "C", "D", 0.5),
      tick(1, "D", "A", 0.5),
    ],
    commonTrap: "看到等腰就以為 $\\angle ABE=\\angle GCH$。",
    distractors: [
      { choice: "A", why: "把 II 也當成真。", check: "$\\angle ABE$ 與 $\\angle GCH$ 沒有相等的條件。" },
      { choice: "B", why: "正確答案：只有 I 和 III。", check: "$CI=FI$，且 $\\triangle ADE\\cong\\triangle HCF$。" },
      { choice: "C", why: "漏了 I，留下 II。", check: "I 真、II 不真。" },
      { choice: "D", why: "三句都選。", check: "II 不成立。" },
    ],
  },
  "dse-2023-p1-q8": {
    leaves: {
      q8a: {
        steps: [
          st(1, "標出平行", "$AC // DB$。", "AC // DB", given, "1M"),
          st(2, "內錯角", "截線 $AB$ 的內錯角 $\\angle CAE=\\angle DBE$。截線 $CD$ 的內錯角 $\\angle ACE=\\angle BDE$。", ["\\angle CAE=\\angle DBE", "\\angle ACE=\\angle BDE"], alt, "1M"),
          st(3, "AAA", "所以 $\\triangle ACE\\sim\\triangle BDE$。", "\\triangle ACE\\sim\\triangle BDE", similar, "1A"),
        ],
        solutionOps: [
          parallel(1, "A", "C", 0.5),
          parallel(1, "D", "B", 0.45),
          arc(2, "A", "C", "B", 16),
          arc(2, "B", "D", "A", 16),
        ],
        commonTrap: "把 $\\triangle ACE$ 與 $\\triangle BDE$ 的對應頂點寫反，後面的比會顛倒。",
      },
      q8b: {
        steps: [
          st(1, "標出四段長度", "$AB=20$，$AC=10$，$BD=15$，$CE=7$。", ["AB=20", "AC=10", "BD=15", "CE=7"], given, "1M"),
          st(2, "相似比", "$\\dfrac{AC}{BD}=\\dfrac{2}{3}$。所以 $BE=12$，$DE=10.5$。", ["BE=12", "DE=10.5"], similar, "1M"),
          st(3, "檢驗畢氏定理", "$12^{2}+10.5^{2}=254.25$，$15^{2}=225$。兩者不相等，所以 $\\triangle BDE$ 不是直角三角形。", ["254.25\\neq 225", "\\mathrm{no}"], "畢氏定理的逆定理 / converse of Pyth. theorem", "1A"),
        ],
        solutionOps: [
          text(1, 366, 190, "20"),
          text(1, 260, 122, "10"),
          text(1, 450, 308, "15"),
          text(1, 390, 160, "7"),
        ],
        commonTrap: "看到 $AC // DB$ 就以為 $\\angle BED=90^\\circ$。",
      },
    },
  },
  "dse-2023-p2-q17": {
    steps: [
      st(1, "標出兩塊面積", "$\\mathrm{Area}(\\triangle PXY)=32$，$\\mathrm{Area}(QRYX)=58$。對角線平分平行四邊形，所以 $\\mathrm{Area}(\\triangle PRS)=\\mathrm{Area}(\\triangle PQR)=90$。", ["32+58=90", "\\mathrm{Area}(\\triangle PRS)=90"], given, "1M"),
      st(2, "相似比", "設 $PX:RS=k$。$\\triangle PXY\\sim\\triangle RSY$，所以 $\\mathrm{Area}(\\triangle PSY)=\\dfrac{32}{k}$，$\\mathrm{Area}(\\triangle RSY)=\\dfrac{32}{k^{2}}$。", ["\\dfrac{32}{k}+\\dfrac{32}{k^{2}}=90"], similar, "1M"),
      st(3, "解 k", "$k=\\dfrac{4}{5}$，所以 $\\mathrm{Area}(\\triangle RSY)=32\\times\\dfrac{25}{16}=50$，選 B。", ["k=\\dfrac{4}{5}", "50", "\\mathrm{B}"], "相似三角形的面積比 / areas of similar △s", "1A"),
    ],
    solutionOps: [
      parallel(1, "P", "Q", 0.35),
      parallel(1, "S", "R", 0.55),
      parallel(1, "P", "S", 0.5, 2),
      parallel(1, "Q", "R", 0.5, 2),
      text(1, 280, 292, "32"),
      text(1, 430, 250, "58"),
      text(3, 360, 160, "50"),
    ],
    commonTrap: "把 $58$ 直接當成 $\\triangle RSY$，或把 $32+58$ 再折半。",
    distractors: [
      { choice: "A", why: "用 $k=\\dfrac{4}{5}$ 去算 $\\triangle PSY$ 卻停在那裡。", check: "$40=\\dfrac{32}{k}$，不是 $\\triangle RSY$。" },
      { choice: "B", why: "正確答案：$50\\,\\mathrm{cm}^{2}$。", check: "$32\\times\\dfrac{25}{16}=50$。" },
      { choice: "C", why: "停在四邊形 $QRYX$。", check: "$58$ 是 $QRYX$，不是 $\\triangle RSY$。" },
      { choice: "D", why: "把 $90$ 減去 $32$ 的一半附近。", check: "$72$ 不是 $\\dfrac{32}{k^{2}}$。" },
    ],
  },
};
