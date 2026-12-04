import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { applyOps, documentToSvg, emptyDiagram } from "../vendor/simple-diagram/index.mjs";
import { DSE_TEMPLATES } from "../vendor/simple-diagram/dse-templates.mjs";
import { renderRichMathHtml, renderTexFieldHtml } from "../lib/math/rich-math.ts";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));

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

test("fifteen years of papers total 961 official questions", () => {
  assert.equal(bank.length, 961);
  assert.equal(fs.existsSync("lib/catalogue/practice-twins.json"), false);
  assert.deepEqual(
    bank.filter((question) => question.isRefined).map((question) => question.id).sort(),
    [
      "dse-2012-p1-q8",
      "dse-2012-p2-q20",
      "dse-2012-p2-q21",
      "dse-2012-p2-q41",
      "dse-2013-p2-q16",
      "dse-2013-p2-q19",
      "dse-2013-p2-q41",
      "dse-2014-p2-q20",
      "dse-2014-p2-q21",
      "dse-2014-p2-q41",
      "dse-2015-p1-q8",
      "dse-2015-p2-q20",
      "dse-2015-p2-q40",
      "dse-2016-p2-q22",
      "dse-2016-p2-q40",
      "dse-2017-p1-q10",
      "dse-2017-p2-q21",
      "dse-2017-p2-q40",
      "dse-2018-p1-q8",
      "dse-2018-p2-q22",
      "dse-2018-p2-q39",
      "dse-2019-p1-q13",
      "dse-2019-p2-q21",
      "dse-2019-p2-q39",
      "dse-2020-p1-q18",
      "dse-2020-p2-q22",
      "dse-2020-p2-q39",
      "dse-2021-p2-q22",
      "dse-2021-p2-q39",
      "dse-2022-p2-q21",
      "dse-2022-p2-q22",
      "dse-2022-p2-q38",
      "dse-2023-p1-q7",
      "dse-2023-p1-q8",
      "dse-2023-p2-q16",
      "dse-2023-p2-q17",
      "dse-2023-p2-q22",
      "dse-2023-p2-q38",
      "dse-2024-p1-q8",
      "dse-2024-p2-q17",
      "dse-2024-p2-q19",
      "dse-2024-p2-q21",
      "dse-2024-p2-q22",
      "dse-2024-p2-q38",
      "dse-2025-p1-q8",
      "dse-2025-p2-q17",
      "dse-2025-p2-q18",
      "dse-2025-p2-q19",
      "dse-2025-p2-q21",
      "dse-2025-p2-q22",
      "dse-2025-p2-q38",
      "dse-2026-p1-q8",
      "dse-2026-p2-q18",
      "dse-2026-p2-q20",
      "dse-2026-p2-q22",
      "dse-2026-p2-q25",
      "dse-2026-p2-q38",
    ],
  );
  assert.equal(bank.filter((question) => question.solveIt || question.figureRender || question.refined).length, 0);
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

test("part figures stay on their own node and old write-ups are gone", () => {
  const files = fs.readdirSync("bank/questions").filter((name) => name.endsWith(".json"));
  assert.equal(files.length, 83);
  for (const name of files) {
    const stored = JSON.parse(fs.readFileSync(`bank/questions/${name}`, "utf8"));
    assert.equal(stored.isRefined, false);
    assert.equal(stored.solveIt, undefined);
    assert.equal(stored.figureRender, undefined);
  }
  const q12 = bank.find((question) => question.id === "dse-2025-p1-q12");
  assert.equal(q12.figure.ops[0].id, "2025-P1-Q12a");
  assert.equal(q12.parts.find((part) => part.label === "(b)").figure.ops[0].id, "2025-P1-Q12b");
  assert.equal(q12.parts.find((part) => part.label === "(a)").figure, null);
  const placed = {
    "dse-2012-p1-q12": (question) => question.figure.ops[0].id === "2012-P1-Q12",
    "dse-2013-p1-q10": (question) => question.parts.find((part) => part.label === "(b)").figure.ops[0].id === "2013-P1-Q10b",
    "dse-2018-p1-q17": (question) =>
      question.parts.find((part) => part.label === "(a)").figure.ops[0].id === "2018-P1-Q17a" &&
      question.parts.find((part) => part.label === "(b)").figure.ops[0].id === "2018-P1-Q17b",
    "dse-2024-p1-q18": (question) => question.parts.find((part) => part.label === "(b)").figure.ops[0].id === "2024-P1-Q18",
  };
  for (const [id, check] of Object.entries(placed)) {
    assert.equal(check(bank.find((question) => question.id === id)), true, id);
  }
  assert.equal(JSON.stringify(bank).includes("評卷參考"), false);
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
