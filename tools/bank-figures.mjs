import { applyOps, documentToSvg, emptyDiagram } from "../vendor/simple-diagram/index.mjs";
import { addBarChartBounds, normalizeBarChart } from "../vendor/simple-diagram/bar-chart.mjs";
import { addBoxWhiskerBounds, normalizeBoxWhisker } from "../vendor/simple-diagram/box-whisker.mjs";
import { addCoordPlotBounds } from "../vendor/simple-diagram/coord-plot.mjs";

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
  for (const label of doc.labels || []) {
    const point = (doc.points || []).find((item) => item.id === label.pointId);
    if (!point) continue;
    const x = point.x + (label.ox || 0);
    const y = point.y + (label.oy || 0);
    const width = String(label.text || "").length * 9;
    add(x - width / 2 - 6, y - 16);
    add(x + width / 2 + 6, y + 10);
  }
  for (const text of doc.texts || []) {
    const size = Number(text.size) || 16;
    const width = String(text.text || "").length * size * 0.72 + 28;
    const align = text.align || "center";
    const left = align === "left" ? 0 : align === "right" ? width : width / 2;
    add(Number(text.x) - left - 8, Number(text.y) - size - 8);
    add(Number(text.x) + (width - left) + 8, Number(text.y) + size);
  }
  for (const arc of doc.angleArcs || []) {
    const vertex = (doc.points || []).find((item) => item.id === arc.vertex);
    if (!vertex) continue;
    const reach = Math.max(28, Number(arc.size) || 18) + 18;
    add(vertex.x - reach, vertex.y - reach);
    add(vertex.x + reach, vertex.y + reach);
  }
  for (const label of doc.lengthLabels || []) {
    const segment = (doc.segments || []).find((item) => item.id === label.segmentId);
    if (!segment) continue;
    const a = (doc.points || []).find((item) => item.id === segment.a);
    const b = (doc.points || []).find((item) => item.id === segment.b);
    if (!a || !b) continue;
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy) || 1;
    const side = label.side === -1 ? -1 : 1;
    const x = midX + (-dy / length) * 24 * side;
    const y = midY + (dx / length) * 24 * side;
    const width = String(label.text || "").length * 8;
    add(x - width, y - 14);
    add(x + width, y + 14);
  }
  for (const plot of doc.coordPlots || []) {
    try {
      addCoordPlotBounds(plot, add);
    } catch {
      // skip a plot the bounds helper cannot read
    }
    const ux = plot.xUnitPx || plot.unitPx || 40;
    const uy = plot.yUnitPx || plot.unitPx || 40;
    add(plot.ox + plot.xmin * ux - 64, plot.oy - plot.ymax * uy - 64);
    add(plot.ox + plot.xmax * ux + 64, plot.oy - plot.ymin * uy + 48);
  }
  for (const chart of doc.barCharts || []) {
    try {
      addBarChartBounds(normalizeBarChart(chart), add);
    } catch {
      // skip a chart the bounds helper cannot read
    }
  }
  for (const plot of doc.boxWhiskers || []) {
    try {
      addBoxWhiskerBounds(normalizeBoxWhisker(plot), add);
    } catch {
      // skip a plot the bounds helper cannot read
    }
  }
  for (const circle of doc.circles || []) {
    const center = (doc.points || []).find((item) => item.id === circle.centerId);
    const through = (doc.points || []).find((item) => item.id === circle.throughId);
    if (!center || !through) continue;
    const radius = Math.hypot(through.x - center.x, through.y - center.y);
    add(center.x - radius, center.y - radius);
    add(center.x + radius, center.y + radius);
  }
  if (!Number.isFinite(minX)) return null;
  return { minX, minY, maxX, maxY };
}

