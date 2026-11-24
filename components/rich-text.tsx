import { MathTex } from "@/components/math-text";
import type { Locale, RichBlock, RichRun } from "@/lib/catalogue/types";

function Runs({ runs, locale }: { runs: RichRun[]; locale: Locale }) {
  return runs.map((run, index) =>
    run.kind === "text" ? (
      <span key={index}>{run.text[locale]}</span>
    ) : (
      <MathTex key={index} tex={run.tex} />
    ),
  );
}

export function RichText({ blocks, locale }: { blocks: RichBlock[]; locale: Locale }) {
  return (
    <div className="space-y-3">
      {blocks.map((block, index) => {
        if (block.kind === "math") return <MathTex key={index} tex={block.tex} display />;
        if (block.kind === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5 leading-8">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Runs runs={item} locale={locale} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="leading-8">
            <Runs runs={block.runs} locale={locale} />
          </p>
        );
      })}
    </div>
  );
}
