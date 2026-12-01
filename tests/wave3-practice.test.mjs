import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
const twins = JSON.parse(fs.readFileSync("lib/catalogue/practice-twins.json", "utf8"));
const diagramTopics = new Set(["cp-02", "cp-08", "cp-09", "cp-10", "cp-11", "cp-12", "cp-13", "cp-14", "cp-17", "cp-18"]);

test("each compulsory topic has two original twins", () => {
  assert.equal(twins.length, 40);
  for (let n = 1; n <= 20; n += 1) {
    const id = `cp-${String(n).padStart(2, "0")}`;
    const pair = twins.filter((question) => question.topics.primaryTopic === id);
    assert.equal(pair.length, 2, id);
    assert.equal(pair.filter((question) => question.section === "A").length, 1);
    assert.equal(pair.filter((question) => question.section === "B").length, 1);
    for (const question of pair) {
      assert.ok(question.solveIt.locate.prompt["zh-HK"]);
      assert.ok(question.solveIt.calculate.steps.length >= 2);
      assert.ok(question.solveIt.calculate.result["zh-HK"]);
      assert.ok(question.solveIt.calculate.trap["zh-HK"]);
      assert.ok(question.solveIt.calculate.steps.every((step) => step.mark === "1M" || step.mark === "1A"));
    }
  }
});

test("geometry, coordinate, trigonometry, and statistics twins have dual SVGs", () => {
  const drawn = twins.filter((question) => diagramTopics.has(question.topics.primaryTopic));
  assert.equal(drawn.length, 20);
  for (const question of drawn) {
    assert.match(question.figureRender.locateSvg, /#dc2626/);
    assert.doesNotMatch(question.figureRender.questionSvg, /#dc2626/);
    assert.equal(question.figureRender.viewBox, question.figureRender.locateSvg.match(/viewBox="([^"]+)"/)[1]);
  }
});

test("every refined past-paper item has a trap, and Paper 2 can be scored", () => {
  assert.equal(bank.length, 961);
  const refined = bank.filter((question) => question.refined);
  assert.equal(refined.length, 83);
  for (const question of refined) {
    assert.ok(question.solveIt.calculate.trap["zh-HK"], question.id);
    assert.ok(question.solveIt.calculate.trap.en, question.id);
  }
  const paper2 = refined.filter((question) => question.paper === "P2");
  assert.equal(paper2.length, 45);
  for (const question of paper2) {
    assert.match(question.solveIt.mc.answer, /^[A-D]$/);
    const wrong = question.choices.filter((choice) => !choice.label.startsWith(question.solveIt.mc.answer));
    assert.ok(wrong.length >= 3);
    for (const choice of wrong) {
      const letter = choice.label[0];
      assert.match(question.solveIt.mc.why[letter]["zh-HK"], /回到定位/);
    }
  }
});

test("named traps name the usual mistake", () => {
  const trap = (id) => bank.find((question) => question.id === id).solveIt.calculate.trap["zh-HK"];
  assert.match(trap("dse-2012-p1-q6"), /0/);
  assert.match(trap("dse-2012-p1-q6"), /正整數/);
  assert.match(trap("dse-2012-p1-q9"), /CDEH/);
  assert.match(trap("dse-2012-p1-q11"), /4:1/);
  assert.match(trap("dse-2012-p1-q11"), /8:1/);
  assert.match(trap("dse-2012-p1-q12"), /整個圓錐/);
  assert.match(trap("dse-2012-p1-q12"), /18000/);
  assert.match(trap("dse-2012-p1-q17"), /6/);
  assert.match(trap("dse-2012-p1-q17"), /10/);
  assert.match(trap("dse-2012-p1-q18"), /β/);
  assert.match(trap("dse-2021-p1-q11"), /2≠1|2 ≠ 1|中位數是 2/);
  assert.match(trap("dse-2021-p1-q12"), /36−56<0|36-56<0/);
  assert.match(trap("dse-2021-p1-q14"), /10:20≠24:21|10:20 ≠ 24:21/);
  assert.match(trap("dse-2021-p1-q18"), /30\.4°>30°/);
  const q12 = bank.find((question) => question.id === "dse-2012-p1-q12");
  assert.match(q12.solveIt.calculate.result["zh-HK"], /0\.277/);
  assert.match(q12.solveIt.calculate.steps[3].tex, /88272\\pi/);
});
