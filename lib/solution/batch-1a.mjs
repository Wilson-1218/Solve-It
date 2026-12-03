/** Batch 1A solutions. Figure ids are the template vertices and segments. */

function arc(step, vertex, arm1, arm2, text, size, extra = {}) {
  return { op: "addAngleArc", vertex, arm1, arm2, text, size, role: "solution", solutionStep: step, ...extra };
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

function tick(step, a, b, pos) {
  return { op: "addTickMark", a, b, count: 1, pos, role: "solution", solutionStep: step };
}

function right(step, vertex, arm1, arm2, size) {
  return { op: "addRightAngle", vertex, arm1, arm2, size, role: "solution", solutionStep: step };
}

function st(step, title, explanation, latex, reason, markCode) {
  return { step, title, explanation, latex, reason, markCode };
}

const given = "已知條件 / given";

export const batch1a = {
  "dse-2026-p2-q25": {
    steps: [
      st(1, "標出已知角", "圓心是 $O$，$PR$ 與 $OQ$ 交於 $T$。先標 $\\angle POT=82^\\circ$ 和 $\\angle PTQ=104^\\circ$。", "\\angle POT=82^{\\circ},\\ \\angle PTQ=104^{\\circ}", given, "1M"),
      st(2, "三角形 POT", "$O,T,Q$ 共線，所以 $\\angle OTP=180^\\circ-104^\\circ=76^\\circ$。三角形內角和給出 $\\angle OPT=22^\\circ$。", ["\\angle OTP=76^{\\circ}", "\\angle OPT=180^{\\circ}-82^{\\circ}-76^{\\circ}=22^{\\circ}"], "直線上的鄰角 / adj. ∠s on st. line", "1M"),
      st(3, "等腰三角形 OPQ", "連 $PQ$。$OP,OQ$ 都是半徑，所以 $\\angle POQ=82^\\circ$，底角 $\\angle OPQ=49^\\circ$。", ["OP=OQ", "\\angle OPQ=\\dfrac{180^{\\circ}-82^{\\circ}}{2}=49^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(4, "同弧圓周角", "$\\angle QPR=49^\\circ-22^\\circ=27^\\circ$。$\\angle QSR$ 與 $\\angle QPR$ 是同弧圓周角，所以是 $27^\\circ$，選 B。", ["\\angle QPR=27^{\\circ}", "\\angle QSR=27^{\\circ}", "\\mathrm{B}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      arc(1, "O", "P", "Q", "82°", 28, { textOx: -6, textOy: 4 }),
      arc(1, "T", "P", "Q", "104°", 26, { textOx: 12, textOy: 8 }),
      arc(2, "T", "O", "P", "76°", 44, { textOx: -16, textOy: -6 }),
      arc(2, "P", "O", "R", "22°", 24, { textOx: 8, textOy: -12 }),
      seg(3, "P", "Q"),
      tick(3, "O", "P", 0.55),
      tick(3, "O", "Q", 0.42),
      arc(3, "P", "O", "Q", "49°", 46, { textOx: -18, textOy: -8 }),
      arc(4, "P", "Q", "R", "27°", 22, { textOx: 16, textOy: 14 }),
      arc(4, "S", "Q", "R", "27°", 48, { textOx: 8, textOy: 10 }),
    ],
    commonTrap: "把 $\\angle OPT=22^\\circ$ 或等腰底角 $49^\\circ$ 直接當成 $\\angle QSR$。",
    distractors: [
      { choice: "A", why: "只算出 $\\triangle POT$ 的 $\\angle OPT$。", check: "$22^\\circ$ 是 $OP$ 與 $PR$ 的夾角，還沒有得到同弧的 $\\angle QSR$。" },
      { choice: "B", why: "正確答案：$\\angle QSR=27^\\circ$。", check: "$\\angle QPR=49^\\circ-22^\\circ=27^\\circ$，同弧圓周角等於 $\\angle QSR$。" },
      { choice: "C", why: "把 $\\angle POT$ 與 $\\angle OPT$ 的差折半。", check: "$\\dfrac{1}{2}(82^\\circ-22^\\circ)=30^\\circ$，但 $\\angle QPR$ 是 $49^\\circ-22^\\circ$，不是這個折半。" },
      { choice: "D", why: "把等腰 $\\triangle OPQ$ 的底角當成所求。", check: "$\\angle OPQ=49^\\circ$，還要減去 $\\angle OPT=22^\\circ$。" },
    ],
  },
  "dse-2026-p2-q38": {
    steps: [
      st(1, "標出平行與已知角", "先標 $AB // TC$、$\\angle AED=85^\\circ$ 和 $\\angle CTE=23^\\circ$。", "AB // TC,\\ \\angle AED=85^{\\circ},\\ \\angle CTE=23^{\\circ}", given, "1M"),
      st(2, "內錯角", "$AB // TC$，截線是 $BT$，所以 $\\angle ABD=\\angle CTE=23^\\circ$。", "\\angle ABD=23^{\\circ}", "平行線內錯角 / alt. ∠s, AB // TC", "1M"),
      st(3, "切線旁的角", "$A,E,C$ 共線，所以 $\\angle CET=180^\\circ-85^\\circ=95^\\circ$。$\\triangle CET$ 中 $\\angle TCE=62^\\circ$。", ["\\angle CET=95^{\\circ}", "\\angle TCE=180^{\\circ}-95^{\\circ}-23^{\\circ}=62^{\\circ}"], "直線上的鄰角 / adj. ∠s on st. line", "1M"),
      st(4, "連 BC", "連 $BC$。弦切角與內錯角都給出 $62^\\circ$，所以 $\\triangle ABC$ 等腰，$\\angle ACB=56^\\circ$。", ["\\angle BAC=\\angle ABC=62^{\\circ}", "\\angle ACB=180^{\\circ}-62^{\\circ}-62^{\\circ}=56^{\\circ}"], "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(5, "同弧得所求角", "$\\angle ADE$ 與 $\\angle ACB$ 是同弧圓周角，所以 $\\angle ADE=56^\\circ$，選 B。", ["\\angle ADE=56^{\\circ}", "\\mathrm{B}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      parallel(1, "A", "B", 0.45),
      parallel(1, "C", "T", 0.55),
      arc(1, "E", "A", "D", "85°", 24, { textOx: -4, textOy: -16 }),
      arc(1, "T", "C", "E", "23°", 26, { textOx: -8, textOy: 12 }),
      arc(2, "B", "A", "D", "23°", 30, { textOx: 10, textOy: -8 }),
      arc(3, "E", "C", "T", "95°", 44, { textOx: 8, textOy: 12 }),
      arc(3, "C", "T", "A", "62°", 26, { textOx: 14, textOy: 6 }),
      seg(4, "B", "C"),
      arc(4, "B", "A", "C", "62°", 48, { textOx: -12, textOy: 8 }),
      arc(4, "A", "B", "C", "62°", 28, { textOx: 6, textOy: 12 }),
      arc(4, "C", "A", "B", "56°", 46, { textOx: -14, textOy: -8 }),
      arc(5, "D", "A", "E", "56°", 40, { textOx: 4, textOy: -14 }),
    ],
    commonTrap: "把 $\\angle TCE=62^\\circ$ 直接當成 $\\angle ADE$。",
    distractors: [
      { choice: "A", why: "只用了 $\\angle ABD=23^\\circ$ 與 $\\angle AED$ 的差。", check: "$85^\\circ-46^\\circ$ 一類拼法會靠近 $39^\\circ$，但同弧要用的是 $\\angle ACB$。" },
      { choice: "B", why: "正確答案：$\\angle ADE=56^\\circ$。", check: "$\\angle ACB=180^\\circ-62^\\circ-62^\\circ=56^\\circ$，同弧即 $\\angle ADE$。" },
      { choice: "C", why: "停在弦切角 $\\angle TCE$。", check: "$62^\\circ$ 是 $\\angle ABC$ 與 $\\angle BAC$，三角形裡還有第三個角 $56^\\circ$。" },
      { choice: "D", why: "把 $\\angle CET$ 減去一個已知角。", check: "$95^\\circ-23^\\circ=72^\\circ$ 是 $\\triangle CET$ 裡另一條路徑的餘角，不是 $\\angle ADE$。" },
    ],
  },
  "dse-2025-p2-q22": {
    steps: [
      st(1, "標出平行與已知角", "$RT // VU$，而且 $\\angle RTS=\\angle URV=33^\\circ$。", "RT // VU,\\ \\angle RTS=\\angle URV=33^{\\circ}", given, "1M"),
      st(2, "兩段等弧", "圓周角是所對弧的一半，所以弧 $RS$ 與弧 $UV$ 都是 $66^\\circ$。", ["\\overset{\\frown}{RS}=2\\times 33^{\\circ}=66^{\\circ}", "\\overset{\\frown}{UV}=66^{\\circ}"], "圓心角兩倍於圓周角 / ∠ at centre twice ∠ at ⊙ce", "1M"),
      st(3, "其餘三段弧", "$RT$ 平分 $\\angle SRU$，所以弧 $ST$ 等於弧 $UT$。$RT // VU$，所以弧 $RV$ 等於弧 $TU$。三段相等，各是 $76^\\circ$。", ["\\overset{\\frown}{ST}=\\overset{\\frown}{TU}=\\overset{\\frown}{RV}", "3\\overset{\\frown}{ST}+132^{\\circ}=360^{\\circ}", "\\overset{\\frown}{ST}=76^{\\circ}"], "平行線內錯角 / alt. ∠s, RT // VU", "1M"),
      st(4, "所求圓周角", "$\\angle RUT$ 對着弧 $RST$，所以是 $\\dfrac{1}{2}(66^\\circ+76^\\circ)=71^\\circ$，選 D。", ["\\angle RUT=\\dfrac{1}{2}(66^{\\circ}+76^{\\circ})=71^{\\circ}", "\\mathrm{D}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      parallel(1, "R", "T", 0.5),
      parallel(1, "V", "U", 0.5),
      arc(1, "T", "R", "S", "33°", 26, { textOx: 8, textOy: -8 }),
      arc(1, "R", "U", "V", "33°", 28, { textOx: -12, textOy: 6 }),
      text(2, 492, 246, "66°"),
      text(2, 168, 78, "66°"),
      text(3, 392, 430, "76°"),
      arc(4, "U", "R", "T", "71°", 46, { textOx: 14, textOy: 6 }),
    ],
    commonTrap: "把 $33^\\circ$ 直接加倍成 $66^\\circ$ 當成 $\\angle RUT$。",
    distractors: [
      { choice: "A", why: "只取了平分後一個小角附近的值。", check: "$\\angle URT$ 不是 $36^\\circ$；$\\angle RUT$ 要對着 $66^\\circ+76^\\circ$ 的弧。" },
      { choice: "B", why: "把 $33^\\circ$ 與一段 $16^\\circ$ 相加。", check: "圖上沒有 $16^\\circ$；三段相等的弧是 $76^\\circ$。" },
      { choice: "C", why: "只用弧 $RS=66^\\circ$ 少算 $1^\\circ$ 一類的半弧。", check: "$\\dfrac{1}{2}\\times 132^\\circ=66^\\circ$ 只含兩段已知弧，還要加上弧 $ST=76^\\circ$ 的一半。" },
      { choice: "D", why: "正確答案：$\\angle RUT=71^\\circ$。", check: "$\\dfrac{1}{2}(66^{\\circ}+76^{\\circ})=71^\\circ$。" },
    ],
  },
  "dse-2025-p2-q38": {
    steps: [
      st(1, "標出已知角", "先標 $\\angle BEC=96^\\circ$ 和切線角 $\\angle CDT=41^\\circ$。", "\\angle BEC=96^{\\circ},\\ \\angle CDT=41^{\\circ}", given, "1M"),
      st(2, "直徑與弦切角", "連 $AD$。$AC$ 是直徑，所以 $\\angle ADC=90^\\circ$。弦切角 $\\angle CAD=\\angle CDT=41^\\circ$。", ["\\angle ADC=90^{\\circ}", "\\angle CAD=41^{\\circ}"], "半圓上的圓周角 / ∠ in semi-circle", "1M"),
      st(3, "三角形 ADE", "對頂角 $\\angle AED=\\angle BEC=96^\\circ$。$\\triangle ADE$ 中 $\\angle ADE=43^\\circ$。", ["\\angle AED=96^{\\circ}", "\\angle ADE=180^{\\circ}-96^{\\circ}-41^{\\circ}=43^{\\circ}"], "對頂角 / vert. opp. ∠s", "1M"),
      st(4, "從直角裡減去", "$\\angle CDE=90^\\circ-43^\\circ=47^\\circ$，選 A。", ["\\angle CDE=47^{\\circ}", "\\mathrm{A}"], "直線上的鄰角 / adj. ∠s on st. line", "1A"),
    ],
    solutionOps: [
      arc(1, "E", "B", "C", "96°", 24, { textOx: 10, textOy: 8 }),
      arc(1, "D", "C", "T", "41°", 36, { textOx: 16, textOy: -4 }),
      seg(2, "A", "D"),
      right(2, "D", "A", "C", 14),
      arc(2, "A", "C", "D", "41°", 28, { textOx: 8, textOy: 10 }),
      arc(3, "E", "A", "D", "96°", 42, { textOx: -12, textOy: -10 }),
      arc(3, "D", "A", "E", "43°", 28, { textOx: -16, textOy: 8 }),
      arc(4, "D", "C", "E", "47°", 50, { textOx: 6, textOy: 14 }),
    ],
    commonTrap: "把弦切角 $41^\\circ$ 直接當成 $\\angle CDE$，或把直角減 $41^\\circ$ 得 $49^\\circ$。",
    distractors: [
      { choice: "A", why: "正確答案：$\\angle CDE=47^\\circ$。", check: "$\\angle ADE=43^\\circ$，所以 $90^\\circ-43^\\circ=47^\\circ$。" },
      { choice: "B", why: "把 $96^\\circ$ 折半後再減一個小角。", check: "$48^\\circ$ 不是 $\\triangle ADE$ 的內角；第三個角是 $43^\\circ$。" },
      { choice: "C", why: "用 $96^\\circ-41^\\circ$ 少算 $3^\\circ$ 後四捨五入。", check: "$96^\\circ-41^\\circ=55^\\circ$ 是另一組角，不是 $90^\\circ-43^\\circ$。" },
      { choice: "D", why: "把直角減去弦切角。", check: "$90^\\circ-41^\\circ=49^\\circ$ 附近會誤選 $55^\\circ$ 的鄰項；必須先求 $\\angle ADE=43^\\circ$。" },
    ],
  },
  "dse-2024-p2-q22": {
    steps: [
      st(1, "標出已知角", "兩條直徑交於圓心 $O$。先標 $\\angle ABE=46^\\circ$、$\\angle DBE=16^\\circ$，以及 $OA=OB$。", "\\angle ABE=46^{\\circ},\\ \\angle DBE=16^{\\circ},\\ OA=OB", given, "1M"),
      st(2, "底角與合角", "$\\triangle OAB$ 等腰，射線 $AO,BE$ 分別沿着直徑，所以 $\\angle BAC=46^\\circ$。$\\angle ABD=46^\\circ+16^\\circ=62^\\circ$。", ["\\angle BAC=46^{\\circ}", "\\angle ABD=62^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(3, "外角", "在 $\\triangle ABP$ 中，$\\angle APB=72^\\circ$。$\\angle APD$ 是它的鄰補角，也是外角 $46^\\circ+62^\\circ=108^\\circ$，選 B。", ["\\angle APB=72^{\\circ}", "\\angle APD=108^{\\circ}", "\\mathrm{B}"], "三角形外角 / ext. ∠ of △", "1A"),
    ],
    solutionOps: [
      arc(1, "B", "A", "E", "46°", 26, { textOx: -8, textOy: -12 }),
      arc(1, "B", "D", "E", "16°", 46, { textOx: 6, textOy: 10 }),
      tick(1, "O", "A", 0.25),
      tick(1, "O", "B", 0.25),
      arc(2, "A", "B", "C", "46°", 30, { textOx: -10, textOy: 8 }),
      arc(2, "B", "A", "D", "62°", 62, { textOx: -16, textOy: 4 }),
      arc(3, "P", "A", "D", "108°", 36, { textOx: 12, textOy: -12 }),
    ],
    commonTrap: "只把 $46^\\circ+16^\\circ$ 相加得 $62^\\circ$，沒有再加 $\\angle BAC$。",
    distractors: [
      { choice: "A", why: "把 $46^\\circ$ 與 $58^\\circ$ 相加。", check: "$\\angle ABD=62^\\circ$，外角是 $46^\\circ+62^\\circ=108^\\circ$，不是 $104^\\circ$。" },
      { choice: "B", why: "正確答案：$\\angle APD=108^\\circ$。", check: "$46^\\circ+62^\\circ=108^\\circ$，也等於 $180^\\circ-72^\\circ$。" },
      { choice: "C", why: "把兩個直徑上的角補成平角後再加。", check: "$180^\\circ-46^\\circ-16^\\circ$ 一類會得到 $118^\\circ$ 附近，圖上所求是外角 $108^\\circ$。" },
      { choice: "D", why: "把 $46^\\circ$ 與 $90^\\circ$ 相加。", check: "直徑沒有給出 $90^\\circ$ 的圓周角在 $P$；$\\angle APD$ 不是 $135^\\circ$。" },
    ],
  },
  "dse-2024-p2-q38": {
    steps: [
      st(1, "標出已知角", "$TA$ 切圓於 $A$。先標 $\\angle ACB=43^\\circ$、$\\angle DAT=55^\\circ$ 和 $\\angle CPD=29^\\circ$。", "\\angle ACB=43^{\\circ},\\ \\angle DAT=55^{\\circ},\\ \\angle CPD=29^{\\circ}", given, "1M"),
      st(2, "連 CD", "連 $CD$。弦切角 $\\angle ACD=\\angle DAT=55^\\circ$。$P,C,B$ 共線，所以 $\\angle PCD=180^\\circ-43^\\circ-55^\\circ=82^\\circ$。", ["\\angle ACD=55^{\\circ}", "\\angle PCD=82^{\\circ}"], "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(3, "三角形 PCD", "$\\angle PDC=180^\\circ-82^\\circ-29^\\circ=69^\\circ$。", "\\angle PDC=69^{\\circ}", "三角形內角和 / ∠ sum of △", "1M"),
      st(4, "圓內接四邊形的外角", "$BCDE$ 的外角 $\\angle CBE=\\angle PDC=69^\\circ$，選 B。", ["\\angle CBE=69^{\\circ}", "\\mathrm{B}"], "圓內接四邊形外角 / ext. ∠, cyclic quad.", "1A"),
    ],
    solutionOps: [
      arc(1, "C", "A", "B", "43°", 24, { textOx: -8, textOy: 12 }),
      arc(1, "A", "D", "T", "55°", 28, { textOx: -14, textOy: -6 }),
      arc(1, "P", "C", "D", "29°", 30, { textOx: 12, textOy: -10 }),
      seg(2, "C", "D"),
      arc(2, "C", "A", "D", "55°", 44, { textOx: -16, textOy: -4 }),
      arc(2, "C", "P", "D", "82°", 60, { textOx: 10, textOy: 12 }),
      arc(3, "D", "P", "C", "69°", 30, { textOx: -12, textOy: 10 }),
      arc(4, "B", "C", "E", "69°", 42, { textOx: -8, textOy: -14 }),
    ],
    commonTrap: "把 $\\angle ACD=55^\\circ$ 與 $\\angle ACB=43^\\circ$ 相加成 $98^\\circ$，沒有改求外角。",
    distractors: [
      { choice: "A", why: "把 $43^\\circ$ 與 $29^\\circ$ 相加後少算。", check: "$43^\\circ+29^\\circ=72^\\circ$ 不是 $\\triangle PCD$ 的角；$\\angle PDC=69^\\circ$。" },
      { choice: "B", why: "正確答案：$\\angle CBE=69^\\circ$。", check: "$180^\\circ-82^\\circ-29^\\circ=69^\\circ$，圓內接四邊形外角等於這個內對角。" },
      { choice: "C", why: "把 $43^\\circ$ 與 $29^\\circ$ 相加。", check: "$72^\\circ$ 沒有用到弦切角 $55^\\circ$。" },
      { choice: "D", why: "把 $43^\\circ$ 與 $55^\\circ$ 相加後減去 $29^\\circ$ 的一部分。", check: "$43^\\circ+55^\\circ-20^\\circ$ 一類會靠近 $78^\\circ$；外角直接等於 $69^\\circ$。" },
    ],
  },
  "dse-2023-p1-q7": {
    steps: [
      st(1, "標出已知角", "$PR$ 是直徑，$T$ 是 $PR$ 與 $QS$ 的交點。先標 $\\angle PSQ=41^\\circ$ 和 $\\angle PTQ=68^\\circ$。", "\\angle PSQ=41^{\\circ},\\ \\angle PTQ=68^{\\circ}", given, "1M"),
      st(2, "外角", "延長 $ST$ 到 $Q$ 後，$\\angle PTQ$ 是 $\\triangle PST$ 的外角，所以 $\\angle RPS=68^\\circ-41^\\circ=27^\\circ$。", "\\angle RPS=68^{\\circ}-41^{\\circ}=27^{\\circ}", "三角形外角 / ext. ∠ of △", "1M"),
      st(3, "同弓形", "$\\angle RQS$ 與 $\\angle RPS$ 是同弓形的圓周角。", "\\angle RQS=\\angle RPS=27^{\\circ}", "同弧圓周角 / ∠s in the same segment", "1A"),
      st(4, "半圓上的角", "$PR$ 是直徑，所以 $\\angle PQR=90^\\circ$。$\\angle PQS=90^\\circ-27^\\circ=63^\\circ$。", ["\\angle PQR=90^{\\circ}", "\\angle RQS=27^{\\circ},\\ \\angle PQS=63^{\\circ}"], "半圓上的圓周角 / ∠ in semi-circle", "1A"),
    ],
    solutionOps: [
      arc(1, "S", "P", "Q", "41°", 28, { textOx: -10, textOy: -8 }),
      arc(1, "T", "P", "Q", "68°", 26, { textOx: 8, textOy: 12 }),
      arc(2, "P", "R", "S", "27°", 30, { textOx: 12, textOy: -10 }),
      arc(3, "Q", "R", "S", "27°", 26, { textOx: 10, textOy: 8 }),
      right(4, "Q", "P", "R", 14),
      arc(4, "Q", "P", "S", "63°", 46, { textOx: -14, textOy: 6 }),
    ],
    commonTrap: "在 $\\triangle PST$ 裡把 $68^\\circ$ 當成內角，算出 $\\angle RPS=71^\\circ$。",
  },
  "dse-2023-p2-q16": {
    steps: [
      st(1, "標出長度", "$G$ 在 $AC$ 上，$AG=30\\,\\mathrm{cm}$，$CG=10\\,\\mathrm{cm}$，所以直徑 $AC=40\\,\\mathrm{cm}$。", "AG=30\\,\\mathrm{cm},\\ CG=10\\,\\mathrm{cm},\\ AC=40\\,\\mathrm{cm}", given, "1M"),
      st(2, "兩圓半徑", "大圓半徑是 $20\\,\\mathrm{cm}$，所以 $O_1G=10\\,\\mathrm{cm}$。連 $O_1B,O_1D$。$BD$ 垂直 $AC$。", ["O_1A=20\\,\\mathrm{cm}", "O_1G=10\\,\\mathrm{cm}", "BD \\perp AC"], "已知條件 / given", "1M"),
      st(3, "等邊與圓心角", "畢氏定理：$BG=DG=\\sqrt{20^2-10^2}=10\\sqrt{3}\\,\\mathrm{cm}$。$\\cos\\angle BO_1G=\\dfrac{1}{2}$，所以 $\\angle BO_1D=120^\\circ$。", ["BG=10\\sqrt{3}", "\\angle BO_1D=120^{\\circ}"], "畢氏定理 / Pythagoras' theorem", "1M"),
      st(4, "陰影面積", "陰影是大圓減去右側弓形，再減去半個小圓。$\\dfrac{350\\pi}{3}+100\\sqrt{3}\\approx 540$，選 D。", ["400\\pi-\\left(\\dfrac{400\\pi}{3}-100\\sqrt{3}\\right)-150\\pi", "=\\dfrac{350\\pi}{3}+100\\sqrt{3}\\approx 540", "\\mathrm{D}"], "圓面積 / area of a circle", "1A"),
    ],
    solutionOps: [
      text(1, 228, 198, "30 cm"),
      text(1, 352, 258, "10 cm"),
      seg(2, "O1", "B"),
      seg(2, "O1", "D"),
      tick(2, "O1", "A", 0.23),
      tick(2, "O1", "B", 0.55),
      tick(2, "O1", "D", 0.55),
      right(2, "G", "A", "D", 14),
      text(2, 292, 198, "10"),
      text(3, 352, 286, "10√3"),
      arc(3, "O1", "B", "D", "120°", 32, { textOx: 16, textOy: 0 }),
      text(4, 168, 132, "540"),
    ],
    commonTrap: "漏加弓形裡的三角形 $100\\sqrt{3}$，得到約 $367$。",
    distractors: [
      { choice: "A", why: "只算了大圓的 $60^\\circ$ 扇形。", check: "$\\dfrac{400\\pi}{6}\\approx 209$，那不是陰影。" },
      { choice: "B", why: "漏了 $100\\sqrt{3}$。", check: "$\\dfrac{350\\pi}{3}\\approx 367$，還要加上三角形面積。" },
      { choice: "C", why: "用了與 $122\\pi$ 相近的數。", check: "$122\\pi\\approx 383$，但大圓半徑平方是 $400$，小圓半徑平方是 $300$。" },
      { choice: "D", why: "正確答案：約 $540\\,\\mathrm{cm}^{2}$。", check: "$\\dfrac{350\\pi}{3}+100\\sqrt{3}\\approx 539.7$，補正到最近的 $540$。" },
    ],
  },
  "dse-2023-p2-q22": {
    steps: [
      st(1, "標出已知角與等弦", "$ST=TU$。先標 $\\angle RWS=32^\\circ$ 和 $\\angle RVU=48^\\circ$。", "ST=TU,\\ \\angle RWS=32^{\\circ},\\ \\angle RVU=48^{\\circ}", given, "1M"),
      st(2, "兩條割線", "從 $V$ 看，夾角是遠弧與近弧之差的一半，所以弧 $RU$ 減弧 $ST$ 是 $96^\\circ$。從 $W$ 看，弧 $RS$ 減弧 $TU$ 是 $64^\\circ$。", ["\\overset{\\frown}{RU}-\\overset{\\frown}{ST}=96^{\\circ}", "\\overset{\\frown}{RS}-\\overset{\\frown}{TU}=64^{\\circ}"], "兩條割線的夾角 / two secants", "1M"),
      st(3, "等弧", "等弦對等弧。設弧 $ST$ 等於弧 $TU$ 等於 $\\theta$，則弧 $RS=\\theta+64^\\circ$，弧 $RU=\\theta+96^\\circ$。四周相加得 $\\theta=50^\\circ$，弧 $RU=146^\\circ$。", ["4\\theta+160^{\\circ}=360^{\\circ}", "\\theta=50^{\\circ}", "\\overset{\\frown}{RU}=146^{\\circ}"], "等弦等弧 / equal chords, equal arcs", "1M"),
      st(4, "圓周角", "$\\angle RSU$ 對着弧 $RU$，所以是 $73^\\circ$，選 B。", ["\\angle RSU=\\dfrac{1}{2}\\times 146^{\\circ}=73^{\\circ}", "\\mathrm{B}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      tick(1, "S", "T", 0.16),
      tick(1, "T", "U", 0.22),
      arc(1, "W", "R", "S", "32°", 30, { textOx: -8, textOy: 12 }),
      arc(1, "V", "R", "U", "48°", 28, { textOx: -14, textOy: -6 }),
      text(2, 92, 292, "96°"),
      text(2, 250, 448, "64°"),
      text(3, 250, 92, "146°"),
      arc(4, "S", "R", "U", "73°", 46, { textOx: -6, textOy: -16 }),
    ],
    commonTrap: "把 $48^\\circ$ 與 $32^\\circ$ 相加成 $80^\\circ$。",
    distractors: [
      { choice: "A", why: "把 $48^\\circ$ 與 $32^\\circ$ 的一半相加。", check: "$48^\\circ+\\dfrac{32^\\circ}{2}=64^\\circ$ 附近會誤到 $65^\\circ$；所求是半條弧 $RU$。" },
      { choice: "B", why: "正確答案：$\\angle RSU=73^\\circ$。", check: "弧 $RU=146^\\circ$，一半是 $73^\\circ$。" },
      { choice: "C", why: "把兩個已知角相加。", check: "$48^\\circ+32^\\circ=80^\\circ$，沒有用等弦把弧算出來。" },
      { choice: "D", why: "把 $48^\\circ$ 加倍後減去 $32^\\circ$ 的一半。", check: "$96^\\circ-\\dfrac{32^\\circ}{2}=80^\\circ$ 仍不是 $\\dfrac{1}{2}\\times 146^\\circ$。" },
    ],
  },
  "dse-2023-p2-q38": {
    steps: [
      st(1, "標出切線與已知角", "從一點引出的兩條切線相等。先標 $\\angle PSR=34^\\circ$、$\\angle QPT=46^\\circ$，以及 $SP=SR$。", "SP=SR,\\ \\angle PSR=34^{\\circ},\\ \\angle QPT=46^{\\circ}", given, "1M"),
      st(2, "連 PR", "連 $PR$。$\\triangle SPR$ 等腰，$\\angle SPR=73^\\circ$。$S,P,V$ 共線，所以 $\\angle RPV=180^\\circ-73^\\circ=107^\\circ$。", ["\\angle SPR=73^{\\circ}", "\\angle RPV=107^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(3, "弦切角", "切線 $TP$ 與弦 $PQ$ 的夾角等於交錯弓形的 $\\angle PRQ$。$Q$ 在 $RV$ 上，所以 $\\angle PRV=46^\\circ$。", "\\angle PRQ=\\angle QPT=46^{\\circ}", "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(4, "三角形 PRV", "$\\angle PVQ=180^\\circ-46^\\circ-107^\\circ=27^\\circ$，選 C。", ["\\angle PVQ=27^{\\circ}", "\\mathrm{C}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      arc(1, "S", "P", "R", "34°", 30, { textOx: 8, textOy: -12 }),
      arc(1, "P", "Q", "T", "46°", 24, { textOx: -20, textOy: -26 }),
      tick(1, "S", "P", 0.26),
      tick(1, "S", "R", 0.24),
      seg(2, "P", "R"),
      arc(2, "P", "S", "R", "73°", 46, { textOx: -16, textOy: -4 }),
      arc(2, "P", "R", "V", "107°", 62, { textOx: 30, textOy: 18 }),
      arc(3, "R", "P", "Q", "46°", 28, { textOx: 12, textOy: -8 }),
      arc(4, "V", "P", "Q", "27°", 26, { textOx: 0, textOy: -16 }),
    ],
    commonTrap: "把 $\\angle PSR=34^\\circ$ 折半得 $17^\\circ$，當成 $\\angle PVQ$。",
    distractors: [
      { choice: "A", why: "把頂角 $34^\\circ$ 折半。", check: "$\\dfrac{34^\\circ}{2}=17^\\circ$ 是沒有作出的角，不是 $\\triangle PRV$ 的第三角。" },
      { choice: "B", why: "把 $73^\\circ$ 減去 $46^\\circ$ 後再折半附近的值。", check: "$73^\\circ-46^\\circ=27^\\circ$ 才是後面要用的關係；停在 $22^\\circ$ 是少減了 $5^\\circ$。" },
      { choice: "C", why: "正確答案：$\\angle PVQ=27^\\circ$。", check: "$180^\\circ-107^\\circ-46^\\circ=27^\\circ$。" },
      { choice: "D", why: "把 $73^\\circ$ 減 $46^\\circ$ 後加 $1^\\circ$。", check: "$27^\\circ$ 已經是三角形內角和，不必再改成 $28^\\circ$。" },
    ],
  },
  "dse-2022-p2-q21": {
    steps: [
      st(1, "標出已知角", "圓心是 $O$。先標 $\\angle ABO=36^\\circ$ 和圓心角 $\\angle BOC=164^\\circ$。", "\\angle ABO=36^{\\circ},\\ \\angle BOC=164^{\\circ}", given, "1M"),
      st(2, "連 OA", "連 $OA$。三條半徑相等，所以 $\\angle OAB=36^\\circ$，$\\angle AOB=108^\\circ$。", ["OA=OB=OC", "\\angle AOB=180^{\\circ}-36^{\\circ}-36^{\\circ}=108^{\\circ}"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(3, "繞圓心一圈", "$\\angle AOC=360^\\circ-108^\\circ-164^\\circ=88^\\circ$。", "\\angle AOC=88^{\\circ}", "圓心角兩倍於圓周角 / ∠ at centre twice ∠ at ⊙ce", "1M"),
      st(4, "等腰三角形 OAC", "$\\angle ACO=\\dfrac{180^\\circ-88^\\circ}{2}=46^\\circ$，選 B。", ["\\angle ACO=46^{\\circ}", "\\mathrm{B}"], "等邊對等角 / base ∠s, isos. △", "1A"),
    ],
    solutionOps: [
      arc(1, "B", "A", "O", "36°", 26, { textOx: -10, textOy: -6 }),
      arc(1, "O", "B", "C", "164°", 30, { textOx: 0, textOy: 16 }),
      seg(2, "O", "A"),
      tick(2, "O", "A", 0.45),
      tick(2, "O", "B", 0.5),
      tick(2, "O", "C", 0.5),
      arc(2, "A", "O", "B", "36°", 28, { textOx: 12, textOy: 4 }),
      arc(2, "O", "A", "B", "108°", 48, { textOx: 14, textOy: -8 }),
      arc(3, "O", "A", "C", "88°", 66, { textOx: -16, textOy: -4 }),
      arc(4, "C", "A", "O", "46°", 46, { textOx: 8, textOy: -12 }),
    ],
    commonTrap: "把 $\\angle BOC=164^\\circ$ 折半得 $82^\\circ$，再減 $36^\\circ$ 得 $46^\\circ$ 的鄰項。",
    distractors: [
      { choice: "A", why: "把 $164^\\circ$ 折半後再減 $41^\\circ$。", check: "$82^\\circ-41^\\circ=41^\\circ$ 沒有用到 $\\triangle OAC$ 的頂角 $88^\\circ$。" },
      { choice: "B", why: "正確答案：$\\angle ACO=46^\\circ$。", check: "$\\dfrac{180^\\circ-88^\\circ}{2}=46^\\circ$。" },
      { choice: "C", why: "把 $88^\\circ$ 折半後加一個半徑角。", check: "$44^\\circ+8^\\circ$ 不是等腰底角；$88^\\circ$ 的兩底角各是 $46^\\circ$。" },
      { choice: "D", why: "把 $164^\\circ$ 減去 $108^\\circ$ 後取一半附近的值。", check: "$164^\\circ-108^\\circ=56^\\circ$，再折半是 $28^\\circ$，不是 $64^\\circ$；所求是 $46^\\circ$。" },
    ],
  },
  "dse-2022-p2-q22": {
    steps: [
      st(1, "標出直角與已知邊", "$\\angle ABC=90^\\circ$。先標 $AB=660\\,\\mathrm{cm}$、$AD=572\\,\\mathrm{cm}$ 和 $BE=275\\,\\mathrm{cm}$。", "\\angle ABC=90^{\\circ},\\ AB=660,\\ AD=572,\\ BE=275", given, "1M"),
      st(2, "連 AE", "$ABED$ 內接於圓，對角和是 $180^\\circ$，所以 $\\angle ADE=90^\\circ$。$A,D,C$ 共線，因此 $\\angle CDE=90^\\circ$。", ["\\angle ADE=90^{\\circ}", "\\angle CDE=90^{\\circ}"], "圓內接四邊形對角 / opp. ∠s, cyclic quad.", "1M"),
      st(3, "兩次畢氏定理", "$AE=\\sqrt{660^2+275^2}=715\\,\\mathrm{cm}$。$DE=\\sqrt{715^2-572^2}=429\\,\\mathrm{cm}$。", ["AE=715", "DE=429"], "畢氏定理 / Pythagoras' theorem", "1M"),
      st(4, "相似三角形", "$\\triangle CDE\\sim\\triangle CBA$，所以 $\\dfrac{CD}{CB}=\\dfrac{DE}{BA}=\\dfrac{13}{20}$。與 $BC=BE+EC$ 聯立，得 $CD=728\\,\\mathrm{cm}$，選 C。", ["\\dfrac{CD}{CB}=\\dfrac{13}{20}", "CD=728\\,\\mathrm{cm}", "\\mathrm{C}"], "相似三角形 / similar △s", "1A"),
    ],
    solutionOps: [
      right(1, "B", "A", "C", 16),
      text(1, 146, 198, "660 cm"),
      text(1, 214, 352, "572 cm"),
      text(1, 356, 148, "275 cm"),
      seg(2, "A", "E"),
      right(2, "D", "A", "E", 14),
      right(2, "D", "C", "E", 24),
      text(3, 176, 268, "715"),
      text(3, 358, 246, "429"),
      text(4, 402, 276, "728 cm"),
    ],
    commonTrap: "停在 $DE=429$ 或 $AE=715$，沒有再用相似比。",
    distractors: [
      { choice: "A", why: "只算出 $DE$。", check: "$429\\,\\mathrm{cm}$ 是 $DE$，不是 $CD$。" },
      { choice: "B", why: "只算出 $AE$。", check: "$715\\,\\mathrm{cm}$ 是斜邊 $AE$，還要再求 $DE$ 並用相似。" },
      { choice: "C", why: "正確答案：$CD=728\\,\\mathrm{cm}$。", check: "$\\dfrac{DE}{BA}=\\dfrac{429}{660}=\\dfrac{13}{20}$，聯立後 $CD=728$。" },
      { choice: "D", why: "把兩條已知邊直接相加再調整。", check: "$660+572-387$ 一類沒有相似比；$845$ 不是 $\\dfrac{13}{20}$ 那組方程的解。" },
    ],
  },
  "dse-2022-p2-q38": {
    steps: [
      st(1, "標出已知角", "$PA,QB$ 分別切圓於 $A,B$。先標 $\\angle ADC=79^\\circ$、$\\angle CBQ=39^\\circ$ 和 $\\angle DAP=42^\\circ$。", "\\angle ADC=79^{\\circ},\\ \\angle CBQ=39^{\\circ},\\ \\angle DAP=42^{\\circ}", given, "1M"),
      st(2, "兩條弦切角", "連 $AB$ 與 $AC$。$\\angle BAC=\\angle CBQ=39^\\circ$，$\\angle ACD=\\angle DAP=42^\\circ$。", ["\\angle BAC=39^{\\circ}", "\\angle ACD=42^{\\circ}"], "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(3, "圓內接四邊形", "對角互補，$\\angle ABC=180^\\circ-79^\\circ=101^\\circ$。", "\\angle ABC=101^{\\circ}", "圓內接四邊形對角 / opp. ∠s, cyclic quad.", "1M"),
      st(4, "三角形 ABC", "$\\angle ACB=180^\\circ-101^\\circ-39^\\circ=40^\\circ$，所以 $\\angle BCD=40^\\circ+42^\\circ=82^\\circ$，選 D。", ["\\angle ACB=40^{\\circ}", "\\angle BCD=82^{\\circ}", "\\mathrm{D}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      arc(1, "D", "A", "C", "79°", 28, { textOx: 8, textOy: -10 }),
      arc(1, "B", "C", "Q", "39°", 26, { textOx: -12, textOy: 6 }),
      arc(1, "A", "D", "P", "42°", 26, { textOx: 12, textOy: 8 }),
      seg(2, "A", "B"),
      seg(2, "A", "C"),
      arc(2, "A", "B", "C", "39°", 44, { textOx: -8, textOy: -14 }),
      arc(2, "C", "A", "D", "42°", 42, { textOx: -36, textOy: -6 }),
      arc(3, "B", "A", "C", "101°", 46, { textOx: 14, textOy: -8 }),
      arc(4, "C", "A", "B", "40°", 26, { textOx: 22, textOy: 26 }),
      arc(4, "C", "B", "D", "82°", 58, { textOx: 24, textOy: -28 }),
    ],
    commonTrap: "把 $\\angle ADC=79^\\circ$ 直接當成 $\\angle BCD$，或只加 $39^\\circ$ 得 $79^\\circ$ 附近的角。",
    distractors: [
      { choice: "A", why: "把 $39^\\circ$ 與 $37^\\circ$ 相加。", check: "$\\angle ACB=40^\\circ$，加上 $42^\\circ$ 是 $82^\\circ$，不是 $76^\\circ$。" },
      { choice: "B", why: "把已知的 $\\angle ADC$ 當成所求。", check: "$79^\\circ$ 是對角，用來求 $\\angle ABC=101^\\circ$，本身不是 $\\angle BCD$。" },
      { choice: "C", why: "把 $39^\\circ$ 與 $42^\\circ$ 相加。", check: "$81^\\circ$ 漏了三角形裡先要減出的 $40^\\circ$。" },
      { choice: "D", why: "正確答案：$\\angle BCD=82^\\circ$。", check: "$40^\\circ+42^\\circ=82^\\circ$。" },
    ],
  },
};
