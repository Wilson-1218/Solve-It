import fs from "node:fs";
import path from "node:path";
import { prerenderPair } from "./bank-figures.mjs";

throw new Error("Phase 2 removed the 40 twin practices. Do not regenerate them.");

const root = path.resolve(import.meta.dirname, "..");
const bi = (zh, en) => ({ "zh-HK": zh, en });

function step(tex, zh, en, mark) {
  return { tex, note: bi(zh, en), mark };
}

function practice(spec) {
  const marks = spec.steps.length;
  return {
    id: spec.id,
    exam: "PRACTICE",
    subject: "MATH-CP",
    year: 0,
    paper: "P1",
    section: spec.section,
    qNo: spec.section === "A" ? 1 : 2,
    type: "conventional",
    marks,
    stem: spec.stem.en,
    stemI18n: spec.stem,
    parts: [],
    choices: [],
    table: null,
    figure: spec.figure || null,
    topics: { primaryTopic: spec.topic, topicIds: [spec.topic] },
    solveIt: {
      methods: spec.methods || [],
      locate: {
        trigger: spec.trigger,
        prompt: spec.prompt,
        hint: spec.hint,
        solutionOps: spec.solutionOps || [],
      },
      calculate: {
        chosen: spec.chosen,
        reason: spec.reason,
        steps: spec.steps,
        result: spec.result,
        trap: spec.trap,
      },
    },
  };
}

function points(rows) {
  return rows.flatMap(([id, x, y]) => [{ op: "addPoint", id, x, y, label: id }]);
}
function segments(pairs) {
  return pairs.map(([a, b]) => ({ op: "addSegment", id: `${a}${b}`, a, b }));
}
function plot(curves, box) {
  return {
    op: "addCoordPlot",
    id: "plot",
    ox: 240,
    oy: 240,
    unitPx: 32,
    xmin: box[0],
    xmax: box[1],
    ymin: box[2],
    ymax: box[3],
    curves,
  };
}
const locateText = (text) => [{ op: "addText", id: "loc", x: 28, y: 28, text, role: "solution" }];

