import { L } from "./rich";
import type { Localized, Sequence, SequenceEntry, YearLevel } from "./types";

/**
 * Chapter labels below are the owner's table-of-contents mapping.
 * They are not exercise wording, figures, or exam items.
 * Official unit 20 is not a standalone chapter in either book order, so it is omitted.
 * cp-19 is the Further Applications slot at the end of a volume when that volume has one.
 *
 * The paper sequences are typological revision paths. They are not a transcript of any paper.
 * Year-by-year question text is intentionally absent.
 * Internal note only: the section groups were informed by 2022–2026 paper shapes.
 * Some years put cp-11 in Paper 1 A(1), and j-24 or j-31 in a later question.
 * Those alternates are not extra rows.
 */

function chapter(
  topicId: string,
  year: YearLevel,
  phaseId: string,
  zhHK: string,
  en: string,
): SequenceEntry {
  return { topicId, year, phaseId, label: L(zhHK, en) };
}

function paper(topicId: string, phaseId: string, label?: Localized): SequenceEntry {
  return label ? { topicId, phaseId, label } : { topicId, phaseId };
}

const oxfordEntries: SequenceEntry[] = [
  chapter("cp-01", "S4", "ox-4a", "數系", "Number Systems"),
  chapter("cp-10", "S4", "ox-4a", "直線方程", "Equations of Straight Lines"),
  chapter("cp-01", "S4", "ox-4a", "一元二次方程", "Quadratic Equations in One Unknown"),
  chapter("cp-02", "S4", "ox-4a", "函數基礎", "Basic Knowledge of Functions"),
  chapter("cp-02", "S4", "ox-4a", "二次函數", "Quadratic Functions"),
  chapter("cp-04", "S4", "ox-4a", "續多項式", "More about Polynomials"),
  chapter("cp-19", "S4", "ox-4a", "進階應用", "Further Applications"),
  chapter("cp-03", "S4", "ox-4b", "指數函數", "Exponential Functions"),
  chapter("cp-03", "S4", "ox-4b", "對數函數", "Logarithmic Functions"),
  chapter("cp-04", "S4", "ox-4b", "有理函數", "Rational Functions"),
  chapter("cp-14", "S4", "ox-4b", "基礎三角學", "Basic Trigonometry"),
  chapter("cp-11", "S4", "ox-4b", "圓的基本性質", "Basic Properties of Circles"),
  chapter("cp-11", "S4", "ox-4b", "更多圓的基本性質", "More about Basic Properties of Circles"),
  chapter("cp-19", "S4", "ox-4b", "進階應用", "Further Applications"),
  chapter("cp-05", "S5", "ox-5a", "續方程", "More about Equations"),
  chapter("cp-08", "S5", "ox-5a", "一元不等式", "Inequalities in One Unknown"),
  chapter("cp-09", "S5", "ox-5a", "續函數圖像", "More about Graphs of Functions"),
  chapter("cp-06", "S5", "ox-5a", "變分", "Variations"),
  chapter("cp-15", "S5", "ox-5a", "排列與組合", "Permutations and Combinations"),
  chapter("cp-16", "S5", "ox-5a", "續概率", "More about Probability"),
  chapter("cp-19", "S5", "ox-5a", "進階應用", "Further Applications"),
  chapter("cp-12", "S5", "ox-5b", "軌跡", "Locus"),
  chapter("cp-13", "S5", "ox-5b", "圓方程", "Equations of Circles"),
  chapter("cp-14", "S5", "ox-5b", "平面三角應用", "Applications of Trigonometry in 2-dimensional Problems"),
  chapter("cp-14", "S5", "ox-5b", "立體三角應用", "Applications of Trigonometry in 3-dimensional Problems"),
  chapter("cp-17", "S5", "ox-5b", "離差的度量", "Measures of Dispersion"),
  chapter("cp-19", "S5", "ox-5b", "進階應用", "Further Applications"),
  chapter("cp-07", "S6", "ox-6", "等差數列", "Arithmetic Sequences"),
  chapter("cp-07", "S6", "ox-6", "等比數列", "Geometric Sequences"),
  chapter("cp-08", "S6", "ox-6", "不等式與線性規畫", "Linear Inequalities in Two Unknowns and Linear Programming"),
  chapter("cp-18", "S6", "ox-6", "統計的應用及誤用", "Uses and Abuses of Statistics"),
  chapter("cp-19", "S6", "ox-6", "進階應用", "Further Applications"),
];

