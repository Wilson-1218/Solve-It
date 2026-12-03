/** Batch 1B solutions. Figure ids are the template vertices and segments. */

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

export const batch1b = {
  "dse-2021-p2-q22": {
    steps: [
      st(1, "標出等弦與已知角", "$AC=BD$。先標 $\\angle AED=96^\\circ$ 和 $\\angle BDC=14^\\circ$。", "AC=BD,\\ \\angle AED=96^{\\circ},\\ \\angle BDC=14^{\\circ}", given, "1M"),
      st(2, "求弧 CD", "$\\angle AED=96^\\circ$ 對着弧 $ABCD$，所以該弧是 $192^\\circ$。$\\angle BDC=14^\\circ$ 對着弧 $BC=28^\\circ$。等弦對等弧，弧 $AC$ 等於弧 $BD$，因此 $192^\\circ-$弧 $CD=28^\\circ+$弧 $CD$，弧 $CD=82^\\circ$。", ["\\overset{\\frown}{ABCD}=192^{\\circ}", "\\overset{\\frown}{CD}=82^{\\circ}"], "等弦等弧 / equal chords, equal arcs", "1M"),
      st(3, "圓周角", "$\\angle CAD$ 對着弧 $CD$，所以是 $41^\\circ$，選 A。", ["\\angle CAD=\\dfrac{1}{2}\\times 82^{\\circ}=41^{\\circ}", "\\mathrm{A}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      tick(1, "A", "C", 0.4),
      tick(1, "B", "D", 0.4),
      arc(1, "E", "A", "D", 18),
      arc(1, "D", "B", "C", 16),
      text(1, 377, 315, "96°"),
      text(1, 203, 199, "14°"),
      text(3, 396, 220, "41°"),
    ],
    commonTrap: "把 $96^\\circ$ 折半得 $48^\\circ$，再減 $14^\\circ$ 得 $34^\\circ$ 附近的選項。",
    distractors: [
      { choice: "A", why: "正確答案：$\\angle CAD=41^\\circ$。", check: "弧 $CD=82^\\circ$，圓周角是一半。" },
      { choice: "B", why: "把 $96^\\circ$ 折半後再減 $4^\\circ$。", check: "$48^\\circ-4^\\circ=44^\\circ$ 沒有用等弦把弧 $CD$ 解出來。" },
      { choice: "C", why: "把 $96^\\circ$ 折半後加 $1^\\circ$。", check: "$49^\\circ$ 是弦切角題的角，不是 $\\dfrac{1}{2}\\times 82^\\circ$。" },
      { choice: "D", why: "把 $96^\\circ$ 減去 $28^\\circ$ 後再折半附近的值。", check: "$\\dfrac{1}{2}(96^\\circ-28^\\circ)=34^\\circ$，再加到 $55^\\circ$ 仍不是弧 $CD$ 的一半。" },
    ],
  },
  "dse-2021-p2-q39": {
    steps: [
      st(1, "連 AD", "$AC$ 是直徑，$EF$ 切圓於 $D$。先連 $AD$。", "AD", "作輔助線 / construction", "1M"),
      st(2, "直徑與弦切角", "直徑上的圓周角是 $90^\\circ$，所以 $\\angle ADC=\\angle ABC=90^\\circ$。弦切角 $\\angle CAD=\\angle CDF=49^\\circ$，因此 $\\angle ACD=41^\\circ$。", ["\\angle ADC=\\angle ABC=90^{\\circ}", "\\angle CAD=49^{\\circ}", "\\angle ACD=41^{\\circ}"], "半圓上的圓周角 / ∠ in semi-circle", "1M"),
      st(3, "三角形 CDE", "$F,D,E$ 共線，$\\angle CDE=180^\\circ-49^\\circ=131^\\circ$。已知 $\\angle CED=31^\\circ$，所以 $\\angle DCE=18^\\circ$。", "\\angle DCE=180^{\\circ}-131^{\\circ}-31^{\\circ}=18^{\\circ}", "直線上的鄰角 / adj. ∠s on st. line", "1M"),
      st(4, "平行線", "$\\angle ACE=41^\\circ-18^\\circ=23^\\circ$。$AB // EC$，所以 $\\angle BAC=\\angle ACE=23^\\circ$。", ["\\angle ACE=23^{\\circ}", "\\angle BAC=23^{\\circ}"], "平行線內錯角 / alt. ∠s, AB // EC", "1M"),
      st(5, "三角形 ABC", "$\\angle ACB=180^\\circ-90^\\circ-23^\\circ=67^\\circ$，選 D。", ["\\angle ACB=67^{\\circ}", "\\mathrm{D}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      seg(1, "A", "D"),
      right(2, "D", "A", "C", 14),
      right(2, "B", "A", "C", 14),
      arc(2, "A", "C", "D", 16),
      arc(3, "C", "D", "E", 16),
      arc(4, "A", "B", "C", 16),
      text(2, 395, 224, "49°"),
      text(3, 210, 200, "18°"),
      text(4, 388, 245, "23°"),
      text(5, 232, 256, "67°"),
    ],
    commonTrap: "把弦切角 $49^\\circ$ 直接當成 $\\angle ACB$。",
    distractors: [
      { choice: "A", why: "停在弦切角。", check: "$49^\\circ$ 是 $\\angle CAD$，還要減去 $\\angle DCE$ 才到 $\\triangle ABC$。" },
      { choice: "B", why: "把 $90^\\circ$ 減去 $31^\\circ$ 後再減 $2^\\circ$。", check: "$57^\\circ$ 沒有先求 $\\angle ACE=23^\\circ$。" },
      { choice: "C", why: "把 $41^\\circ$ 與 $18^\\circ$ 相加。", check: "$59^\\circ$ 是把該減的角加了回去；$\\angle ACB=90^\\circ-23^\\circ$。" },
      { choice: "D", why: "正確答案：$\\angle ACB=67^\\circ$。", check: "$180^\\circ-90^\\circ-23^\\circ=67^\\circ$。" },
    ],
  },
  "dse-2020-p1-q18": {
    leaves: {
      q18a: {
        steps: [
          st(1, "弦切角", "$TU$ 切圓於 $U$，所以弦切角等於交錯弓形的圓周角：$\\angle TUV=\\angle TWU$。", "\\angle TUV=\\angle TWU", "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
          st(2, "公共角", "$\\angle UTV=\\angle WTU$。兩組角相等，所以 $\\triangle UTV\\sim\\triangle WTU$。", ["\\angle UTV=\\angle WTU", "\\triangle UTV\\sim\\triangle WTU"], "等角 / AAA", "1A"),
        ],
        solutionOps: [
          arc(1, "U", "T", "V", 18),
          arc(1, "W", "T", "U", 18),
          arc(2, "T", "U", "W", 18),
        ],
        commonTrap: "把對應頂點寫成 $U\\leftrightarrow U$，相似順序就錯了。",
      },
      q18bi: {
        steps: [
          st(1, "寫下已知長度", "$TU=780\\,\\mathrm{cm}$，$TV=325\\,\\mathrm{cm}$。", "TU=780,\\ TV=325", given, "1M"),
          st(2, "用相似求 TW", "由 (a)，$\\dfrac{TU}{TW}=\\dfrac{TV}{TU}$，所以 $TW=\\dfrac{780^2}{325}=1872\\,\\mathrm{cm}$。", "TW=1872\\,\\mathrm{cm}", "相似三角形 / similar △s", "1M"),
          st(3, "圓周", "$T,V,W$ 共線，$VW$ 是直徑，所以 $VW=1872-325=1547\\,\\mathrm{cm}$。圓周是 $1547\\pi\\,\\mathrm{cm}$。", ["VW=1547\\,\\mathrm{cm}", "1547\\pi\\,\\mathrm{cm}"], "直線上的鄰角 / adj. ∠s on st. line", "1A"),
        ],
        solutionOps: [
          text(1, 404, 347, "780"),
          text(1, 468, 301, "325"),
          text(2, 309, 224, "1872"),
          text(3, 271, 232, "1547"),
        ],
        commonTrap: "把 $TW$ 當成 $TV+TU$，沒有用相似比。",
      },
      q18bii: {
        steps: [
          st(1, "半圓上的角", "$VW$ 是直徑，所以 $\\angle VUW=90^\\circ$。", "\\angle VUW=90^{\\circ}", "半圓上的圓周角 / ∠ in semi-circle", "1M"),
          st(2, "用 5 比 12", "由相似，$\\dfrac{UV}{UW}=\\dfrac{TV}{TU}=\\dfrac{5}{12}$。$VW=1547$ 是斜邊 $13$ 份，所以 $UV=595\\,\\mathrm{cm}$，$UW=1428\\,\\mathrm{cm}$。", ["UV:UW:VW=5:12:13", "UV=595,\\ UW=1428"], "相似三角形 / similar △s", "1M"),
          st(3, "和 35 m 比較", "周界是 $595+1428+1547=3570\\,\\mathrm{cm}=35.7\\,\\mathrm{m}>35\\,\\mathrm{m}$，所以 yes。", ["3570\\,\\mathrm{cm}=35.7\\,\\mathrm{m}", "\\mathrm{yes}"], "畢氏定理 / Pythagoras' theorem", "1A"),
        ],
        solutionOps: [
          right(1, "U", "V", "W", 14),
          text(2, 332, 312, "595"),
          text(2, 221, 268, "1428"),
          text(3, 272, 206, "1547"),
        ],
        commonTrap: "把 $1547\\,\\mathrm{cm}$ 直接和 $35\\,\\mathrm{m}$ 比，忘了先換成米。",
      },
    },
  },
  "dse-2020-p2-q22": {
    steps: [
      st(1, "標出直角與已知角", "$\\angle ABC=90^\\circ$，$AB=10\\,\\mathrm{cm}$，$BC=5\\,\\mathrm{cm}$，$\\angle CED=40^\\circ$。", "\\angle ABC=90^{\\circ},\\ AB=10,\\ BC=5,\\ \\angle CED=40^{\\circ}", given, "1M"),
      st(2, "連 AC", "圓周角是 $90^\\circ$，所以 $AC$ 是直徑。$AC=\\sqrt{10^2+5^2}=5\\sqrt{5}\\,\\mathrm{cm}$。", "AC=5\\sqrt{5}", "半圓上的圓周角 / ∠ in semi-circle", "1M"),
      st(3, "連 AD", "$\\angle ADC=90^\\circ$。$\\angle CAD$ 與 $\\angle CED$ 是同弧圓周角，所以是 $40^\\circ$。$CD=5\\sqrt{5}\\sin 40^\\circ\\approx 7.19$，最接近 $7\\,\\mathrm{cm}$，選 C。", ["\\angle CAD=40^{\\circ}", "CD\\approx 7\\,\\mathrm{cm}", "\\mathrm{C}"], "同弧圓周角 / ∠s in the same segment", "1A"),
    ],
    solutionOps: [
      right(1, "B", "A", "C", 14),
      arc(1, "E", "C", "D", 18),
      seg(2, "A", "C"),
      seg(3, "A", "D"),
      right(3, "D", "A", "C", 14),
      arc(3, "A", "C", "D", 16),
      text(1, 260, 196, "10 cm"),
      text(1, 365, 163, "5 cm"),
      text(1, 271, 318, "40°"),
      text(2, 315, 246, "5√5"),
      text(3, 238, 282, "40°"),
    ],
    commonTrap: "把 $AC$ 的長度 $5\\sqrt{5}\\approx 11$ 當成 $CD$。",
    distractors: [
      { choice: "A", why: "把 $BC$ 直接當成 $CD$。", check: "$5\\,\\mathrm{cm}$ 是 $BC$，直角三角形裡 $CD$ 還要乘 $\\sin 40^\\circ$。" },
      { choice: "B", why: "用 $\\sin 40^\\circ$ 乘 $10$ 後取整。", check: "$10\\sin 40^\\circ\\approx 6.4$，直徑是 $5\\sqrt{5}$ 不是 $10$。" },
      { choice: "C", why: "正確答案：約 $7\\,\\mathrm{cm}$。", check: "$5\\sqrt{5}\\sin 40^\\circ\\approx 7.19$，最近的選項是 $7$。" },
      { choice: "D", why: "用 $\\tan 40^\\circ$ 乘直徑。", check: "$5\\sqrt{5}\\tan 40^\\circ\\approx 8.6$ 會靠向 $8$；$\\triangle ACD$ 裡對着 $40^\\circ$ 的是 $\\sin$。" },
    ],
  },
  "dse-2020-p2-q39": {
    steps: [
      st(1, "標出已知角", "先標 $\\angle ADE=100^\\circ$ 和 $\\angle BCQ=35^\\circ$。", "\\angle ADE=100^{\\circ},\\ \\angle BCQ=35^{\\circ}", given, "1M"),
      st(2, "連 CE", "弦切角 $\\angle BAC=\\angle BCQ=35^\\circ$。", "\\angle BAC=35^{\\circ}", "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(3, "三角形 ADE", "$\\angle AED=180^\\circ-100^\\circ-35^\\circ=45^\\circ$。它與 $\\angle ECD$ 是同弧圓周角，所以 $\\angle ECD=45^\\circ$。", ["\\angle AED=45^{\\circ}", "\\angle ECD=45^{\\circ}"], "三角形內角和 / ∠ sum of △", "1M"),
      st(4, "切線旁的直角", "$A,D,C$ 共線，$\\angle EDC=80^\\circ$，所以 $\\angle CED=55^\\circ$。弦切角給出 $\\angle ACP=55^\\circ$，於是 $\\angle ACB=90^\\circ$。", ["\\angle CED=55^{\\circ}", "\\angle ACB=90^{\\circ}"], "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(5, "三角形 ABC", "$\\angle ABC=180^\\circ-35^\\circ-90^\\circ=55^\\circ$，選 A。", ["\\angle ABC=55^{\\circ}", "\\mathrm{A}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      arc(1, "D", "A", "E", 18),
      arc(1, "C", "B", "Q", 16),
      seg(2, "C", "E"),
      arc(2, "A", "B", "C", 16),
      arc(3, "E", "A", "D", 16),
      right(4, "C", "A", "B", 14),
      text(1, 246, 218, "100°"),
      text(1, 342, 365, "35°"),
      text(2, 219, 183, "35°"),
      text(3, 302, 197, "45°"),
      text(5, 423, 227, "55°"),
    ],
    commonTrap: "把 $\\angle ADE=100^\\circ$ 減去 $35^\\circ$ 得 $65^\\circ$，當成 $\\angle ABC$。",
    distractors: [
      { choice: "A", why: "正確答案：$\\angle ABC=55^\\circ$。", check: "$\\angle ACB=90^\\circ$，所以 $180^\\circ-35^\\circ-90^\\circ=55^\\circ$。" },
      { choice: "B", why: "把 $100^\\circ$ 減去 $35^\\circ$。", check: "$65^\\circ$ 是 $\\triangle ADE$ 裡沒有出現的差；$\\angle AED$ 才是 $45^\\circ$。" },
      { choice: "C", why: "把 $100^\\circ$ 減去 $45^\\circ$ 後加 $15^\\circ$。", check: "$70^\\circ$ 不是 $\\triangle ABC$ 的第三角。" },
      { choice: "D", why: "把 $45^\\circ$ 與 $35^\\circ$ 相加。", check: "$80^\\circ$ 是 $D$ 處的鄰角，不是 $\\angle ABC$。" },
    ],
  },
  "dse-2019-p1-q13": {
    leaves: {
      q13a: {
        steps: [
          st(1, "連 AB", "先標 $\\angle AED=115^\\circ$，並連 $AB$。", "\\angle AED=115^{\\circ}", given, "1M"),
          st(2, "對角與半圓", "$ABDE$ 內接於圓，對角和是 $180^\\circ$，所以 $\\angle ABD=65^\\circ$。$AC$ 是直徑，$\\angle ABC=90^\\circ$。", ["\\angle ABD=65^{\\circ}", "\\angle ABC=90^{\\circ}"], "圓內接四邊形對角 / opp. ∠s, cyclic quad.", "1M"),
          st(3, "從直角裡減去", "$F$ 在 $BD$ 上，所以 $\\angle CBF=90^\\circ-65^\\circ=25^\\circ$。", "\\angle CBF=25^{\\circ}", "直線上的鄰角 / adj. ∠s on st. line", "1A"),
        ],
        solutionOps: [
          arc(1, "E", "A", "D", 18),
          seg(1, "A", "B"),
          arc(2, "B", "A", "D", 18),
          right(2, "B", "A", "C", 14),
          arc(3, "B", "C", "F", 16),
          text(1, 320, 125, "115°"),
          text(2, 274, 293, "65°"),
          text(3, 235, 291, "25°"),
        ],
        commonTrap: "把 $115^\\circ$ 折半得 $57.5^\\circ$，沒有用對角互補。",
      },
      q13b: {
        steps: [
          st(1, "標出平行與半徑", "$BC // OD$，圓心到圓周的半徑 $OB=18\\,\\mathrm{cm}$。", "BC // OD,\\ OB=18", given, "1M"),
          st(2, "內錯角", "截線是 $BD$，所以 $\\angle ODF=\\angle OBF=25^\\circ$。", "\\angle ODF=\\angle OBF=25^{\\circ}", "平行線內錯角 / alt. ∠s, BC // OD", "1M"),
          st(3, "兩個圓心角", "$F$ 在 $OC$ 上。圓心角是圓周角的兩倍，$\\angle DOC=\\angle DOF=2\\times 25^\\circ=50^\\circ$。$\\angle BOC=180^\\circ-50^\\circ-25^\\circ-25^\\circ=80^\\circ$。", ["\\angle DOC=50^{\\circ}", "\\angle BOC=80^{\\circ}"], "圓心角兩倍於圓周角 / ∠ at centre twice ∠ at ⊙ce", "1M"),
          st(4, "扇形周界", "扇形 $OBC$ 的周界是弧 $BC$ 加兩條半徑：$\\dfrac{80}{360}\\times 2\\pi\\times 18+36=8\\pi+36\\approx 61.1>60$。周界不是小於 $60\\,\\mathrm{cm}$。", ["8\\pi+36\\approx 61.1", "\\mathrm{no}"], "弧長 / arc length", "1A"),
        ],
        solutionOps: [
          parallel(1, "B", "C", 0.45),
          parallel(1, "O", "D", 0.45),
          arc(2, "D", "O", "F", 16),
          arc(2, "B", "O", "F", 16),
          arc(3, "O", "D", "C", 18),
          arc(3, "O", "B", "C", 20),
          text(1, 258, 259, "18"),
          text(2, 205, 162, "25°"),
          text(2, 273, 297, "25°"),
          text(3, 258, 204, "50°"),
          text(3, 263, 229, "80°"),
        ],
        commonTrap: "只用兩條半徑 $36\\,\\mathrm{cm}$，漏了弧長 $8\\pi$。",
      },
    },
  },
  "dse-2019-p2-q21": {
    steps: [
      st(1, "標出等弦與圓心角", "$AC=BD$，先標 $\\angle COD=48^\\circ$。", "AC=BD,\\ \\angle COD=48^{\\circ}", given, "1M"),
      st(2, "對稱的圓心角", "等弦對等圓心角，而且 $A,D,C,B$ 在半圓上，所以 $\\angle AOD=\\angle BOC=\\dfrac{180^\\circ-48^\\circ}{2}=66^\\circ$。", "\\angle AOD=66^{\\circ}", "等弦等弧 / equal chords, equal arcs", "1M"),
      st(3, "等腰三角形 BOD", "$\\angle BOD=66^\\circ+48^\\circ=114^\\circ$。$OB=OD$，底角 $\\angle ABD=\\dfrac{180^\\circ-114^\\circ}{2}=33^\\circ$，選 B。", ["\\angle BOD=114^{\\circ}", "\\angle ABD=33^{\\circ}", "\\mathrm{B}"], "等邊對等角 / base ∠s, isos. △", "1A"),
    ],
    solutionOps: [
      tick(1, "A", "C", 0.45),
      tick(1, "B", "D", 0.45),
      arc(1, "O", "C", "D", 18),
      text(1, 320, 278, "48°"),
      text(3, 450, 289, "33°"),
    ],
    commonTrap: "把 $48^\\circ$ 折半得 $24^\\circ$，再加一個半徑角得到 $31^\\circ$。",
    distractors: [
      { choice: "A", why: "把 $66^\\circ$ 折半後減 $2^\\circ$。", check: "$31^\\circ$ 不是等腰 $\\triangle BOD$ 的底角。" },
      { choice: "B", why: "正確答案：$\\angle ABD=33^\\circ$。", check: "$\\dfrac{180^\\circ-114^\\circ}{2}=33^\\circ$。" },
      { choice: "C", why: "把 $48^\\circ$ 減去 $6^\\circ$。", check: "$42^\\circ$ 沒有用到 $\\angle BOD=114^\\circ$。" },
      { choice: "D", why: "把已知的圓心角當成所求。", check: "$48^\\circ$ 是 $\\angle COD$，底角是 $33^\\circ$。" },
    ],
  },
  "dse-2019-p2-q39": {
    steps: [
      st(1, "連 DE 並標已知角", "先標 $\\angle BAD=64^\\circ$，並連 $DE$。", "\\angle BAD=64^{\\circ}", given, "1M"),
      st(2, "弦切角與同弧", "切線 $TA$ 與弦 $AE$ 的夾角等於交錯弓形的 $\\angle ADE$，所以 $\\angle ADE=38^\\circ$。$\\angle DAE$ 與 $\\angle DCE$ 同對弧 $DE$，所以 $\\angle DAE=22^\\circ$。", ["\\angle ADE=38^{\\circ}", "\\angle DAE=22^{\\circ}"], "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(3, "三角形 ADE", "$\\angle AED=180^\\circ-38^\\circ-22^\\circ=120^\\circ$。", "\\angle AED=120^{\\circ}", "三角形內角和 / ∠ sum of △", "1M"),
      st(4, "圓內接四邊形", "對角互補，$\\angle ABD=180^\\circ-120^\\circ=60^\\circ$。", "\\angle ABD=60^{\\circ}", "圓內接四邊形對角 / opp. ∠s, cyclic quad.", "1M"),
      st(5, "三角形 ABD", "$\\angle ADB=180^\\circ-64^\\circ-60^\\circ=56^\\circ$，選 B。", ["\\angle ADB=56^{\\circ}", "\\mathrm{B}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      seg(1, "D", "E"),
      arc(2, "D", "A", "E", 16),
      arc(2, "A", "D", "E", 16),
      arc(3, "E", "A", "D", 18),
      arc(4, "B", "A", "D", 16),
      text(1, 382, 280, "64°"),
      text(2, 307, 145, "38°"),
      text(2, 389, 250, "22°"),
      text(4, 270, 324, "60°"),
      text(5, 286, 157, "56°"),
    ],
    commonTrap: "把 $64^\\circ$ 減去 $38^\\circ$ 得 $26^\\circ$，再加到 $52^\\circ$ 附近。",
    distractors: [
      { choice: "A", why: "把 $38^\\circ$ 與 $14^\\circ$ 相加。", check: "$52^\\circ$ 不是 $\\triangle ABD$ 的第三角。" },
      { choice: "B", why: "正確答案：$\\angle ADB=56^\\circ$。", check: "$180^\\circ-64^\\circ-60^\\circ=56^\\circ$。" },
      { choice: "C", why: "停在對角 $\\angle ABD$。", check: "$60^\\circ$ 用來減 $64^\\circ$，本身不是 $\\angle ADB$。" },
      { choice: "D", why: "把 $120^\\circ$ 折半後加 $8^\\circ$。", check: "$68^\\circ$ 沒有回到 $\\triangle ABD$。" },
    ],
  },
  "dse-2018-p1-q8": {
    leaves: {
      q8ask: {
        steps: [
          st(1, "標出平行", "先標 $AB // ED$。圖上的 $x$、$y$、$\\theta$ 是原圖的三個角，不必再畫一層弧。", "AB // ED", given, "1M"),
          st(2, "圓內接四邊形", "$ABCD$ 的對角互補，所以 $x+\\theta=180^\\circ$，$x=180^\\circ-\\theta$。", "x=180^{\\circ}-\\theta", "圓內接四邊形對角 / opp. ∠s, cyclic quad.", "1M"),
          st(3, "內錯角與同弓形", "$AB // ED$，而且 $\\angle BED$ 與 $x$ 是同弧圓周角，所以 $\\angle ADE=\\angle BED=x$。", "\\angle ADE=\\angle BED=x", "平行線內錯角 / alt. ∠s, AB // ED", "1M"),
          st(4, "三角形 DEF", "兩個底角都是 $x$，所以 $y=180^\\circ-2x=180^\\circ-2(180^\\circ-\\theta)=2\\theta-180^\\circ$。", ["y=2\\theta-180^{\\circ}", "x=180^{\\circ}-\\theta,\\; y=2\\theta-180^{\\circ}"], "三角形內角和 / ∠ sum of △", "1A"),
        ],
        solutionOps: [
          parallel(1, "A", "B", 0.5),
          parallel(1, "E", "D", 0.5),
        ],
        commonTrap: "把 $y$ 寫成 $180^\\circ-\\theta$，和 $x$ 用了同一個式。",
      },
    },
  },
  "dse-2018-p2-q22": {
    steps: [
      st(1, "標出等腰與已知角", "$BD=DE$。先標 $\\angle BAC=66^\\circ$ 和 $\\angle ABD=30^\\circ$。", "BD=DE,\\ \\angle BAC=66^{\\circ},\\ \\angle ABD=30^{\\circ}", given, "1M"),
      st(2, "設所求角", "設 $\\angle CED=x$。$B,C,E$ 共線，$A,D,E$ 共線，所以對頂角 $\\angle AEB=x$。等腰 $\\triangle BDE$ 的底角 $\\angle DBE=x$。", ["\\angle AEB=x", "\\angle DBE=x"], "等邊對等角 / base ∠s, isos. △", "1M"),
      st(3, "同弓形", "$\\angle CAD$ 與 $\\angle CED$ 是同弧圓周角，所以 $\\angle CAD=x$。", "\\angle CAD=x", "同弧圓周角 / ∠s in the same segment", "1M"),
      st(4, "三角形 ABE", "$(66^\\circ+x)+(30^\\circ+x)+x=180^\\circ$，所以 $x=28^\\circ$，選 B。", ["3x+96^{\\circ}=180^{\\circ}", "x=28^{\\circ}", "\\mathrm{B}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      tick(1, "B", "D", 0.45),
      tick(1, "D", "E", 0.4),
      arc(1, "A", "B", "C", 18),
      arc(1, "B", "A", "D", 16),
      text(1, 211, 165, "66°"),
      text(1, 169, 268, "30°"),
      text(4, 555, 287, "28°"),
    ],
    commonTrap: "把 $66^\\circ$ 減去 $30^\\circ$ 再折半，得到 $18^\\circ$ 附近的 $20^\\circ$。",
    distractors: [
      { choice: "A", why: "把 $66^\\circ$ 與 $30^\\circ$ 的差折半後再減 $2^\\circ$。", check: "$20^\\circ$ 不是三個 $x$ 的方程解。" },
      { choice: "B", why: "正確答案：$\\angle CED=28^\\circ$。", check: "$3x+96^\\circ=180^\\circ$，$x=28^\\circ$。" },
      { choice: "C", why: "把 $66^\\circ$ 折半後加 $3^\\circ$。", check: "$36^\\circ$ 漏了 $\\angle ABD$ 裡那個 $x$。" },
      { choice: "D", why: "把 $66^\\circ$ 減去 $30^\\circ$ 後加 $6^\\circ$。", check: "$42^\\circ$ 把三個 $x$ 只當成一個。" },
    ],
  },
  "dse-2018-p2-q39": {
    steps: [
      st(1, "標出等弦與已知角", "$AB=CD$。先標 $\\angle BAT=24^\\circ$ 和 $\\angle AED=72^\\circ$。", "AB=CD,\\ \\angle BAT=24^{\\circ},\\ \\angle AED=72^{\\circ}", given, "1M"),
      st(2, "連 AC 與 AD", "連 $AC$、$AD$。", "AC,\\ AD", "作輔助線 / construction", "1M"),
      st(3, "弦切角與等弦", "弦切角 $\\angle ACB=\\angle BAT=24^\\circ$。等弦對等弧，$\\angle CAD=24^\\circ$。", ["\\angle ACB=24^{\\circ}", "\\angle CAD=24^{\\circ}"], "交錯弓形的圓周角 / ∠ in alt. segment", "1M"),
      st(4, "設未知角", "設 $\\angle ABC=x$。同弧給出 $\\angle ADE=x$，所以 $\\angle DAE=180^\\circ-72^\\circ-x=108^\\circ-x$，而 $\\angle CAB=x+24^\\circ$。", ["\\angle ADE=x", "\\angle CAB=x+24^{\\circ}"], "同弧圓周角 / ∠s in the same segment", "1M"),
      st(5, "三角形 ABC", "$x+(x+24^\\circ)+24^\\circ=180^\\circ$，所以 $x=66^\\circ$，選 B。", ["2x+48^{\\circ}=180^{\\circ}", "x=66^{\\circ}", "\\mathrm{B}"], "三角形內角和 / ∠ sum of △", "1A"),
    ],
    solutionOps: [
      tick(1, "A", "B", 0.45),
      tick(1, "C", "D", 0.4),
      arc(1, "A", "B", "T", 16),
      arc(1, "E", "A", "D", 18),
      seg(2, "A", "C"),
      seg(2, "A", "D"),
      arc(3, "C", "A", "B", 16),
      arc(3, "A", "C", "D", 16),
      text(1, 340, 330, "24°"),
      text(1, 220, 324, "72°"),
      text(3, 297, 162, "24°"),
      text(3, 297, 318, "24°"),
      text(5, 382, 253, "66°"),
    ],
    commonTrap: "把 $\\angle AED=72^\\circ$ 直接當成 $\\angle ABC$。",
    distractors: [
      { choice: "A", why: "把 $72^\\circ$ 減去 $24^\\circ$ 的一半。", check: "$60^\\circ$ 少了一個 $24^\\circ$；$\\triangle ABC$ 裡兩個底角各帶 $24^\\circ$。" },
      { choice: "B", why: "正確答案：$\\angle ABC=66^\\circ$。", check: "$2x+48^\\circ=180^\\circ$，$x=66^\\circ$。" },
      { choice: "C", why: "停在已知的 $\\angle AED$。", check: "$72^\\circ$ 用來求 $\\angle DAE$，不是所求。" },
      { choice: "D", why: "把 $72^\\circ$ 加 $6^\\circ$。", check: "$78^\\circ$ 不是 $180^\\circ-48^\\circ$ 的一半。" },
    ],
  },
  "dse-2017-p1-q10": {
    leaves: {
      q10a: {
        steps: [
          st(1, "三邊的對應", "$OP=OR$，$S$ 是 $PR$ 的中點所以 $PS=RS$，而且 $OS$ 是公共邊。", "OP=OR,\\ PS=RS,\\ OS=OS", given, "1M"),
          st(2, "SSS", "三邊對應相等，所以 $\\Delta OPS\\cong\\Delta ORS$。", "\\Delta OPS\\cong\\Delta ORS", "SSS", "1A"),
        ],
        solutionOps: [
          tick(1, "O", "P", 0.4),
          tick(1, "O", "R", 0.4),
          tick(2, "P", "S", 0.45),
          tick(2, "R", "S", 0.45),
        ],
        commonTrap: "只寫兩邊相等就當全等，漏了公共邊 $OS$。",
      },
      q10b: {
        steps: [
          st(1, "圓周角與圓心角", "$\\angle PRQ=10^\\circ$ 是弧 $PQ$ 的圓周角，所以圓心角 $\\angle POQ=2\\times 10^\\circ=20^\\circ$。", "\\angle POQ=2\\angle PRQ=20^{\\circ}", "圓心角兩倍於圓周角 / ∠ at centre twice ∠ at ⊙ce", "1M"),
          st(2, "用 (a) 的全等", "$O,S,Q$ 共線。由 (a)，$\\angle POS=\\angle ROS$，所以 $\\angle QOR=\\angle POQ=20^\\circ$。", "\\angle POQ=\\angle QOR=20^{\\circ}", "全等三角形的對應角 / corr. ∠s, $\\cong$ △s", "1M"),
          st(3, "合成圓心角", "$\\angle POR=20^\\circ+20^\\circ=40^\\circ$。", "\\angle POR=40^{\\circ}", "直線上的鄰角 / adj. ∠s on st. line", "1A"),
          st(4, "扇形面積", "半徑是 $6\\,\\mathrm{cm}$，扇形 $OPQR$ 的面積是 $\\dfrac{40}{360}\\pi\\times 6^2=4\\pi\\,\\mathrm{cm}^{2}$。", "4\\pi\\,\\mathrm{cm}^{2}", "扇形面積 / area of a sector", "1A"),
        ],
        solutionOps: [
          arc(1, "R", "P", "Q", 16),
          arc(2, "O", "P", "Q", 18),
          arc(2, "O", "Q", "R", 18),
          text(1, 416, 265, "10°"),
          text(2, 177, 263, "20°"),
          text(2, 203, 305, "20°"),
        ],
        commonTrap: "把 $\\angle POQ$ 也寫成 $10^\\circ$，扇形就變成 $2\\pi$。",
      },
    },
  },
  "dse-2017-p2-q21": {
    steps: [
      st(1, "標出等腰與已知角", "$BC=CD$，先標 $\\angle ABC=110^\\circ$。", "BC=CD,\\ \\angle ABC=110^{\\circ}", given, "1M"),
      st(2, "連 BD", "$AD$ 是直徑，所以 $\\angle ABD=90^\\circ$，而 $\\angle DBC=110^\\circ-90^\\circ=20^\\circ$。", ["\\angle ABD=90^{\\circ}", "\\angle DBC=20^{\\circ}"], "半圓上的圓周角 / ∠ in semi-circle", "1M"),
      st(3, "等腰三角形 BCD", "$\\angle CDB=20^\\circ$，所以 $\\angle BCD=180^\\circ-20^\\circ-20^\\circ=140^\\circ$。", "\\angle BCD=140^{\\circ}", "等邊對等角 / base ∠s, isos. △", "1M"),
      st(4, "圓內接四邊形", "對角互補，$\\angle BED=180^\\circ-140^\\circ=40^\\circ$，選 C。", ["\\angle BED=40^{\\circ}", "\\mathrm{C}"], "圓內接四邊形對角 / opp. ∠s, cyclic quad.", "1A"),
    ],
    solutionOps: [
      tick(1, "B", "C", 0.45),
      tick(1, "C", "D", 0.45),
      seg(2, "B", "D"),
      right(2, "B", "A", "D", 14),
      arc(2, "B", "C", "D", 16),
      text(1, 268, 174, "110°"),
      text(2, 296, 145, "20°"),
      text(4, 373, 292, "40°"),
    ],
    commonTrap: "把 $110^\\circ$ 減去 $90^\\circ$ 得到的 $20^\\circ$ 直接當成 $\\angle BED$。",
    distractors: [
      { choice: "A", why: "停在等腰的底角。", check: "$20^\\circ$ 是 $\\angle DBC$，對角還要補成 $40^\\circ$。" },
      { choice: "B", why: "把 $110^\\circ$ 折半後再減 $20^\\circ$。", check: "$35^\\circ$ 不是 $180^\\circ-140^\\circ$。" },
      { choice: "C", why: "正確答案：$\\angle BED=40^\\circ$。", check: "$180^\\circ-140^\\circ=40^\\circ$。" },
      { choice: "D", why: "把 $110^\\circ$ 折半。", check: "$55^\\circ$ 沒有用直徑上的直角。" },
    ],
  },
  "dse-2017-p2-q40": {
    steps: [
      st(1, "標出已知角", "先標 $\\angle BAD=68^\\circ$ 和 $\\angle BCO=26^\\circ$。", "\\angle BAD=68^{\\circ},\\ \\angle BCO=26^{\\circ}", given, "1M"),
      st(2, "連 OB", "$OA$ 垂直切線 $DE$，所以 $\\angle OAB=90^\\circ-68^\\circ=22^\\circ$。", "\\angle OAB=22^{\\circ}", "切線垂直半徑 / tangent $\\perp$ radius", "1M"),
      st(3, "兩個等腰", "$OA=OB$，所以 $\\angle OBA=22^\\circ$。$OB=OC$，所以 $\\angle OBC=\\angle BCO=26^\\circ$。$\\angle ABC=22^\\circ+26^\\circ=48^\\circ$，選 B。", ["\\angle OBA=22^{\\circ}", "\\angle OBC=26^{\\circ}", "\\angle ABC=48^{\\circ}", "\\mathrm{B}"], "等邊對等角 / base ∠s, isos. △", "1A"),
    ],
    solutionOps: [
      arc(1, "A", "B", "D", 18),
      arc(1, "C", "B", "O", 16),
      seg(2, "O", "B"),
      right(2, "A", "O", "D", 14),
      text(1, 292, 303, "68°"),
      text(1, 361, 198, "26°"),
      text(3, 282, 174, "48°"),
    ],
    commonTrap: "把 $68^\\circ$ 減去 $26^\\circ$ 得 $42^\\circ$，漏了半徑的等腰。",
    distractors: [
      { choice: "A", why: "把 $68^\\circ$ 減去 $26^\\circ$。", check: "$42^\\circ$ 不是 $22^\\circ+26^\\circ$。" },
      { choice: "B", why: "正確答案：$\\angle ABC=48^\\circ$。", check: "$\\angle OBA+\\angle OBC=22^\\circ+26^\\circ=48^\\circ$。" },
      { choice: "C", why: "把 $90^\\circ$ 減去 $68^\\circ$ 後再加 $32^\\circ$。", check: "$54^\\circ$ 把 $\\angle OBC$ 加大了；$\\angle BCO$ 是 $26^\\circ$。" },
      { choice: "D", why: "把 $90^\\circ$ 減去 $26^\\circ$。", check: "$64^\\circ$ 是另一個餘角，不是兩個底角之和。" },
    ],
  },
};
