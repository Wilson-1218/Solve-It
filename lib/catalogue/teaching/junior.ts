import { lesson } from "../lesson-build";

export const juniorLessons = [
  lesson({
    topicId: "j-01",
    recap: ["基礎計算把整數和小數的四則運算做準，並知道先乘除、後加減，括號最優先。", "Basic computation keeps the four operations on whole numbers and decimals accurate. Multiply and divide before you add and subtract. Brackets come first."],
    facts: [
      ["同一層運算由左做到右。", "At the same level, work from left to right."],
      ["估算可以用來檢查算式有沒有進錯位。", "An estimate can catch a place-value slip."],
    ],
    formulas: [
      { name: ["運算次序", "Order of operations"], when: ["括號，然後乘除，最後加減。", "Brackets, then multiplication and division, then addition and subtraction."] },
    ],
    reminders: [
      ["先標出括號和乘除，再決定第一步算哪一段。", "Mark brackets and multiplications first, then decide which piece is step one."],
    ],
    illustration: {
      stem: ["計算 4 + 6 × 2。", "Calculate 4 + 6 × 2."],
      locate: ["沒有括號。乘先於加。未知的是整句的值。", "There are no brackets. Multiplication comes before addition. The unknown is the value of the whole expression."],
      steps: [
        { methodId: "order-of-operations", tex: String.raw`6\times 2=12`, note: ["沒有括號時，乘法先於加法。", "Without brackets, multiplication comes before addition."] },
        { methodId: "order-of-operations", tex: String.raw`4+12=16`, note: ["乘法做完才加。", "Add only after the product is known."] },
      ],
      closing: ["結果是 16。", "The result is 16."],
    },
    methods: ["order-of-operations", "estimation"],
  }),
  lesson({
    topicId: "j-02",
    recap: ["有向數帶有方向：正和負。數線上向右為正、向左為負。減一個數等於加上它的相反數。", "Directed numbers carry a direction: positive or negative. On a number line, right is positive and left is negative. Subtracting a number is adding its opposite."],
    facts: [
      ["同號相加，和的符號照舊。異號相加，取絕對值較大者的符號。", "Same signs: add and keep the sign. Different signs: subtract the absolute values and keep the sign of the larger absolute value."],
      ["負負得正，用在乘除。", "A negative times a negative is positive. That is for multiplication and division."],
    ],
    formulas: [
      { name: ["相反數", "Opposite"], tex: String.raw`a+(-a)=0`, when: ["任何有向數和它的相反數相加為零。", "Any directed number plus its opposite is zero."] },
    ],
    reminders: [
      ["先看運算是加還是乘。加法看符號是否相同，乘法看負號的個數。", "See whether the operation is addition or multiplication. Addition looks at whether the signs match. Multiplication counts the minus signs."],
    ],
    illustration: {
      stem: ["計算 −7 + 4。", "Calculate −7 + 4."],
      locate: ["這是異號相加。絕對值 7 大於 4，結果取負。", "These have different signs. The absolute value 7 is greater than 4, so the result is negative."],
      steps: [
        { methodId: "directed-numbers", tex: String.raw`7-4=3`, note: ["先比絕對值。", "Compare absolute values first."] },
        { methodId: "directed-numbers", tex: String.raw`-7+4=-3`, note: ["較大的絕對值來自 −7。", "The larger absolute value comes from −7."] },
      ],
      closing: ["結果是 −3。", "The result is −3."],
    },
    methods: ["directed-numbers"],
  }),
  lesson({
    topicId: "j-03",
    recap: ["近似值是按指定的準確度捨入。數值估算則在計算前把數換成容易算的近似，用來檢查結果是否合理。", "An approximate value is a number rounded to a stated accuracy. Numerical estimation replaces numbers by easy approximations before you calculate, so you can check that a result is reasonable."],
    facts: [
      ["有效數字從第一個非零數字數起。", "Significant figures start at the first non-zero digit."],
      ["估算不是精確值。答案要寫明是估計。", "An estimate is not an exact value. Say that it is an estimate."],
    ],
    formulas: [
      { name: ["三位有效數字", "Three significant figures"], when: ["保留三位有效數字，下一位用四捨五入。", "Keep three significant figures and round the next digit."] },
    ],
    reminders: [
      ["先數有效數字的起點，再決定保留到哪一位。", "Find where the significant figures start, then decide where to stop."],
      ["估算時，每個數只改到方便相乘的近似，例如一位有效數字。", "For an estimate, change each number only as far as an easy product, often one significant figure."],
    ],
    illustration: {
      stem: ["把 0.04816 寫成三位有效數字。", "Write 0.04816 to three significant figures."],
      locate: ["第一個非零數字是 4。三位有效數字是 4、8、1，下一位是 6，要進一。", "The first non-zero digit is 4. The three significant figures are 4, 8 and 1. The next digit is 6, so round up."],
      steps: [
        { methodId: "significant-figures", tex: String.raw`0.0481\dot{6}`, note: ["從 4 起數三位，看到下一位 6。", "Count three figures from 4, and look at the next digit 6."] },
        { methodId: "significant-figures", tex: String.raw`0.0482`, note: ["1 進成 2。前面的零不是有效數字，但要保留位置。這是捨入，不是估算。", "1 rounds up to 2. The zeros in front are not significant, but they keep the place. This is rounding, not an estimate."] },
      ],
      closing: ["三位有效數字是 0.0482。", "To three significant figures the value is 0.0482."],
    },
    methods: ["significant-figures", "estimation"],
  }),
  lesson({
    topicId: "j-04",
    recap: ["有理數可以寫成兩個整數的比。無理數不能。在數線上，實數包括這兩類。", "A rational number can be written as a ratio of two integers. An irrational number cannot. On the number line, the real numbers include both."],
    facts: [
      ["有限小數和循環小數是有理數。", "Terminating decimals and recurring decimals are rational."],
      ["√2 這類開不盡的方根是無理數。把無理數相加，不一定仍是無理數。", "Roots that do not simplify, such as √2, are irrational. A sum of irrationals need not be irrational."],
    ],
    formulas: [
      { name: ["有理數", "Rational number"], tex: String.raw`\dfrac{p}{q}\quad(q\neq 0)`, when: ["p、q 是整數。", "p and q are integers."] },
      { name: ["方根相乘", "Product of square roots"], tex: String.raw`\sqrt{a}\times\sqrt{b}=\sqrt{ab}`, when: ["a ≥ 0，b ≥ 0。用來化簡，不把無理數變成有理數，除非乘積是完全平方。", "a ≥ 0 and b ≥ 0. This simplifies a product. The result is rational only when the product is a perfect square."] },
    ],
    reminders: [
      ["先問能不能寫成整數比。能就是有理數。", "Ask whether it can be written as a ratio of integers. If it can, it is rational."],
    ],
    illustration: {
      stem: ["√9 是不是有理數？", "Is √9 rational?"],
      locate: ["先把方根化簡。若結果是整數，就可以寫成整數比。", "Simplify the root first. If the result is an integer, it can be written as a ratio of integers."],
      steps: [
        { methodId: "surd", tex: String.raw`\sqrt{9}=3=\dfrac{3}{1}`, note: ["9 是完全平方。分母不是零。", "9 is a perfect square. The denominator is not zero."] },
      ],
      closing: ["√9 是有理數。", "√9 is rational."],
    },
    methods: ["surd"],
  }),
  lesson({
    topicId: "j-05",
    recap: ["百分法把一個數寫成每一百份中的多少份。增減後的量，用原數乘 (1 ± 百分率)。", "Percentages write a number as so many parts per hundred. After a percentage change, multiply the original amount by (1 ± the percentage)."],
    facts: [
      ["百分率要先化成小數或分數再乘。", "Turn the percentage into a decimal or a fraction before you multiply."],
      ["「增加了 20%」是乘 1.2，不是乘 0.2 就算完成。", "“Increased by 20%” means multiply by 1.2. Multiplying by 0.2 only finds the increase."],
    ],
    formulas: [
      { name: ["百分變化", "Percentage change"], tex: String.raw`\text{new}=\text{original}\times\left(1\pm\dfrac{r}{100}\right)`, when: ["r 是增加或減少的百分率。", "r is the percentage increase or decrease."] },
    ],
    reminders: [
      ["先分清求的是增加的部分，還是增加後的總額。", "See whether you need the increase itself, or the amount after the increase."],
    ],
    illustration: {
      stem: ["一件 200 元的物件加價 15%。新售價是多少？", "An item costs $200 and the price rises by 15%. What is the new price?"],
      locate: ["求的是加價後的總額，不是只求 15% 那一截。原價 200，乘 1.15。", "You need the price after the rise, not only the 15% piece. Multiply 200 by 1.15."],
      steps: [
        { methodId: "percentage", tex: String.raw`1+\dfrac{15}{100}=1.15`, note: ["增加，所以用 1 加百分率。", "It is an increase, so add the percentage to 1."] },
        { methodId: "percentage", tex: String.raw`200\times 1.15=230`, note: ["原價乘這個倍數。", "Multiply the original price by that factor."] },
      ],
      closing: ["新售價是 230 元。", "The new price is $230."],
    },
    methods: ["percentage"],
  }),
  lesson({
    topicId: "j-06",
    recap: ["率是兩種不同單位的比較，例如速度。比是同類量的比較。比例則是兩個比相等。", "A rate compares quantities in different units, such as speed. A ratio compares quantities of the same kind. A proportion says two ratios are equal."],
    facts: [
      ["比可以約簡，像分數一樣。", "A ratio can be simplified, as a fraction can."],
      ["按比分配時，先求總份數。", "To share in a ratio, first find the total number of parts."],
    ],
    formulas: [
      { name: ["比", "Ratio"], tex: String.raw`a:b=\dfrac{a}{b}`, when: ["b ≠ 0。", "b ≠ 0."] },
      { name: ["速率", "Speed"], tex: String.raw`\text{speed}=\dfrac{\text{distance}}{\text{time}}`, when: ["率的一種。單位要一致。", "One kind of rate. Keep the units consistent."] },
    ],
    reminders: [
      ["先看單位是否相同。相同才是比，不同才是率。", "See whether the units match. Matching units mean a ratio. Different units mean a rate."],
      ["比例式裡，內項之積等於外項之積。", "In a proportion, the product of the means equals the product of the extremes."],
    ],
    illustration: {
      stem: ["把 84 元按 2 : 5 分給甲和乙。乙得多少？", "Share $84 in the ratio 2 : 5. How much does the second person get?"],
      locate: ["這是比，不是率。總份數是 2 + 5。乙佔 5 份。", "This is a ratio, not a rate. The total number of parts is 2 + 5. The second share is 5 parts."],
      steps: [
        { methodId: "ratio", tex: String.raw`2+5=7`, note: ["先求總份數。", "Find the total number of parts first."] },
        { methodId: "ratio", tex: String.raw`84\times\dfrac{5}{7}=60`, note: ["乙佔其中 5 份。", "The second person has 5 of those parts."] },
      ],
      closing: ["乙得 60 元。", "The second person gets $60."],
    },
    methods: ["ratio", "rate"],
  }),
  lesson({
    topicId: "j-07",
    recap: ["代數式用字母代表數。同類項才可以合併。乘式時，每一項都要乘到。", "An algebraic expression uses letters for numbers. Only like terms combine. When you expand a product, every term must be multiplied."],
    facts: [
      ["同類項的字母和次數都相同。", "Like terms have the same letters with the same powers."],
      ["展開後再合併，不要在括號還沒乘開時合併括號內外。", "Expand first, then collect. Do not combine a term outside a bracket with a term still inside."],
    ],
    formulas: [
      { name: ["分配律", "Distributive law"], tex: String.raw`a(b+c)=ab+ac`, when: ["去掉括號。", "Removing brackets."] },
    ],
    reminders: [
      ["先認哪幾項同類，再做加減。乘法分開處理。", "See which terms are like before you add or subtract. Handle products separately."],
    ],
    illustration: {
      stem: ["化簡 3x + 2(x − 4)。", "Simplify 3x + 2(x − 4)."],
      locate: ["括號要先乘開。然後 3x 和 2x 才是同類項。", "Expand the bracket first. Then 3x and 2x are like terms."],
      steps: [
        { methodId: "algebraic-expression", tex: String.raw`2(x-4)=2x-8`, note: ["2 乘括號裡的每一項，包括 −4。", "2 multiplies every term in the bracket, including −4."] },
        { methodId: "algebraic-expression", tex: String.raw`3x+2x-8=5x-8`, note: ["括號去掉之後，3x 和 2x 才是同類項。", "After the bracket is gone, 3x and 2x are like terms."] },
      ],
      closing: ["化簡後是 5x − 8。", "The simplified form is 5x − 8."],
    },
    methods: ["algebraic-expression"],
  }),
  lesson({
    topicId: "j-08",
    recap: ["一元一次方程只含一個未知數，而且未知數的次數是 1。目標是把未知數孤立在一邊。", "A linear equation in one unknown has one unknown, to the power 1. The aim is to leave that unknown alone on one side."],
    facts: [
      ["兩邊做同一運算，方程仍然成立。", "Do the same operation to both sides and the equation still holds."],
      ["先去括號和分母，再移項。", "Clear brackets and denominators before you collect terms."],
    ],
    formulas: [
      { name: ["一次方程", "Linear equation"], tex: String.raw`ax+b=0\quad(a\neq 0)`, when: ["解是 x = −b/a。", "The solution is x = −b/a."] },
    ],
    reminders: [
      ["未知數只有一個。先指出它，再決定要移走哪些項。", "There is one unknown. Name it, then decide which terms must move."],
    ],
    illustration: {
      stem: ["解 2x + 5 = 17。", "Solve 2x + 5 = 17."],
      locate: ["未知數是 x，次數是 1。先把 5 移到右邊。", "The unknown is x, to the power 1. Move 5 to the right first."],
      steps: [
        { methodId: "linear-equation", tex: String.raw`2x=12`, note: ["兩邊減 5。", "Subtract 5 from both sides."] },
        { methodId: "linear-equation", tex: String.raw`x=6`, note: ["兩邊除以 2。", "Divide both sides by 2."] },
      ],
      closing: ["x = 6。", "x = 6."],
    },
    methods: ["linear-equation"],
  }),
  lesson({
    topicId: "j-09",
    recap: ["二元一次方程有兩個未知數。一條方程不夠，要兩條。消元法或代入法都可以把未知數減到一個。", "A linear equation in two unknowns needs a second equation. Elimination or substitution reduces the pair to one unknown."],
    facts: [
      ["代入法：由一條方程寫出一個未知數，代入另一條。", "Substitution: express one unknown from one equation and put it into the other."],
      ["消元法：把兩條方程配成某個未知數的係數相同，再相減。", "Elimination: match the coefficients of one unknown, then subtract."],
    ],
    formulas: [
      { name: ["二元一次方程", "Linear equation in two unknowns"], tex: String.raw`ax+by=c`, when: ["要和另一條同類方程一起解。", "Solve it together with a second equation of the same kind."] },
    ],
    reminders: [
      ["先選消哪一個未知數。係數已經相同或容易配成相同的那個，優先消去。", "Choose which unknown to remove. Prefer the one whose coefficients already match, or nearly match."],
    ],
    illustration: {
      stem: ["解 x + y = 5 和 x − y = 1。", "Solve x + y = 5 and x − y = 1."],
      locate: ["兩條都是一次。y 的係數是 1 和 −1，相加可以消去 y。", "Both are linear. The coefficients of y are 1 and −1, so adding removes y."],
      steps: [
        { methodId: "elimination", tex: String.raw`(x+y)+(x-y)=5+1`, note: ["兩式相加，y 與 −y 消去。", "Add the equations. y and −y cancel."] },
        { methodId: "elimination", tex: String.raw`2x=6\Rightarrow x=3`, note: ["先得到一個未知數。", "One unknown is found first."] },
        { methodId: "substitution", tex: String.raw`3+y=5\Rightarrow y=2`, note: ["把 x = 3 代回 x + y = 5。", "Put x = 3 back into x + y = 5."] },
      ],
      closing: ["x = 3，y = 2。", "x = 3 and y = 2."],
    },
    methods: ["elimination", "substitution", "linear-equation"],
  }),
  lesson({
    topicId: "j-10",
    recap: ["整數指數律處理同底的乘、除和乘方。零指數等於 1。負指數是倒數。", "Laws of integral indices cover products, quotients and powers of the same base. A zero index equals 1. A negative index is a reciprocal."],
    facts: [
      ["底相同才能把指數相加或相減。", "Add or subtract indices only when the bases are the same."],
      ["(aᵐ)ⁿ 是指數相乘，不是相加。", "(aᵐ)ⁿ multiplies the indices. It does not add them."],
    ],
    formulas: [
      { name: ["同底相乘", "Product"], tex: String.raw`a^{m}a^{n}=a^{m+n}`, when: ["a ≠ 0。", "a ≠ 0."] },
      { name: ["同底相除", "Quotient"], tex: String.raw`\dfrac{a^{m}}{a^{n}}=a^{m-n}`, when: ["同底才可以相減指數。", "Subtract indices only for the same base."] },
      { name: ["冪的乘方", "Power of a power"], tex: String.raw`(a^{m})^{n}=a^{mn}`, when: ["指數相乘。", "Multiply the indices."] },
      { name: ["負指數", "Negative index"], tex: String.raw`a^{-n}=\dfrac{1}{a^{n}}`, when: ["n 是正整數，a ≠ 0。", "n is a positive integer and a ≠ 0."] },
      { name: ["零指數", "Zero index"], tex: String.raw`a^{0}=1`, when: ["a ≠ 0。", "a ≠ 0."] },
    ],
    reminders: [
      ["先看底是否相同。不同底就不要把指數相加。", "Check that the bases match. If they do not, do not add the indices."],
    ],
    illustration: {
      stem: ["化簡 2³ × 2⁴。", "Simplify 2³ × 2⁴."],
      locate: ["同底 2。用指數相加。", "The base 2 is the same. Add the indices."],
      steps: [
        { methodId: "index-laws", tex: String.raw`2^{3+4}=2^{7}`, note: ["乘積，指數相加。", "A product, so add the indices."] },
        { methodId: "index-laws", tex: String.raw`2^{7}=128`, note: ["若題目要數值，再算出冪。", "If a number is wanted, evaluate the power."] },
      ],
      closing: ["2⁷ = 128。", "2⁷ = 128."],
    },
    methods: ["index-laws"],
  }),
  lesson({
    topicId: "j-11",
    recap: ["多項式是有限個單項的和。次數是最高次項的次數。同類項合併後，通常按次數由高到低排列。", "A polynomial is a finite sum of terms. Its degree is the degree of the highest term. After like terms are collected, write the powers in descending order."],
    facts: [
      ["只有同類項可以加減。", "Only like terms can be added or subtracted."],
      ["乘多項式時，次數相加。", "When terms are multiplied, add the degrees."],
    ],
    formulas: [
      { name: ["次數", "Degree"], when: ["看最高次項，不是看係數。", "Look at the highest power, not the coefficient."] },
    ],
    reminders: [
      ["先合併同類項，再讀次數。常數的次數是 0。", "Collect like terms before you read the degree. A constant has degree 0."],
    ],
    illustration: {
      stem: ["化簡 (2x² + 3x) + (x² − 5x + 1)，並說出次數。", "Simplify (2x² + 3x) + (x² − 5x + 1) and state the degree."],
      locate: ["x² 項同類，x 項同類。未知的是合併後的多項式和它的次數。", "The x² terms are like, and the x terms are like. The unknowns are the simplified polynomial and its degree."],
      steps: [
        { methodId: "algebraic-expression", tex: String.raw`3x^{2}-2x+1`, note: ["2x² + x² = 3x²，3x − 5x = −2x。", "2x² + x² = 3x² and 3x − 5x = −2x."] },
        { methodId: "algebraic-expression", tex: String.raw`\text{degree}=2`, note: ["最高次是 2。", "The highest power is 2."] },
      ],
      closing: ["多項式是 3x² − 2x + 1，次數是 2。", "The polynomial is 3x² − 2x + 1, of degree 2."],
    },
    methods: ["algebraic-expression"],
  }),
  lesson({
    topicId: "j-12",
    recap: ["恆等式對所有允許的數值都成立，方程則只對某些未知數成立。證明恆等式時，通常把一邊化成另一邊。", "An identity is true for every allowed value. An equation is true only for some unknowns. To prove an identity, usually change one side into the other."],
    facts: [
      ["方程用未知數求解。恆等式用字母的一般值來化簡。", "An equation is solved for an unknown. An identity is simplified for a general value of the letter."],
      ["若兩邊展開後完全相同，就是恆等式。", "If both sides expand to the same expression, it is an identity."],
    ],
    formulas: [
      { name: ["平方差", "Difference of squares"], tex: String.raw`(a-b)(a+b)=a^{2}-b^{2}`, when: ["兩邊始終相等。", "Both sides are always equal."] },
    ],
    reminders: [
      ["先看題目要你「解」還是「證明」。證明就不要把字母當成一個特定的根。", "See whether you must solve or prove. A proof does not treat the letter as one particular root."],
    ],
    illustration: {
      stem: ["證明 (x − 1)(x + 1) = x² − 1。", "Show that (x − 1)(x + 1) = x² − 1."],
      locate: ["這是恆等式，不是解方程。把左方乘開，看是否等於右方。", "This is an identity, not an equation to solve. Expand the left side and compare it with the right."],
      steps: [
        { methodId: "identity", tex: String.raw`(x-1)(x+1)=x^{2}+x-x-1`, note: ["每項相乘。", "Multiply every term."] },
        { methodId: "identity", tex: String.raw`x^{2}-1`, note: ["中間項消去。", "The middle terms cancel."] },
      ],
      closing: ["左方化成右方，所以是恆等式。", "The left side becomes the right side, so it is an identity."],
    },
    methods: ["identity", "algebraic-expression"],
  }),
  lesson({
    topicId: "j-13",
    recap: ["公式用字母把關係寫成一行。代入是把已知數放進公式。主項變換是把公式改寫成另一個字母在一邊。", "A formula writes a relation in one line of letters. Substitution puts known numbers into it. Changing the subject rewrites the formula so another letter stands alone."],
    facts: [
      ["代入前，先對齊每個字母代表什麼。", "Before substituting, match each letter with what it stands for."],
      ["改主項時，運算的次序和求值相反：後做的先還原。", "When you change the subject, undo the operations in reverse order."],
    ],
    formulas: [
      { name: ["改主項", "Changing the subject"], tex: String.raw`A=\pi r^{2}\Rightarrow r=\sqrt{\dfrac{A}{\pi}}`, when: ["r > 0。先除，再開方。", "r > 0. Divide first, then take the square root."] },
    ],
    reminders: [
      ["未知的是哪一個字母，那個字母就是要求的主項。", "Whichever letter is unknown is the subject you need."],
      ["數值代入放在主項已經孤立之後，比較不容易出錯。", "Substitute numbers after the subject is alone. That is harder to mess up."],
    ],
    illustration: {
      stem: ["A = lb。已知 A = 24，l = 6，求 b。", "A = lb. Given A = 24 and l = 6, find b."],
      locate: ["未知的是 b。先把 b 改成主項，再代入。", "The unknown is b. Make b the subject, then substitute."],
      steps: [
        { methodId: "formula", tex: String.raw`b=\dfrac{A}{l}`, note: ["兩邊除以 l。l ≠ 0。", "Divide both sides by l. l ≠ 0."] },
        { methodId: "substitution", tex: String.raw`b=\dfrac{24}{6}=4`, note: ["已知數代入。", "Put in the known numbers."] },
      ],
      closing: ["b = 4。", "b = 4."],
    },
    methods: ["formula", "substitution"],
  }),
  lesson({
    topicId: "j-14",
    recap: ["一元一次不等式的解是一段範圍，不是單一個數。處理方法和一次方程相似，但乘除負數時不等號要轉向。", "The solution of a linear inequality in one unknown is a range, not a single number. The steps are like a linear equation, except that multiplying or dividing by a negative number reverses the sign."],
    facts: [
      ["數線上，解集用空心或實心點表示等號是否包含。", "On a number line, an open or closed dot shows whether equality is included."],
      ["這是一個未知數。兩個未知數的線性規畫不在這課。", "There is one unknown. Linear programming in two unknowns is not this unit."],
    ],
    formulas: [
      { name: ["乘以負數", "Multiplying by a negative"], tex: String.raw`k<0,\ A>B\Rightarrow kA<kB`, when: ["兩邊乘或除以負數時，不等號轉向。正數則不轉向。", "If both sides are multiplied or divided by a negative number, reverse the inequality. A positive number does not reverse it."] },
    ],
    reminders: [
      ["先看即將乘除的數是正還是負。正數不轉向。", "Look at the number you are about to multiply or divide by. A positive number does not reverse the sign."],
    ],
    illustration: {
      stem: ["解 5 − x ≥ 2。", "Solve 5 − x ≥ 2."],
      locate: ["未知數是 x，而且係數是 −1。移項後要除以 −1，不等號轉向。", "The unknown is x and its coefficient is −1. After rearranging you divide by −1, so the sign reverses."],
      steps: [
        { methodId: "inequality", tex: String.raw`-x\geq -3`, note: ["兩邊減 5。", "Subtract 5 from both sides."] },
        { methodId: "inequality", tex: String.raw`x\leq 3`, note: ["乘 −1，不等號轉向。", "Multiply by −1 and reverse the sign."] },
      ],
      closing: ["解是 x ≤ 3。", "The solution is x ≤ 3."],
    },
    methods: ["inequality", "linear-equation"],
  }),
  lesson({
    topicId: "j-15",
    recap: ["量度一定有誤差。絕對誤差是量得的值與真值相差多少。相對誤差則把這個差和真值或量度值比較。", "Every measurement has an error. The absolute error is how far the measured value is from the true value. A relative error compares that gap with the true value or the measured value."],
    facts: [
      ["最大絕對誤差通常是量度工具最小刻度的一半。", "The maximum absolute error is usually half of the smallest scale division."],
      ["準確度看相對誤差，不只看絕對誤差的大小。", "Accuracy looks at the relative error, not only at the size of the absolute error."],
    ],
    formulas: [
      { name: ["絕對誤差", "Absolute error"], tex: String.raw`\text{absolute error}=|\text{measured}-\text{true}|`, when: ["真值已知時。", "When the true value is known."] },
      { name: ["最大絕對誤差", "Maximum absolute error"], tex: String.raw`\dfrac{1}{2}\times\text{smallest division}`, when: ["用刻度讀數時。", "When you read a scale."] },
      { name: ["百分誤差", "Percentage error"], tex: String.raw`\dfrac{\text{maximum absolute error}}{\text{measured value}}\times 100\%`, when: ["用讀數做分母，比較這次量度有多準。", "The measured value is the denominator. It compares how accurate this reading is."] },
    ],
    reminders: [
      ["先看刻度的最小一格是多少，再取一半作為最大絕對誤差。", "Read the smallest division, then take half of it as the maximum absolute error."],
    ],
    illustration: {
      stem: ["直尺最小刻度是 0.1 cm，讀數是 8.0 cm。求最大絕對誤差和百分誤差。", "A ruler is marked in 0.1 cm and the reading is 8.0 cm. Find the maximum absolute error and the percentage error."],
      locate: ["最大絕對誤差是最小刻度的一半，不必知道真值。百分誤差再用這個誤差除以讀數 8.0 cm。", "The maximum absolute error is half the smallest division. The true value is not needed. The percentage error then divides that error by the reading 8.0 cm."],
      steps: [
        { methodId: "absolute-error", tex: String.raw`\dfrac{1}{2}\times 0.1=0.05`, note: ["單位仍是 cm。", "The unit is still cm."] },
        { methodId: "percentage-error", tex: String.raw`\dfrac{0.05}{8.0}\times 100\%=0.625\%`, note: ["分母是量度值，不是刻度。", "The denominator is the measured value, not the scale division."] },
      ],
      closing: ["最大絕對誤差是 0.05 cm，百分誤差是 0.625%。", "The maximum absolute error is 0.05 cm and the percentage error is 0.625%."],
    },
    methods: ["absolute-error", "percentage-error"],
  }),
  lesson({
    topicId: "j-16",
    recap: ["弧長和扇形面積都是整圓的一部分。佔全圓的份數是圓心角除以 360°。", "Arc length and the area of a sector are fractions of a whole circle. The fraction is the centre angle divided by 360°."],
    facts: [
      ["先確認用的是圓心角，不是圓周角。", "Check that you are using the angle at the centre, not an angle at the circumference."],
      ["弧長用圓周，扇形面積用圓面積。不要對調。", "Arc length uses the circumference. Sector area uses the area of the circle. Do not swap them."],
    ],
    formulas: [
      { name: ["弧長", "Arc length"], tex: String.raw`\ell=2\pi r\times\dfrac{\theta}{360^{\circ}}`, when: ["θ 是圓心角。", "θ is the angle at the centre."] },
      { name: ["扇形面積", "Area of a sector"], tex: String.raw`A=\pi r^{2}\times\dfrac{\theta}{360^{\circ}}`, when: ["同一圓心角。", "The same centre angle."] },
    ],
    reminders: [
      ["先寫出 θ/360° 這個份數，再決定乘圓周還是乘圓面積。", "Write the fraction θ/360° first, then decide whether to multiply the circumference or the area."],
    ],
    illustration: {
      preset: "sector",
      caption: ["扇形草圖：圓心角標成 60°，半徑記為 r。6 cm 在算式裡。", "A sector sketch: the centre angle is marked 60° and the radius is marked r. The 6 cm is in the working."],
      stem: ["半徑 6 cm，圓心角 60°。求弧長。取 π = 3.14。", "The radius is 6 cm and the centre angle is 60°. Find the arc length. Take π = 3.14."],
      locate: ["求的是弧長，不是面積。份數是 60/360 = 1/6。", "The unknown is the arc length, not the area. The fraction is 60/360 = 1/6."],
      steps: [
        { methodId: "arc-length", tex: String.raw`\dfrac{60}{360}=\dfrac{1}{6}`, note: ["先寫出佔全圓的份數。", "Write the fraction of the whole circle first."] },
        { methodId: "arc-length", tex: String.raw`\ell=2\times 3.14\times 6\times\dfrac{1}{6}=6.28`, note: ["圓周是 2πr。6 與 6 約去，剩下 2 × 3.14。", "The circumference is 2πr. The 6 cancels, leaving 2 × 3.14."] },
      ],
      closing: ["弧長是 6.28 cm。", "The arc length is 6.28 cm."],
    },
    methods: ["arc-length", "sector-area"],
  }),
  lesson({
    topicId: "j-17",
    recap: ["立體圖形可以由平面圖、正面和側面來描述。柱體的體積是底面積乘高。", "A solid can be described by its plan and its elevations. The volume of a prism is the base area times the height."],
    facts: [
      ["平面圖看的是從上往下的輪廓，不是立體的照片。", "A plan is the outline from above, not a picture of the solid."],
      ["直立柱體的高垂直於底。", "The height of a right prism is perpendicular to the base."],
    ],
    formulas: [
      { name: ["柱體體積", "Volume of a prism"], tex: String.raw`V=Ah`, when: ["A 是底面積，h 是對應的高。", "A is the base area and h is the matching height."] },
    ],
    reminders: [
      ["先分清求的是體積、表面積，還是某一個面的形狀。", "See whether you need a volume, a surface area, or the shape of one face."],
    ],
    illustration: {
      preset: "cuboid",
      caption: ["長 5、闊 3、高 2 的長方體。", "A cuboid of length 5, width 3 and height 2."],
      stem: ["長方體長 5 cm、闊 3 cm、高 2 cm。求體積。", "A cuboid is 5 cm by 3 cm by 2 cm. Find the volume."],
      locate: ["底可以看成 5 cm × 3 cm 的長方形，高是 2 cm。用柱體體積。", "Take the base as the 5 cm by 3 cm rectangle and the height as 2 cm. Use the prism volume."],
      steps: [
        { methodId: "mensuration", tex: String.raw`A=5\times 3=15`, note: ["先求底面積。", "Find the base area first."] },
        { methodId: "mensuration", tex: String.raw`V=15\times 2=30`, note: ["再乘高。", "Then multiply by the height."] },
      ],
      closing: ["體積是 30 cm³。", "The volume is 30 cm³."],
    },
    methods: ["mensuration"],
  }),
  lesson({
    topicId: "j-18",
    recap: ["求積法計算長度、面積和體積。先認圖形的名字，再選對應的公式。單位要和次數一致：長度、面積、體積。", "Mensuration calculates lengths, areas and volumes. Name the shape, then choose its formula. Match the unit to the dimension: length, area or volume."],
    facts: [
      ["圓面積用半徑的平方。圓周用半徑的一次。", "The area of a circle uses the square of the radius. The circumference uses the radius once."],
      ["複合圖形拆成會算的部分，再相加或相減。", "Split a composite shape into pieces you can calculate, then add or subtract."],
    ],
    formulas: [
      { name: ["圓面積", "Area of a circle"], tex: String.raw`A=\pi r^{2}`, when: ["已知半徑。", "The radius is known."] },
      { name: ["長方形面積", "Area of a rectangle"], tex: String.raw`A=lw`, when: ["長和闊垂直。", "Length and width are perpendicular."] },
      { name: ["三角形面積", "Area of a triangle"], tex: String.raw`A=\dfrac{1}{2}bh`, when: ["b 是底，h 是對應的高。", "b is a base and h is the matching height."] },
    ],
    reminders: [
      ["先問求的是一維、二維還是三維。這決定公式和單位。", "Ask whether the unknown is one-dimensional, two-dimensional or three-dimensional. That chooses the formula and the unit."],
    ],
    illustration: {
      stem: ["圓的半徑是 5 cm。求面積。答案留 π。", "A circle has radius 5 cm. Find the area. Leave the answer in terms of π."],
      locate: ["求面積，不是圓周。用 πr²。", "The unknown is the area, not the circumference. Use πr²."],
      steps: [
        { methodId: "mensuration", tex: String.raw`A=\pi\times 5^{2}`, note: ["先平方半徑。", "Square the radius first."] },
        { methodId: "mensuration", tex: String.raw`A=25\pi`, note: ["π 留著。", "Keep π."] },
      ],
      closing: ["面積是 25π cm²。", "The area is 25π cm²."],
    },
    methods: ["mensuration"],
  }),
  lesson({
    topicId: "j-19",
    recap: ["兩條平行線被一直線所截，會產生相等的同位角、相等的內錯角，以及和為 180° 的同旁內角。", "When a straight line crosses two parallel lines, corresponding angles are equal, alternate angles are equal, and allied interior angles sum to 180°."],
    facts: [
      ["先證明或確認兩線平行，才能用這些角的關係。", "The lines must be known to be parallel before you use these angle relations."],
      ["直線上的鄰角和為 180°，這不需要平行。", "Adjacent angles on a straight line sum to 180°. That does not need parallel lines."],
    ],
    formulas: [
      { name: ["同旁內角", "Allied angles"], tex: String.raw`\text{allied angles sum to }180^{\circ}`, when: ["兩線平行。", "The lines are parallel."] },
    ],
    reminders: [
      ["先找截線，再找它和兩條平行線組成的角。用字母或位置說出是同位、內錯還是同旁。", "Find the transversal, then the angles it makes with the parallel lines. Say whether they are corresponding, alternate or allied."],
    ],
    illustration: {
      preset: "parallel-lines",
      caption: ["平行線上的內錯角相等。", "Alternate angles between parallel lines are equal."],
      stem: ["兩平行線被一直線所截。一個內錯角是 70°。另一個內錯角是多少？", "A straight line crosses two parallel lines. One alternate angle is 70°. What is the other?"],
      locate: ["兩線平行，而且兩角是內錯角。關係是它們相等。", "The lines are parallel and the angles are alternate. The relation is that they are equal."],
      steps: [
        { methodId: "alternate-angles", tex: String.raw`\angle =70^{\circ}`, note: ["內錯角相等，不必再減 180°。", "Alternate angles are equal. Do not subtract from 180°."] },
      ],
      closing: ["另一個內錯角是 70°。", "The other alternate angle is 70°."],
    },
    methods: ["corresponding-angles", "alternate-angles", "allied-angles", "parallel-lines"],
  }),
  lesson({
    topicId: "j-20",
    recap: ["多邊形的內角和由邊數決定。正多邊形的每條邊相等，每個內角也相等。", "The sum of the interior angles of a polygon depends on the number of sides. In a regular polygon every side is equal and every interior angle is equal."],
    facts: [
      ["n 邊形可分成 n − 2 個三角形。", "An n-sided polygon splits into n − 2 triangles."],
      ["每個外角取一個方向時，外角和是 360°。", "Taking one exterior angle at each vertex, in the same sense, the exterior angles sum to 360°."],
    ],
    formulas: [
      { name: ["內角和", "Sum of interior angles"], tex: String.raw`(n-2)\times 180^{\circ}`, when: ["n 是邊數。", "n is the number of sides."] },
      { name: ["外角和", "Sum of exterior angles"], tex: String.raw`360^{\circ}`, when: ["每個頂點取一個外角。", "One exterior angle at each vertex."] },
    ],
    reminders: [
      ["先數邊，再決定用內角和還是外角和。正多邊形才可以把和平均分給每一個角。", "Count the sides, then choose the interior sum or the exterior sum. Only a regular polygon lets you share the sum equally."],
    ],
    illustration: {
      stem: ["求五邊形的內角和。", "Find the sum of the interior angles of a pentagon."],
      locate: ["n = 5。用內角和 (n − 2) × 180°。不是求一個內角。", "n = 5. Use the interior sum (n − 2) × 180°. This is not one interior angle."],
      steps: [
        { methodId: "polygon-sum", tex: String.raw`(5-2)\times 180^{\circ}`, note: ["五邊形分成 3 個三角形。", "A pentagon splits into 3 triangles."] },
        { methodId: "polygon-sum", tex: String.raw`540^{\circ}`, note: ["3 × 180°。", "3 × 180°."] },
      ],
      closing: ["內角和是 540°。", "The interior sum is 540°."],
    },
    methods: ["polygon-sum"],
  }),
  lesson({
    topicId: "j-21",
    recap: ["全等三角形的形狀和大小都相同。常用的判別是 SSS、SAS、ASA 和 RHS。", "Congruent triangles have the same shape and the same size. The usual tests are SSS, SAS, ASA and RHS."],
    facts: [
      ["SAS 的角必須是兩邊的夾角。", "In SAS the angle must be included by the two sides."],
      ["AAA 只能說明相似，不能說明全等。", "AAA shows similarity only. It does not show congruence."],
    ],
    formulas: [
      { name: ["RHS", "RHS"], when: ["直角三角形，斜邊和其中一條直角邊對應相等。", "Right-angled triangles with equal hypotenuses and one other pair of equal sides."] },
    ],
    reminders: [
      ["先把對應頂點寫成同一順序，再核對三件已知條件是不是同一種判別。", "Write corresponding vertices in the same order, then check that the three known pieces match one test."],
    ],
    illustration: {
      stem: ["△ABC 和 △PQR 中，AB = PQ，BC = QR，夾角 B 等於夾角 Q。它們是否全等？", "In triangles ABC and PQR, AB = PQ, BC = QR, and the included angle B equals the included angle Q. Are the triangles congruent?"],
      locate: ["兩邊和它們的夾角對應相等。這是 SAS，不是 SSA。", "Two sides and the included angle match. This is SAS, not SSA."],
      steps: [
        { methodId: "congruent-triangles", tex: String.raw`\text{SAS}`, note: ["角 B 和角 Q 是已知兩邊的夾角。", "Angles B and Q are included by the given sides."] },
      ],
      closing: ["兩三角形全等。", "The triangles are congruent."],
    },
    methods: ["congruent-triangles", "included-angle"],
  }),
  lesson({
    topicId: "j-22",
    recap: ["相似三角形形狀相同，大小可以不同。對應角相等，對應邊成比例。", "Similar triangles have the same shape and may differ in size. Corresponding angles are equal, and corresponding sides are proportional."],
    facts: [
      ["三個角相等（AAA）可以判定相似。", "Three pairs of equal angles (AAA) prove similarity."],
      ["對應邊的比是相似比。面積比是相似比的平方。", "The ratio of corresponding sides is the similarity ratio. The ratio of areas is its square."],
    ],
    formulas: [
      { name: ["對應邊", "Corresponding sides"], tex: String.raw`\dfrac{AB}{PQ}=\dfrac{BC}{QR}=\dfrac{CA}{RP}`, when: ["△ABC ∼ △PQR，字母順序就是對應。", "If triangle ABC ∼ triangle PQR, the order of the letters is the correspondence."] },
    ],
    reminders: [
      ["先把相似記號的字母對齊，再寫邊的比。不要按圖的左右位置亂配。", "Align the letters in the similarity statement before you write side ratios. Do not match sides just because they sit on the same side of the picture."],
    ],
    illustration: {
      preset: "similar",
      caption: ["相似三角形的對應邊成比例。", "Corresponding sides of similar triangles are proportional."],
      stem: ["△ABC ∼ △PQR，AB = 6，PQ = 2，BC = 9。求 QR。", "Triangle ABC ∼ triangle PQR, AB = 6, PQ = 2 and BC = 9. Find QR."],
      locate: ["字母順序 A-B 對 P-Q，B-C 對 Q-R。相似比是 AB/PQ。未知的是 QR。", "The letter order matches AB with PQ and BC with QR. The similarity ratio is AB/PQ. The unknown is QR."],
      steps: [
        { methodId: "similarity-ratio", tex: String.raw`\dfrac{AB}{PQ}=\dfrac{6}{2}=3`, note: ["先求相似比。", "Find the similarity ratio first."] },
        { methodId: "similarity-ratio", tex: String.raw`\dfrac{BC}{QR}=3\Rightarrow QR=3`, note: ["BC = 9，所以 QR = 9/3。", "BC = 9, so QR = 9/3."] },
      ],
      closing: ["QR = 3。", "QR = 3."],
    },
    methods: ["similarity-ratio"],
  }),
  lesson({
    topicId: "j-23",
    recap: ["四邊形有四條邊。平行四邊形的對邊平行且相等，對角相等。矩形、菱形和正方形是它的特殊情形。", "A quadrilateral has four sides. A parallelogram has opposite sides parallel and equal, and opposite angles equal. A rectangle, a rhombus and a square are special parallelograms."],
    facts: [
      ["矩形的四個角都是直角。菱形的四條邊相等。正方形兩者都有。", "A rectangle has four right angles. A rhombus has four equal sides. A square has both."],
      ["梯形至少有一對平行邊。", "A trapezium has at least one pair of parallel sides."],
    ],
    formulas: [
      { name: ["對角", "Opposite angles"], tex: String.raw`\angle A=\angle C,\ \angle B=\angle D`, when: ["ABCD 是平行四邊形。", "ABCD is a parallelogram."] },
    ],
    reminders: [
      ["先問有沒有平行邊，再問邊或角有沒有額外相等。由弱到強辨認圖形。", "Ask about parallel sides first, then about extra equal sides or angles. Identify the shape from the weaker condition to the stronger."],
    ],
    illustration: {
      stem: ["平行四邊形 ABCD 中，∠A = 70°。求 ∠B。", "In parallelogram ABCD, ∠A = 70°. Find ∠B."],
      locate: ["鄰角是同旁內角，和為 180°。對角才相等。未知的是鄰角 B。", "Adjacent angles are allied angles and sum to 180°. Opposite angles are the equal ones. The unknown is the adjacent angle B."],
      steps: [
        { methodId: "allied-angles", tex: String.raw`\angle A+\angle B=180^{\circ}`, note: ["AB 與 DC 平行時，AD 是截線。", "If AB is parallel to DC, then AD is a transversal."] },
        { methodId: "allied-angles", tex: String.raw`\angle B=110^{\circ}`, note: ["180° − 70°。", "180° − 70°."] },
      ],
      closing: ["∠B = 110°。", "∠B = 110°."],
    },
    methods: ["parallel-lines", "allied-angles"],
  }),
  lesson({
    topicId: "j-24",
    recap: ["三角形有幾個不同的心。外心是垂直平分線的交點，內心是角平分線的交點，重心是中線的交點，垂心是高的交點。", "A triangle has several different centres. The circumcentre is where the perpendicular bisectors meet, the incentre where the angle bisectors meet, the centroid where the medians meet, and the orthocentre where the altitudes meet."],
    facts: [
      ["每種心由不同的線產生。不要把中線和垂直平分線當成同一條。", "Each centre comes from a different family of lines. A median is not the same line as a perpendicular bisector."],
      ["外心到三個頂點等距。內心到三邊等距。", "The circumcentre is equidistant from the three vertices. The incentre is equidistant from the three sides."],
    ],
    formulas: [
      { name: ["重心分中線", "Centroid on a median"], tex: String.raw`\text{vertex to centroid : centroid to midpoint}=2:1`, when: ["重心在每條中線上，且把中線分成 2 : 1。", "The centroid lies on each median and divides it in the ratio 2 : 1."] },
    ],
    reminders: [
      ["先說要找的是哪一個心，再決定畫中線、角平分線、垂直平分線還是高。", "Name which centre you need, then decide whether to draw medians, angle bisectors, perpendicular bisectors or altitudes."],
    ],
    illustration: {
      stem: ["中線長 9 cm。重心把這條中線分成兩段，靠近頂點的一段有多長？", "A median is 9 cm long. The centroid divides it. How long is the part nearer the vertex?"],
      locate: ["這是重心，不是外心。比是由頂點到重心比重心到中點為 2 : 1。", "This is the centroid, not the circumcentre. The ratio from vertex to centroid to midpoint is 2 : 1."],
      steps: [
        { methodId: "triangle-centres", tex: String.raw`2+1=3`, note: ["中線分成 3 份。", "The median is 3 parts."] },
        { methodId: "triangle-centres", tex: String.raw`9\times\dfrac{2}{3}=6`, note: ["靠近頂點的是 2 份。", "The part nearer the vertex is 2 parts."] },
      ],
      closing: ["靠近頂點的一段長 6 cm。", "The part nearer the vertex is 6 cm long."],
    },
    methods: ["triangle-centres", "midpoint", "ratio"],
  }),
  lesson({
    topicId: "j-25",
    recap: ["畢氏定理用於直角三角形：斜邊的平方等於兩條直角邊的平方和。逆定理則用來判斷一個三角形是不是直角三角形。", "Pythagoras' theorem is for right-angled triangles: the square of the hypotenuse equals the sum of the squares of the other two sides. The converse tests whether a triangle is right-angled."],
    facts: [
      ["斜邊是直角的對邊，也是最長的邊。", "The hypotenuse is opposite the right angle, and it is the longest side."],
      ["若 a² + b² = c²，而且 c 是最長邊，則斜邊是 c 的那個角是直角。", "If a² + b² = c² and c is the longest side, the angle opposite c is a right angle."],
    ],
    formulas: [
      { name: ["畢氏定理", "Pythagoras' theorem"], tex: String.raw`a^{2}+b^{2}=c^{2}`, when: ["c 是斜邊。", "c is the hypotenuse."] },
    ],
    reminders: [
      ["先指出直角在哪一個頂點，斜邊就在對面。未知的是斜邊還是一條直角邊，決定你是開方還是相減。", "Name the vertex of the right angle. The hypotenuse is opposite it. Whether the unknown is the hypotenuse or another side decides whether you add or subtract before the square root."],
    ],
    illustration: {
      preset: "right-triangle",
      caption: ["直角三角形草圖：兩條直角邊記為 a、b，斜邊記為 c。3 cm 和 4 cm 在算式裡，不靠圖上量度。", "A sketch of a right-angled triangle: the legs are a and b, the hypotenuse is c. The lengths 3 cm and 4 cm are in the working, not measured off the drawing."],
      stem: ["直角三角形的兩條直角邊是 3 cm 和 4 cm。求斜邊。", "The two shorter sides of a right-angled triangle are 3 cm and 4 cm. Find the hypotenuse."],
      locate: ["未知的是斜邊 c。兩條直角邊已知。用畢氏定理，c² = 3² + 4²。", "The unknown is the hypotenuse c. Both legs are known. Pythagoras gives c² = 3² + 4²."],
      steps: [
        { methodId: "pythagoras", tex: String.raw`c^{2}=3^{2}+4^{2}=25`, note: ["斜邊的平方等於兩直角邊的平方和。", "The square on the hypotenuse equals the sum of the squares on the legs."] },
        { methodId: "pythagoras", tex: String.raw`c=5`, note: ["長度取正的平方根。", "A length is the positive square root."] },
      ],
      closing: ["斜邊是 5 cm。", "The hypotenuse is 5 cm."],
    },
    methods: ["pythagoras"],
  }),
  lesson({
    topicId: "j-26",
    recap: ["直角座標系用一對有序數 (x, y) 標出點的位置。可以求兩點的距離和中點。", "A rectangular coordinate system names a point by an ordered pair (x, y). You can find the distance between two points and their midpoint."],
    facts: [
      ["橫坐標先寫，縱坐標後寫。", "Write the x-coordinate first and the y-coordinate second."],
      ["距離公式來自畢氏定理。", "The distance formula comes from Pythagoras' theorem."],
    ],
    formulas: [
      { name: ["距離", "Distance"], tex: String.raw`d=\sqrt{(x_{2}-x_{1})^{2}+(y_{2}-y_{1})^{2}}`, when: ["兩點 (x₁, y₁)、(x₂, y₂)。", "The points (x₁, y₁) and (x₂, y₂)."] },
      { name: ["中點", "Midpoint"], tex: String.raw`\left(\dfrac{x_{1}+x_{2}}{2},\dfrac{y_{1}+y_{2}}{2}\right)`, when: ["兩點連線的中點。", "The midpoint of the segment joining the two points."] },
    ],
    reminders: [
      ["求距離先寫兩坐標的差，再平方、相加、開方。求中點則是平均，不是相減。", "For distance, subtract coordinates, square, add and take the square root. For the midpoint, average them. Do not subtract."],
    ],
    illustration: {
      preset: "coordinate",
      caption: ["兩點和連線的示意。A、B 的坐標在題目裡，圖不按 (1, 2) 和 (4, 6) 精確標出。", "A sketch of two points and the segment joining them. The coordinates are in the question. The drawing is not plotted exactly at (1, 2) and (4, 6)."],
      stem: ["求 A(1, 2) 與 B(4, 6) 的中點。", "Find the midpoint of A(1, 2) and B(4, 6)."],
      locate: ["未知的是中點，不是距離。橫坐標和縱坐標分別取平均。", "The unknown is the midpoint, not the distance. Average the x-coordinates and the y-coordinates separately."],
      steps: [
        { methodId: "midpoint", tex: String.raw`\left(\dfrac{1+4}{2},\dfrac{2+6}{2}\right)`, note: ["中點公式。", "The midpoint formula."] },
        { methodId: "midpoint", tex: String.raw`(2.5,\ 4)`, note: ["各自除以 2。", "Divide each sum by 2."] },
      ],
      closing: ["中點是 (2.5, 4)。", "The midpoint is (2.5, 4)."],
    },
    methods: ["coordinates", "distance-formula", "midpoint", "pythagoras"],
  }),
  lesson({
    topicId: "j-27",
    recap: ["直角三角形裡，銳角的正弦是對邊比斜邊，餘弦是鄰邊比斜邊，正切是對邊比鄰邊。", "In a right-angled triangle, the sine of an acute angle is opposite over hypotenuse, the cosine is adjacent over hypotenuse, and the tangent is opposite over adjacent."],
    facts: [
      ["先標直角，再標你要用的銳角。對邊、鄰邊都相對這個銳角而言。", "Mark the right angle, then the acute angle you will use. Opposite and adjacent are relative to that acute angle."],
      ["斜邊永遠是最長邊，不隨銳角改變。", "The hypotenuse is always the longest side. It does not change with the acute angle."],
    ],
    formulas: [
      { name: ["正弦", "Sine"], tex: String.raw`\sin\theta=\dfrac{\text{opposite}}{\text{hypotenuse}}`, when: ["θ 是銳角。", "θ is acute."] },
      { name: ["餘弦", "Cosine"], tex: String.raw`\cos\theta=\dfrac{\text{adjacent}}{\text{hypotenuse}}`, when: ["鄰邊是夾著 θ 的那條直角邊。", "The adjacent side is the leg that touches θ."] },
      { name: ["正切", "Tangent"], tex: String.raw`\tan\theta=\dfrac{\text{opposite}}{\text{adjacent}}`, when: ["不用斜邊。", "The hypotenuse is not used."] },
    ],
    reminders: [
      ["已知斜邊和一條直角邊時，先看那條直角邊是對邊還是鄰邊，再選正弦或餘弦。", "If you know the hypotenuse and one leg, see whether that leg is opposite or adjacent, then choose sine or cosine."],
    ],
    illustration: {
      preset: "trig-ratio",
      caption: ["直角在左下。30° 的對邊標成 x，斜邊標成 10 cm。", "The right angle is at the lower left. The side opposite 30° is marked x and the hypotenuse is marked 10 cm."],
      stem: ["直角三角形中，銳角 30° 的對邊為 x，斜邊為 10 cm。求 x。", "In a right-angled triangle, the side opposite 30° is x and the hypotenuse is 10 cm. Find x."],
      locate: ["已知斜邊和對邊的角。對邊對上正弦，不是正切。", "The hypotenuse and the angle opposite the unknown side are known. Opposite over hypotenuse is sine, not tangent."],
      steps: [
        { methodId: "sohcahtoa", tex: String.raw`\sin 30^{\circ}=\dfrac{x}{10}`, note: ["對邊除以斜邊。", "Opposite divided by hypotenuse."] },
        { methodId: "sohcahtoa", tex: String.raw`x=10\times\dfrac{1}{2}=5`, note: ["sin 30° = 1/2。", "sin 30° = 1/2."] },
      ],
      closing: ["x = 5 cm。", "x = 5 cm."],
    },
    methods: ["sohcahtoa", "pythagoras"],
  }),
  lesson({
    topicId: "j-28",
    recap: ["數據的組織是把原始數據整理成可以讀的表，例如頻數分佈表。先決定組距，再數每組的頻數。", "Organising data turns a raw list into a table you can read, such as a frequency distribution. Choose the class intervals, then count the frequency of each class."],
    facts: [
      ["組與組不要重疊，也不要留下空隙，除非數據本身是離散而且你故意分組。", "Classes should not overlap, and they should not leave gaps, unless the data are discrete and you chose the groups on purpose."],
      ["頻數是落在該組的個數。", "The frequency is how many values fall in that class."],
    ],
    formulas: [
      { name: ["頻數", "Frequency"], when: ["每一組數一次。總頻數等於數據的個數。", "Count each class once. The frequencies add up to the number of data."] },
    ],
    reminders: [
      ["先看數據的最小和最大，再決定第一組從哪裡開始。", "Look at the least and greatest values before you decide where the first class starts."],
    ],
    illustration: {
      stem: ["數據 3、5、6、8、9。若分組 1–5 和 6–10，兩組的頻數是多少？", "The data are 3, 5, 6, 8 and 9. For the classes 1–5 and 6–10, what are the frequencies?"],
      locate: ["3 和 5 落入 1–5。6、8、9 落入 6–10。頻數是個數，不是數據相加。", "3 and 5 fall in 1–5. 6, 8 and 9 fall in 6–10. Frequency is a count, not a sum of the values."],
      steps: [
        { methodId: "frequency", tex: String.raw`1\text{–}5:\ 2`, note: ["數個數。", "Count the values."] },
        { methodId: "frequency", tex: String.raw`6\text{–}10:\ 3`, note: ["其餘三個。", "The other three."] },
      ],
      closing: ["頻數分別是 2 和 3。", "The frequencies are 2 and 3."],
    },
    methods: ["frequency"],
  }),
  lesson({
    topicId: "j-29",
    recap: ["數據的表達把整理好的數據畫成圖：棒形圖、折線圖、幹葉圖、圓形圖或象形圖。圖要有標題和單位。", "Presenting data draws organised data as a diagram: a bar chart, a line graph, a stem-and-leaf diagram, a pie chart or a pictogram. A diagram needs a title and units."],
    facts: [
      ["棒形圖用長短比較頻數，棒與棒之間留空。", "A bar chart compares frequencies by length, with gaps between the bars."],
      ["幹葉圖保留原始數據。幹是高位，葉是低位。", "A stem-and-leaf diagram keeps the original values. The stem is the higher place, the leaf the lower place."],
    ],
    formulas: [
      { name: ["圓形圖的圓心角", "Sector angle in a pie chart"], tex: String.raw`\text{angle}=360^{\circ}\times\dfrac{\text{frequency}}{\text{total}}`, when: ["把頻數換成角度。", "Turn a frequency into an angle."] },
    ],
    reminders: [
      ["先選圖的種類。要保留每個數據就用幹葉圖。只比較類別的多少就用棒形圖。", "Choose the diagram first. A stem-and-leaf diagram keeps each value. A bar chart compares categories."],
    ],
    illustration: {
      stem: ["共 36 個數據，其中一類有 9 個。圓形圖上這一類的圓心角是多少？", "There are 36 data values, and one category has 9 of them. What is that category’s angle on a pie chart?"],
      locate: ["圓形圖把全體看成 360°。這一類佔 9/36。", "A pie chart treats the whole set as 360°. This category is 9/36 of it."],
      steps: [
        { methodId: "frequency", tex: String.raw`\dfrac{9}{36}=\dfrac{1}{4}`, note: ["先求這一類佔全體的份數。", "Find this category’s share of the whole."] },
        { methodId: "frequency", tex: String.raw`360^{\circ}\times\dfrac{1}{4}=90^{\circ}`, note: ["再乘全圓。", "Then multiply by the full circle."] },
      ],
      closing: ["圓心角是 90°。", "The angle at the centre is 90°."],
    },
    methods: ["stem-and-leaf", "frequency"],
  }),
  lesson({
    topicId: "j-30",
    recap: ["集中趨勢用一個數代表整組數據的中心。平均數用總和，中位數用位置，眾數用出現最多的值。", "A measure of central tendency represents the centre of a set by one number. The mean uses the total, the median uses position, and the mode uses the most common value."],
    facts: [
      ["平均數會被極端值拉動。", "The mean is pulled by extreme values."],
      ["把數據按大小排列後，中位數在中間。偶數個數據時，取中間兩數的平均。", "After the data are ordered, the median is in the middle. For an even count, average the two middle values."],
    ],
    formulas: [
      { name: ["平均數", "Mean"], tex: String.raw`\bar{x}=\dfrac{\sum x}{n}`, when: ["n 是數據個數。", "n is the number of values."] },
    ],
    reminders: [
      ["先決定要用哪一種中心。題目說「最常見」就是眾數，「中間位置」就是中位數。", "Decide which centre you need. “Most common” means the mode. “Middle position” means the median."],
    ],
    illustration: {
      stem: ["數據 4、4、7、9。求平均數。", "The data are 4, 4, 7 and 9. Find the mean."],
      locate: ["問的是平均數，不是眾數。雖然 4 出現兩次，仍然要把四個數相加再除以 4。", "The question asks for the mean, not the mode. Even though 4 appears twice, add all four values and divide by 4."],
      steps: [
        { methodId: "mean", tex: String.raw`\sum x=4+4+7+9=24`, note: ["先求總和。n = 4。", "Find the total. n = 4."] },
        { methodId: "mean", tex: String.raw`\bar{x}=\dfrac{24}{4}=6`, note: ["總和除以個數。", "Divide the total by the count."] },
      ],
      closing: ["平均數是 6。", "The mean is 6."],
    },
    methods: ["mean", "median", "mode"],
  }),
  lesson({
    topicId: "j-31",
    recap: ["概率是一件事發生的機會，數值由 0 到 1。在均等可能的結果裡，概率是有利結果的數目除以全部結果的數目。", "Probability is the chance that something happens, from 0 to 1. When outcomes are equally likely, it is the number of favourable outcomes divided by the number of possible outcomes."],
    facts: [
      ["不可能是 0，必然是 1。", "Impossible is 0. Certain is 1."],
      ["互斥而且覆蓋全部結果時，各概率之和是 1。", "If events are mutually exclusive and cover every outcome, their probabilities sum to 1."],
    ],
    formulas: [
      { name: ["古典概率", "Equally likely outcomes"], tex: String.raw`P=\dfrac{\text{favourable}}{\text{possible}}`, when: ["每個結果的機會相同。", "Every outcome is equally likely."] },
    ],
    reminders: [
      ["先數全部可能結果，再數有利的那些。不要把次序不同的結果漏數或重數。", "Count all possible outcomes first, then the favourable ones. Do not miss or double-count outcomes that differ only in order."],
    ],
    illustration: {
      stem: ["一個公平骰子擲一次。求點數大於 4 的概率。", "A fair die is thrown once. Find the probability that the score is greater than 4."],
      locate: ["全部結果有 6 個，機會相同。大於 4 的是 5 和 6，共 2 個。", "There are 6 equally likely outcomes. The scores greater than 4 are 5 and 6, so 2 of them."],
      steps: [
        { methodId: "probability", tex: String.raw`P=\dfrac{2}{6}`, note: ["有利結果除以全部結果。", "Favourable outcomes divided by possible outcomes."] },
        { methodId: "probability", tex: String.raw`P=\dfrac{1}{3}`, note: ["約簡。", "Simplify."] },
      ],
      closing: ["概率是 1/3。", "The probability is 1/3."],
    },
    methods: ["probability"],
  }),
  lesson({
    topicId: "j-32",
    recap: ["探索與研究是自己提出一個窄的問題，收集數據，再用已學的工具做一點計算，並說明結論的限制。它不是一條新公式。", "Inquiry and investigation means posing a narrow question, collecting data, using a tool you already know, and stating the limit of the conclusion. It is not a new formula."],
    facts: [
      ["問題要能量度。", "The question must be measurable."],
      ["工具來自統計、比、圖表或幾何。", "The tool comes from statistics, ratio, graphs or geometry."],
    ],
    formulas: [
      { name: ["沒有專屬新公式", "No formula of its own"], when: ["用已學的關係。", "Use a relation you have already learned."] },
    ],
    reminders: [
      ["定位：問題、數據、準備用的工具。計算只處理收集到的數。", "Locate the question, the data and the tool you will use. Calculate only with the numbers you collected."],
    ],
    illustration: {
      stem: ["想知道班裡哪一種交通工具最常用。怎樣收成一個計算問題？", "You want to know which kind of transport is used most in the class. How do you turn that into a calculation?"],
      locate: ["「最常用」是眾數。數據是每人一種主要交通工具。不必用新公式。", "“Used most” is the mode. The data are one main kind of transport per person. No new formula is needed."],
      steps: [
        { methodId: "inquiry", tex: String.raw`\text{count each kind}`, note: ["先收集，再分類點算。", "Collect first, then tally by kind."] },
        { methodId: "mode", tex: String.raw`\text{mode}=\text{most frequent kind}`, note: ["出現次數最多的就是答案。", "The most frequent kind is the answer."] },
      ],
      closing: ["探究問題是：班內最常見的交通工具是哪一種。", "The inquiry question is: which kind of transport is the mode in the class."],
    },
    methods: ["inquiry", "mode"],
  }),
];
