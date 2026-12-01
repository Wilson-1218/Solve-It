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
    { op: "addTickMark", a: "B", b: "E", count: 2, role: "solution", solutionStep: 2 },
  ]);
  assert.equal(doc.equalMarks.length, 1);
  const marked = doc.segments.find((seg) => seg.id === doc.equalMarks[0].segmentId);
  assert.ok(marked);
  assert.ok(joins(doc, marked, "B", "E"));
  assert.equal(marked.role, "solution");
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