const practices = [
  practice({
    id: "practice-cp-01-a",
    topic: "cp-01",
    section: "A",
    stem: bi("用因式分解解 $2x^{2}-7x+3=0$。", "Solve $2x^{2}-7x+3=0$ by factorisation."),
    trigger: bi("二次三項式 → 拆成兩個一次因式", "Quadratic trinomial → split it into two linear factors"),
    prompt: bi("兩數相乘是 $2\\times 3=6$，相加是 $-7$。", "Look for two numbers whose product is $2\\times 3=6$ and whose sum is $-7$."),
    hint: bi("先寫 $(2x-1)(x-3)$，再分別令每個因式為 0。", "Write $(2x-1)(x-3)$ first, then set each factor equal to 0."),
    chosen: bi("交叉相乘。", "Cross-multiplication."),
    reason: bi("首項係數是 2，常數項是 3，可以整數分解。", "The leading coefficient is 2 and the constant is 3, so it factors over the integers."),
    steps: [
      step("(2x-1)(x-3)=0", "拆因式。", "Factorise.", "1M"),
      step("2x-1=0\\ \\text{or}\\ x-3=0", "每個因式為 0。", "Each factor is 0.", "1M"),
      step("x=\\dfrac12\\ \\text{or}\\ x=3", "解出兩個根。", "Both roots.", "1A"),
    ],
    result: bi("$x=\\dfrac{1}{2}$ 或 $x=3$。", "$x=\\dfrac{1}{2}$ or $x=3$."),
    trap: bi("把 $2x-1=0$ 寫成 $x=1$，或者只寫一個根。兩個根都要寫，第一個是 $\\dfrac12$。", "Writing $x=1$ from $2x-1=0$, or giving only one root. Both roots are required, and the first is $\\dfrac12$."),
  }),
  practice({
    id: "practice-cp-01-b",
    topic: "cp-01",
    section: "B",
    stem: bi("方程 $3x^{2}+kx+12=0$ 有等根。求 $k$ 的可能值，並說明根的性質。", "The equation $3x^{2}+kx+12=0$ has equal roots. Find the possible values of $k$, and state the nature of the roots."),
    trigger: bi("等根 → 判別式等於 0", "Equal roots → the discriminant is 0"),
    prompt: bi("$\\Delta=k^{2}-4(3)(12)$。等根就是 $\\Delta=0$。", "$\\Delta=k^{2}-4(3)(12)$. Equal roots means $\\Delta=0$."),
    hint: bi("$k^{2}=144$ 有正負兩個解，不要只寫正的。", "$k^{2}=144$ has two solutions. Do not keep only the positive one."),
    chosen: bi("$\\Delta=b^{2}-4ac$。", "$\\Delta=b^{2}-4ac$."),
    reason: bi("題目直接問等根，不必先用公式解 $x$。", "The question asks about equal roots, so solve $\\Delta=0$ before finding $x$."),
    steps: [
      step("\\Delta=k^{2}-144", "寫出判別式。", "Write the discriminant.", "1M"),
      step("k^{2}-144=0", "等根，所以 $\\Delta=0$。", "Equal roots, so $\\Delta=0$.", "1M"),
      step("k=\\pm 12", "兩個可能值。", "Both possible values.", "1A"),
      step("\\Delta=0", "兩個值都給出等根（重根）。", "Either value gives a repeated root.", "1A"),
    ],
    result: bi("$k=12$ 或 $k=-12$，兩種情況都是等根。", "$k=12$ or $k=-12$. In both cases the roots are equal."),
    trap: bi("只寫 $k=12$。$k^{2}=144$ 還有 $k=-12$，漏了負值就失 [1A]。", "Only $k=12$ is given. $k^{2}=144$ also allows $k=-12$, and the missing value costs the answer mark."),
  }),
  practice({
    id: "practice-cp-02-a",
    topic: "cp-02",
    section: "A",
    stem: bi("把 $f(x)=x^{2}-6x+5$ 寫成 $a(x-h)^{2}+k$，並寫出圖像頂點。", "Write $f(x)=x^{2}-6x+5$ in the form $a(x-h)^{2}+k$, and state the vertex of the graph."),
    trigger: bi("二次函數 → 配方找頂點", "Quadratic → complete the square for the vertex"),
    prompt: bi("一次項係數 $-6$，一半是 $-3$，平方是 $9$。", "Half of the linear coefficient $-6$ is $-3$, and its square is $9$."),
    hint: bi("配進平方後要減回 $9$，頂點是 $(h,k)$ 而不是 $(h,-k)$。", "After adding the square you must subtract it again. The vertex is $(h,k)$, not $(h,-k)$."),
    chosen: bi("配方法。", "Completing the square."),
    reason: bi("頂點的坐標就在 $a(x-h)^{2}+k$ 裡。", "The vertex coordinates are the $h$ and $k$ in $a(x-h)^{2}+k$."),
    steps: [
      step("x^{2}-6x+9-9+5", "加上再減去 $3^{2}$。", "Add and subtract $3^{2}$.", "1M"),
      step("(x-3)^{2}-4", "寫成頂点式。", "Vertex form.", "1A"),
      step("(3,-4)", "頂點。", "The vertex.", "1A"),
    ],
    result: bi("$f(x)=(x-3)^{2}-4$，頂點是 $(3,-4)$。", "$f(x)=(x-3)^{2}-4$, and the vertex is $(3,-4)$."),
    trap: bi("把頂點寫成 $(3,4)$ 或 $(-3,-4)$。括號裡是 $x-3$，所以橫坐標是 $+3$，縱坐標是常數項 $-4$。", "The vertex is written $(3,4)$ or $(-3,-4)$. The bracket is $x-3$, so the $x$-coordinate is $+3$ and the $y$-coordinate is the constant $-4$."),
    figure: { ops: [plot([{ type: "quad", params: { a: 1, b: -6, c: 5 } }], [-1, 7, -6, 8])] },
    solutionOps: locateText("vertex (3,-4)"),
    methods: ["quadratic-graph"],
  }),
  practice({
    id: "practice-cp-02-b",
    topic: "cp-02",
    section: "B",
    stem: bi("$y=2(x-1)^{2}+3$。(a) 求 $y$ 截距。(b) 求函數的最小值，並寫出此時的 $x$。", "$y=2(x-1)^{2}+3$. (a) Find the $y$-intercept. (b) Find the minimum value of the function and the value of $x$ at which it occurs."),
    trigger: bi("頂点式 → 最小值在括號為 0 時", "Vertex form → the minimum is when the bracket is 0"),
    prompt: bi("平方項的係數是正的，所以圖像有最低點。$y$ 截距是 $x=0$。", "The coefficient of the square is positive, so the graph has a lowest point. The $y$-intercept is where $x=0$."),
    hint: bi("最小值是 $3$，不是 $2$ 或 $5$。$5$ 是截距。", "The minimum is $3$, not $2$ or $5$. $5$ is the intercept."),
    chosen: bi("$y=a(x-h)^{2}+k$。", "$y=a(x-h)^{2}+k$."),
    reason: bi("$a>0$ 時，$k$ 就是最小值。", "When $a>0$, $k$ is the minimum value."),
    steps: [
      step("y=2(0-1)^{2}+3=5", "(a) 代入 $x=0$。", "(a) Substitute $x=0$.", "1M"),
      step("y=5", "$y$ 截距。", "The $y$-intercept.", "1A"),
      step("x-1=0", "(b) 平方為 0。", "(b) The square is 0.", "1M"),
      step("x=1,\\ y=3", "最小值。", "The minimum.", "1A"),
    ],
    result: bi("(a) $y$ 截距是 $5$。(b) 當 $x=1$ 時最小值是 $3$。", "(a) The $y$-intercept is $5$. (b) The minimum value is $3$ when $x=1$."),
    trap: bi("把 $y$ 截距 $5$ 當成最小值。最小值要等括號 $x-1$ 為 0，才是 $3$。", "The $y$-intercept $5$ is taken as the minimum. The minimum occurs when the bracket $x-1$ is 0, and that value is $3$."),
    figure: { ops: [plot([{ type: "quad", params: { a: 2, b: -4, c: 5 } }], [-1, 4, -1, 12])] },
    solutionOps: locateText("min (1,3)"),
    methods: ["quadratic-graph"],
  }),
  practice({
    id: "practice-cp-03-a",
    topic: "cp-03",
    section: "A",
    stem: bi("求 $\\log_{2} 32+\\log_{2}\\dfrac{1}{4}$ 的值。", "Find the value of $\\log_{2} 32+\\log_{2}\\dfrac{1}{4}$."),
    trigger: bi("對數 → 先寫成 2 的冪", "Logarithm → write each number as a power of 2"),
    prompt: bi("$32=2^{5}$，$\\dfrac14=2^{-2}$。", "$32=2^{5}$ and $\\dfrac14=2^{-2}$."),
    hint: bi("$\\log_{2}\\dfrac14$ 是負數，不是 $\\log_{2} 4$。", "$\\log_{2}\\dfrac14$ is negative. It is not $\\log_{2} 4$."),
    chosen: bi("$\\log_{a} a^{n}=n$。", "$\\log_{a} a^{n}=n$."),
    reason: bi("兩項底數相同，可以各自化成指數再相加。", "The bases match, so each term is an index and the indices add."),
    steps: [
      step("\\log_{2} 32=5", "第一項。", "The first term.", "1M"),
      step("\\log_{2}\\dfrac14=-2", "第二項。", "The second term.", "1M"),
      step("5+(-2)=3", "相加。", "Add them.", "1A"),
    ],
    result: bi("值是 $3$。", "The value is $3$."),
    trap: bi("把 $\\log_{2}\\dfrac14$ 算成 $2$，得到 $7$。倒數對應負指數，這一項是 $-2$。", "$\\log_{2}\\dfrac14$ is taken as $2$, giving $7$. A reciprocal is a negative index, so this term is $-2$."),
  }),
  practice({
    id: "practice-cp-03-b",
    topic: "cp-03",
    section: "B",
    stem: bi("解 $9^{x}=15$，答案以對數表示，並求準確至小數點後兩位的近似值。", "Solve $9^{x}=15$. Give the answer in logarithmic form and its value correct to 2 decimal places."),
    trigger: bi("指數方程 → 兩邊取對數", "Exponential equation → take logarithms of both sides"),
    prompt: bi("$9^{x}=(3^{2})^{x}=3^{2x}$，也可以直接寫 $x=\\log_{9} 15$。", "$9^{x}=(3^{2})^{x}=3^{2x}$. It is also correct to write $x=\\log_{9} 15$."),
    hint: bi("不要寫成 $x=\\dfrac{15}{9}$。指數在肩上，要用對數把它放下來。", "Do not write $x=\\dfrac{15}{9}$. The unknown is an index, so a logarithm brings it down."),
    chosen: bi("$x=\\dfrac{\\ln 15}{\\ln 9}$。", "$x=\\dfrac{\\ln 15}{\\ln 9}$."),
    reason: bi("換底公式把 $\\log_{9} 15$ 写成自然對數之比。", "The change-of-base formula writes $\\log_{9} 15$ as a ratio of natural logarithms."),
    steps: [
      step("x=\\log_{9} 15", "寫成對數。", "Write it as a logarithm.", "1M"),
      step("x=\\dfrac{\\ln 15}{\\ln 9}", "換底。", "Change the base.", "1M"),
      step("x\\approx 1.23", "計算近似值。", "The decimal value.", "1A"),
    ],
    result: bi("$x=\\log_{9} 15=\\dfrac{\\ln 15}{\\ln 9}\\approx 1.23$。", "$x=\\log_{9} 15=\\dfrac{\\ln 15}{\\ln 9}\\approx 1.23$."),
    trap: bi("用 $15\\div 9$ 得到 $1.67$。$9^{x}$ 的 $x$ 要落在對數裡，不是普通除法。", "$15\\div 9$ gives $1.67$. The $x$ in $9^{x}$ has to come down by a logarithm, not by ordinary division."),
  }),
  practice({
    id: "practice-cp-04-a",
    topic: "cp-04",
    section: "A",
    stem: bi("當 $2x^{3}-5x+4$ 除以 $x-2$ 時，求餘數。", "Find the remainder when $2x^{3}-5x+4$ is divided by $x-2$."),
    trigger: bi("除式 $x-2$ → 用餘式定理代入 $2$", "Divisor $x-2$ → substitute $2$ by the remainder theorem"),
    prompt: bi("餘數是 $p(2)$，不必做長除法。", "The remainder is $p(2)$. Long division is unnecessary."),
    hint: bi("代入的是 $+2$，不是 $-2$。$x-2=0$ 時 $x=2$。", "Substitute $+2$, not $-2$. $x-2=0$ gives $x=2$."),
    chosen: bi("餘式定理。", "The remainder theorem."),
    reason: bi("除式是一次式 $x-a$，餘數就是 $p(a)$。", "The divisor is the linear factor $x-a$, so the remainder is $p(a)$."),
    steps: [
      step("p(2)=2(8)-5(2)+4", "代入 $x=2$。", "Substitute $x=2$.", "1M"),
      step("16-10+4=10", "計算。", "Evaluate.", "1A"),
    ],
    result: bi("餘數是 $10$。", "The remainder is $10$."),
    trap: bi("代入 $x=-2$，算出 $2(-8)+10+4=-2$。除式是 $x-2$，應代入 $2$。", "Substituting $x=-2$ gives $2(-8)+10+4=-2$. The divisor is $x-2$, so the substitution is $2$."),
  }),
  practice({
    id: "practice-cp-04-b",
    topic: "cp-04",
    section: "B",
    stem: bi("$x-1$ 和 $x+2$ 都是 $x^{3}+ax^{2}-4x+b$ 的因式。求 $a$ 和 $b$。", "$x-1$ and $x+2$ are factors of $x^{3}+ax^{2}-4x+b$. Find $a$ and $b$."),
    trigger: bi("兩個因式 → 兩個根代入得聯立方程", "Two factors → two roots give a pair of equations"),
    prompt: bi("$p(1)=0$ 而且 $p(-2)=0$。", "$p(1)=0$ and $p(-2)=0$."),
    hint: bi("$x+2$ 對應 $x=-2$，符號不要反。", "$x+2$ corresponds to $x=-2$. Do not reverse the sign."),
    chosen: bi("因式定理。", "The factor theorem."),
    reason: bi("兩個未知數需要兩個獨立條件。", "Two unknowns need two independent conditions."),
    steps: [
      step("1+a-4+b=0", "$p(1)=0$，即 $a+b=3$。", "$p(1)=0$, so $a+b=3$.", "1M"),
      step("-8+4a+8+b=0", "$p(-2)=0$，即 $4a+b=0$。", "$p(-2)=0$, so $4a+b=0$.", "1M"),
      step("3a=-3", "兩式相減。", "Subtract the equations.", "1M"),
      step("a=-1,\\ b=4", "解出。", "Solve.", "1A"),
    ],
    result: bi("$a=-1$，$b=4$。", "$a=-1$ and $b=4$."),
    trap: bi("把 $x+2$ 代入 $x=2$，得到另一組 $a,b$。因式 $x+2=0$ 時 $x=-2$。", "$x=2$ is substituted for the factor $x+2$, which produces a different pair. $x+2=0$ means $x=-2$."),
  }),
  practice({
    id: "practice-cp-05-a",
    topic: "cp-05",
    section: "A",
    stem: bi("解 $x+\\dfrac{1}{x}=3$，其中 $x\\neq 0$。", "Solve $x+\\dfrac{1}{x}=3$, where $x\\neq 0$."),
    trigger: bi("分式裡有 $x$ → 先乘 $x$ 化成二次", "An $x$ in the denominator → multiply through and make a quadratic"),
    prompt: bi("兩邊乘 $x$ 後是 $x^{2}-3x+1=0$。", "Multiplying through by $x$ gives $x^{2}-3x+1=0$."),
    hint: bi("乘之前要寫 $x\\neq 0$。$x=0$ 使原式無意義。", "State $x\\neq 0$ before multiplying. $x=0$ makes the original equation undefined."),
    chosen: bi("二次方程公式。", "The quadratic formula."),
    reason: bi("$x^{2}-3x+1$ 不能整數分解。", "$x^{2}-3x+1$ does not factor over the integers."),
    steps: [
      step("x^{2}+1=3x", "兩邊乘 $x$。", "Multiply through by $x$.", "1M"),
      step("x^{2}-3x+1=0", "整理。", "Rearrange.", "1M"),
      step("x=\\dfrac{3\\pm\\sqrt{5}}{2}", "公式。", "The formula.", "1A"),
    ],
    result: bi("$x=\\dfrac{3+\\sqrt{5}}{2}$ 或 $x=\\dfrac{3-\\sqrt{5}}{2}$。", "$x=\\dfrac{3+\\sqrt{5}}{2}$ or $x=\\dfrac{3-\\sqrt{5}}{2}$."),
    trap: bi("只把分母移項，寫成 $x=3-\\dfrac{1}{x}$ 就停下來。要乘清分母，得到二次方程的兩個根。", "The working stops at $x=3-\\dfrac{1}{x}$. Clear the denominator and give both roots of the quadratic."),
  }),
  practice({
    id: "practice-cp-05-b",
    topic: "cp-05",
    section: "B",
    stem: bi("解聯立方程 $y=2x+1$ 和 $x^{2}+y^{2}=10$。", "Solve the simultaneous equations $y=2x+1$ and $x^{2}+y^{2}=10$."),
    trigger: bi("一次和二次 → 把直線代入圓", "One linear and one quadratic → substitute the line into the circle"),
    prompt: bi("用 $2x+1$ 代替 $y$，得到只含 $x$ 的二次方程。", "Replace $y$ by $2x+1$ and obtain a quadratic in $x$ only."),
    hint: bi("每個 $x$ 都要代回直線求 $y$。不要只交一個交點。", "Substitute each $x$ back into the line. Do not stop at one intersection."),
    chosen: bi("代入法。", "Substitution."),
    reason: bi("直線已經把 $y$ 寫成 $x$ 的式子。", "The line already expresses $y$ in terms of $x$."),
    steps: [
      step("x^{2}+(2x+1)^{2}=10", "代入。", "Substitute.", "1M"),
      step("5x^{2}+4x-9=0", "展開並整理。", "Expand and collect terms.", "1A"),
      step("(5x+9)(x-1)=0", "因式。", "Factorise.", "1M"),
      step("(1,3),\\ \\left(-\\dfrac95,-\\dfrac{13}{5}\\right)", "兩個交點。", "Both points.", "1A"),
    ],
    result: bi("解是 $(1,3)$ 和 $\\left(-\\dfrac{9}{5},-\\dfrac{13}{5}\\right)$。", "The solutions are $(1,3)$ and $\\left(-\\dfrac{9}{5},-\\dfrac{13}{5}\\right)$."),
    trap: bi("解出 $x=1$ 和 $x=-\\dfrac95$ 後沒有代回 $y$。聯立方程的解是坐標，不是單獨的 $x$。", "The $x$ values are found and $y$ is never substituted back. A solution of the simultaneous equations is a coordinate pair, not an $x$ value alone."),
  }),
  practice({
    id: "practice-cp-06-a",
    topic: "cp-06",
    section: "A",
    stem: bi("$y$ 正變於 $x^{2}$。當 $x=3$ 時 $y=18$。求 $x=5$ 時 $y$ 的值。", "$y$ varies directly as $x^{2}$. When $x=3$, $y=18$. Find $y$ when $x=5$."),
    trigger: bi("正變於平方 → 先寫 $y=kx^{2}$", "Varies as the square → write $y=kx^{2}$ first"),
    prompt: bi("用已知一對求 $k$，再代入新的 $x$。", "Use the known pair to find $k$, then substitute the new $x$."),
    hint: bi("是 $x^{2}$，不是 $x$。$3$ 要先平方。", "The variation is with $x^{2}$, not $x$. Square $3$ first."),
    chosen: bi("$y=kx^{2}$。", "$y=kx^{2}$."),
    reason: bi("正變的常數 $k$ 由一對對應值決定。", "The constant of direct variation is fixed by one corresponding pair."),
    steps: [
      step("18=k(3)^{2}", "代入已知值。", "Substitute the known pair.", "1M"),
      step("k=2", "求出常數。", "The constant.", "1A"),
      step("y=2(5)^{2}=50", "代入 $x=5$。", "Substitute $x=5$.", "1A"),
    ],
    result: bi("當 $x=5$ 時，$y=50$。", "When $x=5$, $y=50$."),
    trap: bi("寫成 $y=kx$，由 $18=3k$ 得到 $k=6$，再算 $y=30$。題目是正變於 $x^{2}$。", "The relation is written $y=kx$, so $18=3k$ and $y=30$. The question says $y$ varies as $x^{2}$."),
  }),
  practice({
    id: "practice-cp-06-b",
    topic: "cp-06",
    section: "B",
    stem: bi("某費用 $C$ 部分固定、部分反變於人數 $n$，且 $C=20+\\dfrac{k}{n}$。當 $n=4$ 時 $C=30$。求 $n=8$ 時的 $C$。", "A cost $C$ is partly constant and partly varies inversely as the number of people $n$, with $C=20+\\dfrac{k}{n}$. When $n=4$, $C=30$. Find $C$ when $n=8$."),
    trigger: bi("部分變 → 常數項不要拿去求 $k$", "Partial variation → do not fold the constant into $k$"),
    prompt: bi("先從 $30$ 減去固定的 $20$，剩下的才是 $\\dfrac{k}{4}$。", "Subtract the fixed $20$ from $30$ first. The rest is $\\dfrac{k}{4}$."),
    hint: bi("$n$ 加倍時，只有變動部分減半，固定的 $20$ 不變。", "When $n$ doubles, only the varying part is halved. The fixed $20$ stays."),
    chosen: bi("$C=20+\\dfrac{k}{n}$。", "$C=20+\\dfrac{k}{n}$."),
    reason: bi("題目已經把部分變的形式給出。", "The question already gives the partial-variation form."),
    steps: [
      step("30=20+\\dfrac{k}{4}", "代入已知值。", "Substitute the known pair.", "1M"),
      step("k=40", "變動部分是 $10$。", "The varying part is $10$.", "1A"),
      step("C=20+\\dfrac{40}{8}=25", "代入 $n=8$。", "Substitute $n=8$.", "1A"),
    ],
    result: bi("當 $n=8$ 時，$C=25$。", "When $n=8$, $C=25$."),
    trap: bi("把整個 $30$ 當成反變部分，寫 $30=\\dfrac{k}{4}$，得到 $n=8$ 時 $C=15$。固定的 $20$ 要先留下。", "All of $30$ is treated as the inverse part, so $30=\\dfrac{k}{4}$ and $C=15$ when $n=8$. The fixed $20$ has to stay."),
  }),
  practice({
    id: "practice-cp-07-a",
    topic: "cp-07",
    section: "A",
    stem: bi("等差數列的首三項是 $7,11,15$。求第 $12$ 項。", "The first three terms of an arithmetic sequence are $7,11,15$. Find the 12th term."),
    trigger: bi("等差 → 公差，再用 $a+(n-1)d$", "Arithmetic → the common difference, then $a+(n-1)d$"),
    prompt: bi("公差 $d=4$，第 $12$ 項用了 $11$ 次公差。", "The common difference is $4$, and the 12th term has added it $11$ times."),
    hint: bi("是 $11d$，不是 $12d$。項數要減 $1$。", "It is $11d$, not $12d$. Subtract $1$ from the term number."),
    chosen: bi("$T_{n}=a+(n-1)d$。", "$T_{n}=a+(n-1)d$."),
    reason: bi("首項和公差都已能從首三項讀出。", "The first term and the difference can both be read from the first three terms."),
    steps: [
      step("d=4", "公差。", "The common difference.", "1M"),
      step("T_{12}=7+11(4)", "第 12 項。", "The 12th term.", "1M"),
      step("T_{12}=51", "計算。", "Evaluate.", "1A"),
    ],
    result: bi("第 $12$ 項是 $51$。", "The 12th term is $51$."),
    trap: bi("寫成 $7+12\\times 4=55$。從第 1 項到第 12 項只加了 $11$ 次公差。", "$7+12\\times 4=55$ is written. From the 1st term to the 12th there are $11$ steps of the common difference."),
  }),
  practice({
    id: "practice-cp-07-b",
    topic: "cp-07",
    section: "B",
    stem: bi("等比數列首項是 $6$，無限項之和是 $18$。(a) 求公比。(b) 求首四項之和。", "A geometric series has first term $6$ and the sum to infinity is $18$. (a) Find the common ratio. (b) Find the sum of the first four terms."),
    trigger: bi("無限和 → $|r|<1$，先由 $S_{\\infty}$ 求 $r$", "Infinite sum → $|r|<1$, and find $r$ from $S_{\\infty}$ first"),
    prompt: bi("$\\dfrac{6}{1-r}=18$。公比必須介乎 $-1$ 和 $1$ 之間，否則無限和不存在。", "$\\dfrac{6}{1-r}=18$. The common ratio must lie between $-1$ and $1$, or the infinite sum does not exist."),
    hint: bi("求得 $r=\\dfrac23$ 後，(b) 用有限求和公式，不要再用無限和。", "After $r=\\dfrac23$, part (b) uses the finite-sum formula, not the infinite sum again."),
    chosen: bi("$S_{\\infty}=\\dfrac{a}{1-r}$，以及 $S_{n}=\\dfrac{a(1-r^{n})}{1-r}$。", "$S_{\\infty}=\\dfrac{a}{1-r}$ and $S_{n}=\\dfrac{a(1-r^{n})}{1-r}$."),
    reason: bi("無限和先鎖定公比，有限和才用得到。", "The infinite sum fixes the ratio, which the finite sum then uses."),
    steps: [
      step("\\dfrac{6}{1-r}=18", "(a) 無限和。", "(a) The infinite sum.", "1M"),
      step("r=\\dfrac23", "公比。", "The common ratio.", "1A"),
      step("S_{4}=\\dfrac{6\\left(1-\\left(\\dfrac23\\right)^{4}\\right)}{1-\\dfrac23}", "(b) 有限和。", "(b) The finite sum.", "1M"),
      step("S_{4}=\\dfrac{130}{9}", "化簡。", "Simplify.", "1A"),
    ],
    result: bi("(a) 公比是 $\\dfrac{2}{3}$。(b) 首四項之和是 $\\dfrac{130}{9}$。", "(a) The common ratio is $\\dfrac{2}{3}$. (b) The sum of the first four terms is $\\dfrac{130}{9}$."),
    trap: bi("由 $6/(1-r)=18$ 解出 $r=\\dfrac43$，但 $|r|>1$ 時無限和不存在。正確公比是 $\\dfrac23$。", "$6/(1-r)=18$ is solved as $r=\\dfrac43$, but an infinite sum does not exist when $|r|>1$. The ratio is $\\dfrac23$."),
  }),
  practice({
    id: "practice-cp-08-a",
    topic: "cp-08",
    section: "A",
    stem: bi("解 $2(x-1)<x+5$ 及 $x\\le 4$，並求滿足該複合不等式的正整數的數目。", "Solve $2(x-1)<x+5$ and $x\\le 4$, and find how many positive integers satisfy the compound inequality."),
    trigger: bi("複合不等式 → 各自解，再取交集", "Compound inequality → solve each part, then take the intersection"),
    prompt: bi("第一式化成 $x<7$。它要和 $x\\le 4$ 同時成立。正整數不包括 $0$。", "The first inequality becomes $x<7$. It must hold together with $x\\le 4$. Positive integers do not include $0$."),
    hint: bi("交集是 $x\\le 4$，不是 $x<7$。$0$ 不是正整數。", "The intersection is $x\\le 4$, not $x<7$. $0$ is not a positive integer."),
    chosen: bi("數線上的交集。", "The intersection on the number line."),
    reason: bi("「及」表示兩個條件都要成立。", "“And” means both conditions hold."),
    steps: [
      step("2x-2<x+5", "展開。", "Expand.", "1M"),
      step("x<7", "第一式。", "The first inequality.", "1A"),
      step("x\\le 4", "和 $x\\le 4$ 的交集。", "The intersection with $x\\le 4$.", "1M"),
      step("1,2,3,4", "四個正整數。", "Four positive integers.", "1A"),
    ],
    result: bi("解是 $x\\le 4$，正整數有 $4$ 個。", "The solution is $x\\le 4$, and there are $4$ positive integers."),
    trap: bi("把 $0$ 算成正整數，答 5 個；或者只寫 $x<7$，忘了和 $x\\le 4$ 取交集。", "Counting $0$ as a positive integer gives 5. Writing only $x<7$ forgets the intersection with $x\\le 4$."),
    figure: { ops: [plot([{ type: "line", params: { m: 0, c: 0 } }], [-1, 8, -2, 3])] },
    solutionOps: locateText("x<=4"),
    methods: ["inequality"],
  }),
  practice({
    id: "practice-cp-08-b",
    topic: "cp-08",
    section: "B",
    stem: bi("求 $P=3x+y$ 在 $x\\ge 0$、$y\\ge 0$、$x+y\\le 6$ 和 $x\\le 4$ 下的最大值，並寫出對應的 $(x,y)$。", "Find the greatest value of $P=3x+y$ subject to $x\\ge 0$, $y\\ge 0$, $x+y\\le 6$ and $x\\le 4$, and state the corresponding $(x,y)$."),
    trigger: bi("線性規畫 → 頂點代入目標函數", "Linear programming → test the objective at the vertices"),
    prompt: bi("可行區域的頂點是 $(0,0)$、$(4,0)$、$(4,2)$ 和 $(0,6)$。", "The vertices of the feasible region are $(0,0)$, $(4,0)$, $(4,2)$ and $(0,6)$."),
    hint: bi("最大值在頂點，不在區域裡面隨便一點。$x=4,y=2$ 同時滿足 $x+y\\le 6$。", "The maximum is at a vertex, not at an interior point. $x=4,y=2$ still satisfies $x+y\\le 6$."),
    chosen: bi("頂點法。", "Testing the vertices."),
    reason: bi("線性目標函數的最大、最小值在可行區域的頂點取到。", "A linear objective attains its maximum and minimum at a vertex of the feasible region."),
    steps: [
      step("(0,0),(4,0),(4,2),(0,6)", "列出頂點。", "List the vertices.", "1M"),
      step("P=0,12,14,6", "逐點計算 $3x+y$。", "Evaluate $3x+y$ at each.", "1M"),
      step("P=14\\ \\text{at}\\ (4,2)", "取最大。", "The greatest value.", "1A"),
    ],
    result: bi("最大值是 $14$，在 $(4,2)$。", "The greatest value is $14$, at $(4,2)$."),
    trap: bi("在 $(4,0)$ 停下來，得到 $P=12$。$x=4$ 時 $y$ 仍可取 $2$，那裡 $P=14$ 更大。", "Stopping at $(4,0)$ gives $P=12$. When $x=4$, $y$ may still be $2$, and $P=14$ is larger there."),
    figure: {
      ops: [plot([
        { type: "vline", params: { x: 4 } },
        { type: "line", params: { m: -1, c: 6 } },
      ], [-1, 7, -1, 8])],
    },
    solutionOps: locateText("(4,2)"),
    methods: ["linear-programming"],
  }),
  practice({
    id: "practice-cp-09-a",
    topic: "cp-09",
    section: "A",
    stem: bi("$y=f(x)$ 的頂點是 $(3,-1)$。求 $y=f(x-2)+4$ 的頂點。", "The graph of $y=f(x)$ has vertex $(3,-1)$. Find the vertex of $y=f(x-2)+4$."),
    trigger: bi("括號裡 $x-2$ → 向右移", "$x-2$ inside the bracket → a shift to the right"),
    prompt: bi("括號裡用 $x-2$ 代替 $x$，圖像向右移 $2$；外面 $+4$ 向上移 $4$。", "Replacing $x$ by $x-2$ shifts the graph right by $2$. The outside $+4$ shifts it up by $4$."),
    hint: bi("方向跟括號裡的符號相反：$x-2$ 是向右，不是向左。", "The direction is opposite to the sign in the bracket: $x-2$ moves right, not left."),
    chosen: bi("圖像平移。", "A translation of the graph."),
    reason: bi("頂點跟着整幅圖像移動，形狀不變。", "The vertex moves with the whole graph. The shape is unchanged."),
    steps: [
      step("(3+2,\\ -1)", "向右 $2$。", "Right by $2$.", "1M"),
      step("(5,\\ -1+4)", "向上 $4$。", "Up by $4$.", "1M"),
      step("(5,3)", "新頂點。", "The new vertex.", "1A"),
    ],
    result: bi("頂點是 $(5,3)$。", "The vertex is $(5,3)$."),
    trap: bi("把 $x-2$ 理解成向左移，寫成 $(1,3)$。括號內是 $x$ 減 $2$，圖像向右。", "$x-2$ is read as a shift left, giving $(1,3)$. Subtracting $2$ inside the bracket moves the graph right."),
    figure: { ops: [plot([{ type: "quad", params: { a: 1, b: -6, c: 8 } }], [-1, 8, -3, 8])] },
    solutionOps: locateText("(5,3)"),
    methods: ["graph-transform"],
  }),
  practice({
    id: "practice-cp-09-b",
    topic: "cp-09",
    section: "B",
    stem: bi("用代數方法求 $y=x^{2}-4$ 和 $y=2x$ 的交點。", "Find the points of intersection of $y=x^{2}-4$ and $y=2x$ algebraically."),
    trigger: bi("兩圖像相交 → 令兩式相等", "Two graphs meet → set the expressions equal"),
    prompt: bi("$x^{2}-4=2x$，整理成 $x^{2}-2x-4=0$。", "$x^{2}-4=2x$, which rearranges to $x^{2}-2x-4=0$."),
    hint: bi("交點有兩個。求出 $x$ 後要代回其中一條方程求 $y$。", "There are two intersections. After finding $x$, substitute back for $y$."),
    chosen: bi("二次方程公式。", "The quadratic formula."),
    reason: bi("$x^{2}-2x-4$ 的判別式是 $20$，不能整數分解。", "The discriminant of $x^{2}-2x-4$ is $20$, so it does not factor over the integers."),
    steps: [
      step("x^{2}-2x-4=0", "令兩式相等。", "Set the expressions equal.", "1M"),
      step("x=1\\pm\\sqrt{5}", "公式。", "The formula.", "1A"),
      step("y=2(1\\pm\\sqrt{5})", "代回直線。", "Substitute into the line.", "1M"),
      step("\\left(1\\pm\\sqrt{5},\\ 2\\pm 2\\sqrt{5}\\right)", "兩個交點。", "Both points.", "1A"),
    ],
    result: bi("交點是 $\\left(1+\\sqrt{5},\\ 2+2\\sqrt{5}\\right)$ 和 $\\left(1-\\sqrt{5},\\ 2-2\\sqrt{5}\\right)$。", "The points are $\\left(1+\\sqrt{5},\\ 2+2\\sqrt{5}\\right)$ and $\\left(1-\\sqrt{5},\\ 2-2\\sqrt{5}\\right)$."),
    trap: bi("只寫 $x=1\\pm\\sqrt{5}$，沒有 $y$。交點是一對坐標，代回 $y=2x$ 才完整。", "Only $x=1\\pm\\sqrt{5}$ is given, with no $y$. An intersection is a coordinate pair, completed by substituting into $y=2x$."),
    figure: {
      ops: [plot([
        { type: "quad", params: { a: 1, b: 0, c: -4 } },
        { type: "line", params: { m: 2, c: 0 } },
      ], [-3, 5, -6, 8])],
    },
    solutionOps: locateText("two intersections"),
    methods: ["graph-intersection"],
  }),
  practice({
    id: "practice-cp-10-a",
    topic: "cp-10",
    section: "A",
    stem: bi("求通過 $(1,4)$ 和 $(5,2)$ 的直線方程，寫成 $ax+by+c=0$ 而 $a>0$。", "Find the equation of the line through $(1,4)$ and $(5,2)$, in the form $ax+by+c=0$ with $a>0$."),
    trigger: bi("兩點 → 先算斜率", "Two points → find the slope first"),
    prompt: bi("斜率 $=\\dfrac{2-4}{5-1}=-\\dfrac12$。", "The slope is $\\dfrac{2-4}{5-1}=-\\dfrac12$."),
    hint: bi("縱向變化是 $2-4=-2$，不要寫成 $4-2$ 卻保持分母 $5-1$。", "The change in $y$ is $2-4=-2$. Do not use $4-2$ while keeping the denominator $5-1$."),
    chosen: bi("點斜式。", "Point-slope form."),
    reason: bi("已有斜率和其中一點。", "The slope and one point are both known."),
    steps: [
      step("m=\\dfrac{2-4}{5-1}=-\\dfrac12", "斜率。", "The slope.", "1M"),
      step("y-4=-\\dfrac12(x-1)", "點斜式。", "Point-slope form.", "1M"),
      step("x+2y-9=0", "整理，且 $x$ 的係數為正。", "Rearrange with a positive coefficient of $x$.", "1A"),
    ],
    result: bi("方程是 $x+2y-9=0$。", "The equation is $x+2y-9=0$."),
    trap: bi("斜率算成 $\\dfrac12$，最後寫成 $x-2y+7=0$。$y$ 由 $4$ 降到 $2$，斜率是負的。", "The slope is taken as $\\dfrac12$, which ends at $x-2y+7=0$. $y$ falls from $4$ to $2$, so the slope is negative."),
    figure: {
      ops: [
        plot([{ type: "line", params: { m: -0.5, c: 4.5 } }], [-1, 7, -1, 6]),
      ],
    },
    solutionOps: locateText("m=-1/2"),
    methods: ["straight-line"],
  }),
  practice({
    id: "practice-cp-10-b",
    topic: "cp-10",
    section: "B",
    stem: bi("直線 $L$ 通過 $(2,-1)$，並且垂直於 $3x-y+2=0$。求 $L$ 的方程。", "The line $L$ passes through $(2,-1)$ and is perpendicular to $3x-y+2=0$. Find the equation of $L$."),
    trigger: bi("垂直 → 斜率乘積是 $-1$", "Perpendicular → the slopes multiply to $-1$"),
    prompt: bi("已知直線的斜率是 $3$，所以 $L$ 的斜率是 $-\\dfrac13$。", "The given line has slope $3$, so $L$ has slope $-\\dfrac13$."),
    hint: bi("垂直不是斜率相同，也不是斜率變成負的 $3$。要取負倒數。", "Perpendicular does not mean the same slope, or simply $-3$. Take the negative reciprocal."),
    chosen: bi("點斜式。", "Point-slope form."),
    reason: bi("垂直給出斜率，題目再給一點。", "Perpendicular lines give the slope, and the question gives a point."),
    steps: [
      step("m_{1}=3", "把已知直線寫成 $y=3x+2$。", "Write the given line as $y=3x+2$.", "1M"),
      step("m_{2}=-\\dfrac13", "負倒數。", "The negative reciprocal.", "1M"),
      step("y+1=-\\dfrac13(x-2)", "經過 $(2,-1)$。", "Through $(2,-1)$.", "1M"),
      step("x+3y+1=0", "整理。", "Rearrange.", "1A"),
    ],
    result: bi("$L$ 的方程是 $x+3y+1=0$。", "The equation of $L$ is $x+3y+1=0$."),
    trap: bi("用平行的斜率 $3$，寫出 $y+1=3(x-2)$。題目要垂直，斜率是 $-\\dfrac13$。", "The parallel slope $3$ is used, giving $y+1=3(x-2)$. The question asks for a perpendicular, whose slope is $-\\dfrac13$."),
    figure: {
      ops: [plot([
        { type: "line", params: { m: 3, c: 2 } },
        { type: "line", params: { m: -1 / 3, c: -1 / 3 } },
      ], [-2, 4, -3, 6])],
    },
    solutionOps: locateText("m=-1/3"),
    methods: ["straight-line"],
  }),
];

