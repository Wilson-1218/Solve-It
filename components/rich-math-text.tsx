import { renderRichMathHtml, renderStepProseHtml, renderTexFieldHtml } from "@/lib/math/rich-math";

export function RichMathText({
  text = "",
  tex,
  className,
}: {
  text?: string;
  tex?: string;
  className?: string;
}) {
  const html = tex != null ? renderTexFieldHtml(tex) : renderRichMathHtml(text);
  if (!html) return null;
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function StepProse({ tex }: { tex: string }) {
  const html = renderStepProseHtml(tex);
  if (!html) return null;
  return <span className="step-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