function textExtent(svg) {
  const box = String(svg).match(/viewBox="([0-9.-]+) ([0-9.-]+) ([0-9.]+) ([0-9.]+)"/);
  let minX = Number(box[1]);
  let minY = Number(box[2]);
  let maxX = minX + Number(box[3]);
  let maxY = minY + Number(box[4]);
  for (const match of String(svg).matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attrs = match[1];
    const raw = match[2].replace(/<[^>]+>/g, "");
    const moved = attrs.match(/translate\(\s*([0-9.-]+)[\s,]+([0-9.-]+)\s*\)/);
    const x = Number(attrs.match(/\bx="([^"]+)"/)?.[1] ?? moved?.[1]);
    const y = Number(attrs.match(/\by="([^"]+)"/)?.[1] ?? moved?.[2]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    const size = Number(attrs.match(/font-size="([^"]+)"/)?.[1] || 16);
    const anchor = attrs.match(/text-anchor="([^"]+)"/)?.[1] || "start";
    const halo = Number(attrs.match(/stroke-width="([^"]+)"/)?.[1] || 0);
    const width = Math.max(size * 0.5, [...raw].length * size * 0.56);
    const rotated = /rotate\(/.test(attrs);
    const left = rotated ? x - width / 2 - size - halo : (anchor === "middle" ? x - width / 2 : anchor === "end" ? x - width : x) - halo;
    const right = rotated ? x + width / 2 + size + halo : left + width + halo * 2;
    const top = rotated ? y - width / 2 - halo : y - size * 0.72 - halo;
    const bottom = rotated ? y + width / 2 + halo : y + size * 0.35 + halo;
    minX = Math.min(minX, left);
    minY = Math.min(minY, top);
    maxX = Math.max(maxX, right);
    maxY = Math.max(maxY, bottom);
  }
  return { minX, minY, maxX, maxY };
}

function applyViewBox(svg, box) {
  const width = box.maxX - box.minX;
  const height = box.maxY - box.minY;
  const viewBox = `${box.minX.toFixed(2)} ${box.minY.toFixed(2)} ${width.toFixed(2)} ${height.toFixed(2)}`;
  return String(svg)
    .replace(/viewBox="[^"]+"/, `viewBox="${viewBox}"`)
    .replace(/\bwidth="[^"]+"/, `width="${Math.ceil(width)}"`)
    .replace(/\bheight="[^"]+"/, `height="${Math.ceil(height)}"`);
}

function fitSharedViewBox(questionSvg, locateSvg) {
  const boxes = [textExtent(questionSvg), textExtent(locateSvg)];
  const box = {
    minX: Math.min(...boxes.map((item) => item.minX)) - 6,
    minY: Math.min(...boxes.map((item) => item.minY)) - 6,
    maxX: Math.max(...boxes.map((item) => item.maxX)) + 6,
    maxY: Math.max(...boxes.map((item) => item.maxY)) + 6,
  };
  return {
    questionSvg: applyViewBox(questionSvg, box),
    locateSvg: applyViewBox(locateSvg, box),
    viewBox: `${box.minX.toFixed(2)} ${box.minY.toFixed(2)} ${(box.maxX - box.minX).toFixed(2)} ${(box.maxY - box.minY).toFixed(2)}`,
  };
}

function render(ops, solutionShow, crop, solutionMaxStep, solutionCurrentStep) {
  let doc = emptyDiagram();
  doc = applyOps(doc, ops);
  if (crop) doc.exportCrop = crop;
  const layers = { ...(doc.layers || {}), solutionShow: !!solutionShow };
  if (solutionMaxStep != null && solutionMaxStep !== "") layers.solutionMaxStep = solutionMaxStep;
  if (solutionCurrentStep != null && solutionCurrentStep !== "") layers.solutionCurrentStep = solutionCurrentStep;
  doc.layers = layers;
  return documentToSvg(doc, { scale: 1.4, pad: 40, autoScaleText: false, hidePoints: true });
}

/** Number solution strokes 1, 2, 3… and drop the legacy `given` role the v13.5.86 engine rejects. */
export function numberSolutionOps(question) {
  let step = 1;
  const source = question?.solveItSolution?.solutionOps || question?.solveIt?.locate?.solutionOps || [];
  return source.map((op) => {
    const next = { ...op };
    if (next.role === "given") {
      delete next.role;
      return next;
    }
    next.role = "solution";
    if (next.solutionStep == null || next.solutionStep === "") next.solutionStep = step;
    step += 1;
    return next;
  });
}

function renderOps(ops, solutionShow, solutionMaxStep, solutionCurrentStep) {
  const svg = render(ops, solutionShow, null, solutionMaxStep, solutionCurrentStep);
  return svg.replace(/^\uFEFF?\s*<\?xml[^>]*>\s*/i, "");
}

/** Solution strokes on this figure, plus strokes from child parts that have no figure of their own. */
function solutionOn(node) {
  const own = numberSolutionOps(node);
  const nested = [];
  for (const part of node?.parts || []) {
    if (part?.figure?.ops?.length) continue;
    nested.push(...solutionOn(part));
  }
  return [...own, ...nested];
}

/**
 * One SVG per printed figure. Each figure gets the solution strokes that belong
 * to it. `solutionMaxStep` hides later steps. `solutionCurrentStep` paints that step red
 * and every earlier solution mark blue.
 */
