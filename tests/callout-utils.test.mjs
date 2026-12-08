import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  buildBackwardFormulaLine,
  buildRatioScaleFormulaLine,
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

test("all 14 strategy='ratio-area' questions pass 2-tab anti-spoiler, single-language callout, and 1:r benchmark checks", () => {
  const ratioAreaProtos = LAB_PROTOTYPES.filter((p) => p.strategy === "ratio-area");
  assert.equal(ratioAreaProtos.length, 14, `Expected 14 ratio-area prototypes, got ${ratioAreaProtos.length}`);

  for (const proto of ratioAreaProtos) {
    assert.ok(
      proto.strategyVariant === "A" || proto.strategyVariant === "B" || proto.strategyVariant === "C",
      `${proto.questionId}: missing valid strategyVariant`,
    );
    assert.ok(
      Array.isArray(proto.ratioScaleSteps) && proto.ratioScaleSteps.length >= 1,
      `${proto.questionId}: expected >= 1 ratioScaleSteps`,
    );
    const hasScaleOverlay = proto.ratioScaleSteps.some((s) =>
      Boolean(s.scaleOverlay?.segments?.some((seg) => Boolean(seg.label))),
    );
    assert.ok(hasScaleOverlay, `${proto.questionId}: expected at least one ratioScaleStep with persistent scaleOverlay`);

    const q = bank.find((x) => x.id === proto.questionId);
    assert.ok(q, `${proto.questionId}: missing bank question`);
    const allowed = extractAllowedGivenNumbers(proto.directMarks, [q.stem, q.stemZh]);

    for (const step of proto.ratioScaleSteps) {
      const hl = proto.highlights[step.highlightId];
      assert.ok(hl, `${proto.questionId} ${step.id}: missing highlight ${step.highlightId}`);

      // Tab 1 must never use derived purple tone in highlights or scaleOverlay
      for (const list of [
        hl.polygons || [],
        hl.segments || [],
        hl.angles || [],
        hl.circleArcs || [],
        hl.points || [],
        step.scaleOverlay?.segments || [],
      ]) {
        for (const el of list) {
          assert.notEqual(el.tone, "derived", `${proto.questionId} ${step.id}: Tab 1 must not use tone 'derived'`);
        }
      }
      for (const seg of step.scaleOverlay?.segments || []) {
        assert.equal(seg.strokeHidden, true, `${proto.questionId} ${step.id}: scaleOverlay segment must use strokeHidden: true`);
      }

      for (const loc of ["zh-HK", "en"]) {
        const formula = buildRatioScaleFormulaLine(step, loc);
        assert.ok(formula.length > 0, `${proto.questionId} ${step.id}.${loc}: empty formula`);
        assert.ok(!/∥|弦切角|\\overparen/.test(formula), `${proto.questionId} ${step.id}.${loc}: forbidden symbol in "${formula}"`);
        assert.ok(!/\bcm²\b|\bm²\b/i.test(formula), `${proto.questionId} ${step.id}.${loc}: unit area leaked in Tab 1 "${formula}"`);
        assert.ok(!/Area\s*\(|面積/i.test(formula), `${proto.questionId} ${step.id}.${loc}: Tab 1 must focus purely on edge ratios (no Area/面積): "${formula}"`);

        const reasons = resolveCardProofReasons({
          proofReasons: step.proofReasons,
          texts: [step.title["zh-HK"], step.formula["zh-HK"], step.detail["zh-HK"], ...step.reasonChips.map((c) => c.label["zh-HK"])],
        });
        const callout = buildSvgCalloutForCard({
          stage: "ratio-scale",
          calloutLocale: loc,
          allowedGivenNumbers: allowed,
          ratioScaleStep: step,
          proofReasons: reasons,
          highlight: hl,
        });
        assert.ok(callout && callout.lines.length >= 1, `${proto.questionId} ${step.id}.${loc}: missing callout`);
      }
    }
  }

  // Benchmark 1: 2026 P2 Q18 (Variant A)
  const q18 = ratioAreaProtos.find((p) => p.questionId === "dse-2026-p2-q18");
  assert.ok(q18 && q18.strategyVariant === "A");
  assert.equal(q18.ratioScaleSteps.length, 2);
  assert.equal(q18.forwardSteps.length, 4);
  const q18Tab1Text = JSON.stringify(q18.ratioScaleSteps);
  assert.ok(!/\b(?:375|54|279)\b/.test(q18Tab1Text), "2026 P2 Q18 Tab 1 leaked computed area 375/54/279");
  assert.ok(/15k/.test(q18Tab1Text) && /6k/.test(q18Tab1Text) && /25k/.test(q18Tab1Text), "2026 P2 Q18 Tab 1 must persist 6k/15k/25k scale");

  // Benchmark 2: 2023 P2 Q17 (Variant C, 1-card Tab 1 with 1:r persisted on XY & SY, zero old variable 'm')
  const q17 = ratioAreaProtos.find((p) => p.questionId === "dse-2023-p2-q17");
  assert.ok(q17 && q17.strategyVariant === "C");
  assert.equal(q17.ratioScaleSteps.length, 1);
  assert.equal(q17.forwardSteps.length, 5);
  const q17Tab1Text = JSON.stringify(q17.ratioScaleSteps);
  assert.ok(!/\b(?:90|40|50)\b/.test(q17Tab1Text), "2023 P2 Q17 Tab 1 leaked computed area 90/40/50");
  assert.ok(/1\s*:\s*r/.test(q17Tab1Text), "2023 P2 Q17 Tab 1 must set 1 : r");
  const q17AllProse = [
    q17.title["zh-HK"],
    q17.summary["zh-HK"],
    q17.takeaway["zh-HK"],
    q17.commonTrap["zh-HK"],
    ...q17.distractors.flatMap((d) => [d.why["zh-HK"], d.check["zh-HK"], d.why.en, d.check.en]),
  ].join(" ");
  assert.ok(!/(?<![A-Za-z])m(?![A-Za-z])|m\^2|m²|90\s*[-−]\s*m/.test(q17AllProse), `2023 P2 Q17 still has old variable m in prose: ${q17AllProse}`);
  assert.ok(/32r/.test(JSON.stringify(q17.forwardSteps)), "2023 P2 Q17 Tab 2 must propagate 32r / 32r²");
});

