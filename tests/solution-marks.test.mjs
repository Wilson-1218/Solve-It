import assert from "node:assert/strict";
import test from "node:test";
import { applyOps, emptyDiagram } from "../vendor/simple-diagram/ops.mjs";
import { renderLiveFigures } from "../tools/bank-figures.mjs";

const template = [{ op: "insertTemplate", id: "2026-P2-Q38" }];

const solutionOps = [
  { op: "addParallelMark", a: "B", b: "A", count: 1, role: "solution", solutionStep: 1 },
  { op: "addParallelMark", a: "C", b: "T", count: 1, role: "solution", solutionStep: 1 },
  { op: "addAngleArc", vertex: "A", arm1: "B", arm2: "E", role: "solution", solutionStep: 2 },
  { op: "addSegment", a: "B", b: "C", role: "solution", solutionStep: 3 },
  { op: "notARealOp", role: "solution", solutionStep: 4 },
  { op: "addAngleArc", vertex: "C", arm1: "B", arm2: "A", role: "solution", solutionStep: 4 },
  { op: "addSegment", a: "B", b: "E", role: "solution", solutionStep: 5 },
];

function joins(doc, seg, a, b) {
  const ids = new Set([seg.a, seg.b]);
  return ids.has(a) && ids.has(b);
}

test("addParallelMark with a, b and count finds the existing chord", () => {
  const doc = applyOps(emptyDiagram(), [
    ...template,
    { op: "addParallelMark", a: "B", b: "A", count: 1, role: "solution", solutionStep: 1 },
  ]);
  assert.equal(doc.parallelMarks.length, 1);
  const marked = doc.segments.find((seg) => seg.id === doc.parallelMarks[0].segmentId);
  assert.ok(marked);
  assert.ok(joins(doc, marked, "A", "B"));
  assert.equal(doc.segments.filter((seg) => joins(doc, seg, "A", "B")).length, 1);
});

test("addTickMark draws the missing segment and hangs the tick on it", () => {
  const doc = applyOps(emptyDiagram(), [
    ...template,
    { op: "addTickMark", a: "B", b: "C", count: 2, role: "solution", solutionStep: 2 },
  ]);
  assert.equal(doc.equalMarks.length, 1);
  const marked = doc.segments.find((seg) => seg.id === doc.equalMarks[0].segmentId);
  assert.ok(marked);
  assert.ok(joins(doc, marked, "B", "C"));
  assert.equal(marked.role, "solution");
  assert.equal(marked.markHost, undefined);
  assert.equal(doc.equalMarks[0].group, 1);
});

test("one bad solution op does not drop the parallel marks, arcs, or later lines", () => {
  const warnings = [];
  const original = console.warn;
  console.warn = (...args) => warnings.push(args.join(" "));
  try {
    const doc = applyOps(emptyDiagram(), [...template, ...solutionOps]);
    assert.equal(doc.parallelMarks.length, 2);
    assert.equal(doc.angleArcs.filter((arc) => arc.role === "solution").length, 2);
    assert.ok(doc.segments.some((seg) => joins(doc, seg, "B", "C")));
    assert.ok(doc.segments.some((seg) => joins(doc, seg, "B", "E")));
    assert.ok(warnings.some((line) => line.includes("notARealOp")));
  } finally {
    console.warn = original;
  }
});

test("a question op with bad parameters still aborts", () => {
  assert.throws(
    () => applyOps(emptyDiagram(), [...template, { op: "addParallelMark", a: "Z", b: "Y" }]),
    /point not found|segment not found/,
  );
});

