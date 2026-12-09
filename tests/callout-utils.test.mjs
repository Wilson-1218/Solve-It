import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  buildCinemaCallout,
  collectOverlayObstacleBoxes,
  computeSvgCalloutPlacement,
  rectOverlapArea,
  sanitizePreForwardFormula,
  stripLatexToUnicode,
} from "../lib/lab/callout-utils.ts";
import { buildLabFigureModel, computeLabCrop, computeLabPoints } from "../lib/lab/figure-render.mjs";
import { LAB_PROTOTYPES } from "../lib/lab/prototypes.ts";

const CJK_RE = /[\u3400-\u9fff]/;

test("stripLatexToUnicode preserves slanted // and does not corrupt \\left with \\le", () => {
  assert.equal(stripLatexToUnicode("$AB \\parallel TC$"), "AB // TC");
  assert.equal(
    stripLatexToUnicode("$\\left( \\frac{3}{5} \\right)^2$"),
    "( 3/5 )²",
  );
  assert.equal(stripLatexToUnicode("$x \\le 5$"), "x ≤ 5");
});

test("sanitizePreForwardFormula masks computed results before solve phase", () => {
  const allowed = new Set(["85", "23"]);
  const cleaned = sanitizePreForwardFormula("∠CET = 180° − 85° = 95°", allowed);
  assert.equal(cleaned, "∠CET = ?");
});

test("buildCinemaCallout produces deliberate 2-line ZH+EN theorem bubble in en-q-zh-exp mode", () => {
  const theoremCallout = {
    theorem: { zh: "交錯弓形的圓周角", en: "∠ in alt. segment" },
    tone: "secondary",
  };
  const zhRes = buildCinemaCallout(theoremCallout, "zh");
  assert.deepEqual(zhRes?.lines, ["交錯弓形的圓周角"]);
  assert.equal(zhRes?.subline, undefined);

  const biRes = buildCinemaCallout(theoremCallout, "en-q-zh-exp");
  assert.deepEqual(biRes?.lines, ["交錯弓形的圓周角"]);
  assert.equal(biRes?.subline, "∠ in alt. segment");

  const enRes = buildCinemaCallout(theoremCallout, "en");
  assert.deepEqual(enRes?.lines, ["∠ in alt. segment"]);
  assert.equal(enRes?.subline, undefined);
  assert.equal(CJK_RE.test(enRes?.lines[0] || ""), false);

  // Non-theorem custom cue stays pure Chinese in en-q-zh-exp (no accidental English subline)
  const customCallout = {
    custom: { "zh-HK": "鎖定橋樑角 ∠TCE", en: "Bridge angle ∠TCE" },
    tone: "primary",
  };
  const biCustom = buildCinemaCallout(customCallout, "en-q-zh-exp");
  assert.deepEqual(biCustom?.lines, ["鎖定橋樑角 ∠TCE"]);
  assert.equal(biCustom?.subline, undefined);

  const enCustom = buildCinemaCallout(customCallout, "en");
  assert.deepEqual(enCustom?.lines, ["Bridge angle ∠TCE"]);
  assert.equal(CJK_RE.test(enCustom?.lines[0] || ""), false);
});

test("every v2 Cinema frame callout avoids vertex/pill obstacles cleanly across all 3 language modes", () => {
  const bankPath = path.resolve(process.cwd(), "lib/bank/all-questions.json");
  const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
  const bankById = Object.fromEntries(bank.map((q) => [q.id, q]));

  for (const proto of LAB_PROTOTYPES) {
    const q = bankById[proto.questionId];
    assert.ok(q, `Missing bank question ${proto.questionId}`);
    const templateOps =
      (proto.customBaseOps?.length ? proto.customBaseOps : q.figure?.ops) || [];
    const allAux = proto.frames.flatMap((f) => f.unlockAuxOps || []);
    const crop = computeLabCrop(templateOps, allAux);
    const model = buildLabFigureModel(templateOps, allAux, crop);
    const pts = computeLabPoints(templateOps, allAux, crop);
    const [vx, vy, vw, vh] = model.viewBox.split(/\s+/).map(Number);
    const viewBoxBounds = { x: vx, y: vy, w: vw, h: vh };

    for (const mode of ["zh", "en-q-zh-exp", "en"]) {
      const labelLocale = mode === "en" ? "en" : "zh-HK";
      for (let i = 0; i < proto.frames.length; i += 1) {
        const frame = proto.frames[i];
        const callout = buildCinemaCallout(frame.callout, mode);
        if (!callout) continue;
        const persistSpecs = proto.frames
          .slice(0, i + 1)
          .map((f) => f.persistOverlay)
          .filter(Boolean);
        const obstacles = [
          ...(model.staticObstacleBoxes || []),
          ...collectOverlayObstacleBoxes([frame.highlight, ...persistSpecs], pts, labelLocale),
        ];
        const placement = computeSvgCalloutPlacement(
          frame.highlight,
          pts,
          viewBoxBounds,
          callout.lines,
          obstacles,
          callout.subline,
        );
        assert.ok(placement, `Callout failed to place on ${proto.id} frame ${frame.id} (${mode})`);
        // Sanity check bounds within viewBox
        assert.ok(
          placement.boxX >= vx - 2 && placement.boxX + placement.boxW <= vx + vw + 2,
          `Callout out of X bounds on ${proto.id} frame ${frame.id}`,
        );
        assert.ok(
          placement.boxY >= vy - 2 && placement.boxY + placement.boxH <= vy + vh + 2,
          `Callout out of Y bounds on ${proto.id} frame ${frame.id}`,
        );
        // Check severe overlap with vertex letters after applying saved calloutOffset
        const savedDx = callout.calloutOffset?.[0] ?? 0;
        const savedDy = callout.calloutOffset?.[1] ?? 0;
        const finalBox = {
          x: Math.max(vx + 4, Math.min(vx + vw - placement.boxW - 4, placement.boxX + savedDx)),
          y: Math.max(vy + 4, Math.min(vy + vh - placement.boxH - 4, placement.boxY + savedDy)),
          w: placement.boxW,
          h: placement.boxH,
        };
        for (const obs of model.staticObstacleBoxes || []) {
          const area = rectOverlapArea(finalBox, obs, 0);
          assert.ok(
            area < 120,
            `${proto.id} frame ${frame.id} (${mode}) callout overlaps static label ${obs.label || ""} by ${Math.round(area)}px²`,
          );
        }
      }
    }
  }
});
