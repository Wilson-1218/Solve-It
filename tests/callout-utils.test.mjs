import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  buildBackwardFormulaLine,
  buildSvgCalloutForCard,
  buildTranslateFormulaLine,
  computeSvgCalloutPlacement,
  sanitizePreForwardFormula,
  stripLatexToUnicode,
} from "../lib/lab/callout-utils.ts";
import { buildLabFigureModel } from "../lib/lab/figure-render.mjs";
import { resolveCardProofReasons } from "../lib/lab/geometry-reasons.ts";
import { extractAllowedGivenNumbers } from "../lib/lab/highlight-sanitize.ts";
import { LAB_PROTOTYPES } from "../lib/lab/prototypes.ts";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));

test("stripLatexToUnicode uses slanted // for parallel lines (never vertical ∥)", () => {
  assert.equal(stripLatexToUnicode("$AB \\parallel TC$"), "AB // TC");
  assert.equal(stripLatexToUnicode("AD ∥ BC"), "AD // BC");
  assert.equal(stripLatexToUnicode("AB // EF"), "AB // EF");
});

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

test("2026 P2 Q38 SVG callout bubbles show pure single-language geometry theorems (ZH vs EN/英題中解) and stack 2 theorems cleanly", () => {
  const proto = LAB_PROTOTYPES.find((p) => p.questionId === "dse-2026-p2-q38");
  const q = bank.find((x) => x.id === "dse-2026-p2-q38");
  assert.ok(proto && q);
  const allowed = extractAllowedGivenNumbers(proto.directMarks, [q.stem, q.stemZh]);

  const calloutsFor = (calloutLocale) =>
    proto.forwardSteps.map((step) => {
      const reasons = resolveCardProofReasons({
        proofReasons: step.proofReasons,
        texts: [
          step.title["zh-HK"],
          step.explanation["zh-HK"],
          ...step.reasonChips.map((c) => c.label["zh-HK"]),
        ],
      });
      return buildSvgCalloutForCard({
        stage: "forward",
        calloutLocale,
        allowedGivenNumbers: allowed,
        forwardStep: step,
        proofReasons: reasons,
        highlight: proto.highlights[step.highlightId],
      });
    });

  const zhCallouts = calloutsFor("zh-HK");
  assert.deepEqual(zhCallouts[0]?.lines, ["直線上的鄰角"]);
  assert.deepEqual(zhCallouts[1]?.lines, ["三角形內角和"]);
  assert.equal(zhCallouts[2]?.lines.length, 2);
  assert.ok(
    zhCallouts[2]?.lines.includes("平行線內錯角") &&
      zhCallouts[2]?.lines.includes("交錯弓形的圓周角"),
    `Expected 2 stacked theorems on Step 3, got: ${JSON.stringify(zhCallouts[2])}`,
  );
  assert.deepEqual(zhCallouts[3]?.lines, ["同弓形內的圓周角"]);
  // No numeric angle value duplication in theorem bubbles
  for (const c of zhCallouts) {
    assert.ok(!/\b(?:95|62|56)\b/.test(c?.text || ""), `Unexpected angle number in theorem bubble: ${c?.text}`);
    assert.ok(!/[A-Za-z]{3,}/.test(c?.text || ""), `ZH bubble should not mix English words: ${c?.text}`);
  }

  const enCallouts = calloutsFor("en");
  assert.deepEqual(enCallouts[0]?.lines, ["adj. ∠s on st. line"]);
  assert.deepEqual(enCallouts[1]?.lines, ["∠ sum of △"]);
  assert.equal(enCallouts[2]?.lines.length, 2);
  assert.ok(
    enCallouts[2]?.lines.includes("alt. ∠s, // lines") &&
      enCallouts[2]?.lines.includes("∠ in alt. segment"),
    `Expected 2 stacked EN reasons on Step 3, got: ${JSON.stringify(enCallouts[2])}`,
  );
  assert.deepEqual(enCallouts[3]?.lines, ["∠s in the same segment"]);
  for (const c of enCallouts) {
    assert.ok(!/[\u4e00-\u9fff]/.test(c?.text || ""), `EN bubble should not mix Chinese: ${c?.text}`);
  }
});