const more = [];

function triFigure(extra = []) {
  const base = [
    ...points([["A", 48, 210], ["B", 280, 210], ["C", 130, 36]]),
    ...segments([["A", "B"], ["B", "C"], ["C", "A"]]),
    ...extra,
  ];
  return base;
}

more.push(
  practice({
    id: "practice-cp-11-a",
    topic: "cp-11",
    section: "A",
    stem: bi("圓心為 $O$。圓心角 $\\angle AOB=120^{\\circ}$，點 $C$ 在同弧 $AB$ 的圓周上。求 $\\angle ACB$。", "$O$ is the centre. The angle at the centre $\\angle AOB=120^{\\circ}$, and $C$ lies on the circumference on the same arc $AB$. Find $\\angle ACB$."),
    trigger: bi("同弧上的圓心角和圓周角 → 圓周角是一半", "Centre and circumference on the same arc → the circumference angle is half"),
    prompt: bi("$\\angle AOB$ 是圓心角，$\\angle ACB$ 是同一段弧上的圓周角。", "$\\angle AOB$ is at the centre and $\\angle ACB$ is at the circumference on the same arc."),
    hint: bi("是一半，不是兩倍。$120^{\\circ}$ 的一半是 $60^{\\circ}$。", "It is half, not double. Half of $120^{\\circ}$ is $60^{\\circ}$."),
    chosen: bi("圓心角是圓周角的兩倍。", "The angle at the centre is twice the angle at the circumference."),
    reason: bi("兩角對着同一段弧 $AB$。", "Both angles stand on the same arc $AB$."),
    steps: [
      step("\\angle ACB=\\dfrac12\\angle AOB", "同弧。", "The same arc.", "1M"),
      step("\\angle ACB=60^{\\circ}", "計算。", "Evaluate.", "1A"),
    ],
    result: bi("$\\angle ACB=60^{\\circ}$。", "$\\angle ACB=60^{\\circ}$."),
    trap: bi("把圓周角寫成 $240^{\\circ}$，或者用同弓形的另一段弧。同弧上的圓周角是圓心角的一半。", "The circumference angle is written $240^{\\circ}$, or the other arc is used. On the same arc it is half the angle at the centre."),
    figure: {
      ops: [
        ...points([["O", 160, 150], ["A", 160, 40], ["B", 266, 205], ["C", 40, 190]]),
        { op: "addCircle", id: "cir", centerId: "O", throughId: "A" },
        ...segments([["O", "A"], ["O", "B"], ["C", "A"], ["C", "B"]]),
      ],
    },
    solutionOps: locateText("half of 120"),
    methods: ["circle-angle"],
  }),
  practice({
    id: "practice-cp-11-b",
    topic: "cp-11",
    section: "B",
    stem: bi("直線切圓於 $A$，弦 $AB$ 與切線的夾角是 $42^{\\circ}$。點 $C$ 在切線另一側的圓周上。求 $\\angle ACB$。", "A tangent touches the circle at $A$, and the angle between the tangent and the chord $AB$ is $42^{\\circ}$. $C$ is on the circumference on the other side of the chord. Find $\\angle ACB$."),
    trigger: bi("切線和 Chord → 交錯弓形", "Tangent and chord → the alternate segment"),
    prompt: bi("切線與弦的夾角等於弦另一側弓形內的圓周角。", "The angle between the tangent and the chord equals the circumference angle in the alternate segment."),
    hint: bi("不要用 $90^{\\circ}-42^{\\circ}$。交錯弓形的角和切線角相等。", "Do not write $90^{\\circ}-42^{\\circ}$. The alternate-segment angle equals the tangent-chord angle."),
    chosen: bi("切線與弦的交錯弓形定理。", "The alternate segment theorem."),
    reason: bi("題目給的是切線和一條弦的夾角。", "The given angle is between a tangent and a chord."),
    steps: [
      step("\\angle ACB=\\angle TAB", "交錯弓形。", "Alternate segment.", "1M"),
      step("\\angle ACB=42^{\\circ}", "兩角相等。", "The angles are equal.", "1A"),
    ],
    result: bi("$\\angle ACB=42^{\\circ}$。", "$\\angle ACB=42^{\\circ}$."),
    trap: bi("寫成 $48^{\\circ}$ 或 $90^{\\circ}-42^{\\circ}$。切線與弦的夾角等於交錯弓形的圓周角，是 $42^{\\circ}$ 本身。", "The answer is written $48^{\\circ}$ or $90^{\\circ}-42^{\\circ}$. The tangent-chord angle equals the angle in the alternate segment, so it is $42^{\\circ}$ itself."),
    figure: {
      ops: [
        ...points([["O", 150, 160], ["A", 150, 40], ["T", 40, 40], ["B", 250, 210], ["C", 40, 200]]),
        { op: "addCircle", id: "cir", centerId: "O", throughId: "A" },
        ...segments([["T", "A"], ["A", "B"], ["C", "A"], ["C", "B"]]),
      ],
    },
    solutionOps: locateText("alternate 42"),
    methods: ["alternate-segment"],
  }),
  practice({
    id: "practice-cp-12-a",
    topic: "cp-12",
    section: "A",
    stem: bi("動點 $P$ 與 $A(0,0)$ 和 $B(6,0)$ 等距。求 $P$ 的軌跡方程。", "A moving point $P$ is equidistant from $A(0,0)$ and $B(6,0)$. Find the equation of the locus of $P$."),
    trigger: bi("等距 → 垂直平分線", "Equidistant → the perpendicular bisector"),
    prompt: bi("$A$ 和 $B$ 的中點是 $(3,0)$，連線是水平的，所以平分線是豎直的。", "The midpoint of $A$ and $B$ is $(3,0)$. The join is horizontal, so the bisector is vertical."),
    hint: bi("軌跡是直線 $x=3$，不是中點本身。", "The locus is the line $x=3$, not the midpoint alone."),
    chosen: bi("線段的垂直平分線。", "The perpendicular bisector of a segment."),
    reason: bi("到兩點等距的點組成該線段的垂直平分線。", "The points equidistant from two fixed points form the perpendicular bisector."),
    steps: [
      step("\\left(\\dfrac{0+6}{2},0\\right)=(3,0)", "中點。", "The midpoint.", "1M"),
      step("x=3", "垂直平分線。", "The perpendicular bisector.", "1A"),
    ],
    result: bi("軌跡是 $x=3$。", "The locus is $x=3$."),
    trap: bi("只寫中點 $(3,0)$。等距的點有無限多個，軌跡是整條直線 $x=3$。", "Only the midpoint $(3,0)$ is given. Infinitely many points are equidistant, and the locus is the whole line $x=3$."),
    figure: { ops: [plot([{ type: "vline", params: { x: 3 } }], [-1, 8, -3, 4])] },
    solutionOps: locateText("x=3"),
    methods: ["locus"],
  }),
  practice({
    id: "practice-cp-12-b",
    topic: "cp-12",
    section: "B",
    stem: bi("動點 $P(x,y)$ 到 $O(0,0)$ 的距離是到 $A(6,0)$ 的距離的兩倍。求軌跡方程，並說明它是甚麼曲線。", "The distance from a moving point $P(x,y)$ to $O(0,0)$ is twice its distance from $A(6,0)$. Find the equation of the locus and state what curve it is."),
    trigger: bi("距離比 → 先寫 $PO=2PA$，再兩邊平方", "A ratio of distances → write $PO=2PA$, then square both sides"),
    prompt: bi("$x^{2}+y^{2}=4\\left((x-6)^{2}+y^{2}\\right)$。", "$x^{2}+y^{2}=4\\left((x-6)^{2}+y^{2}\\right)$."),
    hint: bi("兩倍在平方後變成 $4$，不是 $2$。平方前先確認距離是正的。", "Twice becomes $4$ after squaring, not $2$. Distances are positive before you square."),
    chosen: bi("距離公式。", "The distance formula."),
    reason: bi("題目用距離描述軌跡，平方可以去掉根號。", "The locus is described by distances, and squaring removes the square roots."),
    steps: [
      step("x^{2}+y^{2}=4\\left((x-6)^{2}+y^{2}\\right)", "兩邊平方。", "Square both sides.", "1M"),
      step("x^{2}+y^{2}-16x+48=0", "展開並整理。", "Expand and collect.", "1A"),
      step("(x-8)^{2}+y^{2}=16", "配方。", "Complete the square.", "1M"),
      step("\\text{circle centre }(8,0),\\ r=4", "是圓。", "It is a circle.", "1A"),
    ],
    result: bi("方程是 $x^{2}+y^{2}-16x+48=0$，即圓心 $(8,0)$、半徑 $4$ 的圓。", "The equation is $x^{2}+y^{2}-16x+48=0$, a circle with centre $(8,0)$ and radius $4$."),
    trap: bi("把兩倍平方成 $2$，得到錯誤的直線或另一個圓。$PO=2PA$ 平方後右邊的係數是 $4$。", "Squaring the factor $2$ as $2$ produces the wrong line or circle. After squaring $PO=2PA$, the coefficient on the right is $4$."),
    figure: { ops: [plot([{ type: "circle", params: { h: 8, k: 0, r: 4, circleForm: "centre" } }], [0, 14, -6, 6])] },
    solutionOps: locateText("centre (8,0)"),
    methods: ["locus"],
  }),
  practice({
    id: "practice-cp-13-a",
    topic: "cp-13",
    section: "A",
    stem: bi("求圓 $x^{2}+y^{2}-6x+2y-6=0$ 的圓心和半徑。", "Find the centre and radius of the circle $x^{2}+y^{2}-6x+2y-6=0$."),
    trigger: bi("一般式 → 配方成圓心半徑式", "General form → complete the square"),
    prompt: bi("$x$ 的一半是 $3$，$y$ 的一半是 $-1$。", "Half of the $x$ coefficient is $3$, and half of the $y$ coefficient is $-1$."),
    hint: bi("移項後右邊是 $9+1+6=16$，半徑是 $4$，不是 $16$。", "After rearranging, the right side is $9+1+6=16$. The radius is $4$, not $16$."),
    chosen: bi("配方法。", "Completing the square."),
    reason: bi("一般式沒有直接寫出圓心。", "The general form does not display the centre."),
    steps: [
      step("(x-3)^{2}-9+(y+1)^{2}-1=6", "配方。", "Complete the square.", "1M"),
      step("(x-3)^{2}+(y+1)^{2}=16", "圓心半徑式。", "Centre-radius form.", "1A"),
      step("\\text{centre }(3,-1),\\ r=4", "讀出圓心和半徑。", "Read the centre and the radius.", "1A"),
    ],
    result: bi("圓心是 $(3,-1)$，半徑是 $4$。", "The centre is $(3,-1)$ and the radius is $4$."),
    trap: bi("把半徑寫成 $16$，或者圓心寫成 $(-3,1)$。半徑是平方根；$y$ 項是 $+2y$，圓心的 $y$ 坐標是 $-1$。", "The radius is written $16$, or the centre is written $(-3,1)$. The radius is the square root, and the $+2y$ term puts the centre's $y$-coordinate at $-1$."),
    figure: {
      ops: [
        ...points([["C", 180, 150], ["R", 276, 150]]),
        { op: "addCircle", id: "cir", centerId: "C", throughId: "R" },
        ...segments([["C", "R"]]),
      ],
    },
    solutionOps: locateText("r=4"),
    methods: ["circle-equation"],
  }),
  practice({
    id: "practice-cp-13-b",
    topic: "cp-13",
    section: "B",
    stem: bi("直線 $y=x+1$ 與圓 $(x-2)^{2}+(y-3)^{2}=2$ 有多少個交點？求出交點。", "How many intersections has the line $y=x+1$ with the circle $(x-2)^{2}+(y-3)^{2}=2$? Find them."),
    trigger: bi("直線和圓 → 先看圓心到直線的距離", "Line and circle → start with the distance from the centre to the line"),
    prompt: bi("圓心 $(2,3)$ 到 $x-y+1=0$ 的距離是 $\\dfrac{|2-3+1|}{\\sqrt{2}}=0$，直線經過圓心。", "The distance from the centre $(2,3)$ to $x-y+1=0$ is $\\dfrac{|2-3+1|}{\\sqrt{2}}=0$, so the line passes through the centre."),
    hint: bi("距離是 $0$，不是去比較 $1$ 和 $\\sqrt{2}$ 就說相離。經過圓心一定有兩個交點。", "The distance is $0$. Do not compare $1$ with $\\sqrt{2}$ and call the line external. A line through the centre meets the circle twice."),
    chosen: bi("代入法。", "Substitution."),
    reason: bi("距離已經說明相交於兩點，代入可以把點求出來。", "The distance says there are two intersections, and substitution finds them."),
    steps: [
      step("\\dfrac{|2-3+1|}{\\sqrt{2}}=0", "圓心到直線的距離。", "Distance from the centre to the line.", "1M"),
      step("(x-2)^{2}+(x-2)^{2}=2", "代入 $y=x+1$。", "Substitute $y=x+1$.", "1M"),
      step("x=3\\ \\text{or}\\ x=1", "解出 $x$。", "Solve for $x$.", "1A"),
      step("(3,4),\\ (1,2)", "兩個交點。", "Both points.", "1A"),
    ],
    result: bi("有兩個交點：$(3,4)$ 和 $(1,2)$。", "There are two intersections: $(3,4)$ and $(1,2)$."),
    trap: bi("看到半徑 $\\sqrt{2}$ 較小就說沒有交點。圓心在直線上，距離是 $0$，必定有兩個交點。", "A small radius $\\sqrt{2}$ is taken to mean no intersection. The centre lies on the line, the distance is $0$, and there are two intersections."),
    figure: {
      ops: [plot([
        { type: "circle", params: { h: 2, k: 3, r: Math.sqrt(2), circleForm: "centre" } },
        { type: "line", params: { m: 1, c: 1 } },
      ], [-1, 6, -1, 6])],
    },
    solutionOps: locateText("through centre"),
    methods: ["line-circle"],
  }),
  practice({
    id: "practice-cp-14-a",
    topic: "cp-14",
    section: "A",
    stem: bi("在 $\\triangle ABC$ 中，$BC=8$ cm，$\\angle BAC=40^{\\circ}$，$\\angle ABC=65^{\\circ}$。求 $AC$，準確至三位有效數字。", "In $\\triangle ABC$, $BC=8$ cm, $\\angle BAC=40^{\\circ}$ and $\\angle ABC=65^{\\circ}$. Find $AC$, correct to 3 significant figures."),
    trigger: bi("一組對邊對角，再求另一邊 → 正弦公式", "A side and its opposite angle, then another side → the sine rule"),
    prompt: bi("$BC$ 對着 $\\angle A=40^{\\circ}$。$AC$ 對着 $\\angle B=65^{\\circ}$。", "$BC$ is opposite $\\angle A=40^{\\circ}$. $AC$ is opposite $\\angle B=65^{\\circ}$."),
    hint: bi("不要把 $8$ 乘 $\\sin 40^{\\circ}$。$8$ 對着 $40^{\\circ}$，要求的邊對着 $65^{\\circ}$。", "Do not multiply $8$ by $\\sin 40^{\\circ}$. The $8$ is opposite $40^{\\circ}$, and the side you want is opposite $65^{\\circ}$."),
    chosen: bi("正弦公式。", "The sine rule."),
    reason: bi("已知一對對邊對角，以及另一個角。", "A matched pair of side and opposite angle is known, together with another angle."),
    steps: [
      step("\\dfrac{AC}{\\sin 65^{\\circ}}=\\dfrac{8}{\\sin 40^{\\circ}}", "正弦公式。", "The sine rule.", "1M"),
      step("AC=\\dfrac{8\\sin 65^{\\circ}}{\\sin 40^{\\circ}}", "整理。", "Rearrange.", "1M"),
      step("AC\\approx 11.3\\ \\text{cm}", "三位有效數字。", "Three significant figures.", "1A"),
    ],
    result: bi("$AC\\approx 11.3$ cm。", "$AC\\approx 11.3$ cm."),
    trap: bi("寫成 $\\dfrac{8\\sin 40^{\\circ}}{\\sin 65^{\\circ}}\\approx 5.68$ cm。邊要和它所對的角放在一起，$8$ 對 $40^{\\circ}$，$AC$ 對 $65^{\\circ}$。", "$\\dfrac{8\\sin 40^{\\circ}}{\\sin 65^{\\circ}}\\approx 5.68$ cm swaps the sines. A side stays with its opposite angle: $8$ with $40^{\\circ}$, and $AC$ with $65^{\\circ}$."),
    figure: {
      ops: [
        ...triFigure(),
        { op: "addAngleArc", vertex: "A", arm1: "B", arm2: "C", text: "40°" },
        { op: "addAngleArc", vertex: "B", arm1: "A", arm2: "C", text: "65°" },
        { op: "addLengthLabel", segmentId: "BC", text: "8 cm" },
      ],
    },
    solutionOps: [
      { op: "addLengthLabel", segmentId: "CA", text: "AC = ?" },
      { op: "addAngleArc", vertex: "B", arm1: "A", arm2: "C", text: "", size: 34 },
    ],
    methods: ["sine-rule"],
  }),
  practice({
    id: "practice-cp-14-b",
    topic: "cp-14",
    section: "B",
    stem: bi("在 $\\triangle ABC$ 中，$AB=7$ cm，$AC=6$ cm，$\\angle BAC=50^{\\circ}$。(a) 求 $BC$，準確至三位有效數字。(b) 求 $\\triangle ABC$ 的面積，準確至三位有效數字。", "In $\\triangle ABC$, $AB=7$ cm, $AC=6$ cm and $\\angle BAC=50^{\\circ}$. (a) Find $BC$, correct to 3 significant figures. (b) Find the area of $\\triangle ABC$, correct to 3 significant figures."),
    trigger: bi("兩邊及夾角 → 餘弦公式求對邊，面積用 $\\dfrac12 ab\\sin C$", "Two sides and the included angle → the cosine rule for the opposite side, and $\\dfrac12 ab\\sin C$ for the area"),
    prompt: bi("夾角是 $50^{\\circ}$，對邊是 $BC$。面積可以直接用兩邊和夾角。", "The included angle is $50^{\\circ}$, and the opposite side is $BC$. The area uses the two sides and the included angle directly."),
    hint: bi("餘弦公式有一個減號：$c^{2}=a^{2}+b^{2}-2ab\\cos C$。用加號會把邊算長。", "The cosine rule has a minus: $c^{2}=a^{2}+b^{2}-2ab\\cos C$. A plus sign makes the side too long."),
    chosen: bi("餘弦公式和面積公式。", "The cosine rule and the area formula."),
    reason: bi("已知的是兩邊及其夾角，正好是這兩條公式的條件。", "Two sides and the included angle are exactly the data for these two formulae."),
    steps: [
      step("BC^{2}=6^{2}+7^{2}-2(6)(7)\\cos 50^{\\circ}", "(a) 餘弦公式。", "(a) The cosine rule.", "1M"),
      step("BC\\approx 5.57\\ \\text{cm}", "開方。", "The square root.", "1A"),
      step("\\text{area}=\\dfrac12(6)(7)\\sin 50^{\\circ}", "(b) 面積。", "(b) The area.", "1M"),
      step("\\text{area}\\approx 16.1\\ \\text{cm}^{2}", "計算。", "Evaluate.", "1A"),
    ],
    result: bi("(a) $BC\\approx 5.57$ cm。(b) 面積約 $16.1$ cm$^{2}$。", "(a) $BC\\approx 5.57$ cm. (b) The area is about $16.1$ cm$^{2}$."),
    trap: bi("餘弦公式寫成加號，得到 $BC\\approx 11.8$ cm；或者面積用 $\\sin$ 的兩邊不是夾角的兩邊。夾角 $50^{\\circ}$ 要配 $6$ 和 $7$。", "A plus sign in the cosine rule gives $BC\\approx 11.8$ cm. The area formula also fails if the two sides are not the ones enclosing the angle. The included $50^{\\circ}$ belongs with $6$ and $7$."),
    figure: { ops: triFigure() },
    solutionOps: locateText("included 50"),
    methods: ["cosine-rule"],
  }),
  practice({
    id: "practice-cp-15-a",
    topic: "cp-15",
    section: "A",
    stem: bi("$5$ 個人排成一行，其中兩位指定的人必須相鄰。求排法數目。", "Five people stand in a row, and two particular people must stand next to each other. Find the number of arrangements."),
    trigger: bi("指定兩人相邻 → 先捆成一個單位", "Two named people together → tie them into one unit"),
    prompt: bi("兩人捆在一起後有 $4$ 個單位，這兩人還可以互換。", "Tying the two people together leaves $4$ units, and those two can still swap."),
    hint: bi("不要只算 $4!$。捆綁後內部還有 $2!$ 種排法。", "Do not stop at $4!$. The tied pair can still be arranged internally in $2!$ ways."),
    chosen: bi("捆綁法。", "Treating the pair as one unit."),
    reason: bi("「必須相鄰」把兩個人收成一個單位。", "“Must be adjacent” makes the two people one unit."),
    steps: [
      step("4!", "四個單位全排。", "Arrange the four units.", "1M"),
      step("4!\\times 2=48", "單位內部兩種次序。", "Two orders inside the unit.", "1A"),
    ],
    result: bi("有 $48$ 種排法。", "There are $48$ arrangements."),
    trap: bi("只寫 $4!=24$，忘了相鄰的兩人可以互換；或者寫 $5!\\times 2$，沒有把他們收成一個單位。", "Only $4!=24$ is given, forgetting that the adjacent pair can swap. $5!\\times 2$ fails to tie them into one unit."),
  }),
  practice({
    id: "practice-cp-15-b",
    topic: "cp-15",
    section: "B",
    stem: bi("從 $5$ 位女委員和 $6$ 位男委員中選出 $2$ 女 $3$ 男組成小組。求選法數目。", "A group of $2$ women and $3$ men is chosen from $5$ women and $6$ men. Find the number of ways."),
    trigger: bi("只問選出哪些人 → 組合，不是排列", "Only who is chosen → combinations, not permutations"),
    prompt: bi("女的和男的分開選，再用乘法原理。", "Choose the women and the men separately, then use the multiplication principle."),
    hint: bi("小組不講次序，所以用 $C$，不是 $P$。", "The group has no order, so use $C$, not $P$."),
    chosen: bi("$C^{n}_{r}$。", "$C^{n}_{r}$."),
    reason: bi("選出的人沒有職位分別，次序不計。", "The chosen people have no distinct offices, so order does not count."),
    steps: [
      step("C^{5}_{2}=10", "選女委員。", "Choose the women.", "1M"),
      step("C^{6}_{3}=20", "選男委員。", "Choose the men.", "1M"),
      step("10\\times 20=200", "乘法原理。", "The multiplication principle.", "1A"),
    ],
    result: bi("有 $200$ 種選法。", "There are $200$ ways."),
    trap: bi("用排列 $P^{5}_{2}\\times P^{6}_{3}=20\\times 120=2400$。小組不排列座位，多乘了次序。", "Permutations give $P^{5}_{2}\\times P^{6}_{3}=2400$. The group is not seated in order, so those extra orders should not be counted."),
  }),
  practice({
    id: "practice-cp-16-a",
    topic: "cp-16",
    section: "A",
    stem: bi("袋中有 $4$ 個紅球和 $6$ 個藍球。不放回地抽出兩球，求兩球都是紅色的概率。", "A bag has $4$ red balls and $6$ blue balls. Two balls are drawn without replacement. Find the probability that both are red."),
    trigger: bi("不放回 → 第二次的分母和紅球都少 $1$", "Without replacement → both the denominator and the red count fall by $1$"),
    prompt: bi("第一次紅的概率是 $\\dfrac{4}{10}$，之後剩 $3$ 紅和 $9$ 球。", "The first red has probability $\\dfrac{4}{10}$. Then $3$ red balls and $9$ balls remain."),
    hint: bi("不放回時第二次不是再乘 $\\dfrac{4}{10}$。", "Without replacement, the second factor is not $\\dfrac{4}{10}$ again."),
    chosen: bi("乘法定律。", "The multiplication law."),
    reason: bi("兩次抽取依次發生，而且不放回。", "The two draws happen in sequence, without replacement."),
    steps: [
      step("\\dfrac{4}{10}\\times\\dfrac{3}{9}", "兩次都是紅。", "Both draws are red.", "1M"),
      step("\\dfrac{2}{15}", "約簡。", "Simplify.", "1A"),
    ],
    result: bi("概率是 $\\dfrac{2}{15}$。", "The probability is $\\dfrac{2}{15}$."),
    trap: bi("寫成 $\\left(\\dfrac{4}{10}\\right)^{2}=\\dfrac{4}{25}$，那是有放回。不放回時第二次是 $\\dfrac{3}{9}$。", "$\\left(\\dfrac{4}{10}\\right)^{2}=\\dfrac{4}{25}$ is with replacement. Without replacement the second factor is $\\dfrac{3}{9}$."),
  }),
  practice({
    id: "practice-cp-16-b",
    topic: "cp-16",
    section: "B",
    stem: bi("$P(A)=0.4$，$P(B)=0.5$，$P(A\\cap B)=0.2$。(a) 求 $P(A\\cup B)$。(b) $A$ 和 $B$ 是否獨立？(c) 求 $P(A\\mid B)$。", "$P(A)=0.4$, $P(B)=0.5$ and $P(A\\cap B)=0.2$. (a) Find $P(A\\cup B)$. (b) Are $A$ and $B$ independent? (c) Find $P(A\\mid B)$."),
    trigger: bi("同時給了交集 → 加法定律，再用乘積檢驗獨立", "The intersection is given → the addition law, then test independence by the product"),
    prompt: bi("獨立的意思是 $P(A\\cap B)=P(A)P(B)$，不是 $P(A\\cup B)=1$。", "Independence means $P(A\\cap B)=P(A)P(B)$, not $P(A\\cup B)=1$."),
    hint: bi("$0.4\\times 0.5=0.2$，所以它們獨立。條件概率要除以 $P(B)$。", "$0.4\\times 0.5=0.2$, so they are independent. The conditional probability divides by $P(B)$."),
    chosen: bi("加法定律和條件概率。", "The addition law and conditional probability."),
    reason: bi("三問分別用併集、獨立的定義和條件概率。", "The three parts use the union, the definition of independence, and conditional probability."),
    steps: [
      step("P(A\\cup B)=0.4+0.5-0.2=0.7", "(a) 加法定律。", "(a) The addition law.", "1M"),
      step("P(A)P(B)=0.2=P(A\\cap B)", "(b) 乘積相等，所以獨立。", "(b) The product matches, so they are independent.", "1A"),
      step("P(A\\mid B)=\\dfrac{0.2}{0.5}=0.4", "(c) 條件概率。", "(c) The conditional probability.", "1A"),
    ],
    result: bi("(a) $0.7$。(b) 是，因為 $0.4\\times 0.5=0.2$。(c) $0.4$。", "(a) $0.7$. (b) Yes, because $0.4\\times 0.5=0.2$. (c) $0.4$."),
    trap: bi("(b) 只寫「是」而沒有 $0.4\\times 0.5=0.2$；(c) 把條件概率寫成 $0.2$。要除以 $P(B)=0.5$。", "Part (b) says “yes” without $0.4\\times 0.5=0.2$. Part (c) leaves the conditional probability as $0.2$. Divide by $P(B)=0.5$."),
  }),
  practice({
    id: "practice-cp-17-a",
    topic: "cp-17",
    section: "A",
    stem: bi("數據 $3,5,7,8,12$ 是一組完整數據。求全距和標準差（除以 $n$），標準差準確至三位有效數字。", "The numbers $3,5,7,8,12$ are a complete data set. Find the range and the standard deviation (divisor $n$). Give the standard deviation correct to 3 significant figures."),
    trigger: bi("標準差 → 先求平均，再求偏差平方的平均", "Standard deviation → the mean first, then the mean of the squared deviations"),
    prompt: bi("平均是 $\\dfrac{3+5+7+8+12}{5}=7$。全距是最大減最小。", "The mean is $\\dfrac{3+5+7+8+12}{5}=7$. The range is the largest minus the smallest."),
    hint: bi("這組數據是整體，除以 $n=5$，不是 $n-1=4$。", "This set is the whole population, so divide by $n=5$, not by $n-1=4$."),
    chosen: bi("$\\sigma=\\sqrt{\\dfrac{\\sum (x-\\bar x)^{2}}{n}}$。", "$\\sigma=\\sqrt{\\dfrac{\\sum (x-\\bar x)^{2}}{n}}$."),
    reason: bi("題目說明這是完整的一組數據。", "The question says this is the complete data set."),
    steps: [
      step("\\text{range}=12-3=9", "全距。", "The range.", "1A"),
      step("\\bar x=7", "平均。", "The mean.", "1M"),
      step("\\dfrac{16+4+0+1+25}{5}=\\dfrac{46}{5}", "偏差平方的平均。", "The mean of the squared deviations.", "1M"),
      step("\\sigma=\\sqrt{9.2}\\approx 3.03", "開方。", "The square root.", "1A"),
    ],
    result: bi("全距是 $9$，標準差約 $3.03$。", "The range is $9$ and the standard deviation is about $3.03$."),
    trap: bi("用樣本標準差除以 $4$，得到約 $3.39$。題目這組數是完整數據，分母是 $5$。", "The sample standard deviation divides by $4$ and gives about $3.39$. These numbers are the whole set, so the divisor is $5$."),
    figure: {
      ops: [{
        op: "addBarChart",
        id: "bars",
        x: 70,
        y: 220,
        plotW: 280,
        plotH: 160,
        categories: ["3", "5", "7", "8", "12"],
        values: [3, 5, 7, 8, 12],
        yMin: 0,
        yMax: 12,
      }],
    },
    solutionOps: locateText("mean 7"),
    methods: ["dispersion"],
  }),
  practice({
    id: "practice-cp-17-b",
    topic: "cp-17",
    section: "B",
    stem: bi("一組大量數據的最小值是 $4$，下四分位數是 $7$，中位數是 $9$，上四分位數是 $13$，最大值是 $18$。(a) 求四分位數間距。(b) 加入一個新數據 $20$ 後，全距和四分位數間距哪一個必定改變？說明理由。", "A large data set has minimum $4$, lower quartile $7$, median $9$, upper quartile $13$ and maximum $18$. (a) Find the interquartile range. (b) After one new value $20$ is added, which of the range and the interquartile range must change? Explain."),
    trigger: bi("盒鬚圖的五個數 → 間距用 $Q_{3}-Q_{1}$，全距用最大減最小", "Five-number summary → the interquartile range is $Q_{3}-Q_{1}$, and the range uses the extremes"),
    prompt: bi("四分位數間距不看最小值和最大值。新的 $20$ 比原來的最大值大，所以全距變。", "The interquartile range ignores the minimum and the maximum. The new $20$ is larger than the old maximum, so the range changes."),
    hint: bi("大量數據加一個端點，中間一半的界線可以不變。不要說兩個都必定改變。", "For a large set, one extra endpoint need not move the middle half. Do not say both must change."),
    chosen: bi("全距和四分位數間距的定義。", "The definitions of range and interquartile range."),
    reason: bi("(b) 要比較這兩個定義用到哪些數。", "Part (b) compares which numbers each definition uses."),
    steps: [
      step("IQR=13-7=6", "(a) 上四分位數減下四分位數。", "(a) Upper quartile minus lower quartile.", "1A"),
      step("\\text{new range}=20-4=16", "(b) 最大值變為 $20$。", "(b) The maximum becomes $20$.", "1M"),
      step("IQR\\ \\text{need not change}", "一個新端點不必移動 $Q_{1}$ 和 $Q_{3}$。", "One new endpoint need not move $Q_{1}$ and $Q_{3}$.", "1A"),
    ],
    result: bi("(a) 四分位數間距是 $6$。(b) 全距必定由 $14$ 變為 $16$；四分位數間距不必改變。", "(a) The interquartile range is $6$. (b) The range must change from $14$ to $16$; the interquartile range need not change."),
    trap: bi("說兩個都變，因為最大值變了。四分位數間距只用 $Q_{1}$ 和 $Q_{3}$，一個新的最大端點不必改動它們。", "Both are said to change because the maximum changed. The interquartile range uses only $Q_{1}$ and $Q_{3}$, and one new maximum need not move them."),
    figure: {
      ops: [{
        op: "addBoxWhisker",
        id: "box",
        orientation: "h",
        y: 80,
        min: 4,
        q1: 7,
        median: 9,
        q3: 13,
        max: 18,
        ticks: [4, 8, 12, 16, 20],
      }],
    },
    solutionOps: locateText("IQR = 6"),
    methods: ["box-plot"],
  }),
  practice({
    id: "practice-cp-18-a",
    topic: "cp-18",
    section: "A",
    stem: bi("海報告訴人：補課後「平均分由 $50$ 升到 $80$」。後來知道，第二次只重測了原來最高分的一班。這個比較是否公平？說明理由。", "A poster says the average mark “rose from $50$ to $80$ after extra lessons”. It is then found that the second test was given only to the class that already had the highest marks. Is the comparison fair? Explain."),
    trigger: bi("前後兩次平均 → 先問是不是同一組人", "Two averages → ask whether they describe the same group"),
    prompt: bi("第一次是全體，第二次是原來已最高分的一班。樣本變了。", "The first average is the whole group. The second is the class that was already highest. The sample has changed."),
    hint: bi("數字本身可以是真的，比較仍然可以誤導。", "The numbers can be real and the comparison can still mislead."),
    chosen: bi("樣本是否相同。", "Whether the samples match."),
    reason: bi("統計的誤用常常出在比較的對象變了。", "A common abuse is a comparison whose groups are not the same."),
    steps: [
      step("\\text{second sample}\\neq\\text{first sample}", "對象不同。", "The groups differ.", "1M"),
      step("\\text{comparison is not fair}", "不能歸因於補課。", "It cannot be attributed to the extra lessons.", "1A"),
    ],
    result: bi("不公平。第二次只測了原來最高分的一班，平均分上升不能說明補課令全體進步。", "It is not fair. The second test covered only the class that was already highest, so the rise does not show that extra lessons improved the whole group."),
    trap: bi("因為 $80>50$ 就說公平。比較要同一總體；這裡第二次把較低分的班排除了。", "The comparison is called fair because $80>50$. A comparison needs the same population. The second test left out the lower-scoring classes."),
    figure: {
      ops: [{
        op: "addBarChart",
        id: "bars",
        x: 60,
        y: 210,
        plotW: 240,
        plotH: 150,
        categories: ["all", "top"],
        values: [50, 80],
        yMin: 0,
        yMax: 100,
      }],
    },
    solutionOps: locateText("sample changed"),
    methods: ["abuse"],
  }),
  practice({
    id: "practice-cp-18-b",
    topic: "cp-18",
    section: "B",
    stem: bi("棒形圖的縱軸從 $40$ 開始。甲欄是 $42$，乙欄是 $50$。圖上看乙大約是甲的五倍。實際的比是甚麼？這個圖怎樣誤導？", "A bar chart starts its vertical axis at $40$. Bar A is $42$ and bar B is $50$. On the picture, B looks about five times A. What is the true ratio, and how does the chart mislead?"),
    trigger: bi("縱軸不從 0 開始 → 棒的長度不代表數值", "The axis does not start at 0 → bar lengths do not match the values"),
    prompt: bi("圖上的長度比是 $(50-40):(42-40)=10:2$。實際數值比是 $50:42$。", "The drawn lengths are in the ratio $(50-40):(42-40)=10:2$. The values are in the ratio $50:42$."),
    hint: bi("先把軸的起點加回去，再談倍數。", "Add the axis baseline back before talking about a multiple."),
    chosen: bi("棒長和截斷軸。", "Bar length and a truncated axis."),
    reason: bi("棒形圖用長度表示數量，軸必須從 $0$ 開始，長度才和數量成比例。", "A bar chart uses length for quantity. The axis has to start at $0$ before length is proportional to the value."),
    steps: [
      step("50:42=25:21", "實際數值比。", "The ratio of the values.", "1M"),
      step("\\dfrac{50}{42}\\approx 1.19", "大約 $1.19$ 倍，不是 $5$ 倍。", "About $1.19$ times, not $5$ times.", "1A"),
      step("\\text{axis starts at }40", "截斷使 $42$ 的棒幾乎消失。", "The truncation nearly hides the bar for $42$.", "1A"),
    ],
    result: bi("實際是 $50:42=25:21$，約 $1.19$ 倍。縱軸從 $40$ 開始，棒長被誇大。", "The true ratio is $50:42=25:21$, about $1.19$ times. Starting the axis at $40$ exaggerates the bar lengths."),
    trap: bi("照着圖上的棒長說乙是甲的五倍。$42$ 和 $50$ 本身很接近，五倍是截斷軸造出來的。", "The drawn bars are read as “B is five times A”. The values $42$ and $50$ are close; the factor of five is produced by the truncated axis."),
    figure: {
      ops: [{
        op: "addBarChart",
        id: "bars",
        x: 70,
        y: 220,
        plotW: 240,
        plotH: 160,
        categories: ["A", "B"],
        values: [42, 50],
        yMin: 40,
        yMax: 52,
      }],
    },
    solutionOps: locateText("axis from 40"),
    methods: ["abuse"],
  }),
  practice({
    id: "practice-cp-19-a",
    topic: "cp-19",
    section: "A",
    stem: bi("貨品成本是 $\\$200$。先加價 $25\\%$，再以標價的 $80\\%$ 出售。求售價和利潤。", "An item costs $\\$200$. The price is increased by $25\\%$, then the item is sold at $80\\%$ of the marked price. Find the selling price and the profit."),
    trigger: bi("先加後減 → 兩次百分比都乘在當時的價錢上", "An increase followed by a decrease → each percentage multiplies the price at that step"),
    prompt: bi("標價是 $200\\times 1.25$。售價再乘 $0.8$。", "The marked price is $200\\times 1.25$. The selling price multiplies that by $0.8$."),
    hint: bi("$25\\%$ 和 $20\\%$ 的底數不同，不能抵消。", "The $25\\%$ and the $20\\%$ have different bases, so they do not cancel."),
    chosen: bi("逐步乘法。", "Multipliers in sequence."),
    reason: bi("第二次的百分比是以標價為底，不是以成本為底。", "The second percentage is based on the marked price, not on the cost."),
    steps: [
      step("200\\times 1.25=250", "標價。", "The marked price.", "1M"),
      step("250\\times 0.8=200", "售價。", "The selling price.", "1A"),
      step("200-200=0", "利潤。", "The profit.", "1A"),
    ],
    result: bi("售價是 $\\$200$，利潤是 $\\$0$。", "The selling price is $\\$200$ and the profit is $\\$0$."),
    trap: bi("把 $+25\\%$ 和 $-20\\%$ 抵消，直接說售價仍是成本，卻沒有算出標價 $250$。兩次百分比的底數不同，要分兩步。", "Cancelling $+25\\%$ with $-20\\%$ says the selling price is the cost without finding the marked price $250$. The two percentages have different bases, so they take two steps."),
  }),
  practice({
    id: "practice-cp-19-b",
    topic: "cp-19",
    section: "B",
    stem: bi("一個零件由圓柱和同底的圓錐組成。圓柱半徑 $5$ cm、高 $8$ cm；圓錐半徑 $5$ cm、高 $6$ cm。求總體積，答案以 $\\pi$ 表示。", "A part is a cylinder and a cone on the same base. The cylinder has radius $5$ cm and height $8$ cm. The cone has radius $5$ cm and height $6$ cm. Find the total volume in terms of $\\pi$."),
    trigger: bi("組合立體 → 兩個體積相加，圓錐要有 $\\dfrac13$", "A composite solid → add the two volumes, and the cone keeps the factor $\\dfrac13$"),
    prompt: bi("圓柱是 $\\pi r^{2}h$，圓錐是 $\\dfrac13\\pi r^{2}h$，半徑相同但不能用同一個公式。", "The cylinder is $\\pi r^{2}h$ and the cone is $\\dfrac13\\pi r^{2}h$. The radii match, but the formulae do not."),
    hint: bi("圓錐漏了 $\\dfrac13$ 會多出 $50\\pi$。", "Leaving out the $\\dfrac13$ on the cone adds an extra $50\\pi$."),
    chosen: bi("圓柱體積和圓錐體積。", "Cylinder volume and cone volume."),
    reason: bi("零件是兩個立體併在一起，重疊的只是公共底面，體積仍相加。", "The part joins two solids. They share a base, and the volumes still add."),
    steps: [
      step("\\pi(5)^{2}(8)=200\\pi", "圓柱。", "The cylinder.", "1M"),
      step("\\dfrac13\\pi(5)^{2}(6)=50\\pi", "圓錐。", "The cone.", "1M"),
      step("250\\pi", "相加。", "Add them.", "1A"),
    ],
    result: bi("總體積是 $250\\pi$ cm$^{3}$。", "The total volume is $250\\pi$ cm$^{3}$."),
    trap: bi("圓錐也用 $\\pi r^{2}h$，得到 $200\\pi+150\\pi=350\\pi$。圓錐體積要乘 $\\dfrac13$，是 $50\\pi$。", "The cone is also given $\\pi r^{2}h$, so $200\\pi+150\\pi=350\\pi$. The cone volume has a factor $\\dfrac13$, and it is $50\\pi$."),
  }),
  practice({
    id: "practice-cp-20-a",
    topic: "cp-20",
    section: "A",
    stem: bi("凸 $n$ 邊形的對角線數目是 $\\dfrac{n(n-3)}{2}$。用這個式子求七邊形的對角線數目，並用 $n=4$ 核對公式。", "A convex $n$-gon has $\\dfrac{n(n-3)}{2}$ diagonals. Use the formula to find the number of diagonals of a heptagon, and check the formula with $n=4$."),
    trigger: bi("探究公式 → 先用已知小圖形核對，再代入所求的 $n$", "An investigated formula → check it on a known small figure, then substitute the required $n$"),
    prompt: bi("四邊形有 $2$ 條對角線。$\\dfrac{4\\times 1}{2}=2$，公式和已知情形相符。", "A quadrilateral has $2$ diagonals. $\\dfrac{4\\times 1}{2}=2$, so the formula matches a known case."),
    hint: bi("七邊形是 $n=7$，不是 $n=6$。$n-3=4$。", "A heptagon has $n=7$, not $n=6$. Then $n-3=4$."),
    chosen: bi("$\\dfrac{n(n-3)}{2}$。", "$\\dfrac{n(n-3)}{2}$."),
    reason: bi("每個頂點連到 $n-3$ 個非相邻頂點，每條對角線數了兩次。", "Each vertex joins $n-3$ non-adjacent vertices, and each diagonal is counted twice."),
    steps: [
      step("\\dfrac{4(1)}{2}=2", "用四邊形核對。", "Check with a quadrilateral.", "1M"),
      step("\\dfrac{7(4)}{2}=14", "代入 $n=7$。", "Substitute $n=7$.", "1A"),
    ],
    result: bi("七邊形有 $14$ 條對角線。$n=4$ 時公式給出 $2$，和四邊形相符。", "A heptagon has $14$ diagonals. For $n=4$ the formula gives $2$, which matches a quadrilateral."),
    trap: bi("代入 $n=7$ 時寫成 $7\\times 7/2$。每個頂點不能和自己以及兩條鄰邊相連，所以是 $n(n-3)$，不是 $n^{2}$。", "The substitution $n=7$ is written $7\\times 7/2$. A vertex is not joined to itself or to its two neighbours, so the product is $n(n-3)$, not $n^{2}$."),
  }),
  practice({
    id: "practice-cp-20-b",
    topic: "cp-20",
    section: "B",
    stem: bi("用火柴拼一列相連的三角形：第 $1$ 個用 $3$ 枝，每多一個三角形就多 $2$ 枝。設 $n$ 個三角形用 $T$ 枝。(a) 求 $T$ 與 $n$ 的關係。(b) 火柴不超過 $40$ 枝時，$n$ 最大是多少？", "Matchsticks form a row of joined triangles. The first uses $3$ sticks, and each extra triangle adds $2$ sticks. Let $n$ triangles use $T$ sticks. (a) Find the relation between $T$ and $n$. (b) What is the greatest $n$ if at most $40$ sticks are used?"),
    trigger: bi("每加一個就加同一數量 → 一次式，再解不等式", "Each new piece adds the same number → a linear formula, then an inequality"),
    prompt: bi("第 $1$ 個是 $3$，其後每個加 $2$，所以 $T=2n+1$。", "The first uses $3$, and each later one adds $2$, so $T=2n+1$."),
    hint: bi("$2n+1\\le 40$ 的最大整數不是把 $40$ 直接除以 $2$。要先減 $1$。", "The greatest integer for $2n+1\\le 40$ is not $40$ divided by $2$. Subtract $1$ first."),
    chosen: bi("$T=2n+1$。", "$T=2n+1$."),
    reason: bi("首項 $3$，其後每項增加 $2$，可以收成 $2n+1$。", "The first term is $3$ and each extra triangle adds $2$, which simplifies to $2n+1$."),
    steps: [
      step("T=3+2(n-1)", "(a) 第 1 個之後還有 $n-1$ 個。", "(a) After the first there are $n-1$ more.", "1M"),
      step("T=2n+1", "化簡。", "Simplify.", "1A"),
      step("2n+1\\le 40", "(b) 不超過 $40$。", "(b) At most $40$.", "1M"),
      step("n\\le 19.5,\\ n=19", "最大整數。$n=20$ 要用 $41$ 枝。", "The greatest integer. $n=20$ needs $41$ sticks.", "1A"),
    ],
    result: bi("(a) $T=2n+1$。(b) $n$ 最大是 $19$。", "(a) $T=2n+1$. (b) The greatest $n$ is $19$."),
    trap: bi("由 $2n\\le 40$ 得到 $n=20$。公式是 $2n+1$，第 $20$ 個要用 $41$ 枝，超過 $40$。", "$2n\\le 40$ gives $n=20$. The formula is $2n+1$, and the 20th triangle needs $41$ sticks, which is more than $40$."),
  }),
);

