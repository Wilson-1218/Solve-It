import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  areCheckpointLabelsEquivalent,
  extractTargetSummary,
  formatLockNotice,
  getOnboardingTourCopy,
  normalizeChoiceText,
  resolveFinalAnswerItems,
} from "../lib/lab/cinema-shell-utils.ts";
import { LAB_PROTOTYPES } from "../lib/lab/prototypes.ts";

test("normalizeChoiceText strips both ASCII period and Chinese full stop 。 cleanly", () => {
  assert.equal(normalizeChoiceText("$1:2$。"), "$1:2$");
  assert.equal(normalizeChoiceText("$3:5$。"), "$3:5$");
  assert.equal(normalizeChoiceText("$1:2$."), "$1:2$");
  assert.equal(normalizeChoiceText("$4:9$ 。 "), "$4:9$");
  assert.equal(normalizeChoiceText("$12\\,\\mathrm{cm}^{2}$。"), "$12\\,\\mathrm{cm}^{2}$");
  assert.equal(normalizeChoiceText("$49$ cm$^{2}$。"), "$49\\,\\mathrm{cm}^2$");
  assert.equal(normalizeChoiceText("$49$ cm$^{2}$."), "$49\\,\\mathrm{cm}^2$");
  // Preserve internal decimal points
  assert.equal(normalizeChoiceText("$12.5$ cm$^{2}$。"), "$12.5\\,\\mathrm{cm}^2$");
  assert.equal(normalizeChoiceText("$3.5$"), "$3.5$");
});

test("formatLockNotice resolves semantic keys dynamically across zh-HK and en with zero CJK in en", () => {
  const keys = ["checkpoint_first", "setup_complete", "pick_option"];
  for (const key of keys) {
    const zhText = formatLockNotice(key, "zh-HK", 3);
    const enText = formatLockNotice(key, "en", 3);
    assert.ok(zhText.length > 0, `Expected non-empty zh text for ${key}`);
    assert.ok(enText.length > 0, `Expected non-empty en text for ${key}`);
    assert.equal(/[\u3400-\u9fff]/.test(enText), false, `EN notice leaked CJK for ${key}: ${enText}`);
  }
  assert.match(formatLockNotice("setup_complete", "zh-HK", 4), /第 4 步/);
  assert.match(formatLockNotice("setup_complete", "en", 4), /step 4/);
});

test("extractTargetSummary derives compact, zero-CJK-in-EN target labels across all registered questions", () => {
  for (const proto of LAB_PROTOTYPES) {
    const zhTarget = extractTargetSummary(proto, "zh-HK");
    const enTarget = extractTargetSummary(proto, "en");
    assert.ok(zhTarget.length > 0, `${proto.id}: missing zh target summary`);
    assert.ok(enTarget.length > 0, `${proto.id}: missing en target summary`);
    assert.equal(
      /[\u3400-\u9fff]/.test(enTarget),
      false,
      `${proto.id}: EN target summary leaked CJK: ${enTarget}`,
    );
  }
  const q38 = LAB_PROTOTYPES.find((p) => p.id === "dse-2026-p2-q38");
  assert.equal(extractTargetSummary(q38, "zh-HK"), "$\\angle ADE$");
  const q20 = LAB_PROTOTYPES.find((p) => p.id === "dse-2020-p2-q17");
  assert.equal(
    extractTargetSummary(q20, "en"),
    "$\\mathrm{Area}(PQTU) : \\mathrm{Area}(QRST)$",
  );
  // Sector target fallback derives cleanly when targetLabel is omitted
  assert.equal(
    extractTargetSummary(
      {
        targetHighlight: {
          id: "t",
          caption: { "zh-HK": "陰影面積", en: "Shaded area" },
          sectors: [{ kind: "segment", centerId: "O", from: "A", to: "B", tone: "target" }],
        },
        stemSegments: [],
      },
      "en",
    ),
    "$\\mathrm{Segment}(OAB)$",
  );
});