test("every card across all 64 questions produces valid single-language theorem callouts, uses // (no ∥), and has zero pre-forward numeric spoilers", () => {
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
      assert.ok(!text.includes("∥"), `${proto.questionId} ${label} used vertical ∥ instead of //: ${text}`);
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
      const reasons = resolveCardProofReasons({
        proofReasons: t.proofReasons,
        texts: [t.cue["zh-HK"], t.translation["zh-HK"], ...t.reasonChips.map((c) => c.label["zh-HK"])],
      });
      const hl = proto.highlights[t.highlightId];
      for (const loc of ["zh-HK", "en"]) {
        const callout = buildSvgCalloutForCard({
          stage: "translate",
          calloutLocale: loc,
          allowedGivenNumbers: allowed,
          translationItem: t,
          proofReasons: reasons,
          highlight: hl,
        });
        if (callout) {
          assert.ok(callout.lines.length >= 1 && callout.lines.length <= 2);
          assertClean(`T:${t.id}.callout.${loc}`, callout.text);
          const pos = computeSvgCalloutPlacement(hl, model.pointsById, bounds, callout.lines);
          if (pos) {
            assert.ok(
              [pos.boxX, pos.boxY, pos.boxW, pos.boxH, pos.tailStartX, pos.tailTipX].every(Number.isFinite),
              `${proto.questionId} T:${t.id}: non-finite placement`,
            );
          }
        }
      }
    }

    for (const n of proto.backwardNodes) {
      const line = buildBackwardFormulaLine(n, "zh-HK", allowed);
      assertClean(`B:${n.id}.line`, line);
      const reasons = resolveCardProofReasons({
        proofReasons: n.proofReasons,
        texts: [n.targetExpr["zh-HK"], n.move["zh-HK"], ...n.reasonChips.map((c) => c.label["zh-HK"])],
      });
      const hl = proto.highlights[n.highlightId];
      for (const loc of ["zh-HK", "en"]) {
        const callout = buildSvgCalloutForCard({
          stage: "backward",
          calloutLocale: loc,
          allowedGivenNumbers: allowed,
          backwardNode: n,
          proofReasons: reasons,
          highlight: hl,
        });
        if (callout) {
          assert.ok(callout.lines.length >= 1 && callout.lines.length <= 2);
          assert.ok(!/[?=]/.test(callout.text), `${proto.questionId} B:${n.id}.${loc}: invalid theorem callout "${callout.text}"`);
          assertClean(`B:${n.id}.callout.${loc}`, callout.text);
        }
      }
    }

    for (const s of proto.forwardSteps) {
      const reasons = resolveCardProofReasons({
        proofReasons: s.proofReasons,
        texts: [s.title["zh-HK"], s.explanation["zh-HK"], ...s.reasonChips.map((c) => c.label["zh-HK"])],
      });
      const hl = proto.highlights[s.highlightId];
      for (const loc of ["zh-HK", "en"]) {
        const callout = buildSvgCalloutForCard({
          stage: "forward",
          calloutLocale: loc,
          allowedGivenNumbers: allowed,
          forwardStep: s,
          proofReasons: reasons,
          highlight: hl,
        });
        if (callout) {
          assert.ok(callout.lines.length >= 1 && callout.lines.length <= 2);
          assert.ok(!callout.text.includes("∥"), `${proto.questionId} F:${s.step}.${loc} used ∥`);
          assert.ok(!/[?=]/.test(callout.text), `${proto.questionId} F:${s.step}.${loc}: invalid theorem callout "${callout.text}"`);
        }
      }
    }
  }
});
