import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  buildBackwardFormulaLine,
  buildSvgCalloutForCard,
  buildTranslateFormulaLine,
  computeSvgCalloutPlacement,
  sanitizePreForwardFormula,
} from "../lib/lab/callout-utils.ts";
import { buildLabFigureModel } from "../lib/lab/figure-render.mjs";
import { extractAllowedGivenNumbers } from "../lib/lab/highlight-sanitize.ts";
import { LAB_PROTOTYPES } from "../lib/lab/prototypes.ts";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));

test("sanitizePreForwardFormula blocks computed answers and numeric arithmetic like 90° − 68° while keeping geometric symbols", () => {
  const allowed = new Set(["68", "26"]);
  assert.equal(sanitizePreForwardFormula("DE ⊥ OA ⟹ ∠OAD = 90°", allowed), "DE ⊥ OA ⟹ ∠OAD = 90°");
  assert.equal(sanitizePreForwardFormula("OA = OB = OC", allowed), "OA = OB = OC");
  assert.equal(sanitizePreForwardFormula("∠ABC = ∠OBA + ∠OBC", allowed), "∠ABC = ∠OBA + ∠OBC");

  const stripped1 = sanitizePreForwardFormula("∠OAD = 90° → ∠OAB = 90° − 68°", allowed);
  assert.ok(stripped1.includes("∠OAD = 90°"), stripped1);
  assert.ok(!stripped1.includes("68"), `Should strip numeric arithmetic 90°-68°, got: ${stripped1}`);
  assert.ok(!stripped1.includes("22"), stripped1);

  const stripped2 = sanitizePreForwardFormula("∠OAB = 90° − 68° = 22°", allowed);
  assert.ok(!stripped2.includes("22") && !stripped2.includes("68"), stripped2);

  const stripped3 = sanitizePreForwardFormula("∠OBC = ∠BCO = 26°", allowed);
  assert.equal(stripped3, "∠OBC = ∠BCO");
});

test("2017 P2 Q40 never exposes 22°, 48°, or 90° − 68° before Stage ③ Solve, and reveals them in Stage ③ Solve", () => {
  const proto = LAB_PROTOTYPES.find((p) => p.questionId === "dse-2017-p2-q40");
  const q = bank.find((x) => x.id === "dse-2017-p2-q40");
  assert.ok(proto && q);
  const model = buildLabFigureModel(q.figure?.ops || []);
  const allowed = extractAllowedGivenNumbers(proto.directMarks, [
    q.stem,
    q.stemZh,
    ...(model.figureTexts || []),
  ]);

  for (const t of proto.translations) {
    const line = buildTranslateFormulaLine(t, "zh-HK", allowed);
    const callout = buildSvgCalloutForCard({
      stage: "translate",
      locale: "zh-HK",
      allowedGivenNumbers: allowed,
      translationItem: t,
      highlight: proto.highlights[t.highlightId],
    });
    for (const txt of [line, callout?.text || ""]) {
      assert.ok(!/\b(?:22|48)\b/.test(txt), `Stage translate leaked 22/48: ${txt}`);
      assert.ok(!/90°?\s*[-−]\s*68/.test(txt), `Stage translate leaked arithmetic: ${txt}`);
    }
  }

  for (const n of proto.backwardNodes) {
    const line = buildBackwardFormulaLine(n, "zh-HK", allowed);
    const callout = buildSvgCalloutForCard({
      stage: "backward",
      locale: "zh-HK",
      allowedGivenNumbers: allowed,
      backwardNode: n,
      highlight: proto.highlights[n.highlightId],
    });
    for (const txt of [line, callout?.text || ""]) {
      assert.ok(!/\b(?:22|48)\b/.test(txt), `Stage backward leaked 22/48: ${txt}`);
      assert.ok(!/90°?\s*[-−]\s*68/.test(txt), `Stage backward leaked arithmetic: ${txt}`);
    }
  }

  // Stage forward officially reveals 22° and 48°
  const fwdCallouts = proto.forwardSteps.map(
    (s) =>
      buildSvgCalloutForCard({
        stage: "forward",
        locale: "zh-HK",
        allowedGivenNumbers: allowed,
        forwardStep: s,
        highlight: proto.highlights[s.highlightId],
      })?.text || "",
  );
  assert.ok(fwdCallouts.some((c) => c.includes("22°")), `Expected 22° in forward callouts: ${fwdCallouts}`);
  assert.ok(fwdCallouts.some((c) => c.includes("48°")), `Expected 48° in forward callouts: ${fwdCallouts}`);
});

test("every card across all 64 questions produces valid non-NaN SVG callout placement and zero pre-forward numeric spoilers", () => {
  const numRe = /\b\d+(?:\.\d+)?\b/g;
  const universal = new Set(["0", "1", "2", "3", "4", "5", "60", "90", "180", "360"]);
  const arithRe = /\d+(?:\.\d+)?\s*°?\s*[+\-−×÷*]\s*\d+(?:\.\d+)?/;

  for (const proto of LAB_PROTOTYPES) {
    const q = bank.find((x) => x.id === proto.questionId);
    const model = buildLabFigureModel(q.figure?.ops || []);
    const allowed = extractAllowedGivenNumbers(proto.directMarks, [
      q.stem,
      q.stemZh,
      ...(model.figureTexts || []),
    ]);
    const vbParts = model.viewBox.split(/\s+/).map(Number);
    const bounds = { x: vbParts[0], y: vbParts[1], w: vbParts[2], h: vbParts[3] };

    const assertClean = (label, text) => {
      const badNums = [...String(text || "").matchAll(numRe)]
        .map((m) => m[0])
        .filter((n) => !allowed.has(n) && !universal.has(n));
      assert.equal(badNums.length, 0, `${proto.questionId} ${label} leaked ${badNums}: ${text}`);
      assert.equal(
        arithRe.test(text),
        false,
        `${proto.questionId} ${label} leaked numeric arithmetic: ${text}`,
      );
    };

    for (const t of proto.translations) {
      const line = buildTranslateFormulaLine(t, "zh-HK", allowed);
      assertClean(`T:${t.id}.line`, line);
      const hl = proto.highlights[t.highlightId];
      const callout = buildSvgCalloutForCard({
        stage: "translate",
        locale: "zh-HK",
        allowedGivenNumbers: allowed,
        translationItem: t,
        highlight: hl,
      });
      if (callout) {
        assertClean(`T:${t.id}.callout`, callout.text);
        const pos = computeSvgCalloutPlacement(hl, model.pointsById, bounds, callout.text);
        if (pos) {
          assert.ok(
            [pos.boxX, pos.boxY, pos.boxW, pos.boxH, pos.tailStartX, pos.tailTipX].every(Number.isFinite),
            `${proto.questionId} T:${t.id}: non-finite placement`,
          );
        }
      }
    }

    for (const n of proto.backwardNodes) {
      const line = buildBackwardFormulaLine(n, "zh-HK", allowed);
      assertClean(`B:${n.id}.line`, line);
      const hl = proto.highlights[n.highlightId];
      const callout = buildSvgCalloutForCard({
        stage: "backward",
        locale: "zh-HK",
        allowedGivenNumbers: allowed,
        backwardNode: n,
        highlight: hl,
      });
      if (callout) {
        assertClean(`B:${n.id}.callout`, callout.text);
      }
    }
  }
});