const DIAGRAM_TOPICS = new Set(["cp-02", "cp-08", "cp-09", "cp-10", "cp-11", "cp-12", "cp-13", "cp-14", "cp-17", "cp-18"]);

function answerLetter(question) {
  const en = question.solveIt?.calculate?.result?.en || "";
  const match = en.match(/The answer is ([A-D])/) || en.match(/Choose ([A-D])/) || en.match(/\bis ([A-D]):/);
  if (!match) throw new Error(`No MC letter in ${question.id}: ${en}`);
  return match[1];
}

function plainChoice(text) {
  return String(text).replace(/\$/g, "").replace(/\s+/g, " ").trim().slice(0, 48);
}

function fixQ12(question) {
  const calc = question.solveIt.calculate;
  calc.reason = bi(
    "被排開的只是浸在牛奶裡的圓台，等於整個圓錐減去液面以上的小圓錐。",
    "Only the immersed frustum displaces milk. It is the whole cone minus the small cone above the surface.",
  );
  calc.steps = [
    calc.steps[0],
    calc.steps[1],
    step("\\sqrt{60^{2}-48^{2}}=36,\\ r=30,\\ V_{\\text{above}}=18000\\pi", "底圓在液面下 36 cm。液面以上的小圓錐高 60 cm、底半徑 30 cm。", "The base circle is 36 cm below the surface. The small cone above the milk has height 60 cm and base radius 30 cm.", "1M"),
    step("144000\\pi-(73728\\pi-18000\\pi)=88272\\pi\\approx 0.277\\ \\text{m}^{3}<0.3\\ \\text{m}^{3}", "剩餘牛奶少於 0.3 m³，不同意。", "The milk remaining is less than 0.3 m³, so disagree.", "1A"),
  ];
  calc.result = bi(
    "(a) 73728π cm^3。(b)(i) 144000π cm^3。(b)(ii) 不同意：剩餘約 0.277 m^3，少於 0.3 m^3。",
    "(a) 73728π cm^3. (b)(i) 144000π cm^3. (b)(ii) Disagree: about 0.277 m^3 remains, which is less than 0.3 m^3.",
  );
  question.solveIt.locate.hint = bi(
    "不要把整個圓錐減掉。液面以上的小圓錐（底半徑 30 cm、體積 18000π）沒有浸在牛奶裡。",
    "Do not subtract the whole cone. The small cone above the milk, of base radius 30 cm and volume 18000π, is not immersed.",
  );
}

