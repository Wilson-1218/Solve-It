import assert from "node:assert/strict";
import test from "node:test";
import {
  buildStage3ReasoningBanner,
  extractAllowedGivenNumbers,
  extractHighlightVertexIds,
  normalizeHighlightForStage,
  sanitizeLabelForPreForward,
  stripPreForwardNumericTail,
} from "../lib/lab/highlight-sanitize.ts";

test("extractAllowedGivenNumbers collects direct mark and stem numbers", () => {
  const allowed = extractAllowedGivenNumbers(
    [
      {
        id: "dm1",
        kind: "angle",
        kindLabel: { "zh-HK": "已知角", en: "Given angle" },
        stemFact: { "zh-HK": "∠BAE = 85°", en: "∠BAE = 85°" },
        markNote: { "zh-HK": "標 85°", en: "Mark 85°" },
        highlightId: "h1",
        persistentOverlay: {
          angles: [{ vertex: "A", arm1: "B", arm2: "E", tone: "primary", label: "85°" }],
          segments: [{ a: "A", b: "B", tone: "primary", strokeHidden: true, label: "12 cm" }],
        },
      },
    ],
    ["AB = 12 cm and ∠TCE = 23°"],
  );
  assert.equal(allowed.has("85"), true);
  assert.equal(allowed.has("12"), true);
  assert.equal(allowed.has("23"), true);
  assert.equal(allowed.has("56"), false);
});

test("sanitizeLabelForPreForward hides computed numeric spoilers while preserving givens and symbolic expressions", () => {
  const allowed = new Set(["85", "23", "12"]);

  // Target numeric answers become "?" or "<LHS> = ?"
  assert.equal(sanitizeLabelForPreForward("56°", "target", allowed), "?");
  assert.equal(sanitizeLabelForPreForward("279 cm²", "target", allowed), "?");
  assert.equal(sanitizeLabelForPreForward("EG = 9", "target", allowed), "EG = ?");
  assert.equal(sanitizeLabelForPreForward("∠ADE = ?", "target", allowed), "∠ADE = ?");

  // Derived numeric spoilers are omitted (or RHS masked to "?")
  assert.equal(sanitizeLabelForPreForward("95°", "derived", allowed), undefined);
  assert.equal(sanitizeLabelForPreForward("375 cm²", "derived", allowed), undefined);
  assert.equal(sanitizeLabelForPreForward("∠ACB = 62°", "derived", allowed), "∠ACB = ?");

  // Stem-given numbers on primary / secondary stay intact
  assert.equal(sanitizeLabelForPreForward("85°", "primary", allowed), "85°");
  assert.equal(sanitizeLabelForPreForward("23°", "secondary", allowed), "23°");

  // Symbolic / algebraic / ratio expressions stay intact
  assert.equal(sanitizeLabelForPreForward("25k", "derived", allowed), "25k");
  assert.equal(sanitizeLabelForPreForward("3 份", "derived", allowed), "3 份");
  assert.equal(sanitizeLabelForPreForward("3/5 △BCD", "derived", allowed), "3/5 △BCD");
  assert.equal(sanitizeLabelForPreForward("120° - x", "derived", allowed), "120° - x");
  assert.equal(sanitizeLabelForPreForward("∠ACB", "derived", allowed), "∠ACB");
  assert.equal(
    sanitizeLabelForPreForward("90°", "derived", allowed, { isRightAngle: true }),
    "90°",
  );
});