const pearsonEntries: SequenceEntry[] = [
  chapter("cp-01", "S4", "pe-4a", "一元二次方程（一）", "Quadratic Equations in One Unknown (I)"),
  chapter("cp-01", "S4", "pe-4a", "一元二次方程（二）", "Quadratic Equations in One Unknown (II)"),
  chapter("cp-02", "S4", "pe-4a", "函數與圖像", "Functions and Graphs"),
  chapter("cp-10", "S4", "pe-4a", "直線方程", "Equations of Straight Lines"),
  chapter("cp-04", "S4", "pe-4a", "續多項式", "More about Polynomials"),
  chapter("cp-19", "S4", "pe-4a", "進階應用", "Further Applications"),
  chapter("cp-03", "S4", "pe-4b", "指數函數", "Exponential Functions"),
  chapter("cp-03", "S4", "pe-4b", "對數函數", "Logarithmic Functions"),
  chapter("cp-05", "S4", "pe-4b", "續方程", "More about Equations"),
  chapter("cp-06", "S4", "pe-4b", "變分", "Variations"),
  chapter("cp-14", "S4", "pe-4b", "續三角學", "More about Trigonometry"),
  chapter("cp-19", "S4", "pe-4b", "進階應用", "Further Applications"),
  chapter("cp-11", "S5", "pe-5a", "圓的基本性質", "Basic Properties of Circles"),
  chapter("cp-11", "S5", "pe-5a", "圓的切線", "Tangents to Circles"),
  chapter("cp-08", "S5", "pe-5a", "不等式", "Inequalities"),
  chapter("cp-08", "S5", "pe-5a", "線性規畫", "Linear Programming"),
  chapter("cp-14", "S5", "pe-5a", "平面三角應用", "Applications of Trigonometry in 2-dimensional Problems"),
  chapter("cp-14", "S5", "pe-5a", "立體三角應用", "Applications of Trigonometry in 3-dimensional Problems"),
  chapter("cp-13", "S5", "pe-5b", "圓方程", "Equations of Circles"),
  chapter("cp-12", "S5", "pe-5b", "軌跡", "Locus"),
  chapter("cp-17", "S5", "pe-5b", "離差的度量", "Measures of Dispersion"),
  chapter("cp-15", "S5", "pe-5b", "排列與組合", "Permutation and Combination"),
  chapter("cp-16", "S5", "pe-5b", "續概率", "More about Probability"),
  chapter("cp-19", "S5", "pe-5b", "進階應用", "Further Applications"),
  chapter("cp-07", "S6", "pe-6a", "等差數列與等比數列", "Arithmetic and Geometric Sequences"),
  chapter("cp-07", "S6", "pe-6a", "數列求和", "Summation of Arithmetic and Geometric Sequences"),
  chapter("cp-09", "S6", "pe-6a", "續函數圖像", "More about Graphs of Functions"),
  chapter("cp-18", "S6", "pe-6a", "統計的應用及誤用", "Uses and Abuses of Statistics"),
  chapter("cp-19", "S6", "pe-6a", "進階應用", "Further Applications"),
];

const paper1Entries: SequenceEntry[] = [
  ...[
    "j-13",
    "j-10",
    "j-11",
    "j-12",
    "j-08",
    "j-06",
    "j-05",
    "j-03",
    "j-15",
    "cp-08",
    "j-26",
    "j-21",
    "j-22",
    "j-19",
    "j-23",
    "j-29",
    "j-30",
  ].map((topicId) => paper(topicId, "p1-a1")),
  ...["cp-06", "cp-01", "cp-17", "cp-10", "j-18", "cp-04", "cp-12"].map((topicId) => paper(topicId, "p1-a2")),
  ...["cp-16", "cp-15", "cp-03", "cp-14", "cp-07", "cp-02", "cp-09", "cp-13"].map((topicId) =>
    paper(topicId, "p1-b"),
  ),
];