const trapOverrides = {
  "dse-2012-p1-q6": bi(
    "(b) 求正整數時把 0 也算進去。0 不是正整數，x<4.8 的正整數只有 1、2、3、4，共 4 個。多寫 0 會失 [1A]。",
    "In (b), 0 is counted as a positive integer. It is not. The positive integers less than 4.8 are 1, 2, 3 and 4, so there are 4. Including 0 loses the answer mark.",
  ),
  "dse-2012-p1-q9": bi(
    "(b) 求總表面積時漏了斜面 CDEH。CD=13，這塊斜面要算進 624 cm²。只加兩個底和矩形側面會少掉這一面。",
    "In (b) the slant face CDEH is left out of the total surface area. CD is 13, and that face is part of the 624 cm². Adding only the two bases and the rectangular sides drops a face.",
  ),
  "dse-2012-p1-q11": bi(
    "(b) 體積比是 8:1，就把表面積比也當成 8:1。線比是 2:1，面積比是 4:1，費用是 $212，不是按 8 倍面積去算。",
    "In (b) the surface-area ratio is taken as 8:1 because the volume ratio is 8:1. The linear ratio is 2:1, so the area ratio is 4:1 and the cost is $212.",
  ),
  "dse-2012-p1-q12": bi(
    "(b)(ii) 把整個圓錐 73728π 都減掉。液面以上的小圓錐（高 60 cm、底半徑 30 cm、體積 18000π）沒有浸在牛奶裡。應減去的是浸沒部分 55728π，剩餘 88272π≈0.277 m³，仍然少於 0.3 m³。",
    "In (b)(ii) the whole cone 73728π is subtracted. The small cone above the milk (height 60 cm, base radius 30 cm, volume 18000π) is not immersed. Subtract the immersed part 55728π. Then 88272π≈0.277 m³ remains, which is still less than 0.3 m³.",
  ),
  "dse-2012-p1-q17": bi(
    "(a) 用圓心的 x 坐標 6 當作切線半徑。圓與 x 軸相切，半徑是圓心的 y 坐標 10，方程是 (x−6)²+(y−10)²=100。",
    "In (a) the centre's x-coordinate 6 is used as the tangent radius. The circle touches the x-axis, so the radius is the centre's y-coordinate 10, and the equation is (x−6)²+(y−10)²=100.",
  ),
  "dse-2012-p1-q18": bi(
    "(b)(ii) 把線面角 β 和二面角 α 對調。β 是 PB 和底面的角，約 55.0°；α 是平面 PBCQ 的二面角，約 58.6°。要寫 α>β，不能只寫一個較大。",
    "In (b)(ii) the line-plane angle β is swapped with the dihedral angle α. β, about 55.0°, is the angle between PB and the base. α, about 58.6°, is the dihedral angle of plane PBCQ. Write α>β, not only the word “larger”.",
  ),
  "dse-2021-p1-q8": bi(
    "是非題只寫「是」，沒有寫出直角在 A，或沒有寫相似的對應。結論要有比較或對應，不能只留一個字。",
    "A yes/no part says only “yes”, without the right angle at A or the matching vertices of the similar triangles. The conclusion needs the comparison or the correspondence, not a single word.",
  ),
  "dse-2021-p1-q11": bi(
    "(b) 只寫「不相等」。中位數是 2，眾數是 1，要寫 2≠1。少了這個比較式通常失 [1A]。",
    "Part (b) says only “not equal”. The median is 2 and the mode is 1, so write 2≠1. Leaving out that comparison usually loses the answer mark.",
  ),
  "dse-2021-p1-q12": bi(
    "只寫「不正確」。2x²+6x+7 的判別式是 36−56<0，沒有實根。要寫出這個不等式，不能只否定那句話。",
    "The answer says only “incorrect”. The discriminant of 2x²+6x+7 is 36−56<0, so there is no real root. Write that inequality, not only a denial.",
  ),
  "dse-2021-p1-q13": bi(
    "(b) 只寫「是」。OG=10，半徑是 13，要寫 10<13，點才在圓內。少了不等式就沒有完成判斷。",
    "Part (b) says only “yes”. OG is 10 and the radius is 13, so write 10<13 before concluding that the point is inside. Without the inequality the decision is unfinished.",
  ),
  "dse-2021-p1-q14": bi(
    "不相似只寫「否」，沒有 10:20≠24:21；曲面比較只寫「同意」，沒有 660π>580π。兩個判斷都要留下比較式。",
    "“Not similar” is written without 10:20≠24:21, and the curved-surface claim says only “agree” without 660π>580π. Both decisions need the comparison.",
  ),
  "dse-2021-p1-q18": bi(
    "(b)(ii) 只寫 Yes。要先算出約 30.4°，再寫 30.4°>30°。沒有這個不等式，判斷沒有完成。",
    "Part (b)(ii) says only Yes. Find about 30.4° and then write 30.4°>30°. Without that inequality the decision is unfinished.",
  ),
};

