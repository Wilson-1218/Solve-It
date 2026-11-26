import { applyOps, documentToSvg, emptyDiagram } from "../vendor/simple-diagram/index.mjs";

export function collectFigureOps(question) {
  const ops = [];
  const take = (node) => {
    if (node?.figure?.ops) ops.push(...node.figure.ops);
    for (const part of node?.parts || []) take(part);
  };
  take(question);
  return ops;
}

export function hasAuthoredLocate(question) {
  const locate = question?.solveIt?.locate;
  const calc = question?.solveIt?.calculate;
  return Boolean(locate?.prompt && locate?.hint && Array.isArray(locate?.solutionOps) && calc);
}

function unionBox(doc) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const add = (x, y) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  };
  for (const point of doc.points || []) add(point.x, point.y);
  for (const plot of doc.coordPlots || []) {
    const ux = plot.xUnitPx || plot.unitPx || 40;
    const uy = plot.yUnitPx || plot.unitPx || 40;
    add(plot.ox + plot.xmin * ux, plot.oy - plot.ymin * uy);
    add(plot.ox + plot.xmax * ux, plot.oy - plot.ymax * uy);
  }
  if (!Number.isFinite(minX)) return null;
  return { minX, minY, maxX, maxY };
}

function render(ops, solutionShow, crop) {
  let doc = emptyDiagram();
  doc = applyOps(doc, ops);
  if (crop) doc.exportCrop = crop;
  doc.layers = { ...(doc.layers || {}), solutionShow };
  return documentToSvg(doc, { scale: 1.4, pad: 28 });
}

export function viewBoxOf(svg) {
  const match = String(svg).match(/viewBox="([^"]+)"/);
  return match ? match[1] : "";
}

/** Two SVGs that share a viewBox. Returns null when there is nothing to draw. */
export function prerenderPair(question) {
  const figureOps = collectFigureOps(question);
  const solutionOps = (question.solveIt?.locate?.solutionOps || []).map((op) => ({
    ...op,
    role: op.role === "given" ? undefined : "solution",
  }));
  const originalHasSolution = figureOps.some((op) => op?.role === "solution");
  const auxiliary = figureOps.length === 0 && solutionOps.some((op) => ["addCoordPlot", "addPoint", "addCircle"].includes(op.op));
  if (!((figureOps.length && solutionOps.length) || originalHasSolution || auxiliary)) return null;
  const merged = [...figureOps, ...solutionOps];
  let probe = emptyDiagram();
  probe = applyOps(probe, merged);
  const crop = unionBox(probe);
  const questionSvg = render(merged, false, crop);
  const locateSvg = render(merged, true, crop);
  return { questionSvg, locateSvg, viewBox: viewBoxOf(locateSvg) };
}
