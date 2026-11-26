import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { prerenderPair } from "./bank-figures.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const lessons = {
  "cp-03": {
    figure: { ops: [] },
    parts: [],
    solveIt: {
      locate: {
        solutionOps: [
          { op: "addPlotPoint", plotId: "plot", u: 0, v: 1, role: "solution", label: "(0, 1)" },
          { op: "addPlotPoint", plotId: "plot", u: 3, v: 8, role: "solution", label: "(3, 8)" },
        ],
      },
    },
  },
  "cp-08": {
    figure: { ops: [] },
    parts: [],
    solveIt: { locate: { solutionOps: [] } },
  },
  "cp-09": {
    figure: { ops: [] },
    parts: [],
    solveIt: { locate: { solutionOps: [] } },
  },
  "cp-10": {
    figure: { ops: [] },
    parts: [],
    solveIt: { locate: { solutionOps: [] } },
  },
  "cp-11": {
    figure: { ops: [] },
    parts: [],
    solveIt: { locate: { solutionOps: [] } },
  },
  "cp-13": {
    figure: { ops: [] },
    parts: [],
    solveIt: { locate: { solutionOps: [] } },
  },
  "cp-14": {
    figure: { ops: [] },
    parts: [],
    solveIt: { locate: { solutionOps: [] } },
  },
};

lessons["cp-03"].figure.ops = [
  {
    op: "addCoordPlot",
    id: "plot",
    ox: 70,
    oy: 250,
    unitPx: 26,
    xmin: -1.2,
    xmax: 4.2,
    ymin: -0.8,
    ymax: 9,
    curves: [{ type: "exp", params: { a: 1, b: 2 } }],
  },
];
lessons["cp-08"].figure.ops = [
  {
    op: "addCoordPlot",
    id: "plot",
    ox: 40,
    oy: 210,
    unitPx: 36,
    xmin: -0.5,
    xmax: 6,
    ymin: -1,
    ymax: 4,
    curves: [{ type: "quad", params: { a: 1, b: -5, c: 6 } }],
  },
];
lessons["cp-08"].solveIt.locate.solutionOps = [
  { op: "addPlotPoint", plotId: "plot", u: 2, v: 0, role: "solution", label: "2" },
  { op: "addPlotPoint", plotId: "plot", u: 3, v: 0, role: "solution", label: "3" },
];
lessons["cp-09"].figure.ops = [
  {
    op: "addCoordPlot",
    id: "plot",
    ox: 60,
    oy: 200,
    unitPx: 32,
    xmin: -1.5,
    xmax: 4.5,
    ymin: -1,
    ymax: 5,
    curves: [
      { type: "quad", params: { a: 1, b: 0, c: 0 } },
      { type: "quad", params: { a: 1, b: -4, c: 4 }, role: "solution" },
    ],
  },
];
lessons["cp-09"].solveIt.locate.solutionOps = [
  { op: "addPlotPoint", plotId: "plot", u: 2, v: 0, role: "solution", label: "(2, 0)" },
];
lessons["cp-10"].figure.ops = [
  { op: "addPoint", id: "A", x: 80, y: 220 },
  { op: "addPoint", id: "B", x: 260, y: 40 },
  { op: "addSegment", id: "AB", a: "A", b: "B" },
  { op: "addLabel", pointId: "A", text: "(1, 2)", ox: -28, oy: 16 },
  { op: "addLabel", pointId: "B", text: "(4, 8)", ox: 8, oy: -12 },
];
lessons["cp-10"].solveIt.locate.solutionOps = [
  { op: "addPoint", id: "C", x: 260, y: 220, role: "solution" },
  { op: "addSegment", id: "run", a: "A", b: "C", style: "dashed", role: "solution" },
  { op: "addSegment", id: "rise", a: "C", b: "B", style: "dashed", role: "solution" },
  { op: "addRightAngle", vertex: "C", arm1: "A", arm2: "B", role: "solution", size: 14 },
  { op: "addLabel", pointId: "C", text: "3", ox: 0, oy: 18, role: "solution" },
];
lessons["cp-11"].figure.ops = [
  { op: "addPoint", id: "O", x: 180, y: 160 },
  { op: "addPoint", id: "A", x: 180, y: 40 },
  { op: "addPoint", id: "B", x: 290, y: 200 },
  { op: "addPoint", id: "C", x: 70, y: 200 },
  { op: "addCircle", centerId: "O", throughId: "A" },
  { op: "addSegment", a: "O", b: "A" },
  { op: "addSegment", a: "O", b: "B" },
  { op: "addSegment", a: "C", b: "A" },
  { op: "addSegment", a: "C", b: "B" },
  { op: "addLabel", pointId: "O", text: "O", ox: -14, oy: 4 },
  { op: "addLabel", pointId: "A", text: "A", ox: 0, oy: -16 },
  { op: "addLabel", pointId: "B", text: "B", ox: 14, oy: 8 },
  { op: "addLabel", pointId: "C", text: "C", ox: -14, oy: 8 },
];
lessons["cp-11"].solveIt.locate.solutionOps = [
  { op: "addAngleArc", vertex: "O", arm1: "A", arm2: "B", text: "80°", role: "solution", size: 22 },
  { op: "addAngleArc", vertex: "C", arm1: "A", arm2: "B", text: "40°", role: "solution", size: 22 },
];
lessons["cp-13"].figure.ops = [
  {
    op: "addCoordPlot",
    id: "plot",
    ox: 160,
    oy: 150,
    unitPx: 28,
    xmin: -2,
    xmax: 5,
    ymin: -6,
    ymax: 2,
    curves: [{ type: "circle", params: { h: 1, k: -2, r: 3, circleForm: "standard" } }],
  },
];
lessons["cp-13"].solveIt.locate.solutionOps = [
  { op: "addPlotPoint", plotId: "plot", u: 1, v: -2, role: "solution", label: "(1, -2)" },
];
lessons["cp-14"].figure.ops = [
  { op: "addPoint", id: "B", x: 40, y: 220 },
  { op: "addPoint", id: "C", x: 280, y: 220 },
  { op: "addPoint", id: "A", x: 250, y: 70 },
  { op: "addSegment", id: "AB", a: "A", b: "B" },
  { op: "addSegment", id: "AC", a: "A", b: "C" },
  { op: "addSegment", id: "BC", a: "B", b: "C" },
  { op: "addLabel", pointId: "A", text: "A", ox: 10, oy: -14 },
  { op: "addLabel", pointId: "B", text: "B", ox: -12, oy: 16 },
  { op: "addLabel", pointId: "C", text: "C", ox: 12, oy: 16 },
  { op: "addLengthLabel", segmentId: "AC", text: "4 cm" },
];
lessons["cp-14"].solveIt.locate.solutionOps = [
  { op: "addAngleArc", vertex: "A", arm1: "B", arm2: "C", text: "30°", role: "solution", size: 28 },
  { op: "addLengthLabel", segmentId: "AB", text: "9 cm", role: "solution" },
];

const out = {};
for (const [id, question] of Object.entries(lessons)) {
  const pair = prerenderPair(question);
  if (!pair) throw new Error(`no figure for ${id}`);
  if (pair.viewBox !== pair.viewBox) throw new Error("viewBox");
  if (!pair.locateSvg.includes("#dc2626")) throw new Error(`no red ink ${id}`);
  out[id] = { viewBox: pair.viewBox, questionSvg: pair.questionSvg, locateSvg: pair.locateSvg };
}
const file = path.join(root, "lib/catalogue/lesson-figures.json");
fs.writeFileSync(file, JSON.stringify(out));
console.log("wrote", file, Object.keys(out).join(","));
