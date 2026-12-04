/** Batch 1C solutions. Figure ids are the template vertices and segments. */

function arc(step, vertex, arm1, arm2, size) {
  return { op: "addAngleArc", vertex, arm1, arm2, size, role: "solution", solutionStep: step };
}

function text(step, x, y, value) {
  return { op: "addText", x, y, text: value, role: "solution", solutionStep: step };
}

function seg(step, a, b) {
  return { op: "addSegment", a, b, role: "solution", solutionStep: step };
}

function parallel(step, a, b, pos) {
  return { op: "addParallelMark", a, b, count: 1, pos, role: "solution", solutionStep: step };
}

function tick(step, a, b, pos, count = 1) {
  return { op: "addTickMark", a, b, count, pos, role: "solution", solutionStep: step };
}

function right(step, vertex, arm1, arm2, size) {
  return { op: "addRightAngle", vertex, arm1, arm2, size, role: "solution", solutionStep: step };
}

function st(step, title, explanation, latex, reason, markCode) {
  return { step, title, explanation, latex, reason, markCode };
}

const given = "已知條件 / given";

export const batch1c = {
  "dse-2016-p2-q22": {
    steps: [
      st(1, "標出已知角與半徑", "菱形 $ABCD$ 的圓心是 $C$。先標 $\\angle ADC=118^\\circ$，並連 $CE$。$CB,CD,CE$ 都是半徑。", ["\\angle ADC=118^{\\circ}", "CB=CD=CE"], given, "1M"),
      st(2, "直線上的鄰角", "$A,D,E$ 共線，所以 $\\angle CDE=62^\\circ$。菱形鄰角也是 $62^\\circ$。", ["\\angle CDE=62^{\\circ}", "\\angle BCD=62^{\\circ}"], "直線上的鄰角 / adj. ∠s on st. line", "1M"),
      st(3, "兩個等腰三角形", "$\\triangle CDE$ 等腰，$\\angle CED=62^\\circ$，$\\angle DCE=56^\\circ$。$\\angle BCE=118^\\circ$，所以 $\\triangle CBE$ 的底角 $\\angle CEB=31^\\circ$，即 $\\angle DEF=31^\\circ$。", ["\\angle DCE=56^{\\circ}", "\\angle DEF=31^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(4, "三角形 DEF", "$\\angle DFE=180^\\circ-62^\\circ-31^\\circ=87^\\circ$，選 D。", ["\\angle DFE=87^{\\circ}", "\\mathrm{D}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      arc(1, "D", "A", "C", 18),
      text(1, 368, 264, "118°"),
      seg(1, "C", "E"),
      tick(1, "C", "B", 0.42),
      tick(1, "C", "D", 0.28),
      tick(1, "C", "E", 0.48),
      text(4, 360, 213, "87°"),
    ],
    commonTrap: "把 $\\angle CDE=62^\\circ$ 直接當成 $\\angle DFE$。",
    distractors: [
      { choice: "A", why: "只取了菱形鄰角的一半。", check: "$\\dfrac{118^\\circ}{2}=59^\\circ$ 不是 $\\triangle DEF$ 的角。" },
      { choice: "B", why: "停在直線上的鄰角。", check: "$62^\\circ$ 是 $\\angle CDE$，還要減去 $\\angle DEF=31^\\circ$。" },
      { choice: "C", why: "把 $62^\\circ$ 與 $16^\\circ$ 相加。", check: "$78^\\circ$ 少減了底角；$180^\\circ-62^\\circ-31^\\circ=87^\\circ$。" },
      { choice: "D", why: "正確答案：$\\angle DFE=87^\\circ$。", check: "$\\angle DEF=31^\\circ$，所以 $180^\\circ-62^\\circ-31^\\circ=87^\\circ$。" },
    ],
  },
  "dse-2016-p2-q40": {
    steps: [
      st(1, "標出切線與已知角", "$PB,PD$ 是切線。先標 $\\angle BPD=68^\\circ$，以及 $PB=PD$，並連 $BD$。", ["\\angle BPD=68^{\\circ}", "PB=PD"], given, "1M"),
      st(2, "等腰與弦切角", "$\\triangle PBD$ 的底角 $\\angle PBD=56^\\circ$。弦切角 $\\angle BAD=\\angle PBD=56^\\circ$。", ["\\angle PBD=56^{\\circ}", "\\angle BAD=56^{\\circ}"], "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(3, "直徑上的直角", "$AC$ 是直徑，$C$ 在 $BQ$ 上，所以 $\\angle ABQ=90^\\circ$。", "\\angle ABQ=90^{\\circ}", "半圓上的圓周角 / ∠ in semicircle", "1M"),
      st(4, "三角形 ABQ", "$D$ 在 $AQ$ 上，$\\angle BAQ=56^\\circ$，所以 $\\angle AQB=34^\\circ$，選 D。", ["\\angle AQB=34^{\\circ}", "\\mathrm{D}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      tick(1, "P", "B", 0.55),
      tick(1, "P", "D", 0.45),
      arc(1, "P", "B", "D", 16),
      text(1, 407, 347, "68°"),
      seg(1, "B", "D"),
      right(3, "B", "A", "C", 14),
      text(4, 451, 224, "34°"),
    ],
    commonTrap: "把 $90^\\circ-68^\\circ=22^\\circ$ 當成 $\\angle AQB$。",
    distractors: [
      { choice: "A", why: "用直角減去 $68^\\circ$。", check: "$22^\\circ$ 沒有先求弦切角 $56^\\circ$。" },
      { choice: "B", why: "把 $56^\\circ$ 折半。", check: "$28^\\circ$ 不是 $\\triangle ABQ$ 的第三角。" },
      { choice: "C", why: "把 $56^\\circ$ 減去 $24^\\circ$。", check: "$32^\\circ$ 少了 $2^\\circ$；$180^\\circ-90^\\circ-56^\\circ=34^\\circ$。" },
      { choice: "D", why: "正確答案：$\\angle AQB=34^\\circ$。", check: "$\\angle ABQ=90^\\circ$，$\\angle BAQ=56^\\circ$。" },
    ],
  },
  "dse-2015-p1-q8": {
    leaves: {
      q8q: {
        steps: [
          st(1, "標出等線", "只加刻痕：$AB=AD$，以及 $BC=CE$。圖上的 $58^\\circ$ 和 $25^\\circ$ 已經標好，不必再畫。", ["AB=AD", "BC=CE"], given, "1M"),
          st(2, "等腰與圓內接四邊形", "$\\triangle ABD$ 等腰，$\\angle ABD=58^\\circ$。對角互補，$\\angle BDC=180^\\circ-58^\\circ-58^\\circ-25^\\circ=39^\\circ$。", ["\\angle ABD=58^{\\circ}", "\\angle BDC=39^{\\circ}"], "圓內接四邊形對角 / opp. ∠s, cyclic quad.", "1M"),
          st(3, "等腰三角形 BCE", "同弓形 $\\angle BCE=58^\\circ$。$BC=CE$，所以 $\\angle BEC=61^\\circ$。", "\\angle BEC=61^{\\circ}", "等邊對等角 / base ∠s, isos. △", "1M"),
          st(4, "外角得第二個角", "同弓形 $\\angle BAC=\\angle BDC=39^\\circ$。$\\angle ABE=\\angle BEC-\\angle BAC=22^\\circ$。", ["\\angle BAC=39^{\\circ}", "\\angle ABE=22^{\\circ}"], "三角形外角 / ext. ∠ of △", "1A"),
        ],
        solutionOps: [
          tick(1, "A", "B", 0.42),
          tick(1, "A", "D", 0.42),
          tick(1, "B", "C", 0.55, 2),
          tick(1, "C", "E", 0.45, 2),
          arc(2, "B", "A", "D", 16),
          text(2, 223, 280, "58°"),
          arc(2, "D", "B", "C", 16),
          text(2, 403, 305, "39°"),
        ],
        commonTrap: "把 $58^\\circ-25^\\circ=33^\\circ$ 當成 $\\angle BDC$。$22^\\circ$ 的楔形太窄，數字留在步驟裡。",
      },
    },
  },
  "dse-2015-p2-q20": {
    steps: [
      st(1, "標出等弦", "$BC=CD$。$A$ 上的 $58^\\circ$ 已經標好，不必再畫。", "BC=CD", given, "1M"),
      st(2, "直徑上的直角", "連 $BD$。$AD$ 是直徑，所以 $\\angle ABD=90^\\circ$，$\\angle ADB=32^\\circ$。", ["\\angle ABD=90^{\\circ}", "\\angle ADB=32^{\\circ}"], "半圓上的圓周角 / ∠ in semicircle", "1M"),
      st(3, "等腰三角形 BCD", "圓內接四邊形 $\\angle BCD=122^\\circ$。$BC=CD$，底角 $\\angle CDB=29^\\circ$。", ["\\angle BCD=122^{\\circ}", "\\angle CDB=29^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(4, "同弓形", "$\\angle ADC=32^\\circ+29^\\circ=61^\\circ$，所以 $\\angle AEC=61^\\circ$，選 C。", ["\\angle AEC=61^{\\circ}", "\\mathrm{C}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      tick(1, "B", "C", 0.45),
      tick(1, "C", "D", 0.45),
      seg(2, "B", "D"),
      right(2, "B", "A", "D", 14),
      text(4, 356, 325, "61°"),
    ],
    commonTrap: "把 $\\angle ADB=32^\\circ$ 直接當成 $\\angle AEC$。",
    distractors: [
      { choice: "A", why: "停在直徑三角形的底角。", check: "$32^\\circ$ 是 $\\angle ADB$，還要加上 $\\angle CDB=29^\\circ$。" },
      { choice: "B", why: "把已知的 $\\angle BAD$ 當成所求。", check: "$58^\\circ$ 在 $A$，同弓形要用的是 $\\angle ADC$。" },
      { choice: "C", why: "正確答案：$\\angle AEC=61^\\circ$。", check: "$32^\\circ+29^\\circ=61^\\circ$。" },
      { choice: "D", why: "把 $58^\\circ$ 與 $6^\\circ$ 相加。", check: "$64^\\circ$ 不是 $32^\\circ+29^\\circ$。" },
    ],
  },
  "dse-2015-p2-q40": {
    steps: [
      st(1, "標出直角與已知邊", "$AB$ 是切線，所以 $\\angle ABE=90^\\circ$。先標 $AB=6\\,\\mathrm{cm}$，$AE=10\\,\\mathrm{cm}$。", ["\\angle ABE=90^{\\circ}", "AB=6,\\ AE=10"], given, "1M"),
      st(2, "另一條切線", "從 $A$ 引出的切線相等，$AC=6\\,\\mathrm{cm}$，$CE=4\\,\\mathrm{cm}$。$BE=8\\,\\mathrm{cm}$。", ["CE=4", "BE=8"], "切線等長 / tangents from ext. pt", "1M"),
      st(3, "相似三角形", "連 $OC$，$OC \\perp AE$。$\\triangle OCE\\sim\\triangle ABE$，所以 $\\dfrac{r}{6}=\\dfrac{4}{8}$，$r=3\\,\\mathrm{cm}$。", ["OC \\perp AE", "r=3"], "相似三角形 / similar △s", "1M"),
      st(4, "直徑", "$BD=2r=6\\,\\mathrm{cm}$，選 C。", ["BD=6\\,\\mathrm{cm}", "\\mathrm{C}"], "直徑 / diameter", "1A"),
    ],
    solutionOps: [
      text(1, 418, 160, "6 cm"),
      text(1, 300, 120, "10 cm"),
      right(1, "B", "A", "E", 14),
      seg(3, "O", "C"),
      right(3, "C", "O", "E", 14),
      text(4, 310, 214, "6 cm"),
    ],
    commonTrap: "把 $BE=8\\,\\mathrm{cm}$ 當成直徑 $BD$。",
    distractors: [
      { choice: "A", why: "只取了半徑，沒有加倍。", check: "$r=3\\,\\mathrm{cm}$ 是 $OC$，直徑是 $6\\,\\mathrm{cm}$。" },
      { choice: "B", why: "把 $AE$ 折半。", check: "$5\\,\\mathrm{cm}$ 不是 $\\dfrac{4}{8}\\times 6$ 的兩倍。" },
      { choice: "C", why: "正確答案：$BD=6\\,\\mathrm{cm}$。", check: "$r=3$，所以 $BD=6$。" },
      { choice: "D", why: "把 $BE$ 當成直徑。", check: "$8\\,\\mathrm{cm}$ 是直角三角形的另一條直角邊。" },
    ],
  },
  "dse-2014-p2-q20": {
    steps: [
      st(1, "標出已知角", "先標 $\\angle ADE=28^\\circ$。", "\\angle ADE=28^{\\circ}", given, "1M"),
      st(2, "直徑上的直角", "連 $AB$。$AC$ 是直徑，所以 $\\angle ABC=90^\\circ$。", "\\angle ABC=90^{\\circ}", "半圓上的圓周角 / ∠ in semicircle", "1M"),
      st(3, "同弓形", "$\\angle ABE=\\angle ADE=28^\\circ$，所以 $\\angle CBE=62^\\circ$，選 B。", ["\\angle CBE=62^{\\circ}", "\\mathrm{B}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      arc(1, "D", "A", "E", 16),
      text(1, 366, 334, "28°"),
      seg(2, "A", "B"),
      right(2, "B", "A", "C", 14),
      text(3, 253, 189, "62°"),
    ],
    commonTrap: "把 $28^\\circ$ 加倍成 $56^\\circ$，當成 $\\angle CBE$。",
    distractors: [
      { choice: "A", why: "把已知角加倍。", check: "$56^\\circ$ 是 $28^\\circ\\times 2$，直角裡要減的是 $28^\\circ$ 本身。" },
      { choice: "B", why: "正確答案：$\\angle CBE=62^\\circ$。", check: "$90^\\circ-28^\\circ=62^\\circ$。" },
      { choice: "C", why: "把 $90^\\circ$ 減去 $18^\\circ$。", check: "$72^\\circ$ 少減了 $10^\\circ$。" },
      { choice: "D", why: "把 $90^\\circ$ 減去 $14^\\circ$。", check: "$76^\\circ$ 把 $28^\\circ$ 折半了。" },
    ],
  },
  "dse-2014-p2-q21": {
    steps: [
      st(1, "標出已知角與等弦", "先標 $\\angle QPR=38^\\circ$，以及 $AB=CD=EF$。", ["\\angle QPR=38^{\\circ}", "AB=CD=EF"], given, "1M"),
      st(2, "內心", "等弦對等弧，圓心 $O$ 在三條角平分線上，所以 $O$ 是 $\\triangle PQR$ 的內心。", "O\\text{ is the incentre}", "等弦等弧 / equal chords, equal arcs", "1M"),
      st(3, "內心角", "$\\angle OQR+\\angle ORQ=\\dfrac{1}{2}(180^\\circ-38^\\circ)=71^\\circ$，所以 $\\angle QOR=109^\\circ$，選 A。", ["\\angle QOR=109^{\\circ}", "\\mathrm{A}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      arc(1, "P", "Q", "R", 16),
      text(1, 254, 145, "38°"),
      tick(1, "A", "B", 0.5),
      tick(1, "C", "D", 0.5),
      tick(1, "E", "F", 0.5),
      text(3, 294, 301, "109°"),
    ],
    commonTrap: "把 $180^\\circ-38^\\circ=142^\\circ$ 直接當成 $\\angle QOR$。",
    distractors: [
      { choice: "A", why: "正確答案：$\\angle QOR=109^\\circ$。", check: "$180^\\circ-71^\\circ=109^\\circ$。" },
      { choice: "B", why: "把 $180^\\circ$ 減去 $38^\\circ$ 的一半再加 $6^\\circ$。", check: "$117^\\circ$ 沒有用 $71^\\circ$ 這組底角。" },
      { choice: "C", why: "把 $180^\\circ$ 減去 $38^\\circ$ 再減 $19^\\circ$。", check: "$123^\\circ$ 不是 $90^\\circ+\\dfrac{38^\\circ}{2}$。" },
      { choice: "D", why: "停在 $\\angle PQR+\\angle PRQ$。", check: "$142^\\circ$ 還要折半才是 $\\triangle OQR$ 的兩個底角之和。" },
    ],
  },
  "dse-2014-p2-q41": {
    steps: [
      st(1, "標出已知角", "先標 $\\angle IRQ=12^\\circ$ 和 $\\angle PSQ=70^\\circ$。$12^\\circ$ 的角太窄，數字留在步驟裡。", ["\\angle IRQ=12^{\\circ}", "\\angle PSQ=70^{\\circ}"], given, "1M"),
      st(2, "角平分線", "$I$ 是內心，$RI$ 平分 $\\angle QRS$，所以 $\\angle QRS=24^\\circ$。", "\\angle QRS=24^{\\circ}", "角平分線 / ∠ bisector", "1M"),
      st(3, "弦切角", "設 $\\angle QPS=x$。切線 $RS$ 與弦 $SQ$ 的夾角 $\\angle RSQ=x$。", "\\angle RSQ=\\angle QPS=x", "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(4, "三角形 PRS", "$x+(70^\\circ+x)+24^\\circ=180^\\circ$，所以 $x=43^\\circ$，選 C。", ["x=43^{\\circ}", "\\mathrm{C}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      arc(1, "R", "I", "Q", 14),
      arc(1, "S", "P", "Q", 16),
      text(1, 330, 160, "70°"),
      text(4, 224, 284, "43°"),
    ],
    commonTrap: "把 $70^\\circ-12^\\circ=58^\\circ$ 再折半，得到 $24^\\circ$ 附近的選項。",
    distractors: [
      { choice: "A", why: "停在平分後的 $\\angle QRS$。", check: "$24^\\circ$ 是 $\\triangle PRS$ 在 $R$ 的角，不是 $x$。" },
      { choice: "B", why: "把 $70^\\circ$ 折半後加 $2^\\circ$。", check: "$37^\\circ$ 不是 $2x+94^\\circ=180^\\circ$ 的解。" },
      { choice: "C", why: "正確答案：$\\angle QPS=43^\\circ$。", check: "$2x+94^\\circ=180^\\circ$，$x=43^\\circ$。" },
      { choice: "D", why: "把 $70^\\circ$ 減去 $8^\\circ$。", check: "$62^\\circ$ 漏了角平分線的 $24^\\circ$。" },
    ],
  },
  "dse-2013-p2-q16": {
    steps: [
      st(1, "標出半徑與弦", "直徑 $AB=3\\,\\mathrm{cm}$，所以 $OA=1.5\\,\\mathrm{cm}$。先標 $AC=2\\,\\mathrm{cm}$。", ["OA=1.5", "AC=2"], given, "1M"),
      st(2, "餘弦公式", "連 $OC$。$OA=OC$，所以 $\\cos\\angle AOC=\\dfrac{1}{9}$，$\\angle AOC\\approx 83.62^\\circ$。角度數字留在步驟裡。", ["\\cos\\angle AOC=\\dfrac{1}{9}", "\\angle AOC\\approx 83.62^{\\circ}"], "餘弦公式 / cosine formula", "1M"),
      st(3, "弓形面積", "扇形減去三角形：$\\approx 0.52\\,\\mathrm{cm}^{2}$，選 B。", ["\\approx 0.52\\,\\mathrm{cm}^{2}", "\\mathrm{B}"], "弓形面積 / area of a segment", "1A"),
    ],
    solutionOps: [
      text(1, 220, 298, "1.5 cm"),
      text(1, 214, 248, "2 cm"),
      seg(2, "O", "C"),
      tick(2, "O", "A", 0.45),
      tick(2, "O", "C", 0.45),
    ],
    commonTrap: "用 $90^\\circ$ 扇形減三角形，得到約 $0.64$。",
    distractors: [
      { choice: "A", why: "只算了三角形與弦之間的一小塊。", check: "$0.23$ 少了扇形裡靠圓心的那一部分。" },
      { choice: "B", why: "正確答案：約 $0.52\\,\\mathrm{cm}^{2}$。", check: "$\\arccos\\dfrac{1}{9}\\approx 83.62^\\circ$ 的扇形減去三角形。" },
      { choice: "C", why: "把圓心角當成 $90^\\circ$。", check: "$\\dfrac{90}{360}\\pi(1.5)^2-\\dfrac{1}{2}(1.5)^2\\approx 0.64$。" },
      { choice: "D", why: "把半圓的一塊直接減 $2\\,\\mathrm{cm}$ 的弦。", check: "$1.07$ 接近四分之一圓，不是這段弓形。" },
    ],
  },
  "dse-2013-p2-q19": {
    steps: [
      st(1, "標出等腰與平行", "$AB=AD$，$AD // BC$。$E$ 上的 $74^\\circ$ 已經標好，不必再畫。", ["AB=AD", "AD // BC"], given, "1M"),
      st(2, "設底角", "設 $\\angle ABD=x$。等腰得 $\\angle ADB=x$。$AD // BC$，所以 $\\angle CBD=x$。同弓形 $\\angle CAD=x$。", ["\\angle ADB=x", "\\angle CAD=x"], "平行線內錯角 / alt. ∠s, AD // BC", "1M"),
      st(3, "外角", "$\\triangle ADE$ 的外角是 $2x=74^\\circ$，所以 $x=37^\\circ$。", "x=37^{\\circ}", "三角形外角 / ext. ∠ of △", "1M"),
      st(4, "三角形 ABE", "對頂角 $\\angle AEB=74^\\circ$，所以 $\\angle BAE=69^\\circ$，選 C。", ["\\angle BAE=69^{\\circ}", "\\mathrm{C}"], "對頂角 / vert. opp. ∠s", "1A"),
    ],
    solutionOps: [
      tick(1, "A", "B", 0.4),
      tick(1, "A", "D", 0.4),
      parallel(1, "A", "D", 0.55),
      parallel(1, "B", "C", 0.45),
      text(4, 217, 244, "69°"),
    ],
    commonTrap: "把 $74^\\circ$ 減去 $x$ 的一半，得到 $57^\\circ$。",
    distractors: [
      { choice: "A", why: "把 $90^\\circ$ 減去 $37^\\circ$。", check: "$53^\\circ$ 不是 $180^\\circ-74^\\circ-37^\\circ$。" },
      { choice: "B", why: "把 $74^\\circ$ 減去 $17^\\circ$。", check: "$57^\\circ$ 少用了另一個 $37^\\circ$。" },
      { choice: "C", why: "正確答案：$\\angle BAE=69^\\circ$。", check: "$180^\\circ-74^\\circ-37^\\circ=69^\\circ$。" },
      { choice: "D", why: "停在已知的 $74^\\circ$。", check: "$74^\\circ$ 是 $\\angle CED$，不是 $\\angle BAE$。" },
    ],
  },
  "dse-2013-p2-q41": {
    steps: [
      st(1, "連 BC 並標等半徑", "連 $BC$，$OB=OC$。$O$ 上的 $124^\\circ$ 已經標好，不必再畫。", "OB=OC", given, "1M"),
      st(2, "圓周角與角平分線", "圓周角 $\\angle BAC=62^\\circ$。$AB$ 平分 $\\angle CAE$，所以 $\\angle BAE=62^\\circ$。", ["\\angle BAC=62^{\\circ}", "\\angle BAE=62^{\\circ}"], "圓心角兩倍於圓周角 / ∠ at centre twice ∠ at ⊙ce", "1M"),
      st(3, "弦切角", "$DE$ 切圓於 $A$，所以 $\\angle ACB=\\angle BAE=62^\\circ$。", "\\angle ACB=62^{\\circ}", "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(4, "等腰三角形 OBC", "$\\angle OCB=28^\\circ$，所以 $\\angle ACO=62^\\circ-28^\\circ=34^\\circ$，選 D。", ["\\angle ACO=34^{\\circ}", "\\mathrm{D}"], "等邊對等角 / base ∠s, isos. △", "1A"),
    ],
    solutionOps: [
      seg(1, "B", "C"),
      tick(1, "O", "B", 0.45),
      tick(1, "O", "C", 0.45),
      text(4, 247, 192, "34°"),
    ],
    commonTrap: "把 $\\angle OCB=28^\\circ$ 直接當成 $\\angle ACO$。",
    distractors: [
      { choice: "A", why: "停在等腰三角形的底角。", check: "$26^\\circ$ 附近是把 $124^\\circ$ 折半再減；底角是 $28^\\circ$，還要從 $62^\\circ$ 減去。" },
      { choice: "B", why: "停在 $\\angle OCB$。", check: "$28^\\circ$ 是 $\\angle OCB$，所求是 $62^\\circ-28^\\circ$。" },
      { choice: "C", why: "把 $62^\\circ$ 折半。", check: "$31^\\circ$ 不是 $62^\\circ-28^\\circ$。" },
      { choice: "D", why: "正確答案：$\\angle ACO=34^\\circ$。", check: "$62^\\circ-28^\\circ=34^\\circ$。" },
    ],
  },
  "dse-2012-p1-q8": {
    leaves: {
      q8a: {
        steps: [
          st(1, "標出已知長度", "先標 $BE=8\\,\\mathrm{cm}$，$CE=20\\,\\mathrm{cm}$，$DE=15\\,\\mathrm{cm}$。", "BE=8,\\ CE=20,\\ DE=15", given, "1M"),
          st(2, "兩組等角", "對頂角 $\\angle AED=\\angle BEC$。同弓形 $\\angle DAE=\\angle CBE$，所以 $\\triangle AED\\sim\\triangle BEC$。", ["\\angle AED=\\angle BEC", "\\triangle AED\\sim\\triangle BEC"], "同弧圓周角 / ∠s in the same segment", "1M"),
          st(3, "對應邊", "$\\dfrac{AE}{BE}=\\dfrac{DE}{CE}$，所以 $AE=6\\,\\mathrm{cm}$。", ["\\dfrac{AE}{8}=\\dfrac{15}{20}", "AE=6\\,\\mathrm{cm}"], "相似三角形 / similar △s", "1A"),
        ],
        solutionOps: [
          text(1, 328, 180, "8"),
          text(1, 400, 228, "20"),
          text(1, 276, 310, "15"),
          text(3, 252, 210, "6"),
        ],
        commonTrap: "把對應邊寫成 $\\dfrac{AE}{20}=\\dfrac{15}{8}$。",
      },
      q8b: {
        steps: [
          st(1, "標出三邊", "由 (a)，$AE=6\\,\\mathrm{cm}$，$BE=8\\,\\mathrm{cm}$。再加上 $AB=10\\,\\mathrm{cm}$。", "AE=6,\\ BE=8,\\ AB=10", given, "1M"),
          st(2, "勾股檢驗", "$6^2+8^2=36+64=100=10^2$。", "6^{2}+8^{2}=10^{2}", "畢氏定理 / Pythagoras' theorem", "1M"),
          st(3, "逆定理", "所以 $\\angle AEB=90^\\circ$，$AC \\perp BD$，答案 yes。", ["\\angle AEB=90^{\\circ}", "\\mathrm{yes}"], "畢氏定理的逆定理 / converse of Pythagoras' theorem", "1A"),
        ],
        solutionOps: [
          text(1, 248, 168, "10"),
          text(1, 252, 210, "6"),
          text(1, 328, 180, "8"),
          right(3, "E", "A", "B", 14),
        ],
        commonTrap: "只比較 $6$ 與 $8$，沒有核對 $6^2+8^2=10^2$。",
      },
    },
  },
  "dse-2012-p2-q20": {
    steps: [
      st(1, "連兩條半徑", "連 $OB,OC$，四條半徑相等。$28^\\circ$、$114^\\circ$、$42^\\circ$ 已經標好，不必再畫。", "OA=OB=OC=OD", given, "1M"),
      st(2, "兩個等腰三角形", "$\\angle OBA=28^\\circ$。$\\angle OCD=42^\\circ$。", ["\\angle OBA=28^{\\circ}", "\\angle OCD=42^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(3, "等腰三角形 OBC", "$\\angle OCB=114^\\circ-42^\\circ=72^\\circ$，所以 $\\angle OBC=72^\\circ$。", ["\\angle OCB=72^{\\circ}", "\\angle OBC=72^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(4, "拼出周角旁的角", "$\\angle ABC=28^\\circ+72^\\circ=100^\\circ$，選 C。", ["\\angle ABC=100^{\\circ}", "\\mathrm{C}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      seg(1, "O", "B"),
      seg(1, "O", "C"),
      tick(1, "O", "A", 0.4),
      tick(1, "O", "B", 0.42),
      tick(1, "O", "C", 0.42),
      tick(1, "O", "D", 0.4),
      text(4, 338, 143, "100°"),
    ],
    commonTrap: "把 $114^\\circ-28^\\circ+10^\\circ$ 一類拼成 $96^\\circ$。",
    distractors: [
      { choice: "A", why: "把 $114^\\circ$ 減去 $24^\\circ$。", check: "$90^\\circ$ 沒有加上 $\\angle OBA=28^\\circ$。" },
      { choice: "B", why: "把 $114^\\circ$ 減去 $18^\\circ$。", check: "$96^\\circ$ 少加了 $4^\\circ$；$28^\\circ+72^\\circ=100^\\circ$。" },
      { choice: "C", why: "正確答案：$\\angle ABC=100^\\circ$。", check: "$28^\\circ+72^\\circ=100^\\circ$。" },
      { choice: "D", why: "把 $114^\\circ$ 與 $24^\\circ$ 相加。", check: "$138^\\circ$ 是把該減的 $42^\\circ$ 加了回去。" },
    ],
  },
  "dse-2012-p2-q21": {
    steps: [
      st(1, "標出半徑與弦", "直徑 $AB=12\\,\\mathrm{cm}$，所以 $OA=6\\,\\mathrm{cm}$。先標 $CD=6\\,\\mathrm{cm}$。", ["OA=6", "CD=6"], given, "1M"),
      st(2, "等邊三角形", "連 $OC,OD$。$OC=OD=CD$，所以 $\\triangle OCD$ 等邊，$\\angle COD=60^\\circ$。", ["\\triangle OCD\\text{ equilateral}", "\\angle COD=60^{\\circ}"], "等邊三角形 / equilateral △", "1M"),
      st(3, "半圓減弓形", "半圓 $18\\pi$ 減去弓形 $6\\pi-9\\sqrt{3}$，得 $(12\\pi+9\\sqrt{3})\\,\\mathrm{cm}^{2}$，選 D。", ["18\\pi-(6\\pi-9\\sqrt{3})", "\\mathrm{D}"], "弓形面積 / area of a segment", "1A"),
    ],
    solutionOps: [
      text(1, 305, 253, "6 cm"),
      text(1, 414, 347, "6 cm"),
      seg(2, "O", "C"),
      seg(2, "O", "D"),
      tick(2, "O", "C", 0.45),
      tick(2, "O", "D", 0.45),
      tick(2, "C", "D", 0.5),
      arc(2, "O", "C", "D", 18),
      text(2, 362, 292, "60°"),
    ],
    commonTrap: "弓形用扇形減三角形時把 $9\\sqrt{3}$ 的符號減反，得到 $12\\pi-9\\sqrt{3}$。",
    distractors: [
      { choice: "A", why: "半圓用了 $12\\pi$，又把三角形減掉。", check: "$(12\\pi-9)$ 沒有 $\\sqrt{3}$，也不是 $18\\pi-(6\\pi-9\\sqrt{3})$。" },
      { choice: "B", why: "半圓算對了方向，但三角形換成了 $9$。", check: "$(12\\pi+9)$ 漏了 $\\sqrt{3}$。" },
      { choice: "C", why: "把弓形的三角形減反了。", check: "$18\\pi-(6\\pi+9\\sqrt{3})=12\\pi-9\\sqrt{3}$。" },
      { choice: "D", why: "正確答案：$(12\\pi+9\\sqrt{3})\\,\\mathrm{cm}^{2}$。", check: "$18\\pi-6\\pi+9\\sqrt{3}$。" },
    ],
  },
  "dse-2012-p2-q41": {
    steps: [
      st(1, "等腰與外角", "連 $OB$。$OP=OB$，所以 $\\angle OPB=\\angle OBP=12^\\circ$，外角 $\\angle BOQ=24^\\circ$。$12^\\circ$ 太窄，數字留在步驟裡。", ["\\angle OPB=12^{\\circ}", "\\angle BOQ=24^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(2, "弦切角", "連 $OA$。切線 $PQ$ 與弦 $OB$ 的夾角等於交錯弓形的 $\\angle OAB$，所以 $\\angle OAB=24^\\circ$。", "\\angle OAB=24^{\\circ}", "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(3, "同弓形", "$B,C,P$ 共線，$\\angle OAC=\\angle OBC=12^\\circ$，所以 $\\angle BAC=36^\\circ$，選 C。", ["\\angle BAC=36^{\\circ}", "\\mathrm{C}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      seg(1, "O", "B"),
      tick(1, "O", "P", 0.45),
      tick(1, "O", "B", 0.45),
      arc(1, "P", "B", "Q", 14),
      seg(2, "O", "A"),
    ],
    commonTrap: "把 $\\angle BOQ=24^\\circ$ 直接當成 $\\angle BAC$。",
    distractors: [
      { choice: "A", why: "把 $12^\\circ$ 與 $6^\\circ$ 相加。", check: "$18^\\circ$ 只含一個 $12^\\circ$ 的一部分。" },
      { choice: "B", why: "停在弦切角。", check: "$24^\\circ$ 是 $\\angle OAB$，還要加上 $\\angle OAC=12^\\circ$。" },
      { choice: "C", why: "正確答案：$\\angle BAC=36^\\circ$。", check: "$24^\\circ+12^\\circ=36^\\circ$。" },
      { choice: "D", why: "把 $24^\\circ$ 與 $12^\\circ$ 的和再加 $18^\\circ$。", check: "$54^\\circ$ 是 $36^\\circ$ 的一倍半，不是這兩個角之和。" },
    ],
  },
};
