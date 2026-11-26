import { RichMathText } from "@/components/rich-math-text";

/** Render a paper stem that mixes prose with $...$, $$...$$, and \(...\). */
export function PaperStem({ text, className }: { text: string; className?: string }) {
  const inline = className?.split(/\s+/).includes("inline");
  const blocks = text.split(/\n{2,}/);
  if (inline) {
    return (
      <span className={className}>
        <RichMathText text={text} />
      </span>
    );
  }
  return (
    <div className={className}>
      {blocks.map((block, index) => (
        <div key={index} className="leading-7">
          <RichMathText text={block} />
        </div>
      ))}
    </div>
  );
}

export function MarkTag({ marks, label }: { marks: number | null; label: string }) {
  if (marks == null) return null;
  return (
    <span className="shrink-0 text-sm text-muted-foreground">
      ({marks} {label})
    </span>
  );
}