function defaultTrap(question, letter) {
  if (question.paper === "P2") {
    return bi(
      `干擾項通常只差一個符號、一個指數或少做一次因式分解。正確是 ${letter}。選了相鄰的式子又沒有回到定位核對，整題失分。`,
      `A distractor usually differs by one sign, one index, or a missed factorisation. The answer is ${letter}. Choosing the neighbour and not checking it against Locate loses the question.`,
    );
  }
  const result = question.solveIt?.calculate?.result?.["zh-HK"] || "";
  const resultEn = question.solveIt?.calculate?.result?.en || "";
  return bi(
    `做完運算後常停在中途式。這題的結論要寫到「${result}」，漏了比較、單位或最後一句會失 [1A]。`,
    `The working often stops at a halfway line. This item has to reach “${resultEn}”. Leaving out the comparison, the unit, or the last sentence loses the answer mark.`,
  );
}

function siteIds(topics) {
  const ids = new Set([topics?.primaryTopic, ...(topics?.topicIds || [])].filter(Boolean));
  for (const id of [...ids]) {
    if (id.startsWith("jr-")) ids.add(`j-${id.slice(3)}`);
    if (id.startsWith("j-")) ids.add(`jr-${id.slice(2)}`);
  }
  return [...ids];
}

const bankDir = path.join(root, "bank/questions");
const overlayDir = path.join(root, "content/bank-overlays");
const files = fs.readdirSync(bankDir).filter((name) => name.endsWith(".json"));
const totals = {};
let patched = 0;

