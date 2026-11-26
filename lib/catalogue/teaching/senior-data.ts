import { lesson } from "../lesson-build";

export const seniorDataLessons = [
  lesson({
    topicId: "cp-15",
    recap: [
      "排列講次序有分別的排法，組合講次序沒有分別的選法。先問「換次序算不算另一種」，再選公式。",
      "A permutation counts arrangements in which order matters. A combination counts selections in which order does not. Ask whether a new order is a new outcome, then choose the formula.",
    ],
    facts: [
      ["乘法原理：分步完成，每步的數目相乘。加法原理：分類完成，各類的數目相加。", "Multiplication principle: stages, so multiply. Addition principle: separate cases, so add."],
      ["組合比排列少除以 r!，因為每組 r 件東西的次序被當成同一種。", "A combination divides the permutation by r!, because the orders of the same r objects count as one selection."],
    ],
    levelNote: [
      "排列與組合屬非基礎。加法原理和乘法原理仍然是定位時的第一步。",
      "Permutations and combinations are non-foundation. The addition and multiplication principles are still the first step when you locate the count.",
    ],
    formulas: [
      { name: ["排列", "Permutation"], tex: String.raw`{}_{n}P_{r}=\dfrac{n!}{(n-r)!}`, when: ["從 n 件取 r 件，次序有關。", "r objects from n, order matters."] },
      { name: ["組合", "Combination"], tex: String.raw`{}_{n}C_{r}=\dfrac{n!}{r!(n-r)!}`, when: ["從 n 件取 r 件，次序無關。", "r objects from n, order does not matter."] },
    ],
    reminders: [
      ["先寫「選」還是「排」。選用組合，排用排列。", "Write down whether you are choosing or arranging. Choosing uses combinations. Arranging uses permutations."],
      ["若題目分幾類互不重疊的做法，用加法。若一件事要連續做幾步，用乘法。", "If the methods are separate cases, add. If one outcome needs several stages in order, multiply."],
    ],
    illustration: {
      stem: ["從 5 本不同的書選 2 本，次序不論。有多少種選法？", "In how many ways can 2 books be chosen from 5 different books, if order does not matter?"],
      locate: ["次序不論，所以是組合，不是排列。n = 5，r = 2。", "Order does not matter, so this is a combination, not a permutation. n = 5 and r = 2."],
      steps: [
        { methodId: "combination", tex: String.raw`{}_{5}C_{2}=\dfrac{5!}{2!\,3!}`, note: ["組合公式。分母有 r!。", "The combination formula. The denominator includes r!."] },
        { methodId: "combination", tex: String.raw`{}_{5}C_{2}=\dfrac{5\times 4}{2}=10`, note: ["3! 與 5! 裡的 3! 約去。", "Cancel 3! in 5!."] },
      ],
      closing: ["有 10 種選法。", "There are 10 selections."],
    },
    methods: ["permutation", "combination"],
  }),
  lesson({
    topicId: "cp-16",
    recap: [
      "概率量度一件事有多可能發生。加法定律處理「或」，乘法定律處理獨立事件的「且」，條件概率則在已知另一件事已經發生之後再算。",
      "Probability measures how likely an event is. The addition law handles “or”. The multiplication law handles “and” for independent events. Conditional probability is used after another event is known to have happened.",
    ],
    facts: [
      ["互斥事件沒有重疊，P(A ∪ B) = P(A) + P(B)。一般情形要減去交集。", "Mutually exclusive events do not overlap, so P(A ∪ B) = P(A) + P(B). In general, subtract the intersection."],
      ["條件概率的分母是條件那件事的概率，不是 1。", "The denominator of a conditional probability is the probability of the given event, not 1."],
    ],
    levelNote: [
      "互斥事件的加法是基本工具。條件概率屬非基礎。",
      "Addition for mutually exclusive events is a basic tool. Conditional probability is non-foundation.",
    ],
    formulas: [
      { name: ["加法定律", "Addition law"], tex: String.raw`P(A\cup B)=P(A)+P(B)-P(A\cap B)`, when: ["「或」包括同時發生的部分，所以要減一次。", "“Or” includes the overlap, so subtract it once."] },
      { name: ["獨立事件", "Independent events"], tex: String.raw`P(A\cap B)=P(A)P(B)`, when: ["只在題目說明 A、B 獨立時使用。", "Use this only when A and B are stated to be independent."] },
      { name: ["條件概率", "Conditional probability"], tex: String.raw`P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}`, when: ["已知 B 已發生，且 P(B) ≠ 0。屬非基礎。", "B is known to have happened, and P(B) ≠ 0. This is non-foundation."] },
    ],
    reminders: [
      ["先分清問的是「或」、「且」，還是「在……之下」。", "First see whether the question says “or”, “and”, or “given that”."],
      ["若題目說獨立，才把交集寫成乘積。沒有這句就不要假定獨立。", "Write the intersection as a product only if the events are independent. Do not assume it otherwise."],
    ],
    illustration: {
      stem: ["P(A) = 0.5，P(B) = 0.4，P(A ∩ B) = 0.1。求 P(A ∪ B)。", "P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.1. Find P(A ∪ B)."],
      locate: ["問的是「或」。交集已給出，不是互斥，要用完整的加法定律。", "The question is an “or”. The intersection is given, so the events are not mutually exclusive. Use the full addition law."],
      steps: [
        { methodId: "addition-law", tex: String.raw`P(A\cup B)=0.5+0.4-0.1`, note: ["交集減一次，避免算兩次。", "Subtract the overlap once so it is not counted twice."] },
        { methodId: "addition-law", tex: String.raw`P(A\cup B)=0.8`, note: ["先加再減。", "Add, then subtract."] },
      ],
      closing: ["P(A ∪ B) = 0.8。", "P(A ∪ B) = 0.8."],
    },
    methods: ["addition-law", "multiplication-law", "conditional-probability"],
  }),
  lesson({
    topicId: "cp-17",
    recap: [
      "集中趨勢說數據的中心。離差說數據散開多少。全距、四分位數間距和標準差是三種常用的散度。",
      "A measure of central tendency says where the centre is. Dispersion says how spread out the data are. Range, interquartile range and standard deviation are three common measures of spread.",
    ],
    facts: [
      ["全距只用最大和最小，容易被極端值拉大。", "The range uses only the greatest and least values, so an extreme value stretches it."],
      ["四分位數間距看中間一半。標準差則用每一個數據和平均數的差。", "The interquartile range looks at the middle half. The standard deviation uses every deviation from the mean."],
    ],
    formulas: [
      { name: ["全距", "Range"], tex: String.raw`\text{range}=\text{maximum}-\text{minimum}`, when: ["一組數據。", "A set of data."] },
      { name: ["四分位數間距", "Interquartile range"], tex: String.raw`\text{IQR}=Q_{3}-Q_{1}`, when: ["Q₁、Q₃ 是下四分位數和上四分位數。", "Q₁ and Q₃ are the lower and upper quartiles."] },
      { name: ["標準差", "Standard deviation"], tex: String.raw`\sigma=\sqrt{\dfrac{\sum (x-\bar{x})^{2}}{n}}`, when: ["n 是這組數據的項數。", "n is the number of values in the set."] },
    ],
    reminders: [
      ["先算平均數，才可以算每個離差。標準差是離差平方的平均再開方。", "Find the mean before the deviations. The standard deviation is the square root of the mean of the squared deviations."],
      ["盒形圖用最小、Q₁、中位數、Q₃、最大來畫。它展示的是四分位數間距，不是標準差。", "A box-and-whisker diagram uses the minimum, Q₁, the median, Q₃ and the maximum. It shows the interquartile range, not the standard deviation."],
    ],
    illustration: {
      preset: "boxplot",
      caption: ["盒形圖標出最小、Q₁、中位數、Q₃ 和最大。不是按下面五個數精確繪製。", "A box plot marking the minimum, Q₁, median, Q₃ and maximum. It is not drawn to the five numbers below."],
      stem: ["數據 3、5、7、9、11。求四分位數間距。", "The data are 3, 5, 7, 9 and 11. Find the interquartile range."],
      locate: ["先由小到大排列，這組已經排好。中位數是正中的 7。下半部是 3、5，上半部是 9、11。四分位數間距是 Q₃ − Q₁，不用平均數。", "Order the data. This list is already ordered. The median is the middle value 7. The lower half is 3, 5 and the upper half is 9, 11. The interquartile range is Q₃ − Q₁. The mean is not used."],
      steps: [
        { methodId: "median", tex: String.raw`Q_{1}=5,\quad Q_{3}=9`, note: ["下半兩個數的中間是 5，上半兩個數的中間是 9。整體中位數 7 不放進兩半。", "The middle of the lower pair is 5. The middle of the upper pair is 9. The overall median 7 is not put into either half."] },
        { methodId: "interquartile-range", tex: String.raw`\text{IQR}=9-5=4`, note: ["上四分位數減下四分位數。", "Upper quartile minus lower quartile."] },
      ],
      closing: ["四分位數間距是 4。", "The interquartile range is 4."],
    },
    methods: ["range", "interquartile-range", "standard-deviation", "median"],
  }),
  lesson({
    topicId: "cp-18",
    recap: [
      "統計可以用來描述數據，也可以被誤用。這課不新增計算公式，而是教你檢查圖表的標度、平均數的選擇，以及樣本是否說得太滿。",
      "Statistics can describe data, and they can be misused. This unit adds no new calculating formula. It trains you to check the scale of a graph, the choice of average, and whether a sample is being asked to say too much.",
    ],
    facts: [
      ["直條圖的直軸若不從零起，長短的比較會被誇大。", "If the vertical axis of a bar chart does not start at zero, differences in height are exaggerated."],
      ["平均數會被極端值拉動。中位數有時更穩。要說明用的是哪一種。", "The mean is pulled by extreme values. The median is sometimes steadier. Say which one is being used."],
      ["樣本的結論不能直接說成全體，除非抽樣方法說得清楚。", "A conclusion about a sample is not automatically a conclusion about the whole group, unless the sampling method is clear."],
    ],
    formulas: [
      { name: ["這課沒有新公式", "No new formula"], when: ["沿用平均數、中位數和離差。這裡檢查的是用法是否誠實。", "Keep using the mean, the median and dispersion. Here you check whether the use is honest."] },
    ],
    reminders: [
      ["先找圖的零點和單位，再讀高低。", "Find the zero and the units on the graph before you read the heights."],
      ["先問數據來自全體還是樣本。樣本就要問怎樣抽。", "Ask whether the data are the whole group or a sample. For a sample, ask how it was drawn."],
    ],
    illustration: {
      stem: ["某圖把每月零用錢畫成直條，直軸由 500 元起。甲 520 元，乙 560 元。只看直條高度，會覺得乙比甲多很多。問題在哪裡？", "A bar chart of monthly pocket money starts its vertical axis at $500. A is $520 and B is $560. The bars make B look much larger than A. What is wrong?"],
      locate: ["兩數相差 40 元，但直軸從 500 起，視覺差被放大。要定位的是軸的起點，不是再算一個新平均數。", "The values differ by $40, but the axis starts at $500, so the visual gap is stretched. Locate the start of the axis. A new average is not needed."],
      steps: [
        { methodId: "misleading-graph", tex: String.raw`560-520=40`, note: ["實際相差 40 元。", "The actual difference is $40."] },
        { methodId: "misleading-graph", tex: String.raw`\text{axis starts at }500`, note: ["直條只顯示超出 500 的一段，所以視覺差被誇大。", "The bars show only the part above 500, so the visual gap is exaggerated."] },
      ],
      closing: ["問題是直軸不從零起。比較時要回到實際數值。", "The fault is that the axis does not start at zero. Compare the actual values."],
    },
    methods: ["misleading-graph", "sampling", "mean", "median"],
  }),
  lesson({
    topicId: "cp-19",
    recap: [
      "進階應用不是新的一章公式。它把前面各單元的工具放進同一個情境：先認出情境要的關係，再選已學的公式。",
      "Further applications is not a new chapter of formulae. It puts tools from earlier units into one situation: name the relation the situation needs, then choose a formula you already know.",
    ],
    facts: [
      ["先用自己的話寫出要求的量和已知的量。", "In your own words, write the quantity you must find and the quantities you know."],
      ["再問這段關係屬於哪一課：變分、數列、三角、直線，還是概率。", "Then ask which unit owns the relation: variation, sequences, trigonometry, straight lines, or probability."],
      ["算完要檢查單位和是否合理。", "After calculating, check the units and whether the size is reasonable."],
    ],
    formulas: [
      { name: ["沒有專屬新公式", "No formula of its own"], when: ["用其他單元的公式。這課訓練的是選擇。", "Use formulae from other units. This unit trains the choice."] },
    ],
    reminders: [
      ["定位先於計算。不要看到數字就套最近學的公式。", "Locate before you calculate. Do not grab the formula from the most recent topic just because you see numbers."],
      ["若一個情境用到兩件工具，分開寫兩段，每段只求一個量。", "If a situation needs two tools, write two stretches. Each stretch finds one quantity."],
    ],
    illustration: {
      stem: ["一輛車的耗油量隨路程正變。路程 40 km 用油 3 L。問 100 km 用油多少。這題該用哪一課的關係？", "Fuel used varies directly as distance. 40 km uses 3 L. How much fuel does 100 km use? Which unit’s relation is this?"],
      locate: ["句子裡的「隨路程正變」是變分，不是數列，也不是三角。未知的是 100 km 的耗油。", "The phrase “varies directly as distance” is variation, not a sequence and not trigonometry. The unknown is the fuel for 100 km."],
      steps: [
        { methodId: "modelling", tex: String.raw`F=kd`, note: ["先寫正變。k 是每公里的耗油，尚未知。", "Write direct variation first. k is the fuel per kilometre, not known yet."] },
        { methodId: "direct-variation", tex: String.raw`3=k\cdot 40\Rightarrow k=\dfrac{3}{40}`, note: ["只用 40 km 和 3 L 這一對來定 k。", "Use only the pair 40 km and 3 L to fix k."] },
        { methodId: "substitution", tex: String.raw`F=\dfrac{3}{40}\times 100=\dfrac{300}{40}=7.5`, note: ["k 已定，再代入 100 km。", "k is fixed. Now substitute 100 km."] },
      ],
      closing: ["用的是變分。100 km 用油 7.5 L。", "The tool is variation. 100 km uses 7.5 L."],
    },
    methods: ["modelling", "direct-variation"],
  }),
  lesson({
    topicId: "cp-20",
    recap: [
      "探索與研究不是照做一條既定算式。你要提出一個可以用量回答的問題，說明收集什麼數據，選什麼已學工具，以及結論有什麼限制。",
      "Inquiry and investigation is not a set calculation. You pose a question that quantities can answer, say what data you will collect, which tool you already know you will use, and what limits the conclusion.",
    ],
    facts: [
      ["問題要窄到可以收集數據。例如「哪一種」比「為什麼一切」更容易探究。", "The question must be narrow enough to collect data. “Which of these” is easier to investigate than “why everything”."],
      ["工具來自其他單元。這課不提供新公式。", "The tools come from other units. This unit does not add a new formula."],
      ["結論要寫明數據的範圍，不要說成永遠成立。", "State the range of the data. Do not claim the conclusion holds forever."],
    ],
    formulas: [
      { name: ["沒有專屬新公式", "No formula of its own"], when: ["探究結束時，用的仍是統計、變分、圖表或幾何裡已有的關係。", "At the end you still use a relation you already have, from statistics, variation, graphs or geometry."] },
    ],
    reminders: [
      ["定位：問題是什麼、數據從哪裡來、準備用哪一個已學的量（平均、比、圖像）。", "Locate the question, the source of the data, and which known measure you will use (a mean, a ratio, a graph)."],
      ["計算只處理你真的收集到的數。每一步仍然只求一個量。", "Calculate only with the numbers you actually collected. Each step still finds one quantity."],
    ],
    illustration: {
      stem: ["兩款筆芯各寫同一段文字三次，用去的長度（cm）是甲 1.2、1.4、1.6，乙 1.8、2.0、1.6。哪一款平均用得較少？", "Two leads each write the same passage three times. The lengths used, in cm, are A: 1.2, 1.4, 1.6 and B: 1.8, 2.0, 1.6. Which has the smaller mean?"],
      locate: ["「寫得較省」收成平均用去的長度。工具是平均數，不是新公式。每款的 n 都是 3，要分開求。", "“Uses less lead” becomes the mean length used. The tool is the mean, not a new formula. Each lead has n = 3, and the means are found separately."],
      steps: [
        { methodId: "mean", tex: String.raw`\bar{x}_{A}=\dfrac{1.2+1.4+1.6}{3}=\dfrac{4.2}{3}=1.4`, note: ["先把甲的三次相加，再除以 3。", "Add A’s three trials, then divide by 3."] },
        { methodId: "mean", tex: String.raw`\bar{x}_{B}=\dfrac{1.8+2.0+1.6}{3}=\dfrac{5.4}{3}=1.8`, note: ["乙同樣處理。不要把六個數合成一個平均。", "Do the same for B. Do not pool all six numbers into one mean."] },
      ],
      closing: ["甲的平均是 1.4 cm，乙是 1.8 cm。在這三次試驗裡，甲平均用得較少。結論只適用於這段文字和這六次試驗。", "A’s mean is 1.4 cm and B’s is 1.8 cm. In these three trials, A uses less on average. The conclusion is only for this passage and these six trials."],
    },
    methods: ["inquiry", "mean"],
  }),
];
