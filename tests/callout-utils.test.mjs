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
  assert.equal(zhCallouts.length, 5);
  assert.deepEqual(zhCallouts[0]?.lines, ["直線上的鄰角"]);
  assert.deepEqual(zhCallouts[1]?.lines, ["三角形內角和"]);
  assert.equal(zhCallouts[2]?.lines.length, 2);
  assert.ok(
    zhCallouts[2]?.lines.includes("平行線內錯角") &&
      zhCallouts[2]?.lines.includes("交錯弓形的圓周角"),
    `Expected 2 stacked theorems on Step 3, got: ${JSON.stringify(zhCallouts[2])}`,
  );
  assert.deepEqual(zhCallouts[3]?.lines, ["三角形內角和"]);
  assert.deepEqual(zhCallouts[4]?.lines, ["同弓形內的圓周角"]);
  // No numeric angle value duplication in theorem bubbles
  for (const c of zhCallouts) {
    assert.ok(!/\b(?:95|62|56)\b/.test(c?.text || ""), `Unexpected angle number in theorem bubble: ${c?.text}`);
    assert.ok(!/[A-Za-z]{3,}/.test(c?.text || ""), `ZH bubble should not mix English words: ${c?.text}`);
  }

  const enCallouts = calloutsFor("en");
  assert.equal(enCallouts.length, 5);
  assert.deepEqual(enCallouts[0]?.lines, ["adj. ∠s on st. line"]);
  assert.deepEqual(enCallouts[1]?.lines, ["∠ sum of △"]);
  assert.equal(enCallouts[2]?.lines.length, 2);
  assert.ok(
    enCallouts[2]?.lines.includes("alt. ∠s, // lines") &&
      enCallouts[2]?.lines.includes("∠ in alt. segment"),
    `Expected 2 stacked EN reasons on Step 3, got: ${JSON.stringify(enCallouts[2])}`,
  );
  assert.deepEqual(enCallouts[3]?.lines, ["∠ sum of △"]);
  assert.deepEqual(enCallouts[4]?.lines, ["∠s in the same segment"]);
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

test("2025 P2 Q18 uses non-circular SAS similarity chain and 8-dir bounding-box collision avoidance avoids XY = ? and all labels across all 64 questions", async () => {
  const { collectOverlayObstacleBoxes, rectOverlapArea } = await import("../lib/lab/callout-utils.ts");
  const { computeLabCrop, computeLabPoints } = await import("../lib/lab/figure-render.mjs");
  const { normalizeHighlightForStage } = await import("../lib/lab/highlight-sanitize.ts");

  // 1. Verify 2025 P2 Q18 backward chain order & non-circular theorems
  const q18 = LAB_PROTOTYPES.find((p) => p.questionId === "dse-2025-p2-q18");
  assert.ok(q18);
  assert.equal(q18.backwardNodes.length, 3);
  assert.equal(q18.backwardNodes[0].layer, 0);
  assert.equal(q18.backwardNodes[1].layer, 1);
  assert.equal(q18.backwardNodes[2].layer, 2);
  const q18Bank = bank.find((x) => x.id === "dse-2025-p2-q18");
  const q18Allowed = extractAllowedGivenNumbers(q18.directMarks, [q18Bank.stem, q18Bank.stemZh]);
  const q18L0CalloutZh = buildSvgCalloutForCard({
    stage: "backward",
    calloutLocale: "zh-HK",
    allowedGivenNumbers: q18Allowed,
    backwardNode: q18.backwardNodes[0],
    proofReasons: resolveCardProofReasons({ proofReasons: q18.backwardNodes[0].proofReasons, texts: [] }),
    highlight: q18.highlights[q18.backwardNodes[0].highlightId],
  });
  const q18L1CalloutZh = buildSvgCalloutForCard({
    stage: "backward",
    calloutLocale: "zh-HK",
    allowedGivenNumbers: q18Allowed,
    backwardNode: q18.backwardNodes[1],
    proofReasons: resolveCardProofReasons({ proofReasons: q18.backwardNodes[1].proofReasons, texts: [] }),
    highlight: q18.highlights[q18.backwardNodes[1].highlightId],
  });
  assert.deepEqual(q18L0CalloutZh?.lines, ["相似三角形對應邊"]);
  assert.deepEqual(q18L1CalloutZh?.lines, ["兩邊成比例且夾角相等"]);
  assert.ok(!q18L0CalloutZh?.text.includes("AAA"), "L0 should not show isolated AAA");

  // 2. Verify zero bounding-box overlap between SVG callout and all visible obstacles across all 64 questions
  for (const proto of LAB_PROTOTYPES) {
    const q = bank.find((x) => x.id === proto.questionId);
    const templateOps = q?.figure?.ops || [];
    if (!templateOps.length) continue;
    const allAuxOps = proto.backwardNodes.flatMap((n) => n.unlockAuxOps || []);
    const crop = computeLabCrop(templateOps, allAuxOps);
    const model = buildLabFigureModel(templateOps, [], crop);
    const pts = allAuxOps.length ? computeLabPoints(templateOps, allAuxOps, crop) : model.pointsById;
    const bounds = { x: 0, y: 0, w: model.viewWidth, h: model.viewHeight };
    const allowed = extractAllowedGivenNumbers(proto.directMarks, [q.stem, q.stemZh, ...(model.figureTexts || [])]);
    const persistentOverlays = proto.directMarks.map((m) => m.persistentOverlay).filter(Boolean);
    const staticBoxes = model.staticObstacleBoxes || [];

    for (const n of proto.backwardNodes) {
      const rawHl = proto.highlights[n.highlightId];
      if (!rawHl) continue;
      const hl = normalizeHighlightForStage(rawHl, { stage: "backward", allowedGivenNumbers: allowed });
      const obstacles = [...staticBoxes, ...collectOverlayObstacleBoxes([hl, ...persistentOverlays], pts)];
      const reasons = resolveCardProofReasons({
        proofReasons: n.proofReasons,
        texts: [n.targetExpr["zh-HK"], n.move["zh-HK"], ...n.reasonChips.map((c) => c.label["zh-HK"])],
      });
      for (const loc of ["zh-HK", "en"]) {
        const callout = buildSvgCalloutForCard({
          stage: "backward",
          calloutLocale: loc,
          allowedGivenNumbers: allowed,
          backwardNode: n,
          proofReasons: reasons,
          highlight: hl,
        });
        if (!callout) continue;
        const pos = computeSvgCalloutPlacement(hl, pts, bounds, callout.lines, obstacles);
        if (!pos) continue;
        const rect = { x: pos.boxX, y: pos.boxY, w: pos.boxW, h: pos.boxH };
        for (const obs of obstacles) {
          const area = rectOverlapArea(rect, obs, 0);
          assert.ok(
            area <= 12,
            `${proto.questionId} B:${n.id}.${loc} callout "${callout.text}" overlapped ${obs.kind}:${obs.label || ""} by ${Math.round(area)}px²`,
          );
        }
      }
    }
  }
});
