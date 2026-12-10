import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  areCheckpointLabelsEquivalent,
  extractMajorPartKey,
  extractTargetSummary,
  formatCinemaFormulaLines,
  formatLockNotice,
  getOnboardingTourCopy,
  normalizeChoiceText,
  normalizeFormulaParens,
  resolveFinalAnswerItems,
  splitStemSegmentsByStatements,
  splitStemSegmentsBySubparts,
  stripLeadingPunctuationSpace,
} from "../lib/lab/cinema-shell-utils.ts";
import { LAB_PROTOTYPES } from "../lib/lab/prototypes.ts";
import { renderCinemaRichMathHtml } from "../lib/math/rich-math.ts";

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

test("splitStemSegmentsBySubparts splits all multi-part Paper 1 stems cleanly while keeping single-part stems unified", () => {
  const byId = Object.fromEntries(LAB_PROTOTYPES.map((p) => [p.id, p]));
  const multiIds = [
    "dse-2017-p1-q10",
    "dse-2020-p1-q18",
    "dse-2019-p1-q13",
    "dse-2012-p1-q8",
    "dse-2018-p1-q19",
    "dse-2016-p1-q20",
  ];
  for (const id of multiIds) {
    const proto = byId[id];
    assert.ok(proto, `${id} exists`);
    for (const loc of ["zh-HK", "en"]) {
      const split = splitStemSegmentsBySubparts(proto.stemSegments, loc);
      assert.equal(split.parts.length, 2, `${id} [${loc}] splits into (a) and (b)`);
      assert.equal(split.parts[0].label, "(a)");
      assert.equal(split.parts[1].label, "(b)");
      assert.ok(split.introSegments.length >= 1, `${id} [${loc}] retains shared premise`);
      assert.ok(split.parts[0].segments.some((s) => s.isTarget), `${id} [${loc}] (a) keeps target`);
      assert.ok(split.parts[1].segments.some((s) => s.isTarget), `${id} [${loc}] (b) keeps target`);
      // Intro must not start or contain dangling (a) / (b) markers
      const introStr = split.introSegments.map((s) => s.text[loc]).join("");
      assert.equal(/\(a\)|\(b\)/.test(introStr), false, `${id} [${loc}] intro free of (a)/(b)`);
    }
  }

  // Single-part MC and single-goal P1 stems stay unified
  for (const singleId of ["dse-2026-p2-q38", "dse-2023-p1-q7"]) {
    const split = splitStemSegmentsBySubparts(byId[singleId].stemSegments, "en");
    assert.equal(split.parts.length, 0);
  }

  assert.equal(extractMajorPartKey("(a)"), "a");
  assert.equal(extractMajorPartKey("(b)(ii)"), "b");
  assert.equal(extractMajorPartKey(undefined), null);
});

test("stripLeadingPunctuationSpace & normalizeFormulaParens remove punctuation and paren gaps", () => {
  assert.equal(stripLeadingPunctuationSpace(" , $OQ$"), ", $OQ$");
  assert.equal(stripLeadingPunctuationSpace(" ；若"), "；若");
  assert.equal(normalizeFormulaParens("( SSS ) and （ 已證 ）"), "(SSS) and （已證）");
  assert.equal(
    normalizeFormulaParens("$\\triangle OPS \\cong \\triangle ORS\\;(\\text{ SSS })$"),
    "$\\triangle OPS \\cong \\triangle ORS\\;(\\text{SSS})$",
  );
});

