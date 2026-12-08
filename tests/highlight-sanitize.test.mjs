import assert from "node:assert/strict";
import test from "node:test";
import {
  extractAllowedGivenNumbers,
  extractHighlightVertexIds,
  isComputedNumericLabel,
  normalizeHighlightForStage,
  resolveOverlayForLocale,
  sanitizeLabelForPreForward,
} from "../lib/lab/highlight-sanitize.ts";

test("resolveOverlayForLocale resolves bilingual LabLabel fields cleanly", () => {
  const overlay = {
    segments: [
      { a: "B", b: "C", tone: "auxiliary", dashed: true, label: { "zh-HK": "連 BC", en: "Join BC" } },
      { a: "A", b: "B", tone: "primary", label: "15k" },
    ],
    circleArcs: [
      { centerId: "O", from: "A", to: "B", tone: "secondary", label: { "zh-HK": "同弧 AB", en: "Arc AB" } },
    ],
  };

  const zh = resolveOverlayForLocale(overlay, "zh-HK");
  assert.equal(zh.segments?.[0].label, "連 BC");
  assert.equal(zh.segments?.[1].label, "15k");
  assert.equal(zh.circleArcs?.[0].label, "同弧 AB");

  const en = resolveOverlayForLocale(overlay, "en");
  assert.equal(en.segments?.[0].label, "Join BC");
  assert.equal(en.segments?.[1].label, "15k");
  assert.equal(en.circleArcs?.[0].label, "Arc AB");
});

test("extractAllowedGivenNumbers collects stem and givenHighlights numbers", () => {
  const allowed = extractAllowedGivenNumbers(
    {
      "g-aed": {
        id: "g-aed",
        caption: { "zh-HK": "已知", en: "Given" },
        angles: [{ vertex: "E", arm1: "A", arm2: "D", tone: "primary", label: "85°" }],
      },
    },
    ["If ∠CTE = 23°, find ∠ADE."],
  );
  assert.equal(allowed.has("85"), true);
  assert.equal(allowed.has("23"), true);
  assert.equal(allowed.has("62"), false);
});

test("pre-solve sanitization strips computed numbers but keeps givens and symbolic ratios", () => {
  const allowed = new Set(["85", "23", "3", "5", "2"]);
  assert.equal(isComputedNumericLabel("62°", allowed), true);
  assert.equal(isComputedNumericLabel("85°", allowed), false);
  assert.equal(isComputedNumericLabel("15k", allowed), false);
  assert.equal(isComputedNumericLabel("6k", allowed), false);
  assert.equal(sanitizeLabelForPreForward("62°", "derived", allowed), undefined);
  assert.equal(sanitizeLabelForPreForward("56°", "target", allowed), "?");
  assert.equal(sanitizeLabelForPreForward("∠ACB = 56°", "derived", allowed), "∠ACB = ?");
});

test("normalizeHighlightForStage masks spoilers in setup phase and preserves them in solve phase", () => {
  const allowed = new Set(["85", "23"]);
  const spec = {
    id: "h-test",
    caption: { "zh-HK": "測試", en: "Test" },
    angles: [
      { vertex: "C", arm1: "E", arm2: "T", tone: "derived", label: "62°" },
      { vertex: "D", arm1: "A", arm2: "E", tone: "target", label: "56°" },
    ],
    segments: [
      { a: "B", b: "C", tone: "auxiliary", dashed: true, label: { "zh-HK": "連 BC", en: "Join BC" } },
    ],
  };

  const setupZh = normalizeHighlightForStage(spec, {
    stage: "setup",
    allowedGivenNumbers: allowed,
    labelLocale: "zh-HK",
  });
  assert.equal(setupZh?.angles?.[0].label, undefined);
  assert.equal(setupZh?.angles?.[0].tone, "secondary");
  assert.equal(setupZh?.angles?.[1].label, "?");
  assert.equal(setupZh?.segments?.[0].label, "連 BC");

  const solveEn = normalizeHighlightForStage(spec, {
    stage: "solve",
    allowedGivenNumbers: allowed,
    labelLocale: "en",
  });
  assert.equal(solveEn?.angles?.[0].label, "62°");
  assert.equal(solveEn?.angles?.[0].tone, "derived");
  assert.equal(solveEn?.angles?.[1].label, "56°");
  assert.equal(solveEn?.segments?.[0].label, "Join BC");
});

test("extractHighlightVertexIds collects visible named vertices", () => {
  const ids = extractHighlightVertexIds({
    id: "h-v",
    caption: { "zh-HK": "", en: "" },
    polygons: [{ points: ["A", "B", "C"], tone: "primary" }],
    segments: [{ a: "C", b: "T", tone: "secondary" }],
    points: [{ id: "p_0006", tone: "primary" }],
  });
  assert.deepEqual(ids.sort(), ["A", "B", "C", "T"]);
});