export function renderLiveFigures(question, { solutionShow = false, solutionMaxStep = null, solutionCurrentStep = null } = {}) {
  const figures = [];
  const visit = (node) => {
    const ops = node?.figure?.ops;
    if (Array.isArray(ops) && ops.length) {
      const embedded = ops.filter((op) => op && String(op.role || "").toLowerCase() === "solution");
      const template = ops.filter((op) => !(op && String(op.role || "").toLowerCase() === "solution"));
      const solutionOps = [...embedded, ...solutionOn(node)];
      const withSolution = solutionOps.length ? [...template, ...solutionOps] : ops;
      const svg = renderOps(
        withSolution,
        solutionShow && solutionOps.length > 0,
        solutionOps.length ? solutionMaxStep : null,
        solutionOps.length ? solutionCurrentStep : null,
      );
      figures.push({
        id: node.figure.id || node.id || `figure-${figures.length + 1}`,
        label: node.label || "",
        svg,
      });
    }
    for (const part of node?.parts || []) visit(part);
  };
  visit(question);
  return figures;
}

function roundCoord(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return null;
  return Math.round(number * 10) / 10;
}

const emptyFigureFacts = { points: [], circles: [], segments: [], coordPlots: [], texts: [], labels: [] };

/** Vertex ids, coordinates, plots, and captions baked into an insertTemplate figure. */
export function describeFigure(ops) {
  const base = (Array.isArray(ops) ? ops : []).filter((op) => op && op.role !== "solution");
  if (!base.length) return emptyFigureFacts;
  let doc;
  try {
    doc = applyOps(emptyDiagram(), base);
  } catch {
    return emptyFigureFacts;
  }
  const points = (doc.points || []).map((point) => {
    const label = (doc.labels || []).find((item) => item.pointId === point.id);
    return { id: point.id, x: roundCoord(point.x), y: roundCoord(point.y), label: label?.text || null };
  });
  const byId = new Map(points.map((point) => [point.id, point]));
  const circles = (doc.circles || []).map((circle) => {
    const center = byId.get(circle.centerId);
    const through = byId.get(circle.throughId);
    const radius = center && through ? Math.hypot(through.x - center.x, through.y - center.y) : null;
    return {
      id: circle.id,
      centerId: circle.centerId || null,
      throughId: circle.throughId || null,
      r: radius == null ? null : roundCoord(radius),
    };
  });
  const segments = (doc.segments || []).map((segment) => ({ id: segment.id, a: segment.a, b: segment.b }));
  const coordPlots = (doc.coordPlots || []).map((plot) => ({
    id: plot.id,
    ox: roundCoord(plot.ox),
    oy: roundCoord(plot.oy),
    unitPx: roundCoord(plot.unitPx),
    xUnitPx: roundCoord(plot.xUnitPx),
    yUnitPx: roundCoord(plot.yUnitPx),
    window: [roundCoord(plot.xmin), roundCoord(plot.xmax), roundCoord(plot.ymin), roundCoord(plot.ymax)],
    curves: (plot.curves || []).map((curve) => ({
      id: curve.id,
      type: curve.type,
      params: curve.params || null,
      domain: curve.domain || null,
    })),
  }));
  const texts = (doc.texts || []).map((item) => ({
    id: item.id,
    text: item.text || "",
    x: roundCoord(item.x),
    y: roundCoord(item.y),
  }));
  const labels = (doc.labels || []).map((item) => ({
    id: item.id,
    pointId: item.pointId,
    text: item.text || "",
    ox: roundCoord(item.ox),
    oy: roundCoord(item.oy),
  }));
  return { points, circles, segments, coordPlots, texts, labels };
}

export function viewBoxOf(svg) {
  const match = String(svg).match(/viewBox="([^"]+)"/);
  return match ? match[1] : "";
}

/** Two SVGs that share a viewBox. Returns null when there is nothing to draw. */
export function prerenderPair(question) {
  const figureOps = collectFigureOps(question);
  const solutionOps = numberSolutionOps(question);
  const originalHasSolution = figureOps.some((op) => op?.role === "solution");
  const auxiliary = figureOps.length === 0 && solutionOps.some((op) => ["addCoordPlot", "addPoint", "addCircle"].includes(op.op));
  if (!((figureOps.length && solutionOps.length) || originalHasSolution || auxiliary)) return null;
  const merged = [...figureOps, ...solutionOps];
  let probe = emptyDiagram();
  probe = applyOps(probe, merged);
  const crop = unionBox(probe);
  const fitted = fitSharedViewBox(render(merged, false, crop), render(merged, true, crop));
  return { questionSvg: fitted.questionSvg, locateSvg: fitted.locateSvg, viewBox: fitted.viewBox };
}
