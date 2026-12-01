export type AskStepInput = {
  question: {
    id: string;
    stem: string;
    markingScheme?: { steps: Array<{ latex: string; markCode?: string }> } | null;
  };
  part?: {
    label?: string;
    stem?: string;
    markingScheme?: { steps: Array<{ latex: string; markCode?: string }> } | null;
  } | null;
  stepIndex: number;
  stepLatex: string;
};

export function buildAskStepPrompt(input: AskStepInput) {
  const partSteps = input.part?.markingScheme?.steps || [];
  const questionSteps = input.question.markingScheme?.steps || [];
  const steps = partSteps.length ? partSteps : questionSteps;
  const lines = steps.map(
    (step, index) => `第 ${index + 1} 步：${step.latex}${step.markCode ? `（${step.markCode}）` : ""}`,
  );
  const partBits = [input.part?.label, input.part?.stem].filter(Boolean).join(" ");
  return [
    `題號：${input.question.id}`,
    `題幹：${input.question.stem}`,
    partBits ? `子題：${partBits}` : "",
    "官方步驟：",
    ...lines,
    `我看不懂第 ${input.stepIndex} 步：[${input.stepLatex}] 是怎麼來的。請用香港 DSE 數學科（必修部分）的方法與幾何/代數定理，詳細解釋這一步的推導過程與背後原理。`,
  ]
    .filter((line) => line !== "")
    .join("\n");
}

/** Copy the follow-up prompt. POST /api/ask-step is reserved for a later in-place answer. */
export async function askAiAboutStep(input: AskStepInput) {
  const prompt = buildAskStepPrompt(input);
  let copied = false;
  try {
    await navigator.clipboard.writeText(prompt);
    copied = true;
  } catch {
    const area = document.createElement("textarea");
    area.value = prompt;
    document.body.appendChild(area);
    area.select();
    copied = document.execCommand("copy");
    area.remove();
  }
  let explanation: string | null = null;
  try {
    const response = await fetch("/api/ask-step", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        prompt,
        questionId: input.question.id,
        stepIndex: input.stepIndex,
        stepLatex: input.stepLatex,
      }),
    });
    if (response.ok) {
      const body = (await response.json()) as { explanation?: string };
      if (typeof body.explanation === "string" && body.explanation.trim()) explanation = body.explanation;
    }
  } catch {
    explanation = null;
  }
  return { prompt, copied, explanation };
}
