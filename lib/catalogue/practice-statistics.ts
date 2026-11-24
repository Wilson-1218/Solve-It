import { methods } from "./methods";
import { L, p, text, ul } from "./rich";
import { school } from "./practice-shared";
import type { Question } from "./types";

const m = methods;

export const statisticsPractice: Question[] = [
  school({
    id: "ut-a10-census",
    topic: "cp-18",
    level: "foundation",
    difficulty: "foundation",
    section: "mc",
    methods: [m["census-survey"]],
    stem: [
      p(text("下列哪一項資料最適合用普查，而不是抽樣調查？", "Which of the following is most suitable for a census rather than a sample survey?")),
      ul([
        [text("A. 一所中學 28 位教師每星期用在批改上的平均時間。", "A. The mean time the 28 teachers in one secondary school spend on marking each week.")],
        [text("B. 工廠所造鋼纜的斷裂強度。", "B. The breaking strength of cables made in a factory.")],
        [text("C. 一批 8000 枝玻璃瓶中會漏水的百分比。", "C. The percentage of a shipment of 8000 glass bottles that leak.")],
        [text("D. 兩個國家所有公共圖書館今年的購書總開支。", "D. The total book budget this year of every public library in two countries.")],
      ]),
    ],
    steps: [
      {
        act: "locate",
        id: "ut-a10-locate",
        find: [p(text("哪一個總體小、問得到每一個，而且調查不會破壞對象。", "Which population is small, can be asked in full, and is not destroyed by the measurement."))],
        why: [p(text(
          "普查適合總體不大、又需要每一個個體的資料。會弄斷鋼纜的測試、數量以千計的瓶子，以及跨國的全部圖書館，都不適合逐一普查。",
          "A census fits a population that is not large, when every member is needed. A test that snaps a cable, thousands of bottles, and every library in two countries are not cases for asking or measuring each one.",
        ))],
        action: [p(text("逐項看總體有多大，以及量度會不會毀掉樣本。", "Look at the size of each population, and whether the measurement destroys what is measured."))],
        hint: [p(text("28 位教師可以逐一問。8000 枝瓶子通常抽一部分來檢查。", "The 28 teachers can each be asked. The 8000 bottles are usually checked by taking a part of the shipment."))],
      },
      {
        act: "calculate",
        id: "ut-a10-calc",
        identify: [p(text("四個總體：28 人、鋼纜的生產、8000 枝瓶子、兩國的公共圖書館。", "Four populations: 28 people, the cable production, 8000 bottles, and the public libraries of two countries."))],
        formulaId: "census-survey",
        formulaName: L("普查或抽樣", "Census or sample"),
        formulaTex: String.raw`N=28`,
        formulaReason: [p(text("這裡沒有計算公式。判斷的是總體能不能逐一收集。", "There is no calculating formula here. The decision is whether the whole population can be collected one by one."))],
        algebra: [
          { tex: String.raw`\text{A}`, note: [p(text("28 人可以全部問，適合普查。B 會破壞鋼纜，C 和 D 的總體太大。選 A。", "All 28 people can be asked, so a census fits. B destroys the cables, and the populations in C and D are too large. The choice is A."))] },
        ],
        closing: [p(text("最適合普查的是 A。", "The most suitable census is A."))],
        hint: [p(text("平均時間仍然可以來自全部 28 人，不一定要抽樣。", "A mean time can still come from all 28 people. A sample is not required."))],
      },
    ],
  }),
  school({
    id: "ut-a11-sample",
    topic: "cp-18",
    level: "foundation",
    difficulty: "standard",
    section: "mc",
    methods: [m["population-sample"]],
    stem: [
      p(text(
        "圖書館想知道登記會員借書的頻密程度。昨天到館的會員中，隨機選了 80 人來問。下列哪些成立？",
        "A library wants to know how often its registered members borrow books. From the members who came in yesterday, 80 people are chosen at random and asked. Which of the following are true?",
      )),
      ul([
        [text("I. 總體是全市的居民。", "I. The population is every resident of the city.")],
        [text("II. 樣本是被選中的 80 位會員。", "II. The sample is the 80 members who were chosen.")],
        [text("III. 這個樣本不能代表全體登記會員。", "III. This sample does not represent all registered members.")],
      ]),
      ul([
        [text("A. 只有 I", "A. I only")],
        [text("B. 只有 II", "B. II only")],
        [text("C. 只有 II 和 III", "C. II and III only")],
        [text("D. I、II 和 III", "D. I, II and III")],
      ]),
    ],
    steps: [
      {
        act: "locate",
        id: "ut-a11-locate",
        find: [p(text("總體、樣本，以及樣本能不能代表要研究的人。", "The population, the sample, and whether the sample can represent the people being studied."))],
        why: [p(text(
          "研究的是登記會員的借書情況，總體就是全部登記會員。昨天到館的人裡才抽樣，不常來的會員幾乎沒有機會入選，所以即使用了隨機，也只是在到館的人裡面隨機。",
          "The study is about how registered members borrow books, so the population is all registered members. The sample is drawn only from people who came yesterday, so members who rarely visit have almost no chance of being chosen. The random choice is only among yesterday’s visitors.",
        ))],
        action: [p(text("先圈出「想知道的是誰」，再圈出「實際問了誰」。", "First circle whose answers are wanted, then circle who was actually asked."))],
        hint: [p(text("總體不是樣本所在的那一天的人，除非研究本身只關心那一天。", "The population is not the people who happened to be there that day, unless the study is only about that day."))],
      },
      {
        act: "calculate",
        id: "ut-a11-calc",
        identify: [p(text("想知道的是全部登記會員；問到的是昨天到館會員中的 80 人。", "The people of interest are all registered members. The people asked are 80 of the members who came yesterday."))],
        formulaId: "population-sample",
        formulaName: L("總體與樣本", "Population and sample"),
        formulaTex: String.raw`S=80`,
        formulaReason: [p(text("代表性要看樣本是不是從總體裡公平抽出，而不是只看有沒有用上「隨機」兩個字。", "Representation depends on whether the sample is drawn fairly from the population, not only on the word “random”."))],
        algebra: [
          { tex: String.raw`\text{I false,\ II true,\ III true}`, note: [p(text("選 C。", "The choice is C."))] },
        ],
        closing: [p(text("只有 II 和 III 成立。", "Only II and III are true."))],
        hint: [p(text("II 只說樣本是誰，這句是對的。不要因為 III 對就把 II 也否定。", "II only names the sample, and that sentence is true. Do not reject II just because III is also true."))],
      },
    ],
  }),
  school({
    id: "ut-b8-choices",
    topic: "cp-18",
    level: "foundation",
    difficulty: "foundation",
    section: "long",
    methods: [m["questionnaire-design"]],
    figure: {
      kind: "choices",
      prompt: L(
        "上個月你去過公共圖書館多少次？",
        "How many times did you visit a public library last month?",
      ),
      sets: [
        {
          title: L("組甲", "Set A"),
          options: [
            L("從不", "Never"),
            L("很少", "Rarely"),
            L("有時", "Sometimes"),
            L("經常", "Often"),
          ],
        },
        {
          title: L("組乙", "Set B"),
          options: [
            L("0 次", "0 times"),
            L("1 至 3 次", "1 to 3 times"),
            L("4 至 6 次", "4 to 6 times"),
            L("7 次或以上", "7 or more times"),
          ],
        },
      ],
      caption: L(
        "兩組選項都是為同一條問題而設。組甲用程度詞，組乙用互不重疊的次數。",
        "Both sets belong to the same question. Set A uses words of degree. Set B uses counts that do not overlap.",
      ),
    },
    stem: [
      p(text(
        "圖書館設計問卷，問題是：「上個月你去過公共圖書館多少次？」兩組選項如下。",
        "A library designs a questionnaire. The question is: “How many times did you visit a public library last month?” Two sets of choices are shown.",
      )),
      p(text("(a) 組甲和組乙哪一組較好？說明理由。", "(a) Which set is better, Set A or Set B? Explain.")),
      p(text("(b) 為你在 (a) 選的那一組提出一個改進。", "(b) Suggest one improvement to the set you chose in (a).")),
    ],
    steps: [
      {
        act: "locate",
        id: "ut-b8-locate",
        find: [p(text("哪一組選項較好，以及那一組還可以怎樣改。", "Which set of choices is better, and one way that set can still be improved."))],
        why: [p(text(
          "次數問題的選項要互不重疊，又要涵蓋所有可能的答案，用詞也不能含糊到每個人理解不同。「很少」和「有時」沒有清楚的界限。組乙的次數段沒有空隙，也沒有重疊。",
          "Choices for a “how many times” question should not overlap, should cover every possible answer, and should not be so vague that people read them differently. “Rarely” and “sometimes” have no clear boundary. The bands in Set B have no gap and no overlap.",
        ))],
        action: [p(text("先在圖上比較兩組：一組是程度詞，一組是次數段。", "On the figure, compare the two sets first: one uses words of degree, the other uses bands of counts."))],
        hint: [p(text("較好的一組仍然可以有缺點。(b) 改的是你選的那一組，不是另一組。", "The better set can still have a weakness. Part (b) improves the set you chose, not the other one."))],
      },
      {
        act: "calculate",
        id: "ut-b8-judge",
        identify: [p(text("組甲：從不、很少、有時、經常。組乙：0、1 至 3、4 至 6、7 次或以上。", "Set A: never, rarely, sometimes, often. Set B: 0, 1 to 3, 4 to 6, 7 or more."))],
        formulaId: "questionnaire-design",
        formulaName: L("互斥、窮盡、不含糊", "Exclusive, exhaustive, not vague"),
        formulaTex: String.raw`0,\ 1\text{-}3,\ 4\text{-}6,\ \ge 7`,
        formulaReason: [p(text("問題問的是次數，所以用次數段比用程度詞清楚。", "The question asks for a number of times, so bands of counts are clearer than words of degree."))],
        algebra: [
          { tex: String.raw`\text{Set B}`, note: [p(text(
            "組乙的段沒有重疊，0 以上的每個整數都落在某一段。組甲的「很少」和「有時」因人而異。所以組乙較好。",
            "The bands in Set B do not overlap, and every whole number from 0 upward falls in one band. “Rarely” and “sometimes” in Set A depend on the person. Set B is better.",
          ))] },
        ],
        closing: [p(text("組乙較好。", "Set B is better."))],
        hint: [p(text("窮盡是指任何合理答案都有一格可選，不是指選項愈多愈好。", "Exhaustive means every reasonable answer has a box. It does not mean that more boxes are always better."))],
      },
      {
        act: "calculate",
        id: "ut-b8-improve",
        identify: [p(text("組乙的最後一格是「7 次或以上」。", "The last box in Set B is “7 or more”."))],
        formulaId: "questionnaire-design",
        formulaName: L("收窄開放組", "Narrow the open class"),
        formulaTex: String.raw`7\text{–}10,\quad \text{more than }10`,
        formulaReason: [p(text(
          "組乙已經互斥而且窮盡，但開放的最後一格把 8 次和 30 次混在一起。若想知道常客有多常來，要把這一格拆開，同時保持不重疊。",
          "Set B is already exclusive and exhaustive, but the open last class mixes 8 visits with 30 visits. If the library wants to see how often the regular visitors come, that class should be split, without creating an overlap.",
        ))],
        algebra: [
          { tex: String.raw`0,\ 1\text{–}3,\ 4\text{–}6,\ 7\text{–}10,\ \text{more than }10` },
        ],
        closing: [p(text(
          "把「7 次或以上」分成「7 至 10 次」和「多於 10 次」。",
          "Split “7 or more” into “7 to 10 times” and “more than 10 times”.",
        ))],
        hint: [p(text("改進時不要讓 7 同時出現在兩格裡。", "In the improvement, do not let 7 appear in two boxes."))],
      },
    ],
  }),
];
