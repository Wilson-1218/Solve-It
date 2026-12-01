import type { SolveItSolution } from "@/lib/solution/schema";

export const pyramidSolution: SolveItSolution = {
  locate: [
    {
      see: "側面 $VAB$ 貼在水平地面，底是 $ABCD$，頂點是 $A,B,C,D,V$。",
      do: "由 $D$ 向地面棱 $AB$ 作垂足 $E$，再在地面取足 $H$，標 $\\angle DHE=90^\\circ$。",
    },
  ],
  steps: [
    {
      step: 1,
      title: "地面棱上的紅足",
      explanation: "由 $D$ 向 $AB$ 作垂線，足為 $E$。",
      latex: "DE \\perp AB",
      reason: "垂足 / foot of perpendicular",
      markCode: "1M",
    },
    {
      step: 2,
      title: "平面上的足",
      explanation: "在地面取足 $H$，連 $DH$。",
      latex: "DH \\perp \\text{plane }VAB",
      reason: "線與平面垂直 / line perpendicular to plane",
      markCode: "1M",
    },
    {
      step: 3,
      title: "直角",
      explanation: "$H$ 在地面，$\\angle DHE$ 是直角。",
      latex: "\\angle DHE=90^{\\circ}",
      reason: "直角 / right angle",
      markCode: "1A",
    },
  ],
  solutionOps: [
    { op: "addFoot", pointId: "D", a: "A", b: "B", footId: "E", drawSegment: true, role: "solution", solutionStep: 1, style: "dotted", label: "E" },
    { op: "addFoot", pointId: "D", a: "V", b: "A", footId: "H", drawSegment: true, role: "solution", solutionStep: 2, style: "dotted", label: "H" },
    { op: "addSegment", a: "E", b: "H", role: "solution", solutionStep: 3, style: "dashed" },
    { op: "addRightAngle", vertex: "H", arm1: "D", arm2: "E", mode: "3d", role: "solution", solutionStep: 3 },
  ],
  commonTrap: "把斜棱 $VD$ 當成垂直於地面的高。",
};

export const schoolSolution: SolveItSolution = {
  locate: [
    { see: "$\\angle C=90^\\circ$，$AC=3$，$BC=4$。", do: "先標直角，再對 $AB$ 用餘弦定理。" },
  ],
  steps: [
    {
      step: 1,
      title: "餘弦定理",
      explanation: "直角在 $C$，$\\cos 90^\\circ=0$。",
      latex: "AB^{2}=AC^{2}+BC^{2}-2(AC)(BC)\\cos 90^{\\circ}=3^{2}+4^{2}",
      reason: "餘弦定理 / Cosine Formula",
      markCode: "1M",
    },
    {
      step: 2,
      title: "邊長",
      explanation: "開方取正。",
      latex: "AB=5",
      reason: "餘弦定理 / Cosine Formula",
      markCode: "1A",
    },
  ],
  solutionOps: [
    { op: "addLengthLabel", segmentId: "AB", text: "5", role: "solution", solutionStep: 2, side: "above" },
  ],
  commonTrap: "把 $3+4$ 直接當成斜邊。",
  distractors: [
    { choice: "A", why: "把兩直角邊相加。", check: "$3+4=7$，不是斜邊。" },
    { choice: "C", why: "停在平方和。", check: "$3^{2}+4^{2}=25$，還要開方。" },
    { choice: "D", why: "漏掉一條直角邊。", check: "兩條已知邊都要入餘弦定理。" },
  ],
};

