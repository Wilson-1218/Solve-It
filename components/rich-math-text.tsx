import { isMixedStep, renderRichMathHtml, renderStepProseHtml, renderTexFieldHtml, stepLines } from "@/lib/math/rich-math";

export function RichMathText({
  text = "",
  tex,
  className,
}: {
  text?: string;
  tex?: string;
  className?: string;
}) {
  const source = tex != null ? tex : text;
  const html = tex != null && !isMixedStep(source) && !/(?<!\\)\$/.test(source)
    ? renderTexFieldHtml(source)
    : isMixedStep(source) || tex != null
      ? renderStepProseHtml(source)
      : renderRichMathHtml(source);
  if (!html) return null;
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function StepProse({ tex }: { tex: string | string[] }) {
  const lines = stepLines(tex);
  if (!lines.length) return null;
  if (lines.length === 1) {
    const html = renderStepProseHtml(lines[0]);
    if (!html) return null;
    return <span className="step-prose" dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return (
    <span className="step-prose block space-y-1">
      {lines.map((line, index) => (
        <span key={index} className="block" dangerouslySetInnerHTML={{ __html: renderStepProseHtml(line) }} />
      ))}
    </span>
  );
}
