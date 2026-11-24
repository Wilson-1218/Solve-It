import { lesson } from "../lesson-build";

export const seniorAlgebraLessons = [
  lesson({
    topicId: "cp-01",
    recap: [
      "一元二次方程寫成 ax² + bx + c = 0，其中 a ≠ 0。解方程就是找出所有使左方為零的 x。",
      "A quadratic equation in one unknown is written ax² + bx + c = 0 with a ≠ 0. To solve it is to find every x that makes the left side zero.",
    ],
    facts: [
      ["先試因式分解。拆不開就用二次方程公式。配方法用來解釋公式怎樣來。", "Try factorisation first. If it does not factor, use the quadratic formula. Completing the square explains where the formula comes from."],
      ["判別式只談實根的個數，不代替求解。", "The discriminant counts real roots. It does not replace solving."],
    ],
    formulas: [
      { name: ["二次方程公式", "Quadratic formula"], tex: String.raw`x=\dfrac{-b\pm\sqrt{b^{2}-4ac}}{2a}`, when: ["a ≠ 0。先把方程寫成標準形。", "a ≠ 0. Write the equation in standard form first."] },
      { name: ["判別式", "Discriminant"], tex: String.raw`\Delta=b^{2}-4ac`, when: ["Δ > 0 兩個不等實根；Δ = 0 重根；Δ < 0 沒有實根。", "Δ > 0 two distinct real roots; Δ = 0 a repeated real root; Δ < 0 no real root."] },
      { name: ["配方", "Completing the square"], tex: String.raw`x^{2}+px=\left(x+\dfrac{p}{2}\right)^{2}-\left(\dfrac{p}{2}\right)^{2}`, when: ["用來把含 x 的項收成完全平方。", "Use it to gather the x terms into a perfect square."] },
    ],
    reminders: [
      ["未知數是 x。已知的是 a、b、c。關係是整式等於零。", "The unknown is x. The knowns are a, b and c. The relation is that the polynomial equals zero."],
      ["因式乘積為零時，每個因式各自可以為零。不要把兩邊再除以一個可能為零的式。", "If a product of factors is zero, each factor may be zero. Do not divide by an expression that might be zero."],
    ],
    illustration: {
      stem: ["解 x² − 5x + 6 = 0。", "Solve x² − 5x + 6 = 0."],
      locate: ["這是 a = 1、b = −5、c = 6。兩個數的積是 6、和是 −5，所以左方可以分解。", "Here a = 1, b = −5 and c = 6. Two numbers with product 6 and sum −5 factor the left side."],
      steps: [
        { methodId: "factorisation", tex: String.raw`(x-2)(x-3)=0`, note: ["2 與 3 的積是 6，和是 5，配合中間項的負號。", "2 and 3 multiply to 6 and add to 5, matching the minus sign on the middle term."] },
        { methodId: "factorisation", tex: String.raw`x=2\quad\text{or}\quad x=3`, note: ["乘積為零，所以其中一個因式為零。", "The product is zero, so one of the factors is zero."] },
      ],
      closing: ["方程的解是 x = 2 或 x = 3。", "The solutions are x = 2 or x = 3."],
    },
    methods: ["factorisation", "completing-the-square", "quadratic-formula", "discriminant"],
  }),
  lesson({
    topicId: "cp-02",
    recap: [
      "函數把每個允許的輸入對上唯一的輸出。二次函數 y = ax² + bx + c 的圖像是拋物線。",
      "A function pairs each allowed input with exactly one output. The graph of y = ax² + bx + c is a parabola.",
    ],
    facts: [
      ["a > 0 開口向上，a < 0 開口向下。", "If a > 0 the parabola opens upwards. If a < 0 it opens downwards."],
      ["對稱軸穿過頂點。頂點的 x 坐標是 −b/(2a)。", "The axis of symmetry passes through the vertex. The x-coordinate of the vertex is −b/(2a)."],
    ],
    formulas: [
      { name: ["對稱軸", "Axis of symmetry"], tex: String.raw`x=-\dfrac{b}{2a}`, when: ["用於 y = ax² + bx + c，a ≠ 0。", "For y = ax² + bx + c with a ≠ 0."] },
      { name: ["函數值", "Function value"], tex: String.raw`y=f(x)`, when: ["把輸入代入 f，得到唯一輸出。", "Substitute the input into f to get the single output."] },
    ],
    reminders: [
      ["先認 a 的正負，再找對稱軸，最後把該 x 代入求頂點的 y。", "Read the sign of a, then the axis of symmetry, then substitute that x to get the vertex height."],
      ["圖像不是另一條方程。它只是函數的點 (x, f(x)) 的集合。", "The graph is not a second equation. It is the set of points (x, f(x))."],
    ],
    illustration: {
      preset: "parabola",
      caption: ["y = x² − 4x + 3 的草圖，標出對稱軸。", "A sketch of y = x² − 4x + 3 with the axis of symmetry marked."],
      stem: ["y = x² − 4x + 3。求頂點。", "For y = x² − 4x + 3, find the vertex."],
      locate: ["a = 1 > 0，開口向上。未知的是頂點。關係是對稱軸 x = −b/(2a)。", "a = 1 > 0, so it opens upwards. The unknown is the vertex. The relation is the axis x = −b/(2a)."],
      steps: [
        { methodId: "axis-of-symmetry", tex: String.raw`x=-\dfrac{-4}{2\cdot 1}=2`, note: ["b = −4。對稱軸是 x = 2。", "b = −4. The axis is x = 2."] },
        { methodId: "vertex", tex: String.raw`y=2^{2}-4\cdot 2+3=-1`, note: ["把 x = 2 代入原式，得到頂點的高。", "Substitute x = 2 into the original expression to get the height of the vertex."] },
      ],
      closing: ["頂點是 (2, −1)。", "The vertex is (2, −1)."],
    },
    methods: ["function-notation", "axis-of-symmetry", "vertex"],
  }),
  lesson({
    topicId: "cp-03",
    recap: [
      "指數函數 y = aˣ（a > 0 且 a ≠ 1）與對數函數互為逆運算。對數是「a 的多少次方等於這個數」。",
      "The exponential y = aˣ (a > 0, a ≠ 1) and the logarithm are inverse operations. A logarithm asks which power of a gives the number.",
    ],
    facts: [
      ["先用指數律化簡，再決定要不要寫成對數。", "Simplify with index laws before you decide to write a logarithm."],
      ["換底不改變數值，只改變書寫的底。", "Change of base does not change the value. It only changes the base you write."],
    ],
    formulas: [
      { name: ["指數律", "An index law"], tex: String.raw`a^{m}a^{n}=a^{m+n}`, when: ["同底的積，指數相加。", "For a product of the same base, add the indices."] },
      { name: ["對數定義", "Definition of a logarithm"], tex: String.raw`y=\log_{a}x\iff a^{y}=x`, when: ["a > 0，a ≠ 1，x > 0。", "a > 0, a ≠ 1, and x > 0."] },
      { name: ["換底", "Change of base"], tex: String.raw`\log_{b}a=\dfrac{\log_{k}a}{\log_{k}b}`, when: ["k > 0，k ≠ 1，b > 0，b ≠ 1。", "k > 0, k ≠ 1, b > 0, b ≠ 1."] },
    ],
    reminders: [
      ["未知數若在指數位置，取對數，或把兩邊寫成同底的冪。", "If the unknown is in the index, take a logarithm, or write both sides as powers of the same base."],
      ["對數的真數必須為正。定位時先寫出這個限制。", "The argument of a logarithm must be positive. Write that restriction when you locate the problem."],
    ],
    illustration: {
      preset: "exponential",
      caption: ["y = 2ˣ 經過 (0, 1)，底大於 1 時上升。", "y = 2ˣ passes through (0, 1) and rises when the base is greater than 1."],
      stem: ["解 2ˣ = 8。", "Solve 2ˣ = 8."],
      locate: ["未知數在指數。8 是 2 的冪，所以兩邊可以寫成同底。", "The unknown is in the index. 8 is a power of 2, so both sides can share that base."],
      steps: [
        { methodId: "index-laws", tex: String.raw`2^{x}=2^{3}`, note: ["8 = 2³。底相同就可以比較指數。", "8 = 2³. Equal bases let you compare indices."] },
        { methodId: "logarithm", tex: String.raw`x=3`, note: ["同底的指數函數是一對一的。", "An exponential with a fixed base is one-to-one."] },
      ],
      closing: ["x = 3。", "x = 3."],
    },
    methods: ["index-laws", "logarithm", "change-of-base"],
  }),
  lesson({
    topicId: "cp-04",
    recap: [
      "多項式可以做除法。除式是一次式 x − a 時，餘數就是 f(a)，不必做完整除法。",
      "Polynomials can be divided. When the divisor is the linear factor x − a, the remainder is f(a), so a full division is unnecessary.",
    ],
    facts: [
      ["餘式定理先求餘數。因式定理是餘數為零的特別情形。", "The remainder theorem finds the remainder. The factor theorem is the case when that remainder is zero."],
      ["f(a) = 0 才表示 x − a 是因式。", "f(a) = 0 is what tells you that x − a is a factor."],
    ],
    formulas: [
      { name: ["除法算法", "Division identity"], tex: String.raw`f(x)=(x-a)q(x)+r`, when: ["r 是常數餘數。", "r is a constant remainder."] },
      { name: ["餘式定理", "Remainder theorem"], tex: String.raw`r=f(a)`, when: ["除式是 x − a。", "The divisor is x − a."] },
      { name: ["因式定理", "Factor theorem"], tex: String.raw`f(a)=0\iff (x-a)\text{ is a factor}`, when: ["用來拆因式或驗根。", "Use it to factor or to test a root."] },
    ],
    reminders: [
      ["先指出除式是不是 x − a。是的話，未知的餘數等於 f(a)。", "First see whether the divisor is x − a. If it is, the unknown remainder equals f(a)."],
      ["不要把 f(a) 和商式混在一起。f(a) 只是餘數。", "Do not mix f(a) with the quotient. f(a) is only the remainder."],
    ],
    illustration: {
      stem: ["f(x) = x³ − 2x + 1。f(x) 除以 x − 1 的餘數是多少？", "f(x) = x³ − 2x + 1. What is the remainder when f(x) is divided by x − 1?"],
      locate: ["除式是 x − 1，所以 a = 1。餘數是 f(1)，不必長除法。", "The divisor is x − 1, so a = 1. The remainder is f(1). Long division is not needed."],
      steps: [
        { methodId: "remainder-theorem", tex: String.raw`r=f(1)`, note: ["餘式定理把 a 代入。", "The remainder theorem substitutes a."] },
        { methodId: "substitution", tex: String.raw`f(1)=1-2+1=0`, note: ["逐項代入，再相加。", "Substitute term by term, then add."] },
      ],
      closing: ["餘數是 0。因此 x − 1 也是 f(x) 的因式。", "The remainder is 0. So x − 1 is also a factor of f(x)."],
    },
    methods: ["polynomial-division", "remainder-theorem", "factor-theorem", "substitution"],
  }),
  lesson({
    topicId: "cp-05",
    recap: [
      "有些方程換一個新未知數後，就變成二次方程。聯立方程則先分清哪一條是一次，哪一條是二次。",
      "Some equations become quadratic after a change of unknown. For simultaneous equations, first see which equation is linear and which is quadratic.",
    ],
    facts: [
      ["換元之前，寫出新未知數代表什麼，以及它的限制。", "Before substituting, write what the new unknown stands for, and any restriction on it."],
      ["一次式代入二次式，得到的是單一未知數的方程。", "Substitute the linear expression into the quadratic one. You then have one unknown."],
    ],
    formulas: [
      { name: ["換元", "A change of unknown"], tex: String.raw`u=x+\dfrac{1}{x}`, when: ["方程同時出現 x 和 1/x，而且 x ≠ 0。", "The equation contains both x and 1/x, and x ≠ 0."] },
    ],
    reminders: [
      ["先找可以成對的部分，再命名新未知數。解出新未知數後要代回去。", "Find the pair of terms first, then name the new unknown. After solving for it, substitute back."],
      ["聯立時，用一次式表達一個未知數，代入另一條。不要兩條都當二次來展開。", "In a simultaneous pair, express one unknown from the linear equation and substitute. Do not expand both as if they were quadratic."],
    ],
    illustration: {
      stem: ["解 x + 1/x = 3，其中 x ≠ 0。", "Solve x + 1/x = 3, where x ≠ 0."],
      locate: ["左方是一對倒數和。設 u = x + 1/x 還不夠，先乘 x 把分母清掉，得到二次方程。", "The left side is a number plus its reciprocal. Clearing the denominator gives a quadratic."],
      steps: [
        { methodId: "substitution", tex: String.raw`x^{2}-3x+1=0`, note: ["兩邊乘 x，再用移項。x ≠ 0 已經寫明。", "Multiply by x, then rearrange. x ≠ 0 was already stated."] },
        { methodId: "quadratic-formula", tex: String.raw`x=\dfrac{3\pm\sqrt{5}}{2}`, note: ["a = 1，b = −3，c = 1。兩個根都不為零，都保留。", "a = 1, b = −3, c = 1. Neither root is zero, so both stay."] },
      ],
      closing: ["x = (3 + √5)/2 或 x = (3 − √5)/2。", "x = (3 + √5)/2 or x = (3 − √5)/2."],
    },
    methods: ["substitution", "quadratic-formula"],
  }),
  lesson({
    topicId: "cp-06",
    recap: [
      "變分描述兩個或多個量怎樣一起改變。先把文字譯成正變、反變、聯變或部分變，再寫出帶常數 k 的方程。",
      "Variation says how two or more quantities change together. Translate the words into direct, inverse, joint or partial variation, then write an equation with constant k.",
    ],
    facts: [
      ["k 要由一組已知數值求出，不能留在最後答案裡，除非題目只求關係。", "Find k from one known pair. Do not leave k in the final answer unless the question only asks for the relation."],
      ["部分變是「一部分隨 x 變，另一部分不變」。", "Partial variation is one part that changes with x, plus a part that does not."],
    ],
    formulas: [
      { name: ["正變", "Direct variation"], tex: String.raw`y=kx`, when: ["y 隨 x 正變。", "y varies directly as x."] },
      { name: ["反變", "Inverse variation"], tex: String.raw`y=\dfrac{k}{x}`, when: ["y 隨 x 反變，x ≠ 0。", "y varies inversely as x, x ≠ 0."] },
      { name: ["部分變", "Partial variation"], tex: String.raw`y=kx+c`, when: ["y 有一部分隨 x 正變，另一部分是常數。", "Part of y varies directly as x, and the rest is constant."] },
    ],
    reminders: [
      ["先圈出「隨……而變」的句子，決定是正變、反變還是部分變。", "Circle the phrase that says how the quantities vary. That chooses direct, inverse or partial."],
      ["求 k 用一組完整數據。求未知量時才代入第二組。", "Use one complete set of values to find k. Substitute the second set only when you want the unknown quantity."],
    ],
    illustration: {
      stem: ["y 隨 x 正變。x = 4 時 y = 10。求 x = 6 時的 y。", "y varies directly as x. When x = 4, y = 10. Find y when x = 6."],
      locate: ["關係是 y = kx。已知一對 (4, 10) 用來定 k。未知的是 x = 6 時的 y。", "The relation is y = kx. The pair (4, 10) fixes k. The unknown is y when x = 6."],
      steps: [
        { methodId: "direct-variation", tex: String.raw`10=k\cdot 4\Rightarrow k=\dfrac{5}{2}`, note: ["用已知的一對求 k。", "Use the known pair to find k."] },
        { methodId: "substitution", tex: String.raw`y=\dfrac{5}{2}\cdot 6=15`, note: ["k 已定，再代入新的 x。", "k is fixed. Now substitute the new x."] },
      ],
      closing: ["x = 6 時，y = 15。", "When x = 6, y = 15."],
    },
    methods: ["direct-variation", "inverse-variation", "joint-variation", "partial-variation", "substitution"],
  }),
  lesson({
    topicId: "cp-07",
    recap: [
      "等差數列每項相差同一個公差 d。等比數列每項乘同一個公比 r。先分辨是差還是比，再選通項或求和公式。",
      "An arithmetic sequence adds the same common difference d. A geometric sequence multiplies by the same common ratio r. Decide which it is before you choose a term or a sum formula.",
    ],
    facts: [
      ["通項用來找某一項。求和公式用來找前 n 項的和。不要混用。", "The general term finds one term. A sum formula finds the sum of the first n terms. Do not swap them."],
      ["無限等比求和只在 |r| < 1 時使用。", "An infinite geometric sum is used only when |r| < 1."],
    ],
    levelNote: [
      "有限項的通項與求和是這課的基本工具。無限等比數列的求和通常視為非基礎，仍然要會用，但要先檢查 |r| < 1。",
      "General terms and finite sums are the basic tools. The sum to infinity of a geometric sequence is usually treated as non-foundation. You still learn it, and you check |r| < 1 first.",
    ],
    formulas: [
      { name: ["等差通項", "Arithmetic term"], tex: String.raw`T_{n}=a+(n-1)d`, when: ["首項 a，公差 d。", "First term a, common difference d."] },
      { name: ["等差求和", "Arithmetic sum"], tex: String.raw`S_{n}=\dfrac{n}{2}\bigl(2a+(n-1)d\bigr)`, when: ["前 n 項。", "The first n terms."] },
      { name: ["等比通項", "Geometric term"], tex: String.raw`T_{n}=ar^{n-1}`, when: ["首項 a，公比 r。", "First term a, common ratio r."] },
      { name: ["無限等比和", "Infinite geometric sum"], tex: String.raw`S=\dfrac{a}{1-r}\quad(|r|<1)`, when: ["只在公比的絕對值小於 1 時。", "Only when the absolute value of the common ratio is less than 1."] },
    ],
    reminders: [
      ["用相鄰兩項：若差不變就是等差；若比不變就是等比。", "Look at neighbouring terms. A constant difference means arithmetic. A constant ratio means geometric."],
      ["n 是項數，不是末項的值。末項是 Tₙ。", "n is the number of terms, not the value of the last term. The last term is Tₙ."],
    ],
    illustration: {
      stem: ["等差數列首項 5，公差 3。求第 8 項。", "An arithmetic sequence has first term 5 and common difference 3. Find the 8th term."],
      locate: ["這是等差，不是等比。未知的是 T₈。已知 a = 5，d = 3，n = 8。", "This is arithmetic, not geometric. The unknown is T₈. a = 5, d = 3 and n = 8."],
      steps: [
        { methodId: "arithmetic-sequence", tex: String.raw`T_{8}=5+(8-1)\cdot 3`, note: ["通項，不是求和。", "The general term, not the sum."] },
        { methodId: "arithmetic-sequence", tex: String.raw`T_{8}=5+21=26`, note: ["先算 7 個公差，再加首項。", "Count 7 differences, then add the first term."] },
      ],
      closing: ["第 8 項是 26。", "The 8th term is 26."],
    },
    methods: ["arithmetic-sequence", "geometric-sequence"],
  }),
  lesson({
    topicId: "cp-08",
    recap: [
      "不等式保持大小關係，解集通常是一段範圍。線性規畫則在若干線性約束下，找目標式的最大或最小。",
      "An inequality keeps an order, and the solution is usually a range. Linear programming looks for the greatest or least value of an objective under linear constraints.",
    ],
    facts: [
      ["兩邊乘或除以負數時，不等號要轉向。", "If you multiply or divide by a negative number, reverse the inequality sign."],
      ["線性規畫的最優值出現在可行區域的頂點。", "In linear programming the optimum is at a vertex of the feasible region."],
    ],
    levelNote: [
      "一元不等式的基本解法是全體都要學的。線性規畫屬非基礎：仍然要會畫可行區域和比較頂點，只是公開試多把它放在較長的題。",
      "Solving basic inequalities in one unknown is for every student. Linear programming is non-foundation: you still sketch the feasible region and compare vertices, but the public exam usually puts it in a longer item.",
    ],
    formulas: [
      { name: ["目標式", "Objective"], tex: String.raw`P=ax+by`, when: ["在可行區域內求 P 的最大或最小。", "Maximise or minimise P inside the feasible region."] },
    ],
    reminders: [
      ["不等式：先整理成一端為零或變數孤立，再決定範圍。", "For an inequality, rearrange until one side is zero or the variable is alone, then read the range."],
      ["規畫：先把每句限制寫成不等式，再畫邊界。目標式最後才代入頂點。", "For programming, write each restriction as an inequality and draw the boundaries. Substitute vertices into the objective last."],
    ],
    illustration: {
      stem: ["解 3 − 2x > 7。", "Solve 3 − 2x > 7."],
      locate: ["未知數是 x。兩邊會除以 −2，所以不等號要轉向。這不是線性規畫。", "The unknown is x. Dividing by −2 will reverse the sign. This is not linear programming."],
      steps: [
        { methodId: "inequality", tex: String.raw`-2x>4`, note: ["兩邊減 3。", "Subtract 3 from both sides."] },
        { methodId: "inequality", tex: String.raw`x<-2`, note: ["除以 −2，不等號轉向。", "Divide by −2 and reverse the sign."] },
      ],
      closing: ["解是 x < −2。", "The solution is x < −2."],
    },
    methods: ["inequality", "linear-programming"],
  }),
  lesson({
    topicId: "cp-09",
    recap: [
      "函數圖像的變換，是在已知 y = f(x) 的形狀上做平移、反射或伸縮。也可以用圖像看方程或不等式的解。",
      "Transformations of graphs move, reflect or stretch a known y = f(x). A graph can also show the solution of an equation or an inequality.",
    ],
    facts: [
      ["加在函數外的常數，上下移。加在括號裡的常數，左右移，方向和符號相反。", "A constant outside the function shifts up or down. A constant inside the brackets shifts left or right, opposite to the sign."],
      ["y = −f(x) 對 x 軸反射。y = f(−x) 對 y 軸反射。", "y = −f(x) reflects in the x-axis. y = f(−x) reflects in the y-axis."],
    ],
    formulas: [
      { name: ["上下平移", "Vertical shift"], tex: String.raw`y=f(x)+k`, when: ["k > 0 向上。", "If k > 0, shift up."] },
      { name: ["左右平移", "Horizontal shift"], tex: String.raw`y=f(x+k)`, when: ["k > 0 向左。", "If k > 0, shift left."] },
    ],
    reminders: [
      ["先認原圖的頂點或截距，再問變換動的是 x 還是整個 y。", "Mark a vertex or an intercept on the original graph, then ask whether the change acts on x or on the whole y."],
      ["用圖像解 f(x) = g(x)，就是找兩條曲線的交點的 x。", "Solving f(x) = g(x) from graphs means reading the x-coordinates where the curves meet."],
    ],
    illustration: {
      preset: "parabola",
      caption: ["把 y = x² 的頂點平移，可對照 y = (x − 2)²。", "Shifting the vertex of y = x² matches y = (x − 2)²."],
      stem: ["已知 y = x² 的頂點在原點。y = (x − 2)² 的頂點在哪裡？", "The vertex of y = x² is the origin. Where is the vertex of y = (x − 2)²?"],
      locate: ["這是 f(x) = x² 寫成 f(x − 2)。括號內是 x − 2，圖像向右移。", "This is f(x) = x² written as f(x − 2). Inside the brackets, x − 2 shifts the graph to the right."],
      steps: [
        { methodId: "graph-transformation", tex: String.raw`y=f(x-2)`, note: ["對照 y = f(x + k)，這裡 k = −2，所以向右 2 單位。", "Compared with y = f(x + k), here k = −2, so the shift is 2 units right."] },
        { methodId: "vertex", tex: String.raw`(0,0)\mapsto(2,0)`, note: ["原頂點的 x 加 2，y 不變。", "Add 2 to the x-coordinate of the original vertex. y stays the same."] },
      ],
      closing: ["頂點是 (2, 0)。", "The vertex is (2, 0)."],
    },
    methods: ["graph-transformation", "vertex"],
  }),
];
