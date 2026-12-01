import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { renderLiveFigures } from "../tools/bank-figures.mjs";
import { goldRefinement, goldSchool } from "../lib/solution/examples.ts";

function pasted(raw) {
  const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
  const base = bank.find((question) => question.id === raw.id) || {
    id: raw.id,
    year: 2026,
    paper: "P1",
    section: "A(1)",
    qNo: 1,
    type: "mc",
    marks: 1,
    stem: "",
    parts: [],
    choices: [],
    table: null,
    figure: null,
  };
  const diagramOps = raw.diagramOps || [];
  const questionOps = diagramOps.filter((op) => op.role !== "solution");
  return {
    ...base,
    ...raw,
    figure: questionOps.length ? { id: "pasted", ops: questionOps } : base.figure,
    isRefined: true,
    solveItSolution: raw.solveItSolution,
  };
}

test("the forty twin practices and the old overlays are gone", () => {
  assert.equal(fs.existsSync("lib/catalogue/practice-twins.json"), false);
  assert.equal(fs.existsSync("lib/catalogue/practice-twins.ts"), false);
  assert.equal(fs.readdirSync("content/bank-overlays").filter((name) => !name.startsWith(".")).length, 0);
});

test("a pasted refinement draws red construction on the official template", () => {
  const question = pasted(goldRefinement);
  assert.equal(question.figure.ops[0].id, "2026-P1-Q17");
  const plain = renderLiveFigures(question, { solutionShow: false })[0].svg;
  const worked = renderLiveFigures(question, { solutionShow: true, solutionMaxStep: 3 })[0].svg;
  assert.doesNotMatch(plain, /#dc2626/);
  assert.match(worked, /#dc2626/);
  const stepped = renderLiveFigures(question, { solutionShow: true, solutionMaxStep: 2, solutionCurrentStep: 2 })[0].svg;
  assert.match(stepped, /#dc2626/);
  assert.match(stepped, /#2563eb/);
  assert.match(worked, />E</);
  assert.match(worked, />H</);
  const partB = question.parts.find((part) => part.label === "(b)");
  const mark = partB.solveItSolution.solutionOps.find((op) => op.op === "addRightAngle");
  assert.equal(mark.mode, "3d");
  const ai = question.parts.find((part) => part.label === "(a)").parts.find((part) => part.label === "(i)");
  assert.equal(ai.solveItSolution.steps[0].title.includes("標記已知"), true);
  assert.equal(ai.solveItSolution.steps.some((step) => step.reason.includes("餘弦定理")), true);
  assert.equal(ai.solveItSolution.solutionOps.some((op) => op.solutionStep === 1), true);
});

test("a new school item keeps question strokes and solution strokes apart", () => {
  const question = pasted(goldSchool);
  assert.equal(question.answer, "B");
  assert.equal(question.solveItSolution.distractors.length, 3);
  const plain = renderLiveFigures(question, { solutionShow: false })[0].svg;
  const worked = renderLiveFigures(question, { solutionShow: true, solutionMaxStep: 3 })[0].svg;
  assert.doesNotMatch(plain, /#dc2626/);
  assert.match(worked, /#dc2626/);
  assert.match(plain, /3/);
  assert.match(plain, /4/);
});