test("formatCinemaFormulaLines & renderCinemaRichMathHtml enforce 2-layer derivation and no mid-term CJK break", () => {
  const s1Lines = formatCinemaFormulaLines(
    "$OP = OR,\\; PS = RS,\\; OS = OS \\implies \\triangle OPS \\cong \\triangle ORS\\;(\\text{SSS})$",
  );
  assert.deepEqual(s1Lines, [
    "$OP = OR,\\; PS = RS,\\; OS = OS$",
    "$\\implies \\triangle OPS \\cong \\triangle ORS\\;(\\text{SSS})$",
  ]);

  // Short single-condition formula stays compact on 1 line
  const shortLines = formatCinemaFormulaLines("$OB = OC \\implies \\angle OCB = \\angle OBC = 50^{\\circ}$");
  assert.equal(shortLines.length, 1);

  // Check renderCinemaRichMathHtml preserves (SSS) inside KaTeX without "( SSS )" and wraps plain CJK terms
  const html = renderCinemaRichMathHtml(s1Lines[1], { protectChineseTerms: true });
  assert.equal(/\(\s+SSS|\bSSS\s+\)/.test(html), false);
  const proseHtml = renderCinemaRichMathHtml("三邊相等 ( SSS ) 與 等腰三角形底角", {
    protectChineseTerms: true,
  });
  assert.match(proseHtml, /class="whitespace-nowrap">三邊相等<\/span>/);
  assert.match(proseHtml, /class="whitespace-nowrap">\(SSS\)<\/span>/);
  assert.match(proseHtml, /class="whitespace-nowrap">等腰三角形底角<\/span>/);
  assert.equal(/[\u3400-\u9fff]/.test(renderCinemaRichMathHtml(s1Lines[1], { protectChineseTerms: true }).replace(/三邊相等/, "")), false);

  // Verify Q_2017_P1_Q10 s1-part-a-plan contains explicit congruence conclusion after implies
  const q17 = LAB_PROTOTYPES.find((p) => p.id === "dse-2017-p1-q10");
  assert.ok(q17);
  assert.match(q17.frames[0].formula["zh-HK"], /\\implies\s*\\triangle OPS \\cong \\triangle ORS/);
  assert.match(q17.frames[0].formula.en, /\\implies\s*\\triangle OPS \\cong \\triangle ORS/);
});

test("formatCinemaFormulaLines alignEquals produces neat KaTeX aligned blocks without errors across all prototypes", () => {
  // 1. Multi-arrow + statement comma + chained equality derivation aligns on `=`
  const pythLines = formatCinemaFormulaLines(
    "$(13k)^2 - (12k)^2 = 60^2 \\Longrightarrow 25k^2 = 3600 \\Longrightarrow k = 12,\\; XY = 13(12) = 156\\,\\mathrm{cm}$",
    { alignEquals: true },
  );
  assert.equal(pythLines.length, 1);
  assert.match(pythLines[0], /^\$\\begin\{aligned\}/);
  assert.match(pythLines[0], /\(13k\)\^2 - \(12k\)\^2 &= 60\^2/);
  assert.match(pythLines[0], /\\Longrightarrow 25k\^2 &= 3600/);
  assert.match(pythLines[0], /\\Longrightarrow k &= 12/);
  assert.match(pythLines[0], /XY &= 13\(12\) = 156\\,\\mathrm\{cm\}/);

  // 2. Chained equalities with fractions stack neatly on `=`
  const chainLines = formatCinemaFormulaLines(
    "$\\mathrm{Area}(\\triangle EDC) = \\mathrm{Area}(\\triangle BCD) \\times \\frac{3}{5} = 375 \\times \\frac{3}{5} = 225\\,\\mathrm{cm}^2$",
    { alignEquals: true },
  );
  assert.equal(chainLines.length, 1);
  assert.match(chainLines[0], /\\mathrm\{Area\}\(\\triangle EDC\) &= \\mathrm\{Area\}\(\\triangle BCD\) \\times \\frac\{3\}\{5\}/);
  assert.match(chainLines[0], /&= 375 \\times \\frac\{3\}\{5\}/);
  assert.match(chainLines[0], /&= 225\\,\\mathrm\{cm\}\^2/);

  // 3. Coordinate point + equation list splits without splitting inside (0, -4.2)
  const distLines = formatCinemaFormulaLines(
    "$E(0, -4.2)$；$GD = \\sqrt{10^2 + 37^2} = \\sqrt{1469}$，$GE = \\sqrt{8^2 + 6.2^2} = \\sqrt{102.44}$",
    { alignEquals: true },
  );
  assert.equal(distLines[0], "$E(0, -4.2)$");
  assert.match(distLines[1], /\\begin\{aligned\}/);
  assert.match(distLines[1], /GD &= \\sqrt\{10\^2 \+ 37\^2\} = \\sqrt\{1469\}/);
  assert.match(distLines[1], /GE &= \\sqrt\{8\^2 \+ 6\.2\^2\} = \\sqrt\{102\.44\}/);

  // 3b. Wide LHS + wide RHS drops out of aligned grouping instead of overflowing right-panel box width
  const wideQuadLines = formatCinemaFormulaLines(
    "$25(x - 8)^2 + (kx - 31)^2 = 25r^2,\\; \\Delta = 0 \\implies (k^2 + 25)r^2 = 64k^2 - 496k + 961 \\implies r^2 = \\frac{64k^2 - 496k + 961}{k^2 + 25}$",
    { alignEquals: true },
  );
  assert.equal(wideQuadLines.length, 3);
  assert.match(wideQuadLines[0], /25\(x - 8\)\^2 \+ \(kx - 31\)\^2 &= 25r\^2/);
  assert.equal(wideQuadLines[2], "$\\implies r^2 = \\frac{64k^2 - 496k + 961}{k^2 + 25}$");

  // 4. Every formula across all prototypes renders cleanly into KaTeX HTML with zero raw TeX or error leaks
  for (const proto of LAB_PROTOTYPES) {
    for (const frame of proto.frames) {
      if (!frame.formula) continue;
      for (const loc of ["zh-HK", "en"]) {
        for (const block of formatCinemaFormulaLines(frame.formula[loc], { alignEquals: true })) {
          const html = renderCinemaRichMathHtml(block, { protectChineseTerms: true });
          assert.equal(
            html.includes("katex-error"),
            false,
            `${proto.id}/${frame.id} (${loc}) failed KaTeX render: ${block}`,
          );
          assert.equal(
            html.includes("\\begin{"),
            false,
            `${proto.id}/${frame.id} (${loc}) leaked raw \\begin{}: ${block}`,
          );
          if (/\$/.test(block)) {
            assert.match(
              html,
              /class="katex"/,
              `${proto.id}/${frame.id} (${loc}) did not render KaTeX: ${block}`,
            );
          }
        }
      }
    }
  }
});

