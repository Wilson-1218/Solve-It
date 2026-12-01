import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { mergeQuestion } from "../tools/sync-question-bank.mjs";
import { mergePaperQuestion } from "../tools/merge-paper-bank.mjs";
import { matchJump } from "../lib/search.ts";

test("a sync cannot put an old write-up or an old figure back", () => {
  const incoming = {
    id: "dse-2021-p1-q16",
    stem: "incoming",
    figure: { id: "official", ops: [{ op: "insertTemplate", id: "2021-P1-Q16" }] },
    parts: [],
    markingScheme: { steps: [{ latex: "x=1", markCode: "1A" }] },
  };
  const local = {
    solveIt: { locate: { prompt: { "zh-HK": "舊定位" }, solutionOps: [{ op: "addCoordPlot" }] }, calculate: { steps: [{ tex: "1" }] } },
    figureRender: { questionSvg: "<svg></svg>" },
  };
  const merged = mergeQuestion(incoming, local, local.solveIt);
  assert.equal(merged.stem, "incoming");
  assert.equal(merged.isRefined, false);
  assert.equal(merged.solveIt, undefined);
  assert.equal(merged.figureRender, undefined);
  assert.equal(merged.figure.ops[0].id, "2021-P1-Q16");
  const paper = mergePaperQuestion({ ...incoming, solveIt: local.solveIt, refined: true }, local);
  assert.equal(paper.solveIt, undefined);
  assert.equal(paper.isRefined, false);
  const refinedLocal = {
    isRefined: true,
    solveItSolution: { steps: [{ step: 1, title: "保留", latex: "x=1", explanation: "", reason: "", markCode: "1M" }] },
    parts: [{ label: "(b)", solveItSolution: { steps: [{ step: 1, title: "分題", latex: "y=2", explanation: "", reason: "", markCode: "1A" }] } }],
  };
  const kept = mergePaperQuestion({ ...incoming, stem: "new stem", parts: [{ label: "(b)", stem: "new" }] }, refinedLocal);
  assert.equal(kept.stem, "new stem");
  assert.equal(kept.isRefined, true);
  assert.equal(kept.solveItSolution.steps[0].title, "保留");
  assert.equal(kept.parts[0].stem, "new");
  assert.equal(kept.parts[0].solveItSolution.steps[0].title, "分題");
});

test("quick jump finds a paper question, a topic code, and a keyword", () => {
  assert.equal(matchJump("2021 P1 Q18")?.href, "/papers/2021/p1#dse-2021-p1-q18");
  assert.equal(matchJump("cp-08")?.href, "/topics/cp-08");
  assert.equal(matchJump("三垂線")?.href, "/topics/cp-14#dse-2021-p1-q18");
  assert.equal(matchJump("P2 Q34")?.href, "/papers/2021/p2#dse-2021-p2-q34");
});

test("stored source copies no longer carry the old solution", () => {
  const files = fs.readdirSync("bank/questions").filter((name) => /dse-(2012-p1|2021-p1|2021-p2)-q\d+\.json$/.test(name));
  assert.equal(files.length, 83);
  for (const name of files) {
    const question = JSON.parse(fs.readFileSync(`bank/questions/${name}`, "utf8"));
    assert.equal(question.isRefined, false, question.id);
    assert.equal(question.solveIt, undefined, question.id);
  }
});
