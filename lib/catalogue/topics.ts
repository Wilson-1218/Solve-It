import { L } from "./rich";
import type { Strand, Topic } from "./types";

export const strands: Strand[] = [
  {
    id: "number-algebra",
    name: L("數與代數", "Number and Algebra"),
    description: L(
      "方程、函數、數列和不等式。",
      "Equations, functions, sequences, and inequalities.",
    ),
  },
  {
    id: "measures-shape-space",
    name: L("度量、圖形與空間", "Measures, Shape and Space"),
    description: L(
      "直線、圓、軌跡和三角。",
      "Lines, circles, loci, and trigonometry.",
    ),
  },
  {
    id: "data-handling",
    name: L("數據處理", "Data Handling"),
    description: L(
      "排列組合、概率和統計。",
      "Counting, probability, and statistics.",
    ),
  },
  {
    id: "further-learning",
    name: L("進階學習單位", "Further Learning Units"),
    description: L(
      "把工具放進應用和探究裏。",
      "Using the tools in applications and inquiry.",
    ),
  },
];

/**
 * Canonical Compulsory Part topics.
 * Official names follow the curriculum guide. Scope lines are original.
 */
export const compulsoryTopics: Topic[] = [
  {
    id: "cp-01",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 1,
    strandId: "number-algebra",
    name: L("一元二次方程", "Quadratic equations in one unknown"),
    scope: L(
      "以因式分解、配方法或公式解方程，並討論判別式與根的性質。",
      "Solve by factorisation, completing the square, or the quadratic formula, and discuss the discriminant.",
    ),
  },
  {
    id: "cp-02",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 2,
    strandId: "number-algebra",
    name: L("函數及其圖像", "Functions and their graphs"),
    scope: L(
      "函數的概念和記法，以及二次函數圖像的開口、頂點與對稱軸。",
      "The idea and notation of a function, and the shape, vertex, and axis of a quadratic graph.",
    ),
  },
  {
    id: "cp-03",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 3,
    strandId: "number-algebra",
    name: L("指數函數與對數函數", "Exponential and logarithmic functions"),
    scope: L(
      "指數律、對數的定義與換底，以及這兩類函數的圖像。",
      "Index laws, the definition and change of base of logarithms, and the two graphs.",
    ),
  },
  {
    id: "cp-04",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 4,
    strandId: "number-algebra",
    name: L("續多項式", "More about polynomials"),
    scope: L(
      "多項式的除法、餘式定理和因式定理。",
      "Division of polynomials, the remainder theorem, and the factor theorem.",
    ),
  },
  {
    id: "cp-05",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 5,
    strandId: "number-algebra",
    name: L("續方程", "More about equations"),
    scope: L(
      "可化為二次方程的方程，以及兩個未知數的聯立方程。",
      "Equations reducible to quadratic equations, and simultaneous equations in two unknowns.",
    ),
  },
  {
    id: "cp-06",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 6,
    strandId: "number-algebra",
    name: L("變分", "Variations"),
    scope: L(
      "正變、反變、聯變和部分變，以及它們的圖像和應用。",
      "Direct, inverse, joint, and partial variation, with graphs and applications.",
    ),
  },
  {
    id: "cp-07",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 7,
    strandId: "number-algebra",
    name: L(
      "等差數列與等比數列及其求和法",
      "Arithmetic and geometric sequences and their summation",
    ),
    scope: L(
      "通項與有限求和；在公比條件適合時，亦處理等比數列的無限求和。",
      "General terms and finite sums, and infinite geometric series when the common ratio allows it.",
    ),
  },
  {
    id: "cp-08",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 8,
    strandId: "number-algebra",
    name: L("不等式與線性規畫", "Inequalities and linear programming"),
    scope: L(
      "複合線性不等式、一元二次不等式，以及線性規畫。",
      "Compound linear inequalities, quadratic inequalities in one unknown, and linear programming.",
    ),
  },
  {
    id: "cp-09",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 9,
    strandId: "number-algebra",
    name: L("續函數圖像", "More about graphs of functions"),
    scope: L(
      "函數圖像的變換，以及用圖像解方程和不等式。",
      "Transformations of graphs, and solving equations and inequalities graphically.",
    ),
  },
  {
    id: "cp-10",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 10,
    strandId: "measures-shape-space",
    name: L("直線方程", "Equations of straight lines"),
    scope: L(
      "斜率、截距、直線方程的各種形式，以及平行和垂直。",
      "Slope, intercepts, forms of the equation of a line, and parallel and perpendicular lines.",
    ),
  },
  {
    id: "cp-11",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 11,
    strandId: "measures-shape-space",
    name: L("圓的基本性質", "Basic properties of circles"),
    scope: L(
      "圓心角、圓周角、弦和切線的基本關係。",
      "Basic relations among angles at the centre and circumference, chords, and tangents.",
    ),
  },
  {
    id: "cp-12",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 12,
    strandId: "measures-shape-space",
    name: L("軌跡", "Loci"),
    scope: L(
      "描述動點的軌跡，並以方程表示簡單軌跡。",
      "Describe a locus and write an equation for a simple one.",
    ),
  },
  {
    id: "cp-13",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 13,
    strandId: "measures-shape-space",
    name: L("圓方程", "Equations of circles"),
    scope: L(
      "圓的一般式和圓心半徑式，以及直線和圓的位置關係。",
      "The general and centre-radius forms, and how a line meets a circle.",
    ),
  },
  {
    id: "cp-14",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 14,
    strandId: "measures-shape-space",
    name: L("續三角學", "More about trigonometry"),
    scope: L(
      "正弦公式、餘弦公式和面積公式，用來處理平面三角形。",
      "The sine rule, the cosine rule, and the area formula, applied to triangles in the plane.",
    ),
    foundationNote: L(
      "這課的核心是平面圖形上的三條公式。立體圖形的問題通常較長，公開試多把它們放在非基礎的位置。本站的樣本只做平面。哪些學習重點正式屬於基礎課題，要對照課程文件後才標，這裏不先猜。",
      "The core here is three formulae on plane figures. Questions on solids are usually longer, and the public exam tends to place them with the non-foundation items. The samples on this site stay in the plane. Which objectives are officially foundation topics will be marked only after they are checked against the curriculum documents.",
    ),
    objectives: [
      {
        id: "cp-14.area",
        name: L("三角形面積公式", "Area formula for a triangle"),
        note: L("層級留空，待對照課程文件。", "Level left unset until checked against the guide."),
      },
      {
        id: "cp-14.sine",
        name: L("正弦公式", "Sine rule"),
        note: L("層級留空，待對照課程文件。", "Level left unset until checked against the guide."),
      },
      {
        id: "cp-14.cosine",
        name: L("餘弦公式", "Cosine rule"),
        note: L("層級留空，待對照課程文件。", "Level left unset until checked against the guide."),
      },
      {
        id: "cp-14.plane",
        name: L("平面三角問題", "Problems in two dimensions"),
        note: L("層級留空，待對照課程文件。", "Level left unset until checked against the guide."),
      },
    ],
  },
  {
    id: "cp-15",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 15,
    strandId: "data-handling",
    name: L("排列與組合", "Permutations and combinations"),
    scope: L(
      "加法原理和乘法原理，以及排列與組合的分別。",
      "The addition and multiplication principles, and the difference between permutations and combinations.",
    ),
  },
  {
    id: "cp-16",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 16,
    strandId: "data-handling",
    name: L("續概率", "More about probability"),
    scope: L(
      "概率的加法定律和乘法定律，以及條件概率的起步。",
      "The addition and multiplication laws, and a first look at conditional probability.",
    ),
  },
  {
    id: "cp-17",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 17,
    strandId: "data-handling",
    name: L("離差的度量", "Measures of dispersion"),
    scope: L(
      "全距、四分位數間距、標準差和盒形圖。",
      "Range, interquartile range, standard deviation, and box-and-whisker diagrams.",
    ),
  },
  {
    id: "cp-18",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 18,
    strandId: "data-handling",
    name: L("統計的應用及誤用", "Uses and abuses of statistics"),
    scope: L(
      "抽樣和統計圖表的閱讀，以及常見的誤導。",
      "Sampling, reading statistical diagrams, and common ways statistics mislead.",
    ),
  },
  {
    id: "cp-19",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 19,
    strandId: "further-learning",
    name: L("進階應用", "Further applications"),
    scope: L(
      "把不同單元的工具放進同一個應用情境。",
      "Bring tools from more than one unit into a single application.",
    ),
  },
  {
    id: "cp-20",
    subjectId: "math-compulsory",
    stage: "senior",
    officialUnitNumber: 20,
    strandId: "further-learning",
    name: L("探索與研究", "Inquiry and investigation"),
    scope: L(
      "提出問題，整理資料，並用數學方法探究。",
      "Pose a question, organise information, and investigate it mathematically.",
    ),
  },
];

export function otherLocaleName(topic: Topic, locale: "zh-HK" | "en"): string {
  return locale === "zh-HK" ? topic.name.en : topic.name["zh-HK"];
}
