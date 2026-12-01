"use client";

import { useMemo, useState } from "react";
import { describeFigure, renderLiveFigures } from "@/tools/bank-figures.mjs";
import { cn } from "@/lib/utils";

export function FigureStage({
  ops,
  solutionOps = [],
  pinnedOps = [],
  showWork,
  maxStep,
  onShowWork,
  onMaxStep,
  copyPayload,
}: {
  ops: unknown[];
  solutionOps?: unknown[];
  pinnedOps?: unknown[];
  showWork: boolean;
  maxStep: number;
  onShowWork: (value: boolean) => void;
  onMaxStep: (step: number) => void;
  copyPayload?: unknown;
}) {
  const facts = useMemo(() => describeFigure(ops), [ops]);
  const svg = useMemo(() => {
    const pinned = pinnedOps.map((op) => ({ ...(op as object), role: "solution", solutionStep: 1 }));
    const question = {
      figure: { id: "live", ops },
      parts: [],
      solveItSolution: { solutionOps: [...(showWork ? solutionOps : []), ...pinned] },
    };
    const draw = showWork || pinned.length > 0;
    return renderLiveFigures(question, {
      solutionShow: draw,
      solutionMaxStep: showWork ? Math.max(maxStep, pinned.length ? 1 : 0) : pinned.length ? 1 : null,
    })[0]?.svg || "";
  }, [ops, solutionOps, pinnedOps, showWork, maxStep]);
  if (!svg) return null;

  return (
    <figure className="question-figure my-3 min-w-0">
      <div className="mb-2 flex flex-wrap gap-2">
        <button type="button" className={cn("border px-2 py-1 text-sm", !showWork && "bg-[#111827] text-white")} onClick={() => onShowWork(false)}>
          ⚫ 原題圖
        </button>
        <button
          type="button"
          className={cn("border border-[#fecaca] px-2 py-1 text-sm", showWork && "bg-[#dc2626] text-white")}
          onClick={() => {
            onShowWork(true);
            onMaxStep(Math.max(maxStep, 1));
          }}
        >
          🔴 在圖上動手
        </button>
      </div>
      <div dangerouslySetInnerHTML={{ __html: svg }} />
      <FigureFacts facts={facts} copyPayload={copyPayload} />
    </figure>
  );
}

function FigureFacts({
  facts,
  copyPayload,
}: {
  facts: ReturnType<typeof describeFigure>;
  copyPayload?: unknown;
}) {
  const [copied, setCopied] = useState(false);
  const empty =
    facts.points.length +
      facts.circles.length +
      facts.segments.length +
      facts.coordPlots.length +
      facts.texts.length +
      facts.labels.length ===
    0;

  async function copyAll() {
    const text = JSON.stringify({ question: copyPayload ?? null, vertices: facts }, null, 2);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  }

  return (
    <details className="mt-2 border border-[#e5e7eb] bg-white p-2 text-sm">
      <summary className="cursor-pointer">🤖 AI 圖形頂點與題目資訊</summary>
      {empty ? <p className="mt-2 text-muted-foreground">這個模板沒有具名的點、圓或線段。</p> : null}
      {facts.points.length ? (
        <section className="mt-2">
          <h3 className="font-medium">Points</h3>
          <ul className="mt-1 space-y-1 font-mono text-xs">
            {facts.points.map((point) => (
              <li key={point.id}>
                {point.id}
                {point.label ? ` (${point.label})` : ""} · ({point.x}, {point.y})
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {facts.circles.length ? (
        <section className="mt-2">
          <h3 className="font-medium">Circles</h3>
          <ul className="mt-1 space-y-1 font-mono text-xs">
            {facts.circles.map((circle) => (
              <li key={circle.id}>
                {circle.id} · center {circle.centerId || "—"}
                {circle.throughId ? ` through ${circle.throughId}` : ""}
                {circle.r != null ? ` · r ${circle.r}` : ""}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {facts.segments.length ? (
        <section className="mt-2">
          <h3 className="font-medium">Segments</h3>
          <ul className="mt-1 space-y-1 font-mono text-xs">
            {facts.segments.map((segment) => (
              <li key={segment.id}>
                {segment.id} · {segment.a}–{segment.b}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {facts.coordPlots.length ? (
        <section className="mt-2">
          <h3 className="font-medium">coordPlots</h3>
          <ul className="mt-1 space-y-2 font-mono text-xs">
            {facts.coordPlots.map((plot) => (
              <li key={plot.id}>
                <p>
                  {plot.id} · ox {plot.ox} · oy {plot.oy}
                  {plot.unitPx != null ? ` · unitPx ${plot.unitPx}` : ""}
                  {plot.xUnitPx != null ? ` · xUnitPx ${plot.xUnitPx}` : ""}
                  {plot.yUnitPx != null ? ` · yUnitPx ${plot.yUnitPx}` : ""}
                </p>
                <p>window [{plot.window.join(", ")}]</p>
                <ul className="mt-1 space-y-1">
                  {plot.curves.map((curve) => (
                    <li key={curve.id}>
                      curve {curve.id} · {curve.type} · {JSON.stringify(curve.params)}
                      {curve.domain ? ` · domain ${JSON.stringify(curve.domain)}` : ""}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {facts.labels.length ? (
        <section className="mt-2">
          <h3 className="font-medium">Labels</h3>
          <ul className="mt-1 space-y-1 font-mono text-xs">
            {facts.labels.map((label) => (
              <li key={label.id}>
                {label.id} · {label.pointId} · {label.text} · offset ({label.ox}, {label.oy})
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {facts.texts.length ? (
        <section className="mt-2">
          <h3 className="font-medium">Texts</h3>
          <ul className="mt-1 space-y-1 font-mono text-xs">
            {facts.texts.map((item) => (
              <li key={item.id}>
                {item.id} · {item.text} · ({item.x}, {item.y})
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <button type="button" className="mt-3 border px-2 py-1" onClick={copyAll}>
        {copied ? "已複製" : "複製題目 JSON 與頂點座標"}
      </button>
    </details>
  );
}