const partAi: SolveItSolution = {
  locate: [
    { see: "三角形 $ACD$ 中，$AD=70\\,\\mathrm{cm}$，$CD=100\\,\\mathrm{cm}$，$\\angle ADC=55^\\circ$。", do: "對 $AC$ 用餘弦定理。" },
  ],
  steps: [
    {
      step: 1,
      title: "餘弦定理",
      explanation: "所求的是 $AC$，夾角是 $\\angle ADC$。",
      latex: "AC^{2}=70^{2}+100^{2}-2(70)(100)\\cos 55^{\\circ}",
      reason: "餘弦定理 / Cosine Formula",
      markCode: "1M",
    },
    {
      step: 2,
      title: "距離",
      explanation: "開方後取正，補正至三位有效數字。",
      latex: "AC\\approx 82.9\\,\\mathrm{cm}",
      reason: "餘弦定理 / Cosine Formula",
      markCode: "1A",
    },
  ],
  solutionOps: [{ op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 }],
  commonTrap: "把 $70$ 與 $100$ 直接相加。",
};

const partAii: SolveItSolution = {
  locate: [
    { see: "已求得 $AC$，四邊形內角和是 $360^\\circ$。", do: "先用正弦定理求 $\\angle ACD$ 與 $\\angle ABC$，再求 $\\angle BAD$。" },
  ],
  steps: [
    {
      step: 1,
      title: "正弦定理",
      explanation: "在三角形 $ACD$ 對 $AD$ 與 $AC$ 用正弦定理，捨去鈍角。",
      latex: "\\dfrac{\\sin\\angle ACD}{70}=\\dfrac{\\sin 55^{\\circ}}{AC}",
      reason: "正弦定理 / Sine Formula",
      markCode: "1M",
    },
    {
      step: 2,
      title: "角 BAD",
      explanation: "四邊形內角和減去其餘三角。",
      latex: "\\angle BAD\\approx 108^{\\circ}",
      reason: "正弦定理 / Sine Formula",
      markCode: "1A",
    },
  ],
  solutionOps: [{ op: "addAngleArc", vertex: "A", arm1: "B", arm2: "D", text: "108°", role: "solution", solutionStep: 1 }],
  commonTrap: "正弦定理得到的鈍角沒有捨去。",
};

export const goldRefinement = {
  id: "dse-2026-p1-q17",
  isRefined: true,
  parts: [
    {
      label: "(a)",
      parts: [
        { label: "(i)", solveItSolution: partAi },
        { label: "(ii)", solveItSolution: partAii },
      ],
    },
    { label: "(b)", solveItSolution: pyramidSolution },
  ],
};

export const goldSchool = {
  id: "school-mock-right-triangle",
  year: 2026,
  paper: "P1",
  section: "A(1)",
  qNo: 1,
  type: "mc",
  marks: 1,
  stem: "In $\\triangle ABC$, $\\angle C=90^{\\circ}$, $AC=3$ and $BC=4$. Find $AB$.",
  parts: [],
  choices: [
    { label: "A.", text: "$7$" },
    { label: "B.", text: "$5$" },
    { label: "C.", text: "$25$" },
    { label: "D.", text: "$4$" },
  ],
  answer: "B",
  isRefined: true,
  diagramOps: [
    { op: "setMeta", autoScaleText: false, hideExportPoints: true, role: "question" },
    { op: "addPoint", id: "C", x: 80, y: 220, label: "C", role: "question" },
    { op: "addPoint", id: "B", x: 280, y: 220, label: "B", role: "question" },
    { op: "addPoint", id: "A", x: 80, y: 70, label: "A", role: "question" },
    { op: "addSegment", id: "CB", a: "C", b: "B", role: "question" },
    { op: "addSegment", id: "CA", a: "C", b: "A", role: "question" },
    { op: "addSegment", id: "AB", a: "A", b: "B", role: "question" },
    { op: "addRightAngle", vertex: "C", arm1: "B", arm2: "A", role: "question" },
    { op: "addLengthLabel", segmentId: "CB", text: "4", side: "below", role: "question" },
    { op: "addLengthLabel", segmentId: "CA", text: "3", side: "left", role: "question" },
    { op: "addLengthLabel", segmentId: "AB", text: "5", role: "solution", solutionStep: 2, side: "above" },
  ],
  solveItSolution: schoolSolution,
};