test("splitStemSegmentsByStatements splits I./II./III. stems into stacked items while ignoring vertex $I$", () => {
  const statementIds = [
    "dse-2020-p2-q19",
    "dse-2021-p2-q19",
    "dse-2023-p2-q18",
    "dse-2024-p2-q21",
  ];
  for (const id of statementIds) {
    const proto = LAB_PROTOTYPES.find((p) => p.id === id);
    assert.ok(proto, `missing ${id}`);
    for (const loc of ["zh-HK", "en"]) {
      const split = splitStemSegmentsByStatements(proto.stemSegments, loc);
      assert.equal(split.statements.length, 3, `${id} (${loc}) should split into 3 statements`);
      assert.deepEqual(
        split.statements.map((s) => s.label),
        ["I.", "II.", "III."],
      );
      for (const st of split.statements) {
        const txt = st.segments.map((s) => s.text[loc]).join("");
        assert.ok(txt.length > 0 && !/^(I|II|III)\./.test(txt), `${id} (${loc}) statement text clean: ${txt}`);
      }
    }
  }

  // Verify 2024 P2 Q21 preserves "$CD$ meets $EF$ at $I$." in introSegments
  const q21 = LAB_PROTOTYPES.find((p) => p.id === "dse-2024-p2-q21");
  const q21En = splitStemSegmentsByStatements(q21.stemSegments, "en");
  const introEn = q21En.introSegments.map((s) => s.text.en).join("");
  assert.match(introEn, /at \$I\$\. Which must be true\?$/);
  assert.equal(q21En.statements[0].segments[0].text.en, "$CI = FI$");

  // Verify 2023 P2 Q18 preserves givenId hover bindings on I/II/III segments
  const q18 = LAB_PROTOTYPES.find((p) => p.id === "dse-2023-p2-q18");
  const q18Zh = splitStemSegmentsByStatements(q18.stemSegments, "zh-HK");
  assert.equal(q18Zh.statements[0].segments[0].givenId, "g-ab");
  assert.equal(q18Zh.statements[1].segments[0].givenId, "g-cd");
  assert.equal(q18Zh.statements[2].segments[0].givenId, "g-abcd");

  // Non-statement stem returns empty statements
  const nonStmt = LAB_PROTOTYPES.find((p) => p.id === "dse-2026-p2-q38");
  assert.equal(splitStemSegmentsByStatements(nonStmt.stemSegments, "en").statements.length, 0);
});



