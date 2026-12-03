"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { describeFigure, renderLiveFigures } from "@/tools/bank-figures.mjs";
import { solutionOpsForPart } from "@/lib/figure/part-ops.mjs";
import { cn } from "@/lib/utils";

export function FigureStage({
  ops,
  solutionOps = [],
  pinnedOps = [],
  activePartId = "",
  showWork,
  maxStep,
  revealAll = false,
  onShowWork,
  onMaxStep,
  copyPayload,
}: {
  ops: unknown[];
  solutionOps?: unknown[];
  pinnedOps?: unknown[];
  /** When set, only this part's bubbled solutionOps are drawn on a shared figure. */
  activePartId?: string;
  showWork: boolean;
  maxStep: number;
  /** Draw every solution op. Used by「在圖上動手」and「直接看完整詳解」outside step mode. */
  revealAll?: boolean;
  onShowWork: (value: boolean) => void;
  onMaxStep: (step: number) => void;
  copyPayload?: unknown;
}) {
  const facts = useMemo(() => describeFigure(ops), [ops]);
  const svg = useMemo(() => {
    const visible = solutionOpsForPart(solutionOps, activePartId);
    const extras = (showWork && (revealAll || maxStep >= 1) ? [...visible, ...pinnedOps] : []).map((op) => ({
      ...(op as object),
      role: "solution" as const,
    }));
    const limit = revealAll ? Number.POSITIVE_INFINITY : maxStep;
    const question = {
      figure: { id: "live", ops: [...ops, ...extras] },
      parts: [],
    };
    return renderLiveFigures(question, {
      solutionShow: extras.length > 0,
      solutionMaxStep: extras.length > 0 ? limit : null,
      solutionCurrentStep: extras.length > 0 ? limit : null,
    })[0]?.svg || "";
  }, [ops, solutionOps, pinnedOps, activePartId, showWork, maxStep, revealAll]);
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
        {showWork && !revealAll ? <span className="self-center text-xs text-neutral-600">🔴 本步新增 · 🔵 前步已標</span> : null}
      </div>
      <ZoomViewport svg={svg} />
      <FigureFacts facts={facts} copyPayload={copyPayload} />
    </figure>
  );
}

function clampScale(value: number) {
  return Math.min(4, Math.max(0.5, value));
}

function ZoomViewport({ svg }: { svg: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  viewRef.current = view;
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number; x: number; y: number; mx: number; my: number } | null>(null);

  useEffect(() => {
    const node = viewport.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = node.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      setView((current) => {
        const next = clampScale(current.scale * (event.deltaY < 0 ? 1.12 : 1 / 1.12));
        const ratio = next / current.scale;
        return { scale: next, x: px - ratio * (px - current.x), y: py - ratio * (py - current.y) };
      });
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, []);

  function zoomBy(factor: number) {
    const rect = viewport.current?.getBoundingClientRect();
    const px = rect ? rect.width / 2 : 0;
    const py = rect ? rect.height / 2 : 0;
    setView((current) => {
      const next = clampScale(current.scale * factor);
      const ratio = next / current.scale;
      return { scale: next, x: px - ratio * (px - current.x), y: py - ratio * (py - current.y) };
    });
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const rect = event.currentTarget.getBoundingClientRect();
      pinch.current = {
        dist: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        scale: viewRef.current.scale,
        x: viewRef.current.x,
        y: viewRef.current.y,
        mx: (a.x + b.x) / 2 - rect.left,
        my: (a.y + b.y) / 2 - rect.top,
      };
    }
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const prev = pointers.current.get(event.pointerId);
    if (!prev) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size >= 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const rect = event.currentTarget.getBoundingClientRect();
      const mx = (a.x + b.x) / 2 - rect.left;
      const my = (a.y + b.y) / 2 - rect.top;
      const next = clampScale(pinch.current.scale * (dist / pinch.current.dist));
      const ratio = next / pinch.current.scale;
      setView({
        scale: next,
        x: mx - ratio * (pinch.current.mx - pinch.current.x),
        y: my - ratio * (pinch.current.my - pinch.current.y),
      });
      return;
    }
    setView((current) => ({
      ...current,
      x: current.x + event.clientX - prev.x,
      y: current.y + event.clientY - prev.y,
    }));
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
  }

  return (
    <div className="relative">
      <div className="absolute top-1 right-1 z-10 flex gap-1">
        <button type="button" className="border bg-white px-2 py-0.5 text-sm" onClick={() => zoomBy(1.2)} aria-label="+">
          +
        </button>
        <button type="button" className="border bg-white px-2 py-0.5 text-sm" onClick={() => zoomBy(1 / 1.2)} aria-label="-">
          −
        </button>
        <button type="button" className="border bg-white px-2 py-0.5 text-xs" onClick={() => setView({ scale: 1, x: 0, y: 0 })}>
          重置 100%
        </button>
      </div>
      <div
        ref={viewport}
        className="cursor-grab touch-none overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`, transformOrigin: "0 0" }}>
          <div dangerouslySetInnerHTML={{ __html: svg }} />
        </div>
      </div>
    </div>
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