test("normalizeHighlightForStage unifies dashed secondary aux segments and suppresses derived purple before Stage 4", () => {
  const allowed = new Set(["85", "23"]);
  const spec = {
    id: "h-test",
    caption: { "zh-HK": "測試", en: "Test" },
    segments: [
      { a: "A", b: "C", tone: "secondary", dashed: true },
      { a: "A", b: "B", tone: "primary", label: "85" },
    ],
    angles: [
      { vertex: "C", arm1: "A", arm2: "B", tone: "derived", label: "62°" },
      { vertex: "D", arm1: "A", arm2: "E", tone: "target", label: "56°" },
    ],
    polygons: [{ points: ["A", "B", "C"], tone: "derived", label: "375 cm²" }],
  };

  // Stage 3 (pre-forward): no derived tone, no numeric spoilers, dashed secondary -> auxiliary
  const stage3 = normalizeHighlightForStage(spec, { stage: "backward", allowedGivenNumbers: allowed });
  assert.equal(stage3.segments[0].tone, "auxiliary");
  assert.equal(stage3.angles[0].tone, "secondary");
  assert.equal(stage3.angles[0].label, undefined);
  assert.equal(stage3.angles[1].tone, "target");
  assert.equal(stage3.angles[1].label, "?");
  assert.equal(stage3.polygons[0].tone, "secondary");
  assert.equal(stage3.polygons[0].label, undefined);

  // Stage 4 (forward): keeps derived tone & computed numbers, while still unifying dashed aux segment
  const stage4 = normalizeHighlightForStage(spec, { stage: "forward", allowedGivenNumbers: allowed });
  assert.equal(stage4.segments[0].tone, "auxiliary");
  assert.equal(stage4.angles[0].tone, "derived");
  assert.equal(stage4.angles[0].label, "62°");
  assert.equal(stage4.angles[1].label, "56°");
  assert.equal(stage4.polygons[0].tone, "derived");
  assert.equal(stage4.polygons[0].label, "375 cm²");
});

test("extractHighlightVertexIds collects unique visible vertex letters", () => {
  const ids = extractHighlightVertexIds({
    id: "h-v",
    caption: { "zh-HK": "", en: "" },
    polygons: [{ points: ["A", "B", "C"], tone: "secondary" }],
    segments: [{ a: "O", b: "tB1", tone: "auxiliary" }],
    angles: [{ vertex: "D", arm1: "A", arm2: "E", tone: "target" }],
  });
  assert.deepEqual(ids.sort(), ["A", "B", "C", "D", "E", "O"]);
});

test("buildStage3ReasoningBanner respects progressive hint levels and strips numeric tails", () => {
  const allowed = new Set(["85", "23"]);
  const node = {
    id: "n1",
    layer: 0,
    kind: "goal",
    targetExpr: { "zh-HK": "求 $\\angle ADE = 56^\\circ$", en: "Find $\\angle ADE = 56^\\circ$" },
    questionPrompt: { "zh-HK": "怎麼找？", en: "How?" },
    move: { "zh-HK": "用三角形內角和", en: "Use angle sum" },
    needsLabel: { "zh-HK": "先找 $\\angle BAC = 62^\\circ$", en: "Need $\\angle BAC = 62^\\circ$" },
    highlightId: "h1",
    reasonChips: [],
  };
  const reasons = [{ id: "angle-sum-tri", zh: "三角形內角和", en: "∠ sum of △" }];

  assert.equal(stripPreForwardNumericTail("∠ADE = 56°", allowed), "∠ADE = ?");

  const lv0 = buildStage3ReasoningBanner({
    node,
    proofReasons: reasons,
    locale: "zh-HK",
    allowedGivenNumbers: allowed,
    hintLevel: 0,
  });
  assert.equal(lv0.theoremHidden, true);
  assert.equal(lv0.fromHidden, true);
  assert.ok(!lv0.to.includes("56"), `Expected 56 masked in banner target, got: ${lv0.to}`);

  const lv1 = buildStage3ReasoningBanner({
    node,
    proofReasons: reasons,
    locale: "zh-HK",
    allowedGivenNumbers: allowed,
    hintLevel: 1,
  });
  assert.equal(lv1.theoremHidden, false);
  assert.equal(lv1.fromHidden, true);
  assert.ok(lv1.theorem.includes("三角形內角和"));

  const lv2 = buildStage3ReasoningBanner({
    node,
    proofReasons: reasons,
    locale: "zh-HK",
    allowedGivenNumbers: allowed,
    hintLevel: 2,
  });
  assert.equal(lv2.theoremHidden, false);
  assert.equal(lv2.fromHidden, false);
  assert.ok(!lv2.from.includes("62"), `Expected 62 masked in banner basis, got: ${lv2.from}`);
});
