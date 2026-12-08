import assert from "node:assert/strict";
import test from "node:test";
import { formatLockNotice, normalizeChoiceText } from "../lib/lab/cinema-shell-utils.ts";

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
