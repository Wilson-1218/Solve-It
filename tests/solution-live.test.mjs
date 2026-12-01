import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { markingLatexToProse } from "../lib/math/rich-math.ts";
import { applySolution, mergeApproved } from "../lib/solution/merge.mjs";
import { describeFigure, renderLiveFigures } from "../tools/bank-figures.mjs";
import { applyPatchFile } from "../tools/apply-patch.mjs";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
const q12 = bank.find((question) => question.id === "dse-2025-p1-q12");
const q17 = bank.find((question) => question.id === "dse-2026-p1-q17");

const partSolution = {
  locate: [{ see: "箱線圖在 (b)。", do: "比較訓練後的上四分位數。" }],
  steps: [
    {
      step: 1,
      title: "上四分位數",
      explanation: "訓練後是 64 kg。",
      latex: "64-69=-5",
      reason: "上四分位數 / upper quartile",
      markCode: "1A",
    },
  ],
  solutionOps: [{ op: "addText", x: 320, y: 70, text: "AFTER", role: "solution", solutionStep: 1 }],
};

test("a part solution stays on that part and the official figure stays put", () => {
  const merged = applySolution(q12, {
    id: q12.id,
    parts: [{ label: "(b)", solveItSolution: partSolution }],
  });
  assert.equal(merged.isRefined, true);
  assert.equal(merged.figure.ops[0].id, "2025-P1-Q12a");
  assert.equal(merged.parts.find((part) => part.label === "(a)").figure, null);
  const partB = merged.parts.find((part) => part.label === "(b)");
  assert.equal(partB.figure.ops[0].id, "2025-P1-Q12b");
  assert.equal(partB.solveItSolution.steps[0].title, "上四分位數");
  assert.equal(partB.parts.find((part) => part.label === "(i)").solveItSolution ?? null, null);
  const plain = renderLiveFigures(merged, { solutionShow: false });
  const worked = renderLiveFigures(merged, { solutionShow: true, solutionMaxStep: 1 });
  assert.equal(plain.length, 2);
  assert.doesNotMatch(plain[1].svg, /AFTER/);
  assert.match(worked[1].svg, /AFTER/);
  assert.doesNotMatch(worked[0].svg, /AFTER/);
});

test("a question solution and a part solution can both draw on 2026 P1 Q17", () => {
  const questionLevel = applySolution(q17, {
    id: q17.id,
    solveItSolution: {
      locate: [{ see: "頂點是 A 到 V。", do: "連 A 與 C。" }],
      steps: [
        {
          step: 1,
          title: "對角線",
          explanation: "先連 AC。",
          latex: "AC",
          reason: "餘弦定理 / Cosine Formula",
          markCode: "1M",
        },
      ],
      solutionOps: [{ op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 }],
      commonTrap: "把斜棱當成高。",
    },
  });
  assert.equal(questionLevel.figure.ops[0].id, "2026-P1-Q17");
  const drawn = renderLiveFigures(questionLevel, { solutionShow: true, solutionMaxStep: 1 })[0].svg;
  assert.match(drawn, /#dc2626/);

  const partLevel = applySolution(q17, {
    id: q17.id,
    parts: [
      {
        label: "(a)",
        parts: [
          {
            label: "(i)",
            solveItSolution: {
              locate: [{ see: "要求 AC。", do: "在三角形 ACD 用餘弦定理。" }],
              steps: [
                {
                  step: 1,
                  title: "AC",
                  explanation: "對邊是 AC。",
                  latex: "AC^{2}=AD^{2}+CD^{2}-2(AD)(CD)\\cos 55^{\\circ}",
                  reason: "餘弦定理 / Cosine Formula",
                  markCode: "1M",
                },
              ],
              solutionOps: [{ op: "addSegment", a: "A", b: "C", role: "solution", solutionStep: 1 }],
            },
          },
        ],
      },
    ],
  });
  assert.equal(partLevel.parts.find((part) => part.label === "(a)").parts.find((part) => part.label === "(i)").solveItSolution.steps[0].markCode, "1M");
  assert.match(partLevel.stem, /Figure 2/);
  const partSvg = renderLiveFigures(partLevel, { solutionShow: true, solutionMaxStep: 1 })[0].svg;
  assert.match(partSvg, /#dc2626/);
});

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

test("apply-patch writes isRefined back into a bank file", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "solve-patch-"));
  const bankFile = path.join(dir, "bank.json");
  const patchFile = path.join(dir, "patch.json");
  fs.writeFileSync(bankFile, JSON.stringify([q12, q17]));
  fs.writeFileSync(patchFile, JSON.stringify([{ id: q12.id, parts: [{ label: "(b)", solveItSolution: partSolution }] }]));
  const refined = applyPatchFile(patchFile, bankFile);
  const written = JSON.parse(fs.readFileSync(bankFile, "utf8"));
  assert.equal(refined, 1);
  assert.equal(written.find((question) => question.id === q12.id).isRefined, true);
  assert.equal(written.find((question) => question.id === q17.id).isRefined, false);
  assert.equal(mergeApproved(written, []).length, 2);
});
