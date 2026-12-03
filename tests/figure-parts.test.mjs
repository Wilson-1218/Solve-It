import assert from "node:assert/strict";
import test from "node:test";
import { solutionOpsForFigure, solutionOpsForPart } from "../lib/figure/part-ops.mjs";

test("a shared figure draws only the open part", () => {
  const question = {
    id: "dse-2026-p1-q8",
    solveItSolution: { solutionOps: [{ op: "addText", text: "root" }] },
    parts: [
      {
        id: "q8a",
        solveItSolution: { solutionOps: [{ op: "addParallelMark", a: "B", b: "D" }] },
      },
      {
        id: "q8b",
        figure: { ops: [{ op: "addSegment", a: "A", b: "B" }] },
        solveItSolution: { solutionOps: [{ op: "addTickMark", a: "A", b: "B" }] },
      },
      {
        id: "q8c",
        solveItSolution: { solutionOps: [{ op: "addTickMark", a: "C", b: "E" }] },
      },
    ],
  };
  const ops = solutionOpsForFigure(question);
  assert.deepEqual(
    ops.map((op) => op.op + ":" + (op.sourcePart || "root")),
    ["addText:root", "addParallelMark:q8a", "addTickMark:q8c"],
  );
  assert.deepEqual(
    solutionOpsForPart(ops, "q8a").map((op) => op.op),
    ["addText", "addParallelMark"],
  );
  assert.deepEqual(
    solutionOpsForPart(ops, "q8c").map((op) => op.op),
    ["addText", "addTickMark"],
  );
  assert.deepEqual(
    solutionOpsForPart(ops, "").map((op) => op.op),
    ["addText"],
  );
});

test("a shared figure with no root ops shows the first part before one is opened", () => {
  const question = {
    id: "dse-2026-p1-q8",
    parts: [
      {
        id: "q8a",
        solveItSolution: { solutionOps: [{ op: "addParallelMark", a: "B", b: "D" }] },
      },
      {
        id: "q8b",
        solveItSolution: { solutionOps: [{ op: "addTickMark", a: "A", b: "B" }] },
      },
    ],
  };
  const ops = solutionOpsForFigure(question);
  assert.deepEqual(
    solutionOpsForPart(ops, "").map((op) => op.op + ":" + op.sourcePart),
    ["addParallelMark:q8a"],
  );
  assert.deepEqual(
    solutionOpsForPart(ops, "q8b").map((op) => op.op),
    ["addTickMark"],
  );
});