test("segId matches either endpoint order, pos places the mark, and solution ink is two pixels", () => {
  const doc = applyOps(emptyDiagram(), [
    ...template,
    { op: "addParallelMark", segId: "BA", count: 1, pos: 0.2, role: "solution", solutionStep: 1 },
    { op: "addParallelMark", segId: "s_0009", count: 1, pos: 0, role: "solution", solutionStep: 1 },
    { op: "addTickMark", a: "A", b: "B", count: 1, pos: 1, role: "solution", solutionStep: 2 },
    {
      op: "addAngleArc",
      vertex: "E",
      arm1: "A",
      arm2: "D",
      text: "85°",
      labelOffset: [14, -18],
      role: "solution",
      solutionStep: 2,
    },
    {
      op: "addAngleArc",
      vertex: "D",
      arm1: "A",
      arm2: "E",
      text: "56°",
      labelOffset: [-16, 12],
      role: "solution",
      solutionStep: 1,
    },
  ]);
  assert.equal(doc.parallelMarks.length, 2);
  assert.equal(doc.parallelMarks[0].segmentId, "s_0009");
  assert.equal(doc.parallelMarks[1].segmentId, "s_0009");
  assert.equal(doc.parallelMarks[0].pos, 0.2);
  assert.equal(doc.equalMarks[0].pos, 1);
  assert.equal(doc.segments.filter((seg) => joins(doc, seg, "A", "B")).length, 1);
  const shifted = doc.angleArcs.filter((arc) => arc.text === "85°")[0];
  assert.equal(shifted.textOx, 14);
  assert.equal(shifted.textOy, -18);
  const colored = renderLiveFigures(
    {
      figure: {
        id: "q38",
        ops: [
          ...template,
          { op: "addParallelMark", segId: "BA", pos: 0.35, role: "solution", solutionStep: 1 },
          { op: "addTickMark", a: "C", b: "T", pos: 0.7, role: "solution", solutionStep: 2 },
        ],
      },
    },
    { solutionShow: true, solutionMaxStep: 2, solutionCurrentStep: 2 },
  )[0].svg;
  assert.match(colored, /#dc2626/);
  assert.match(colored, /#2563eb/);
  assert.match(colored, /stroke-width="2"/);
});

test("a and b on an existing edge keep the black line and color only the mark", () => {
  const q8 = [{ op: "insertTemplate", id: "2026-P1-Q8" }];
  const doc = applyOps(emptyDiagram(), [
    ...q8,
    { op: "addParallelMark", a: "B", b: "D", count: 1, role: "solution", solutionStep: 1 },
    { op: "addTickMark", a: "B", b: "C", count: 2, role: "solution", solutionStep: 2 },
  ]);
  const parallel = doc.segments.find((seg) => joins(doc, seg, "B", "D"));
  const tick = doc.segments.find((seg) => joins(doc, seg, "B", "C"));
  assert.ok(parallel);
  assert.equal(parallel.markHost, true);
  assert.notEqual(parallel.role, "solution");
  assert.ok(tick);
  assert.equal(tick.markHost, true);
  assert.notEqual(tick.role, "solution");
  assert.equal(doc.parallelMarks.length, 1);
  assert.equal(doc.equalMarks.length, 1);
  const svg = renderLiveFigures(
    {
      figure: {
        id: "q8",
        ops: [...q8, { op: "addParallelMark", a: "B", b: "D", count: 1, role: "solution", solutionStep: 1 }],
      },
    },
    { solutionShow: true, solutionMaxStep: 1, solutionCurrentStep: 1 },
  )[0].svg;
  assert.match(svg, /<polyline[^>]*stroke="#dc2626"/);
  assert.doesNotMatch(svg, /<line[^>]*stroke="#dc2626"/);
  const prior = renderLiveFigures(
    {
      figure: {
        id: "q8",
        ops: [
          ...q8,
          { op: "addParallelMark", a: "B", b: "D", count: 1, role: "solution", solutionStep: 1 },
          { op: "addTickMark", a: "B", b: "C", count: 2, role: "solution", solutionStep: 2 },
        ],
      },
    },
    { solutionShow: true, solutionMaxStep: 2, solutionCurrentStep: 2 },
  )[0].svg;
  assert.match(prior, /stroke="#2563eb"/);
  assert.match(prior, /stroke="#dc2626"/);
  const coloredLines = [...prior.matchAll(/<line\b[^>]*>/g)].map((match) => match[0]).filter((line) => /#dc2626|#2563eb/.test(line));
  assert.ok(coloredLines.length > 0);
  assert.ok(coloredLines.every((line) => line.includes('stroke-width="2"')));
});

test("step 1 is red, step 5 is red and blue, and Infinity draws every solution op", () => {
  const question = { figure: { id: "q38", ops: [...template, ...solutionOps] } };
  const step1 = renderLiveFigures(question, {
    solutionShow: true,
    solutionMaxStep: 1,
    solutionCurrentStep: 1,
  })[0].svg;
  assert.match(step1, /#dc2626/);
  assert.doesNotMatch(step1, /#2563eb/);
  const step5 = renderLiveFigures(question, {
    solutionShow: true,
    solutionMaxStep: 5,
    solutionCurrentStep: 5,
  })[0].svg;
  assert.match(step5, /#dc2626/);
  assert.match(step5, /#2563eb/);
  const shown = renderLiveFigures(question, {
    solutionShow: true,
    solutionMaxStep: Infinity,
    solutionCurrentStep: Infinity,
  })[0].svg;
  assert.match(shown, /#dc2626/);
  assert.ok(shown.length > step1.length);
});
