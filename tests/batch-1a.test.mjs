import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { renderRichMathHtml, renderTexFieldHtml } from "../lib/math/rich-math.ts";
import { syllabusWarnings } from "../lib/solution/schema.ts";
import { batch1a } from "../lib/solution/batch-1a.mjs";
import { renderLiveFigures } from "../tools/bank-figures.mjs";
import { applyOps, emptyDiagram } from "../vendor/simple-diagram/ops.mjs";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
const ids = Object.keys(batch1a);

function joins(seg, a, b) {
  return (seg.a === a && seg.b === b) || (seg.a === b && seg.b === a);
}

function onSegment(doc, pointId, seg) {
  const p = doc.points.find((item) => item.id === pointId);
  const a = doc.points.find((item) => item.id === seg.a);
  const b = doc.points.find((item) => item.id === seg.b);
  if (!p || !a || !b) return false;
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const len = Math.hypot(abx, aby);
  if (len < 1e-6) return false;
  const cross = Math.abs(abx * (p.y - a.y) - aby * (p.x - a.x)) / len;
  if (cross > 0.75) return false;
  const t = ((p.x - a.x) * abx + (p.y - a.y) * aby) / (len * len);
  return t >= -0.01 && t <= 1.01;
}

function lineKey(tag) {
  const xs = [...tag.matchAll(/(?:x1|x2)="([^"]+)"/g)].map((match) => Number(match[1]));
  const ys = [...tag.matchAll(/(?:y1|y2)="([^"]+)"/g)].map((match) => Number(match[1]));
  if (xs.length < 2) return "";
  return [0, 1]
    .map((index) => `${xs[index].toFixed(1)},${ys[index].toFixed(1)}`)
    .sort()
    .join("|");
}

