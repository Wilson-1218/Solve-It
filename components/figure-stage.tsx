"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { renderLiveFigures } from "@/tools/bank-figures.mjs";

function clampScale(value: number) {
  return Math.min(4, Math.max(0.5, value));
}

export function FigureStage({ ops }: { ops: unknown[] }) {
  const svg = useMemo(() => {
    const question = {
      figure: { id: "live", ops },
      parts: [],
    };
    return (
      renderLiveFigures(question, {
        solutionShow: false,
      })[0]?.svg || ""
    );
  }, [ops]);

  if (!svg) return null;

  return (
    <figure className="question-figure my-3 min-w-0">
      <ZoomViewport svg={svg} />
    </figure>
  );
}

function ZoomViewport({ svg }: { svg: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  useEffect(() => {
    viewRef.current = view;
  }, [view]);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{
    dist: number;
    scale: number;
    x: number;
    y: number;
    mx: number;
    my: number;
  } | null>(null);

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