test("resolveFinalAnswerItems handles MC, Paper 1 single-part, and Paper 1 multi-part (a)(b) cleanly", () => {
  const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
  const byId = Object.fromEntries(bank.map((q) => [q.id, q]));

  // MC question yields empty (MC UI uses choice buttons instead)
  const mcQ = byId["dse-2026-p2-q38"];
  assert.deepEqual(resolveFinalAnswerItems({}, mcQ, "zh-HK"), []);

  // Paper 1 single-part from answer field
  const p1Single = byId["dse-2023-p1-q7"];
  assert.deepEqual(resolveFinalAnswerItems({}, p1Single, "en"), [
    { text: "$\\angle RQS=27^{\\circ},\\ \\angle PQS=63^{\\circ}$" },
  ]);

  // Paper 1 single-part stored inside empty-label parts[0]
  const p1PartZero = byId["dse-2015-p1-q8"];
  assert.deepEqual(resolveFinalAnswerItems({}, p1PartZero, "zh-HK"), [
    { part: undefined, text: "$\\angle BDC=39^{\\circ},\\ \\angle ABE=22^{\\circ}$" },
  ]);

  // Paper 1 multi-part (a)(b) Yes/No judgement with bilingual resolution & zero CJK in EN
  const p1Multi = byId["dse-2019-p1-q13"];
  const zhMulti = resolveFinalAnswerItems({}, p1Multi, "zh-HK");
  const enMulti = resolveFinalAnswerItems({}, p1Multi, "en");
  assert.equal(zhMulti.length, 2);
  assert.equal(zhMulti[0].part, "(a)");
  assert.equal(zhMulti[1].part, "(b)");
  assert.match(zhMulti[1].text, /否/);
  assert.equal(/[\u3400-\u9fff]/.test(enMulti.map((x) => x.text).join(" ")), false);
  assert.match(enMulti[1].text, /not less than/i);

  // Explicit prototype.finalAnswers overrides bank fallback
  const overrideItems = resolveFinalAnswerItems(
    {
      finalAnswers: [
        { part: "(a)", text: { "zh-HK": "已證 $\\triangle UTV \\sim \\triangle WTU$", en: "Proved $\\triangle UTV \\sim \\triangle WTU$" } },
        { part: "(b)", text: { "zh-HK": "$r = 10\\,\\mathrm{cm}$", en: "$r = 10\\,\\mathrm{cm}$" } },
      ],
    },
    byId["dse-2020-p1-q18"],
    "en",
  );
  assert.equal(overrideItems.length, 2);
  assert.equal(overrideItems[1].text, "$r = 10\\,\\mathrm{cm}$");
});

test("areCheckpointLabelsEquivalent deduplicates pure-math identical zh/en options and preserves bilingual text", () => {
  assert.equal(areCheckpointLabelsEquivalent("$32r^2$", "$32r^2$"), true);
  assert.equal(areCheckpointLabelsEquivalent("$50^{\\circ}$", "$50^{\\circ}$"), true);
  assert.equal(areCheckpointLabelsEquivalent("$1:2$", " $1 : 2$ "), true);
  assert.equal(areCheckpointLabelsEquivalent("設 $AB = 15k$", "Let $AB = 15k$"), false);
  assert.equal(
    areCheckpointLabelsEquivalent("連弦 $BC$", "Join chord $BC$"),
    false,
  );
});

test("getOnboardingTourCopy interpolates dynamic stage names and keeps EN 0 CJK", () => {
  const zhAngle = getOnboardingTourCopy("① 倒推找路", "② 順推求角", "zh-HK");
  const zhRatio = getOnboardingTourCopy("① 建立比例尺", "② 面積傳遞", "zh-HK");
  assert.match(zhAngle.steps[2].body, /「① 倒推找路」和「② 順推求角」/);
  assert.match(zhRatio.steps[2].body, /「① 建立比例尺」和「② 面積傳遞」/);
  assert.equal(zhAngle.skipLabel, "先跳過");
  assert.equal(zhAngle.finishLabel, "開始推演 ▶");

  const enCopy = getOnboardingTourCopy("1. Build Scale", "2. Area Propagation", "en");
  assert.match(enCopy.steps[2].body, /1\. Build Scale and 2\. Area Propagation/);
  assert.equal(enCopy.skipLabel, "Skip");
  assert.equal(enCopy.finishLabel, "Start Solving ▶");
  assert.equal(/[\u3400-\u9fff]/.test(JSON.stringify(enCopy)), false);
});

