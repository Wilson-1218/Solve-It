import katex from "katex";

export function MathTex({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: display,
    strict: "ignore",
    trust: false,
    output: "html",
  });
  if (display) {
    return <span className="katex-block block overflow-x-auto py-1" dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return (
    <span
      className="mx-0.5 inline-block align-middle"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