for (const name of files) {
  const file = path.join(bankDir, name);
  const question = JSON.parse(fs.readFileSync(file, "utf8"));
  if (!question.solveIt?.calculate) continue;
  if (question.id === "dse-2012-p1-q12") fixQ12(question);
  let letter = "";
  if (question.paper === "P2" && question.choices?.length) {
    letter = answerLetter(question);
    const why = {};
    for (const choice of question.choices) {
      const label = choice.label.replace(/[^A-D]/gi, "").toUpperCase();
      if (!label || label === letter) continue;
      const shown = plainChoice(choice.text);
      why[label] = bi(
        `選 ${label} 很常見，因為「${shown}」像是只做了一半。回到定位，核對題目要的是選項 ${letter} 的完整結果，停在這裡會失整題。`,
        `Option ${label} is tempting because “${shown}” looks like a halfway result. Go back to Locate: the question asks for the complete result in option ${letter}, and stopping here loses the question.`,
      );
    }
    question.solveIt.mc = { answer: letter, why };
  }
  question.solveIt.calculate.trap = trapOverrides[question.id] || defaultTrap(question, letter);
  fs.writeFileSync(file, `${JSON.stringify(question, null, 2)}\n`);
  const overlayFile = path.join(overlayDir, name);
  if (fs.existsSync(overlayFile)) {
    const overlay = JSON.parse(fs.readFileSync(overlayFile, "utf8"));
    overlay.solveIt = question.solveIt;
    fs.writeFileSync(overlayFile, `${JSON.stringify(overlay, null, 2)}\n`);
  }
  for (const id of siteIds(question.topics)) totals[id] = (totals[id] || 0) + 1;
  patched += 1;
}

