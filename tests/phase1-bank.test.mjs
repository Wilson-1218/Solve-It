import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { applyOps, documentToSvg, emptyDiagram } from "../vendor/simple-diagram/index.mjs";
import { DSE_TEMPLATES } from "../vendor/simple-diagram/dse-templates.mjs";
import { renderRichMathHtml, renderTexFieldHtml } from "../lib/math/rich-math.ts";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
const twins = JSON.parse(fs.readFileSync("lib/catalogue/practice-twins.json", "utf8"));

function leaves(question) {
  let count = 0;
  const walk = (node) => {
    const parts = node.parts || [];
    if (!parts.length) count += 1;
    for (const part of parts) walk(part);
  };
  walk(question);
  return count;
}

test("fifteen years of papers total 961 questions and 40 twins", () => {
  assert.equal(bank.length, 961);
  assert.equal(twins.length, 40);
  assert.equal(bank.filter((question) => question.refined).length, 83);
  const p1 = bank.filter((question) => question.paper === "P1");
  const p2 = bank.filter((question) => question.paper === "P2");
  assert.equal(p1.length, 286);
  assert.equal(p2.length, 675);
  assert.equal(p1.reduce((sum, question) => sum + leaves(question), 0), 634);
  for (let year = 2012; year <= 2026; year += 1) {
    assert.ok(bank.some((question) => question.year === year && question.paper === "P1"), String(year));
    assert.ok(bank.some((question) => question.year === year && question.paper === "P2"), String(year));
  }
});

test("all 260 certified templates render an SVG", () => {
  assert.equal(DSE_TEMPLATES.length, 260);
  for (const template of DSE_TEMPLATES) {
    const doc = applyOps(emptyDiagram(), [{ op: "insertTemplate", id: template.id }]);
    const svg = documentToSvg(doc, { autoScaleText: false, hidePoints: true, scale: 1.4 });
    assert.match(svg, /<svg\b/, template.id);
    assert.doesNotMatch(svg, /NaN/, template.id);
  }
});

test("the 83 refined locate, calculate, trap and distractor fields stay intact", () => {
  const files = fs.readdirSync("bank/questions").filter((name) => name.endsWith(".json"));
  assert.equal(files.length, 83);
  for (const name of files) {
    const stored = JSON.parse(fs.readFileSync(`bank/questions/${name}`, "utf8"));
    const live = bank.find((question) => question.id === stored.id);
    assert.ok(live?.refined, stored.id);
    assert.deepEqual(live.solveIt.locate, stored.solveIt.locate);
    assert.deepEqual(live.solveIt.calculate, stored.solveIt.calculate);
    assert.deepEqual(live.solveIt.mc?.why, stored.solveIt.mc?.why);
    assert.ok(live.solveIt.locate?.prompt?.["zh-HK"], stored.id);
    assert.ok(live.solveIt.calculate?.steps?.length, stored.id);
    assert.ok(live.solveIt.calculate?.trap?.["zh-HK"], stored.id);
  }
});

test("answers and marking steps render with no raw dollars and no KaTeX error", () => {
  const errors = [];
  const original = console.error;
  console.error = (...args) => {
    errors.push(args.map(String).join(" "));
  };
  try {
    const visit = (question, node) => {
      if (node.answer) {
        const html = renderRichMathHtml(node.answer);
        assert.doesNotMatch(html, /\$|katex-error|\\parallel/, `${question.id} answer`);
      }
      for (const step of node.markingScheme?.steps || []) {
        const html = renderTexFieldHtml(step.latex);
        assert.doesNotMatch(html, /\$|katex-error|\\parallel/, `${question.id} step`);
      }
      for (const part of node.parts || []) visit(question, part);
    };
    for (const question of bank) visit(question, question);
  } finally {
    console.error = original;
  }
  assert.deepEqual(errors, []);
});
