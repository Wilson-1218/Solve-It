import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { mergeQuestion } from "../tools/sync-question-bank.mjs";
import { prerenderPair, viewBoxOf } from "../tools/bank-figures.mjs";
import { matchJump } from "../lib/search.ts";

const overlay = JSON.parse(fs.readFileSync("content/bank-overlays/dse-2021-p1-q16.json", "utf8"));

test("merge keeps a local solveIt write-up", () => {
  const incoming = {
    id: "dse-2021-p1-q16",
    stem: "incoming",
    figure: null,
    parts: [],
    solveIt: { locate: null, calculate: null },
  };
  const local = {
    id: "dse-2021-p1-q16",
    solveIt: overlay.solveIt,
  };
  const merged = mergeQuestion(incoming, local, { locate: { prompt: "other" }, calculate: {} });
  assert.equal(merged.stem, "incoming");
  assert.equal(merged.solveIt.calculate.result.en.includes("−16") || merged.solveIt.calculate.result.en.includes("-16"), true);
  assert.equal(merged.solveIt.locate.solutionOps[0].op, "addCoordPlot");
});

test("2021 P1 Q16 feasible region uses one viewBox and red construction", () => {
  const question = { id: "dse-2021-p1-q16", figure: null, parts: [], solveIt: overlay.solveIt };
  const pair = prerenderPair(question);
  assert.ok(pair);
  assert.equal(viewBoxOf(pair.questionSvg), viewBoxOf(pair.locateSvg));
  assert.match(pair.locateSvg, /#dc2626/);
  assert.doesNotMatch(pair.questionSvg, /#dc2626/);
});

test("quick jump finds a paper question, a topic code, and a keyword", () => {
  assert.equal(matchJump("2021 P1 Q18")?.href, "/papers/2021/p1#dse-2021-p1-q18");
  assert.equal(matchJump("cp-08")?.href, "/topics/cp-08");
  assert.equal(matchJump("三垂線")?.href, "/topics/cp-14#dse-2021-p1-q18");
  assert.equal(matchJump("P2 Q34")?.href, "/papers/2021/p2#dse-2021-p2-q34");
});

test("2012 P1, 2021 P1 and 2021 P2 each have a full solveIt", () => {
  const files = fs.readdirSync("bank/questions").filter((name) => /dse-(2012-p1|2021-p1|2021-p2)-q\d+\.json$/.test(name));
  assert.equal(files.length, 83);
  for (const name of files) {
    const question = JSON.parse(fs.readFileSync(`bank/questions/${name}`, "utf8"));
    assert.ok(question.solveIt?.locate?.trigger?.["zh-HK"], question.id);
    assert.ok(question.solveIt?.locate?.prompt?.["zh-HK"], question.id);
    assert.ok(question.solveIt?.calculate?.steps?.length, question.id);
  }
  const q18 = JSON.parse(fs.readFileSync("bank/questions/dse-2021-p1-q18.json", "utf8"));
  const tex = q18.solveIt.calculate.steps.map((item) => item.tex).join(" ");
  assert.match(tex, /\\cos\\angle CAD/);
  assert.match(tex, /\\tan\\angle AFE/);
  assert.match(q18.solveIt.calculate.result["zh-HK"], /Yes/);
});

test("2021 P1 Q18 and P2 Q34 share a viewBox and draw solution marks", () => {
  for (const id of ["dse-2021-p1-q18", "dse-2021-p2-q34"]) {
    const incoming = JSON.parse(fs.readFileSync(`../Simple-Paper/bank/questions/${id}.json`, "utf8"));
    const authored = JSON.parse(fs.readFileSync(`content/bank-overlays/${id}.json`, "utf8"));
    const pair = prerenderPair({ ...incoming, solveIt: authored.solveIt });
    assert.ok(pair, id);
    assert.equal(viewBoxOf(pair.questionSvg), pair.viewBox);
    assert.match(pair.locateSvg, /#dc2626/);
  }
});