function textBoxes(svg) {
  const texts = [];
  const seen = new Set();
  for (const match of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attrs = match[1];
    const x = Number((attrs.match(/\bx="([^"]+)"/) || [])[1]);
    const y = Number((attrs.match(/\by="([^"]+)"/) || [])[1]);
    const size = Number((attrs.match(/font-size="([^"]+)"/) || [])[1] || 16);
    const body = match[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!Number.isFinite(x) || !body) continue;
    const key = `${x.toFixed(1)}|${y.toFixed(1)}|${body}`;
    if (seen.has(key)) continue;
    seen.add(key);
    texts.push({
      x: x / 1.4,
      y: y / 1.4,
      w: Math.max(8, (body.length * size * 0.5) / 1.4),
      h: size / 1.4,
      body,
    });
  }
  return texts;
}

test("batch 1A writes thirteen refined solutions and leaves the other questions", () => {
  assert.equal(ids.length, 13);
  assert.equal(bank.length, 961);
  for (const question of bank) {
    if (!ids.includes(question.id)) {
      assert.equal(question.isRefined, false, question.id);
      assert.equal(question.solveItSolution, undefined, question.id);
      continue;
    }
    assert.equal(question.isRefined, true, question.id);
    assert.deepEqual(question.solveItSolution, batch1a[question.id]);
    assert.equal(question.parts.length, 0, question.id);
  }
  const root = bank.find((question) => question.id === "dse-2023-p1-q7");
  assert.equal(root.solveItSolution.steps.at(-1).latex[1], "\\angle RQS=27^{\\circ},\\ \\angle PQS=63^{\\circ}");
});

test("batch 1A renders every step without warnings, covered edges, or overlapping text", () => {
  const warnings = [];
  const original = console.warn;
  console.warn = (...args) => warnings.push(args.join(" "));
  try {
    for (const id of ids) {
      const question = bank.find((item) => item.id === id);
      const solution = question.solveItSolution;
      assert.deepEqual(syllabusWarnings(solution), [], id);
      assert.equal(JSON.stringify(solution).includes('"color"'), false, id);
      const steps = solution.steps;
      assert.deepEqual(steps.map((step) => step.step), steps.map((_, index) => index + 1), id);
      for (const step of steps) {
        assert.ok(["1M", "1A", "1A f.t."].includes(step.markCode), id);
        let dollars = 0;
        for (let index = 0; index < step.explanation.length; index += 1) {
          if (step.explanation[index] === "$" && step.explanation[index - 1] !== "\\") dollars += 1;
        }
        assert.equal(dollars % 2, 0, `${id} step ${step.step}`);
        assert.doesNotMatch(renderRichMathHtml(step.explanation), /katex-error/, `${id} explanation ${step.step}`);
        for (const line of Array.isArray(step.latex) ? step.latex : [step.latex]) {
          assert.doesNotMatch(renderTexFieldHtml(line), /katex-error/, `${id} ${line}`);
        }
      }
      if (question.type === "mc") {
        assert.deepEqual(solution.distractors.map((item) => item.choice), ["A", "B", "C", "D"], id);
        const correct = question.answer;
        assert.match(solution.distractors.find((item) => item.choice === correct).why, /正確答案/, id);
        assert.match(steps.at(-1).explanation + steps.at(-1).latex, new RegExp(correct));
      } else {
        assert.equal(solution.distractors, undefined, id);
      }
      const base = applyOps(emptyDiagram(), question.figure.ops);
      const full = applyOps(emptyDiagram(), [...question.figure.ops, ...solution.solutionOps]);
      for (const op of solution.solutionOps) {
        assert.equal(op.role, "solution", id);
        assert.equal(op.color, undefined, id);
        if (op.op === "addSegment") {
          const drawn = full.segments.find((seg) => joins(seg, op.a, op.b));
          assert.ok(drawn, `${id} ${op.a}${op.b}`);
          assert.notEqual(drawn.markHost, true, id);
          assert.equal(base.segments.some((seg) => joins(seg, op.a, op.b)), false, id);
        }
        if (op.op === "addTickMark" || op.op === "addParallelMark") {
          const covered = base.segments.some((seg) => onSegment(base, op.a, seg) && onSegment(base, op.b, seg));
          const exact = base.segments.find((seg) => joins(seg, op.a, op.b));
          if (exact) assert.notEqual(exact.role, "solution", `${id} ${op.a}${op.b}`);
          if (covered && !exact) {
            const marks = op.op === "addTickMark" ? full.equalMarks : full.parallelMarks;
            const host = full.segments.find((seg) => seg.markHost === true && onSegment(full, op.a, seg) && onSegment(full, op.b, seg) && marks.some((mark) => mark.segmentId === seg.id));
            assert.ok(host, `${id} ${op.op} ${op.a}${op.b}`);
          }
        }
      }
      const plain = renderLiveFigures(question, { solutionShow: false })[0].svg;
      const black = new Set([...plain.matchAll(/<line\b[^>]*>/g)].map((match) => lineKey(match[0])).filter(Boolean));
      assert.doesNotMatch(plain, /#dc2626|#2563eb/, id);
      for (let step = 1; step <= steps.length; step += 1) {
        const svg = renderLiveFigures(question, {
          solutionShow: true,
          solutionMaxStep: step,
          solutionCurrentStep: step,
        })[0].svg;
        assert.match(svg, /#dc2626/, `${id} step ${step}`);
        if (step === 1) assert.doesNotMatch(svg, /#2563eb/, `${id} step 1`);
        else assert.match(svg, /#2563eb/, `${id} step ${step}`);
        const colored = [...svg.matchAll(/<line\b[^>]*>/g)].map((match) => match[0]).filter((line) => /#dc2626|#2563eb/.test(line));
        assert.equal(colored.some((line) => black.has(lineKey(line))), false, `${id} step ${step} covers a black edge`);
      }
      const boxes = textBoxes(renderLiveFigures(question, {
        solutionShow: true,
        solutionMaxStep: steps.length,
        solutionCurrentStep: steps.length,
      })[0].svg);
      for (let i = 0; i < boxes.length; i += 1) {
        for (let j = i + 1; j < boxes.length; j += 1) {
          const a = boxes[i];
          const b = boxes[j];
          const dx = Math.abs(a.x - b.x);
          const dy = Math.abs(a.y - b.y);
          const overlap = dx < (a.w + b.w) / 2 && dy < (a.h + b.h) / 2;
          assert.equal(overlap, false, `${id} ${a.body} overlaps ${b.body}`);
          assert.ok(Math.hypot(a.x - b.x, a.y - b.y) >= 16, `${id} ${a.body} / ${b.body}`);
        }
      }
    }
  } finally {
    console.warn = original;
  }
  assert.deepEqual(warnings, []);
});
