import assert from "node:assert/strict";
import test from "node:test";
import { buildAskStepPrompt } from "../lib/ai/ask-step.ts";
import { playableSteps } from "../lib/solution/play-steps.ts";

test("ask prompt names the step and the compulsory-part method", () => {
  const prompt = buildAskStepPrompt({
    question: { id: "dse-2026-p1-q17", stem: "圖中 ABCD 是底。", markingScheme: { steps: [] } },
    part: {
      label: "(a)(i)",
      stem: "求 AC。",
      markingScheme: {
        steps: [
          { latex: "AC^2=70^2+100^2-2(70)(100)\\cos 55^\\circ", markCode: "1M" },
          { latex: "AC\\approx 82.9", markCode: "1A" },
        ],
      },
    },
    stepIndex: 1,
    stepLatex: "AC^2=70^2+100^2-2(70)(100)\\cos 55^\\circ",
  });
  assert.match(prompt, /題號：dse-2026-p1-q17/);
  assert.match(prompt, /題幹：圖中 ABCD 是底。/);
  assert.match(prompt, /子題：\(a\)\(i\) 求 AC。/);
  assert.match(prompt, /第 1 步：AC\^2=70\^2\+100\^2-2\(70\)\(100\)\\cos 55\^\\circ（1M）/);
  assert.match(prompt, /第 2 步：AC\\approx 82\.9（1A）/);
  assert.match(
    prompt,
    /我看不懂第 1 步：\[AC\^2=70\^2\+100\^2-2\(70\)\(100\)\\cos 55\^\\circ\] 是怎麼來的。請用香港 DSE 數學科（必修部分）的方法與幾何\/代數定理，詳細解釋這一步的推導過程與背後原理。/,
  );
});

test("an old locate block becomes step 1 and later steps keep their figure numbers", () => {
  const steps = playableSteps(
    {
      locate: [{ see: "看到直角。", do: "先標 90°。" }],
      steps: [
        { step: 1, title: "餘弦定理", explanation: "列式。", latex: "c^2=a^2+b^2", reason: "餘弦定理 / Cosine Formula", markCode: "1M" },
      ],
    },
    [],
    "zh-HK",
  );
  assert.equal(steps[0].title, "標記已知條件與題眼");
  assert.equal(steps[0].figureStep, 0);
  assert.equal(steps[1].step, 2);
  assert.equal(steps[1].figureStep, 1);
});
