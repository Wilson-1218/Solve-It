import { L } from "./rich";
import type { Subject } from "./types";

const shellSummary = L(
  "空位。這裏不是完整的學習單位清單，單元名稱和編號要對照課程及評估指引後才寫入。",
  "Empty shell. This is not a full list of learning units. Names and numbers will be added only after they are checked against the curriculum guide.",
);

export const subjects: Subject[] = [
  {
    id: "math-compulsory",
    name: L("數學科必修部分", "Mathematics Compulsory Part"),
    shortName: L("必修部分", "Compulsory Part"),
    status: "active",
    stage: "senior-secondary",
    description: L(
      "中四至中六現正收錄的範圍。二十個學習單位都可以瀏覽。",
      "The part this site covers for Secondary 4 to 6. All twenty learning units can be browsed.",
    ),
    sections: [],
  },
  {
    id: "math-m1",
    name: L(
      "延伸部分單元一（微積分與統計）",
      "Extended Part Module 1 (Calculus and Statistics)",
    ),
    shortName: L("單元一", "Module 1"),
    status: "reserved",
    stage: "senior-secondary",
    description: L(
      "位置已預留。本版不編寫單元一的課題，也不自擬一份詳細課程。",
      "The place is reserved. This version does not teach Module 1, and it does not invent a detailed syllabus.",
    ),
    sections: [
      { id: "m1-foundation", name: L("基礎知識", "Foundation knowledge"), status: "shell", summary: shellSummary },
      { id: "m1-calculus", name: L("微積分", "Calculus"), status: "shell", summary: shellSummary },
      { id: "m1-statistics", name: L("統計", "Statistics"), status: "shell", summary: shellSummary },
    ],
  },
  {
    id: "math-m2",
    name: L(
      "延伸部分單元二（代數與微積分）",
      "Extended Part Module 2 (Algebra and Calculus)",
    ),
    shortName: L("單元二", "Module 2"),
    status: "reserved",
    stage: "senior-secondary",
    description: L(
      "位置已預留。本版不編寫單元二的課題，也不自擬一份詳細課程。",
      "The place is reserved. This version does not teach Module 2, and it does not invent a detailed syllabus.",
    ),
    sections: [
      { id: "m2-foundation", name: L("基礎知識", "Foundation knowledge"), status: "shell", summary: shellSummary },
      { id: "m2-algebra", name: L("代數", "Algebra"), status: "shell", summary: shellSummary },
      { id: "m2-calculus", name: L("微積分", "Calculus"), status: "shell", summary: shellSummary },
    ],
  },
  {
    id: "math-junior",
    name: L("初中數學（中一至中三）", "Junior secondary mathematics (S1–S3)"),
    shortName: L("初中數學", "Junior mathematics"),
    status: "reserved",
    stage: "junior-secondary",
    description: L(
      "科目位置已預留。日後的課題會用自己的代號前綴，不必改寫現有的標記方式。現不收錄學習單位。",
      "The subject slot is reserved. Future topics will use their own id prefix, so the current tagging shape can stay. No units are listed yet.",
    ),
    sections: [],
  },
  {
    id: "physics",
    name: L("物理", "Physics"),
    shortName: L("物理", "Physics"),
    status: "reserved",
    stage: "other",
    description: L(
      "科目位置已預留。物理課題會屬另一個科目，不會和數學必修部分的 cp- 代號混用。現不收錄學習單位。",
      "The subject slot is reserved. Physics topics will belong to their own subject and will not share the cp- ids. No units are listed yet.",
    ),
    sections: [],
  },
];

export const curriculumSources = [
  {
    id: "ca-guide-2017",
    title: L(
      "數學課程及評估指引（中四至中六）（2017 年 12 月更新）",
      "Mathematics Curriculum and Assessment Guide (Secondary 4–6) (December 2017 update)",
    ),
    href: "https://www.edb.gov.hk/tc/curriculum-development/kla/ma/curr/index2.html",
  },
  {
    id: "explanatory-cp-2021",
    title: L(
      "高中數學課程闡釋：必修部分（2021 年 12 月更新）",
      "Explanatory Notes to the Senior Secondary Mathematics Curriculum: Compulsory Part (December 2021 update)",
    ),
    href: "https://www.edb.gov.hk/tc/curriculum-development/kla/ma/curr/index2.html",
  },
] as const;
