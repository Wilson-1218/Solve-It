import { MathTex } from "@/components/math-text";

/** Render a paper stem that mixes prose with $...$ and $$...$$. */
export function PaperStem({ text, className }: { text: string; className?: string }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <div className={className}>
      {blocks.map((block, index) => (
        <p key={index} className="leading-7">
          <InlineMath text={block} />
        </p>
      ))}
    </div>
  );
}

function InlineMath({ text }: { text: string }) {
  const pieces = text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+\$)/g);
  return (
    <>
      {pieces.map((piece, index) => {
        if (piece.startsWith("$$") && piece.endsWith("$$")) {
          return <MathTex key={index} tex={piece.slice(2, -2).trim()} display />;
        }
        if (piece.startsWith("$") && piece.endsWith("$")) {
          return <MathTex key={index} tex={piece.slice(1, -1).trim()} />;
        }
        return <span key={index}>{piece}</span>;
      })}
    </>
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
