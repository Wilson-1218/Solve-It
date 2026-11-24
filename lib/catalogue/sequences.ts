import { L } from "./rich";
import type { Sequence } from "./types";

/**
 * publisher.a and publisher.b are placeholders.
 * Real table-of-contents mappings will be added when the owner supplies
 * publisher book outlines. Do not invent a publisher's chapter list.
 * When a mapping is added, each entry is { topicId, year?: "S4" | "S5" | "S6" }.
 * Year belongs only to the sequence entry, never to the topic.
 */
const publisherPlaceholder = L(
  "這條次序尚未有課題對應。擁有人提供該出版社的課本目錄後，才會把同一批課題按該書的章節次序填上，並在需要時註明中四、中五或中六。課題不會因此複製一份。",
  "This sequence has no topic mapping yet. When the owner supplies that publisher's table of contents, the same topics will be ordered by that book's chapters, with Secondary 4, 5, or 6 noted only where the book does. Topics are not duplicated.",
);

/**
 * Typological revision order for the Compulsory Part public exam.
 * It is not a past paper, a mark scheme, or an official blueprint.
 * Each topic appears once. Paper 2 is a practice filter, not another topic order.
 * The order can be refined later.
 */
const dseEntries: Sequence["entries"] = [
  { topicId: "cp-10", phaseId: "p1-a1" },
  { topicId: "cp-06", phaseId: "p1-a1" },
  { topicId: "cp-01", phaseId: "p1-a1" },
  { topicId: "cp-17", phaseId: "p1-a1" },
  { topicId: "cp-07", phaseId: "p1-a1" },
  { topicId: "cp-08", phaseId: "p1-a1" },
  { topicId: "cp-02", phaseId: "p1-a2" },
  { topicId: "cp-03", phaseId: "p1-a2" },
  { topicId: "cp-04", phaseId: "p1-a2" },
  { topicId: "cp-05", phaseId: "p1-a2" },
  { topicId: "cp-11", phaseId: "p1-a2" },
  { topicId: "cp-12", phaseId: "p1-a2" },
  { topicId: "cp-15", phaseId: "p1-a2" },
  { topicId: "cp-16", phaseId: "p1-a2" },
  { topicId: "cp-09", phaseId: "p1-b" },
  { topicId: "cp-13", phaseId: "p1-b" },
  { topicId: "cp-14", phaseId: "p1-b" },
  { topicId: "cp-18", phaseId: "p1-b" },
  { topicId: "cp-19", phaseId: "p1-b" },
  { topicId: "cp-20", phaseId: "p1-b" },
];

export const sequences: Sequence[] = [
  {
    id: "official",
    subjectId: "math-compulsory",
    status: "ready",
    name: L("課程指引次序", "Curriculum guide order"),
    shortName: L("課程指引", "Guide"),
    description: L(
      "按《數學課程及評估指引》（中四至中六，2017 年 12 月更新）必修部分的單元 1 至 20 排列。這是規範次序，不是某間出版社的冊次，也不把課題固定在中四、中五或中六。",
      "Units 1 to 20 of the Compulsory Part, in the order of the Mathematics Curriculum and Assessment Guide (Secondary 4–6, December 2017 update). This is the canonical order. It is not a publisher's volume split, and it does not lock a topic to Secondary 4, 5, or 6.",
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
    id: "dse-paper",
    subjectId: "math-compulsory",
    status: "ready",
    name: L("公開試溫習次序", "Public-exam revision order"),
    shortName: L("公開試溫習", "Exam revision"),
    description: L(
      "這不是任何一份公開試卷，也沒有年份或題號。它只把二十個必修課題排成一條溫習次序：先是卷一甲部（1）較常出現的短題型課題，再到甲部（2），然後是乙部較綜合的課題。每個課題只出現一次。卷二是多項選擇的練習篩選，不是另一套課題次序。這條次序日後可以再調整。",
      "This is not a real paper, and it has no year or question number. It is a revision order of the same twenty topics: short Paper 1 Section A(1) styles first, then A(2), then the more mixed Section B topics. Each topic appears once. Paper 2 is a practice filter for multiple-choice style, not a second topic order. This order can be refined later.",
    ),
    phases: [
      {
        id: "p1-a1",
        name: L("卷一甲部（1）方向", "Paper 1 Section A(1) direction"),
        description: L(
          "較短、較常規的題型。一個課題只佔一個位置，所以較長的部分不會再另排一次。",
          "Shorter, more routine item types. A topic is listed once, so its longer items are not given a second slot.",
        ),
      },
      {
        id: "p1-a2",
        name: L("卷一甲部（2）方向", "Paper 1 Section A(2) direction"),
        description: L(
          "仍然是必答，但通常要比甲部（1）多寫幾步。",
          "Still compulsory, but usually a few more steps than Section A(1).",
        ),
      },
      {
        id: "p1-b",
        name: L("卷一乙部方向", "Paper 1 Section B direction"),
        description: L(
          "較綜合，亦較常碰到非基礎的內容。進階學習單位放在這一段的末尾。",
          "More mixed, and more often where non-foundation content appears. The further learning units sit at the end of this stretch.",
        ),
      },
    ],
    entries: dseEntries,
  },
  {
    id: "publisher.a",
    subjectId: "math-compulsory",
    status: "placeholder",
    name: L("出版社 A", "Publisher A"),
    shortName: L("出版社 A", "Publisher A"),
    description: L(
      "預留給第一套課本目錄。現在沒有章節名稱，也沒有中四至中六的編排。",
      "Reserved for a first textbook table of contents. There are no chapter titles and no Secondary 4–6 placement yet.",
    ),
    placeholderNote: publisherPlaceholder,
    entries: [],
  },
  {
    id: "publisher.b",
    subjectId: "math-compulsory",
    status: "placeholder",
    name: L("出版社 B", "Publisher B"),
    shortName: L("出版社 B", "Publisher B"),
    description: L(
      "預留給第二套課本目錄。不會在目錄送達之前假擬章次。",
      "Reserved for a second textbook table of contents. No chapter order is invented before that outline arrives.",
    ),
    placeholderNote: publisherPlaceholder,
    entries: [],
  },
];
