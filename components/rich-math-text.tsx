import { renderRichMathHtml, renderTexFieldHtml } from "@/lib/math/rich-math";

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