const paper2SectionA = [
  "j-12",
  "j-13",
  "j-10",
  "j-08",
  "j-11",
  "j-09",
  "j-03",
  "j-14",
  "cp-08",
  "cp-02",
  "cp-04",
  "j-05",
  "j-06",
  "cp-06",
  "cp-07",
  "j-16",
  "j-18",
  "j-23",
  "j-19",
  "j-21",
  "j-22",
  "j-20",
  "j-25",
  "cp-11",
  "j-27",
  "j-26",
  "cp-12",
  "cp-10",
  "cp-13",
  "j-31",
  "j-30",
  "cp-16",
  "cp-17",
].map((topicId) => paper(topicId, "p2-a"));

const paper2Entries: SequenceEntry[] = [
  ...paper2SectionA,
  paper("j-10", "p2-b", L("指數與進制", "Indices and number bases")),
  ...["cp-03", "cp-04", "cp-01", "cp-07", "cp-09", "cp-08", "cp-11", "j-27", "cp-14", "cp-15", "cp-16", "cp-17", "cp-18"].map(
    (topicId) => paper(topicId, "p2-b"),
  ),
];

const volume = (zhHK: string, en: string) =>
  L(zhHK, en);

export const sequences: Sequence[] = [
  {
    id: "official",
    subjectId: "math-compulsory",
    status: "ready",
    name: L("課程指引次序", "Curriculum guide order"),
    shortName: L("課程指引", "Guide"),
    description: L(
      "高中必修部分單元 1 至 20，按《數學課程及評估指引》（中四至中六，2017 年 12 月更新）排列。這條次序不指定中四、中五或中六。",
      "Senior Compulsory Part units 1 to 20, in the order of the Mathematics Curriculum and Assessment Guide (Secondary 4–6, December 2017 update). This order does not assign Secondary 4, 5, or 6.",
    ),
    entries: [
      { topicId: "cp-01" },
      { topicId: "cp-02" },
      { topicId: "cp-03" },
      { topicId: "cp-04" },
      { topicId: "cp-05" },
      { topicId: "cp-06" },
      { topicId: "cp-07" },
      { topicId: "cp-08" },
      { topicId: "cp-09" },
      { topicId: "cp-10" },
      { topicId: "cp-11" },
      { topicId: "cp-12" },
      { topicId: "cp-13" },
      { topicId: "cp-14" },
      { topicId: "cp-15" },
      { topicId: "cp-16" },
      { topicId: "cp-17" },
      { topicId: "cp-18" },
      { topicId: "cp-19" },
      { topicId: "cp-20" },
    ],
  },
  {
    id: "publisher.oxford",
    subjectId: "math-compulsory",
    status: "ready",
    name: L("牛津課本次序", "Oxford book order"),
    shortName: L("牛津", "Oxford"),
    description: L(
      "牛津高中數學的章節次序。同一課題可以出現多於一次。單元 20 不是獨立一章，所以不列入。進階應用放在每冊末。年級寫在這一列，不寫在課題上。",
      "Chapter order for the Oxford senior series. The same topic can appear more than once. Unit 20 is not a standalone chapter, so it is left out. Further Applications sits at the end of each volume. The year belongs to the row, not the topic.",
    ),
    phases: [
      { id: "ox-4a", name: L("4A", "4A"), description: volume("中四上冊。", "Secondary 4, first volume.") },
      { id: "ox-4b", name: L("4B", "4B"), description: volume("中四下冊。", "Secondary 4, second volume.") },
      { id: "ox-5a", name: L("5A", "5A"), description: volume("中五上冊。", "Secondary 5, first volume.") },
      { id: "ox-5b", name: L("5B", "5B"), description: volume("中五下冊。", "Secondary 5, second volume.") },
      { id: "ox-6", name: L("中六", "Book 6"), description: volume("中六。", "Secondary 6.") },
    ],
    entries: oxfordEntries,
  },
  {
    id: "publisher.pearson",
    subjectId: "math-compulsory",
    status: "ready",
    name: L("培生課本次序", "Pearson book order"),
    shortName: L("培生", "Pearson"),
    description: L(
      "培生高中數學第二版的章節次序。這套對應沒有 6B。單元 20 不是獨立一章，所以不列入。5A 的目錄沒有進階應用。同一課題可以出現多於一次。",
      "Chapter order for the Pearson senior series, second edition. This mapping has no 6B. Unit 20 is not a standalone chapter, so it is left out. The 5A contents have no Further Applications section. The same topic can appear more than once.",
    ),
    phases: [
      { id: "pe-4a", name: L("4A", "4A"), description: volume("中四上冊。", "Secondary 4, first volume.") },
      { id: "pe-4b", name: L("4B", "4B"), description: volume("中四下冊。", "Secondary 4, second volume.") },
      {
        id: "pe-5a",
        name: L("5A", "5A"),
        description: volume("中五上冊。這冊沒有進階應用。", "Secondary 5, first volume. No Further Applications section."),
      },
      { id: "pe-5b", name: L("5B", "5B"), description: volume("中五下冊。", "Secondary 5, second volume.") },
      { id: "pe-6a", name: L("6A", "6A"), description: volume("中六上冊。", "Secondary 6, first volume.") },
    ],
    entries: pearsonEntries,
  },
  {
    id: "dse-paper-1",
    subjectId: "math-compulsory",
    status: "ready",
    name: L("試卷一溫習次序", "Paper 1 revision order"),
    shortName: L("試卷一", "Paper 1"),
    description: L(
      "試卷一的類型次序：甲部（1）、甲部（2）、乙部。這不是任何一份試卷，也沒有題目或圖像。甲部（1）以初中單元為主。有些年份甲部（1）會出現圓的基本性質，較後的題有時會碰到三角形的心或概率；這幾種情況不另列。",
      "A Paper 1 path grouped as Section A(1), A(2), and B. It is not any real paper, and it has no question wording or figures. Section A(1) is mostly junior units. Some years put circle properties in A(1), and centres of triangles or probability can show up later. Those variants are not extra rows.",
    ),
    phases: [
      {
        id: "p1-a1",
        name: L("甲部（1）", "Section A(1)"),
        description: L("較短的題。開頭是初中單元。", "Shorter items. Junior units come first."),
      },
      {
        id: "p1-a2",
        name: L("甲部（2）", "Section A(2)"),
        description: L("仍然必答，通常多寫幾步。求積法仍屬初中單元。", "Still compulsory, usually a few more steps. Mensuration stays a junior unit."),
      },
      {
        id: "p1-b",
        name: L("乙部", "Section B"),
        description: L("較長、較綜合的題。", "Longer, more mixed items."),
      },
    ],
    entries: paper1Entries,
  },
  {
    id: "dse-paper-2",
    subjectId: "math-compulsory",
    status: "ready",
    name: L("試卷二溫習次序", "Paper 2 revision order"),
    shortName: L("試卷二", "Paper 2"),
    description: L(
      "試卷二的類型次序，分甲部和乙部。乙部可以再次列出甲部已有的課題。這不是任何一份選擇題卷。統計的應用及誤用不是每年都出現，仍放在乙部末段。",
      "A Paper 2 path split into Section A and Section B. Section B may list a topic that already appeared in Section A. This is not any real multiple-choice paper. Uses and abuses of statistics is not set every year; it still sits near the end of Section B.",
    ),
    phases: [
      {
        id: "p2-a",
        name: L("甲部", "Section A"),
        description: L("前半的選擇題類型。", "The earlier multiple-choice types."),
      },
      {
        id: "p2-b",
        name: L("乙部", "Section B"),
        description: L("後半。同一課題可以再出現一次，並標上乙部。", "The later part. A topic may appear again, marked as Section B."),
      },
    ],
    entries: paper2Entries,
  },
];