const bundlePath = path.join(root, "lib/bank/all-questions.json");
const bundle = JSON.parse(fs.readFileSync(bundlePath, "utf8"));
const byId = new Map(bundle.map((question) => [question.id, question]));
for (const name of files) {
  const question = JSON.parse(fs.readFileSync(path.join(bankDir, name), "utf8"));
  if (byId.has(question.id)) byId.set(question.id, question);
}
fs.writeFileSync(bundlePath, JSON.stringify([...byId.values()]));

const allPractices = [...practices, ...more];
for (const question of allPractices) {
  const rendered = prerenderPair(question);
  question.figureRender = rendered;
  if (DIAGRAM_TOPICS.has(question.topics.primaryTopic)) {
    if (!rendered?.questionSvg || !rendered?.locateSvg) {
      throw new Error(`Missing dual SVG for ${question.id}`);
    }
    if (!rendered.locateSvg.includes("#dc2626")) throw new Error(`Locate SVG is not red for ${question.id}`);
    if (rendered.questionSvg.includes("#dc2626")) throw new Error(`Question SVG contains red ink for ${question.id}`);
  }
  totals[question.topics.primaryTopic] = (totals[question.topics.primaryTopic] || 0) + 1;
}

fs.writeFileSync(path.join(root, "lib/catalogue/practice-twins.json"), JSON.stringify(allPractices));
fs.writeFileSync(path.join(root, "lib/catalogue/topic-item-counts.json"), `${JSON.stringify(totals, null, 2)}\n`);
const byTopic = {};
for (const question of allPractices) byTopic[question.topics.primaryTopic] = (byTopic[question.topics.primaryTopic] || 0) + 1;
console.log(JSON.stringify({ patched, practices: allPractices.length, byTopic, diagrammed: allPractices.filter((q) => q.figureRender).length }, null, 2));
