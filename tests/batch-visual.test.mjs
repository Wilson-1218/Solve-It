import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { solutionOpsForFigure, solutionOpsForPart } from "../lib/figure/part-ops.mjs";
import { auditSolution } from "../lib/figure/ink-rules.mjs";
import { renderRichMathHtml, renderTexFieldHtml } from "../lib/math/rich-math.ts";
import { syllabusWarnings } from "../lib/solution/schema.ts";
import { batch1a } from "../lib/solution/batch-1a.mjs";
import { batch1b } from "../lib/solution/batch-1b.mjs";
import { batch1c } from "../lib/solution/batch-1c.mjs";
import { batch2a } from "../lib/solution/batch-2a.mjs";
import { renderLiveFigures } from "../tools/bank-figures.mjs";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));

function leavesOf(question) {
  const leaves = [];
  const walk = (node) => {
    const parts = node.parts || [];
    if (!parts.length && node !== question) leaves.push(node);
    for (const part of parts) walk(part);
  };
  walk(question);
  return leaves;
}

function paperOf(id) {
  return batch1b[id] || batch1c[id] || batch2a[id];
}

function units(question) {
  const paper = paperOf(question.id);
  if (paper?.leaves) {
    return Object.entries(paper.leaves).map(([id, solution]) => ({
      id,
      solution,
      template: question.figure.ops,
    }));
  }
  return [{
    id: question.id,
    solution: question.solveItSolution,
    template: question.figure.ops,
  }];
}

function dollarsEven(text) {
  let count = 0;
  for (let index = 0; index < text.length; index += 1) {
    if (text[index] === "$" && text[index - 1] !== "\\") count += 1;
  }
  return count % 2 === 0;
}

test("57 refined figures keep the five ink rules", () => {
  const warnings = [];
  const original = console.warn;
  console.warn = (...args) => warnings.push(args.join(" "));
  try {
    const ids = [
      ...Object.keys(batch1a),
      ...Object.keys(batch1b),
      ...Object.keys(batch1c),
      ...Object.keys(batch2a),
    ].sort();
    assert.equal(ids.length, 57);
    assert.deepEqual(
      bank.filter((question) => question.isRefined).map((question) => question.id).sort(),
      ids,
    );
    for (const id of ids) {
      const question = bank.find((item) => item.id === id);
      const paper = paperOf(id);
      if (paper?.leaves) {
        assert.equal(question.solveItSolution, undefined, id);
        const bubbled = solutionOpsForFigure(question);
        for (const [leafId, solution] of Object.entries(paper.leaves)) {
          const leaf = leavesOf(question).find((part) => part.id === leafId);
          assert.ok(leaf, leafId);
          assert.deepEqual(leaf.solveItSolution, solution, leafId);
          const only = solutionOpsForPart(bubbled, leafId).map(({ sourcePart, ...op }) => op);
          assert.deepEqual(only, solution.solutionOps, leafId);
          for (const otherId of Object.keys(paper.leaves)) {
            if (otherId === leafId) continue;
            const foreign = solutionOpsForPart(bubbled, otherId).map((op) => op.text).filter(Boolean);
            for (const body of foreign) {
              if (!solution.solutionOps.some((op) => op.text === body)) {
                assert.equal(only.some((op) => op.text === body), false, `${leafId} shows ${body}`);
              }
            }
          }
        }
      }
      for (const unit of units(question)) {
        const solution = unit.solution;
        assert.deepEqual(syllabusWarnings(solution), [], unit.id);
        assert.equal(JSON.stringify(solution).includes('"color"'), false, unit.id);
        const steps = solution.steps;
        assert.deepEqual(steps.map((step) => step.step), steps.map((_, index) => index + 1), unit.id);
        for (const step of steps) {
          assert.ok(["1M", "1A", "1A f.t."].includes(step.markCode), unit.id);
          assert.equal(dollarsEven(step.explanation), true, `${unit.id} step ${step.step}`);
          assert.doesNotMatch(renderRichMathHtml(step.explanation), /katex-error/, unit.id);
          for (const line of Array.isArray(step.latex) ? step.latex : [step.latex]) {
            assert.doesNotMatch(renderTexFieldHtml(line), /katex-error/, `${unit.id} ${line}`);
          }
        }
        if (question.type === "mc") {
          assert.deepEqual(solution.distractors.map((item) => item.choice), ["A", "B", "C", "D"], unit.id);
          assert.match(solution.distractors.find((item) => item.choice === question.answer).why, /正確答案/, unit.id);
        }
        assert.deepEqual(auditSolution(unit.template, solution.solutionOps), [], unit.id);
        const host = {
          ...question,
          parts: [],
          solveItSolution: solution,
          figure: question.figure,
        };
        for (let step = 1; step <= steps.length; step += 1) {
          renderLiveFigures(host, { solutionShow: true, solutionMaxStep: step, solutionCurrentStep: step });
        }
      }
    }
    const q10 = bank.find((question) => question.id === "dse-2017-p1-q10");
    const q10b = q10.parts.find((part) => part.id === "q10b");
    assert.equal(q10b.answer, "$4\\pi\\,\\mathrm{cm}^{2}$");
    assert.match(q10b.markingScheme.steps.map((step) => step.latex).join(" "), /4\\pi/);
    assert.doesNotMatch(q10b.markingScheme.steps.map((step) => step.latex).join(" "), /=2\\pi/);
  } finally {
    console.warn = original;
  }
  assert.deepEqual(warnings, []);
});
