import assert from "node:assert/strict";
import test from "node:test";
import {
  addQaIssue,
  formatQaBatchPrompt,
  getOffsetsForQuestion,
  QA_ISSUE_TAGS,
  removeQaEntry,
  upsertQaOffset,
} from "../lib/lab/qa-store.ts";

test("upsertQaOffset deduplicates repeated drags of the same element and drops zero offsets", () => {
  let entries = [];
  entries = upsertQaOffset(entries, {
    questionId: "dse-2026-p2-q38",
    questionCode: "2026 P2 Q38",
    topicTag: "cp-11",
    tabLabel: "③ 順向計算",
    stepLabel: "Step 3",
    elementKey: "persist:fwd-1:ang:0",
    elementDesc: "已算數值標籤 `62°` (頂點 `C`)",
    labelText: "62°",
    x0: 120,
    y0: 200,
    x1: 125,
    y1: 194,
    dx: 5,
    dy: -6,
  });
  assert.equal(entries.length, 1);

  // Dragging same element again updates in-place instead of appending a duplicate
  entries = upsertQaOffset(entries, {
    questionId: "dse-2026-p2-q38",
    questionCode: "2026 P2 Q38",
    topicTag: "cp-11",
    tabLabel: "③ 順向計算",
    stepLabel: "Step 3",
    elementKey: "persist:fwd-1:ang:0",
    elementDesc: "已算數值標籤 `62°` (頂點 `C`)",
    labelText: "62°",
    x0: 120,
    y0: 200,
    x1: 128,
    y1: 186,
    dx: 8,
    dy: -14,
  });
  assert.equal(entries.length, 1);
  assert.deepEqual(getOffsetsForQuestion(entries, "dse-2026-p2-q38")["persist:fwd-1:ang:0"], {
    dx: 8,
    dy: -14,
  });

  // Zero offset cleans up the entry
  entries = upsertQaOffset(entries, {
    questionId: "dse-2026-p2-q38",
    questionCode: "2026 P2 Q38",
    topicTag: "cp-11",
    tabLabel: "③ 順向計算",
    stepLabel: "Step 3",
    elementKey: "persist:fwd-1:ang:0",
    elementDesc: "已算數值標籤 `62°` (頂點 `C`)",
    labelText: "62°",
    x0: 120,
    y0: 200,
    x1: 120,
    y1: 200,
    dx: 0,
    dy: 0,
  });
  assert.equal(entries.length, 0);
});

test("formatQaBatchPrompt groups entries by question and matches the required Markdown specification", () => {
  let entries = [];
  entries = upsertQaOffset(entries, {
    questionId: "dse-2026-p2-q38",
    questionCode: "2026 P2 Q38",
    topicTag: "cp-11",
    tabLabel: "③ 順向計算",
    stepLabel: "Step 3",
    elementKey: "persist:fwd-1:ang:0",
    elementDesc: "已算數值標籤 `62°` (角 `∠TCE` / 頂點 `C`)",
    labelText: "62°",
    x0: 100,
    y0: 200,
    x1: 108,
    y1: 186,
    dx: 8,
    dy: -14,
  });
  entries = addQaIssue(entries, {
    questionId: "dse-2026-p2-q38",
    questionCode: "2026 P2 Q38",
    topicTag: "cp-11",
    tabLabel: "② 從所求倒推",
    stepLabel: "倒推第 1 層",
    tags: [QA_ISSUE_TAGS[2], QA_ISSUE_TAGS[3]],
    originalContent: "同弓形內的圓周角 | ∠ADE = ∠ACB",
    note: "請補註輔助弦 BC 來源",
  });

  const md = formatQaBatchPrompt(entries, ["dse-2026-p2-q38"]);
  assert.ok(md.includes("# QA 批次修正清單（共 1 題 / 2 項修正）"));
  assert.ok(md.includes("## 1. 2026 P2 Q38 (cp-11)"));
  assert.ok(md.includes("**[座標微調]** (Tab: ③ 順向計算 | Step 3)"));
  assert.ok(md.includes("dx: +8, dy: -14"));
  assert.ok(md.includes("**[問題批註]** (Tab: ② 從所求倒推 | 倒推第 1 層)"));
  assert.ok(md.includes("`[定理名稱有誤]` `[倒推因果/順序不順]`"));
  assert.ok(md.includes("請補註輔助弦 BC 來源"));

  const afterRemove = removeQaEntry(entries, entries[0].id);
  assert.equal(afterRemove.length, 1);
});
