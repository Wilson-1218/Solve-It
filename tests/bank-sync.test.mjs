import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { mergeQuestion } from "../tools/sync-question-bank.mjs";
import { mergePaperQuestion } from "../tools/merge-paper-bank.mjs";
import { matchJump } from "../lib/search.ts";

test("sync preserves Simple-Paper bilingual Chinese fields and strips legacy write-ups", () => {
  const incoming = {
    id: "dse-2021-p1-q16",
    stem: "incoming",
    stemZh: "中文題幹 $x=1$",
    choices: [{ label: "A.", text: "$1$" }],
    choicesZh: [{ label: "A.", text: "$1$" }],
    figure: { id: "official", ops: [{ op: "insertTemplate", id: "2021-P1-Q16" }] },
    parts: [{ label: "(b)", stem: "part", stemZh: "中文分題", solveItSolution: { steps: [] } }],
    markingScheme: { steps: [{ latex: "x=1", markCode: "1A" }] },
    markingSchemeZh: {
      steps: [
        { textZh: "由弦切角定理，得 $x=1$", latex: "x=1", markCode: "1A" },
        { textZh: "再用弦切角檢查", latex: "x=1", markCode: "" },
      ],
    },
    solveIt: { locate: { prompt: { "zh-HK": "舊定位" }, solutionOps: [{ op: "addCoordPlot" }] }, calculate: { steps: [{ tex: "1" }] } },
    figureRender: { questionSvg: "<svg></svg>" },
    solveItSolution: { steps: [{ step: 1, title: "舊解", latex: "x=1", explanation: "", reason: "", markCode: "1M" }] },
    refined: true,
  };
  const merged = mergeQuestion(incoming);
  assert.equal(merged.stem, "incoming");
  assert.equal(merged.stemZh, "中文題幹 $x=1$");
  assert.equal(merged.choicesZh[0].text, "$1$");
  assert.equal(merged.markingSchemeZh.steps[0].textZh, "由交錯弓形的圓周角，得 $x=1$");
  assert.equal(merged.markingSchemeZh.steps[1].textZh, "再用交錯弓形的圓周角檢查");
  assert.equal(merged.isRefined, false);
  assert.equal(merged.solveIt, undefined);
  assert.equal(merged.figureRender, undefined);
  assert.equal(merged.solveItSolution, undefined);
  assert.equal(merged.refined, undefined);
  assert.equal(merged.parts[0].stemZh, "中文分題");
  assert.equal(merged.parts[0].solveItSolution, undefined);
  assert.equal(merged.figure.ops[0].id, "2021-P1-Q16");

  const paper = mergePaperQuestion(incoming);
  assert.equal(paper.stemZh, "中文題幹 $x=1$");
  assert.equal(paper.markingSchemeZh.steps[0].textZh, "由交錯弓形的圓周角，得 $x=1$");
  assert.equal(paper.markingSchemeZh.steps[1].textZh, "再用交錯弓形的圓周角檢查");
  assert.equal(paper.isRefined, false);
  assert.equal(paper.solveItSolution, undefined);
  assert.equal(paper.parts[0].solveItSolution, undefined);
});

test("quick jump finds a paper question, a topic code, and a keyword", () => {
  assert.equal(matchJump("2021 P1 Q18")?.href, "/papers/2021/p1#dse-2021-p1-q18");
  assert.equal(matchJump("cp-08")?.href, "/topics/cp-08");
  assert.equal(matchJump("三垂線")?.href, "/topics/cp-14#dse-2021-p1-q18");
  assert.equal(matchJump("P2 Q34")?.href, "/papers/2021/p2#dse-2021-p2-q34");
});

test("stored source copies carry Chinese fields and no legacy solution", () => {
  const files = fs.readdirSync("bank/questions").filter((name) => /dse-(2012-p1|2021-p1|2021-p2)-q\d+\.json$/.test(name));
  assert.equal(files.length, 83);
  for (const name of files) {
    const question = JSON.parse(fs.readFileSync(`bank/questions/${name}`, "utf8"));
    assert.equal(question.isRefined, false, question.id);
    assert.equal(question.solveIt, undefined, question.id);
    assert.equal(question.solveItSolution, undefined, question.id);
  }
});

test("synced all-questions.json contains zero occurrences of 弦切角", () => {
  const raw = fs.readFileSync("lib/bank/all-questions.json", "utf8");
  assert.equal(raw.includes("弦切角"), false);
});
