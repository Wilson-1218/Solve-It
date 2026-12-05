import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { markingLatexToProse } from "../lib/math/rich-math.ts";
import { describeFigure } from "../tools/bank-figures.mjs";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));

test("English marking lines leave the display math block", () => {
  const formula = markingLatexToProse(String.raw`\text{The inter-quartile range}=42-25=17\,\mathrm{kg}`);
  assert.match(formula, /^The inter-quartile range /);
  assert.match(formula, /\$=42-25=17/);
  assert.equal(formula.includes("\\text"), false);
  const sentence = markingLatexToProse(String.raw`\text{The range after the training is less than that before the training.}`);
  assert.equal(sentence.includes("$"), false);
  assert.match(sentence, /less than that before the training/);
});

test("sidebar counts are the real DSE totals", async () => {
  const counts = JSON.parse(fs.readFileSync("lib/catalogue/dse-topic-counts.json", "utf8"));
  const fresh = {};
  for (const question of bank) {
    const ids = new Set([question.topics?.primaryTopic, ...(question.topics?.topicIds || [])].filter(Boolean));
    for (const id of ids) {
      const site = id.startsWith("jr-") ? `j-${id.slice(3)}` : id;
      fresh[site] = (fresh[site] || 0) + 1;
    }
  }
  assert.equal(counts["cp-03"], 34);
  assert.deepEqual(counts, fresh);
});

test("a coordinate template lists its plot, window, and curves", () => {
  const facts = describeFigure([{ op: "insertTemplate", id: "2012-P2-Q32" }]);
  assert.equal(facts.points.length, 0);
  assert.equal(facts.coordPlots.length, 1);
  assert.equal(facts.coordPlots[0].id, "plot32");
  assert.deepEqual(facts.coordPlots[0].window, [-3.8, 2.4, -1.4, 5.4]);
  assert.equal(facts.coordPlots[0].curves[0].id, "L32");
  const later = describeFigure([{ op: "insertTemplate", id: "2014-P2-Q32" }]);
  assert.ok(later.texts.some((item) => item.text === "y = b^x"));
});

test("a template lists its vertex ids and world coordinates", () => {
  const facts = describeFigure([{ op: "insertTemplate", id: "2026-P1-Q17" }]);
  const point = facts.points.find((item) => item.id === "D");
  assert.equal(point.label, "D");
  assert.equal(point.x, 345);
  assert.equal(point.y, 100);
  assert.ok(facts.segments.length > 0);
});
