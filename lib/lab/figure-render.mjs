import { applyOps, documentToSvg, emptyDiagram } from "../../vendor/simple-diagram/index.mjs";

export const LAB_SVG_SCALE = 1.4;
export const LAB_SVG_PAD = 40;

const CROP_MARGIN = 12;

export function dedupeDiagramOps(ops) {
  const seenJson = new Set();
  const seenIds = new Set();
  const out = [];
  for (const op of ops || []) {
    if (!op || typeof op !== "object") continue;
    const jsonKey = JSON.stringify(op);
    if (seenJson.has(jsonKey)) continue;
    const opName = typeof op.op === "string" ? op.op : "";
    const id = typeof op.id === "string" ? op.id : null;
    if (
      id &&
      (opName === "addPoint" ||
        opName === "addSegment" ||
        opName === "addCircle" ||
        opName === "addText" ||
        opName === "addFill")
    ) {
      const idKey = `${opName}:${id}`;
      if (seenIds.has(idKey)) continue;
      seenIds.add(idKey);
    }
    if (opName === "addSegment" && typeof op.a === "string" && typeof op.b === "string") {
      const pairKey = `segPair:${[op.a, op.b].sort().join("\0")}`;
      if (seenIds.has(pairKey)) continue;
      seenIds.add(pairKey);
    }
    if (opName === "addLabel" && typeof op.pointId === "string") {
      const labKey = `addLabel:${op.pointId}`;
      if (seenIds.has(labKey)) continue;
      seenIds.add(labKey);
    }
    seenJson.add(jsonKey);
    out.push(op);
  }
  return out;
}

export function computeLabCrop(templateOps, allExtraOps = []) {
  const combined = dedupeDiagramOps([
    ...(Array.isArray(templateOps) ? templateOps : []),
    ...(Array.isArray(allExtraOps) ? allExtraOps : []),
  ]);
  let doc = emptyDiagram();
  doc = applyOps(doc, combined);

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

  const pts = new Map((doc.points || []).map((p) => [p.id, p]));
  for (const p of pts.values()) {
    add(p.x, p.y);
  }
  for (const cir of doc.circles || []) {
    const c = pts.get(cir.centerId);
    const t = pts.get(cir.throughId);
    if (!c || !t) continue;
    const r = Math.hypot(t.x - c.x, t.y - c.y);
    add(c.x - r, c.y - r);
    add(c.x + r, c.y + r);
  }
  for (const lab of doc.labels || []) {
    const p = pts.get(lab.pointId);
    if (!p) continue;
    const x = p.x + (lab.ox || 0);
    const y = p.y + (lab.oy || 0);
    const w = Math.max(12, String(lab.text || "").length * 9);
    add(x - w / 2 - 8, y - 16);
    add(x + w / 2 + 8, y + 10);
  }
  for (const tx of doc.texts || []) {
    if (!tx || typeof tx !== "object") continue;
    const x = Number(tx.x);
    const y = Number(tx.y);
    const size = Number(tx.size) || 16;
    const w = Math.max(size, String(tx.text || "").length * size * 0.65);
    add(x - w / 2 - 12, y - size - 4);
    add(x + w / 2 + 12, y + size);
  }
  for (const arc of doc.angleArcs || []) {
    const v = pts.get(arc.vertex);
    if (!v) continue;
    const reach = Math.max(28, Number(arc.size) || 18) + 18;
    add(v.x - reach, v.y - reach);
    add(v.x + reach, v.y + reach);
  }

  if (!Number.isFinite(minX)) {
    return { minX: 0, minY: 0, maxX: 400, maxY: 300 };
  }

  return {
    minX: minX - CROP_MARGIN,
    minY: minY - CROP_MARGIN,
    maxX: maxX + CROP_MARGIN,
    maxY: maxY + CROP_MARGIN,
  };
}

export function buildLabFigureModel(templateOps, activeExtraOps = [], fixedCrop = null) {
  const baseOps = Array.isArray(templateOps) ? templateOps : [];
  const extras = Array.isArray(activeExtraOps) ? activeExtraOps : [];
  const crop = fixedCrop || computeLabCrop(baseOps, extras);

  let doc = emptyDiagram();
  doc = applyOps(doc, dedupeDiagramOps([...baseOps, ...extras]));
  doc.exportCrop = crop;

  if (extras.length > 0) {
    const maxStep = Math.max(
      1,
      ...extras.map((op) => {
        const n = Number(op && op.solutionStep);
        return Number.isInteger(n) && n > 0 ? n : 1;
      }),
    );
    doc.layers = {
      ...(doc.layers || {}),
      solutionShow: true,
      solutionMaxStep: maxStep,
      solutionCurrentStep: maxStep,
    };
  } else {
    doc.layers = {
      ...(doc.layers || {}),
      solutionShow: false,
    };
  }

  const rawSvg = documentToSvg(doc, {
    scale: LAB_SVG_SCALE,
    pad: LAB_SVG_PAD,
    autoScaleText: false,
    hidePoints: true,
  });
  const svg = rawSvg.replace(/^\uFEFF?\s*<\?xml[^>]*>\s*/i, "");

  const padWorld = LAB_SVG_PAD / LAB_SVG_SCALE;
  const originX = crop.minX - padWorld;
  const originY = crop.minY - padWorld;
  const worldW = crop.maxX - crop.minX + 2 * padWorld;
  const worldH = crop.maxY - crop.minY + 2 * padWorld;
  const viewWidth = Math.max(40, worldW * LAB_SVG_SCALE);
  const viewHeight = Math.max(40, worldH * LAB_SVG_SCALE);

  const toSvg = (x, y) => ({
    x: (x - originX) * LAB_SVG_SCALE,
    y: (y - originY) * LAB_SVG_SCALE,
  });

  const pointsById = {};
  const worldPoints = new Map();
  for (const p of doc.points || []) {
    worldPoints.set(p.id, p);
    const s = toSvg(p.x, p.y);
    pointsById[p.id] = {
      id: p.id,
      x: s.x,
      y: s.y,
      worldX: p.x,
      worldY: p.y,
    };
  }

  const circles = [];
  for (const cir of doc.circles || []) {
    const c = worldPoints.get(cir.centerId);
    const t = worldPoints.get(cir.throughId);
    if (!c || !t) continue;
    const sc = toSvg(c.x, c.y);
    const r = Math.hypot(t.x - c.x, t.y - c.y) * LAB_SVG_SCALE;
    circles.push({
      id: cir.id,
      centerId: cir.centerId,
      cx: sc.x,
      cy: sc.y,
      r,
    });
  }

  const labelsByPointId = {};
  for (const lab of doc.labels || []) {
    const p = worldPoints.get(lab.pointId);
    if (!p || !lab.text) continue;
    const pos = toSvg(p.x + (lab.ox || 0), p.y + (lab.oy || 0));
    labelsByPointId[lab.pointId] = {
      pointId: lab.pointId,
      text: String(lab.text),
      x: pos.x,
      y: pos.y,
      fontSize: (Number(lab.size) || 16) * LAB_SVG_SCALE,
    };
  }

  const staticObstacleBoxes = [];
  const labelPositions = [];

  for (const lab of Object.values(labelsByPointId)) {
    const charUnits = [...lab.text].reduce(
      (acc, ch) => acc + (/[\u3400-\u9fff]/.test(ch) ? 0.95 : 0.65),
      0,
    );
    const w = Math.max(16, charUnits * lab.fontSize + 6);
    const h = Math.max(16, lab.fontSize * 1.1 + 4);
    staticObstacleBoxes.push({
      x: lab.x - w / 2,
      y: lab.y - h / 2,
      w,
      h,
      kind: "vertex",
      weight: 2.6,
      label: lab.text,
    });
    labelPositions.push({ x: lab.x, y: lab.y, text: lab.text });
  }

  // Extract all additional rendered <text> elements from Simple Diagram SVG
  // (covers doc.texts, doc.lengthLabels, doc.angleArcs labels, etc.)
  const textTagRe = /<text\b([^>]*)>([\s\S]*?)<\/text>/g;
  let tm;
  while ((tm = textTagRe.exec(svg)) !== null) {
    const attrs = tm[1] || "";
    const content = (tm[2] || "").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
    if (!content) continue;
    const xm = attrs.match(/\bx="([^"]+)"/);
    const ym = attrs.match(/\by="([^"]+)"/);
    if (!xm || !ym) continue;
    const x = Number(xm[1]);
    const y = Number(ym[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;

    // Skip duplicates already added via labelsByPointId
    const dupVertex = labelPositions.some(
      (lp) => lp.text === content && Math.hypot(lp.x - x, lp.y - y) < 8,
    );
    if (dupVertex) continue;

    const fsm = attrs.match(/\bfont-size="([^"]+)"/);
    const fs = fsm ? Number(fsm[1]) || 16 : 16;
    const anchorM = attrs.match(/\btext-anchor="([^"]+)"/);
    const anchor = anchorM ? anchorM[1] : "start";
    const baseM = attrs.match(/\bdominant-baseline="([^"]+)"/);
    const baseline = baseM ? baseM[1] : "alphabetic";

    const units = [...content].reduce(
      (acc, ch) => acc + (/[\u3400-\u9fff]/.test(ch) ? 0.95 : 0.62),
      0,
    );
    const w = Math.max(16, units * fs + 6);
    const h = Math.max(16, fs * 1.15 + 4);
    const boxX =
      anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
    const boxY =
      baseline === "middle" || baseline === "central"
        ? y - h / 2
        : baseline === "hanging"
          ? y
          : y - h * 0.8;

    staticObstacleBoxes.push({
      x: boxX,
      y: boxY,
      w,
      h,
      kind: "text",
      weight: 2.4,
      label: content,
    });
  }

  // Collect base right-angle square marks from Simple Diagram
  for (const ra of doc.rightAngles || []) {
    const v = worldPoints.get(ra.vertex);
    const p1 = worldPoints.get(ra.p1 || ra.arm1);
    const p2 = worldPoints.get(ra.p2 || ra.arm2);
    if (!v || !p1 || !p2) continue;
    const sv = toSvg(v.x, v.y);
    const sp1 = toSvg(p1.x, p1.y);
    const sp2 = toSvg(p2.x, p2.y);
    const size = (Number(ra.size) || Number(doc.rightAngleSize) || 12) * LAB_SVG_SCALE;
    const a1 = Math.atan2(sp1.y - sv.y, sp1.x - sv.x);
    const a2 = Math.atan2(sp2.y - sv.y, sp2.x - sv.x);
    const xs = [sv.x, sv.x + Math.cos(a1) * size, sv.x + Math.cos(a2) * size, sv.x + (Math.cos(a1) + Math.cos(a2)) * size];
    const ys = [sv.y, sv.y + Math.sin(a1) * size, sv.y + Math.sin(a2) * size, sv.y + (Math.sin(a1) + Math.sin(a2)) * size];
    const minBx = Math.min(...xs);
    const maxBx = Math.max(...xs);
    const minBy = Math.min(...ys);
    const maxBy = Math.max(...ys);
    staticObstacleBoxes.push({
      x: minBx,
      y: minBy,
      w: Math.max(12, maxBx - minBx),
      h: Math.max(12, maxBy - minBy),
      kind: "rightAngle",
      weight: 1.8,
    });
  }

  const figureTexts = (doc.texts || [])
    .map((tx) => (tx && typeof tx === "object" ? String(tx.text || "").trim() : ""))
    .filter(Boolean);

  return {
    svg,
    viewBox: `0 0 ${viewWidth.toFixed(2)} ${viewHeight.toFixed(2)}`,
    viewWidth,
    viewHeight,
    crop,
    pointsById,
    labelsByPointId,
    staticObstacleBoxes,
    figureTexts,
    circles,
  };
}

export function angleWedgeGeometry(v, p1, p2, radius = 28, labelOffset = 20, reflex = false) {
  const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
  const a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
  let delta = a2 - a1;
  while (delta <= -Math.PI) delta += Math.PI * 2;
  while (delta > Math.PI) delta -= Math.PI * 2;
  if (reflex && Math.abs(delta) < Math.PI) {
    delta = delta > 0 ? delta - Math.PI * 2 : delta + Math.PI * 2;
  }

  const large = Math.abs(delta) > Math.PI ? 1 : 0;
  const sweep = delta < 0 ? 0 : 1;

  const sx = v.x + Math.cos(a1) * radius;
  const sy = v.y + Math.sin(a1) * radius;
  const ex = v.x + Math.cos(a1 + delta) * radius;
  const ey = v.y + Math.sin(a1 + delta) * radius;

  const wedgePath = `M${v.x.toFixed(2)},${v.y.toFixed(2)} L${sx.toFixed(2)},${sy.toFixed(2)} A${radius.toFixed(2)},${radius.toFixed(2)} 0 ${large} ${sweep} ${ex.toFixed(2)},${ey.toFixed(2)} Z`;
  const arcPath = `M${sx.toFixed(2)},${sy.toFixed(2)} A${radius.toFixed(2)},${radius.toFixed(2)} 0 ${large} ${sweep} ${ex.toFixed(2)},${ey.toFixed(2)}`;

  const r2 = radius + 6;
  const sx2 = v.x + Math.cos(a1) * r2;
  const sy2 = v.y + Math.sin(a1) * r2;
  const ex2 = v.x + Math.cos(a1 + delta) * r2;
  const ey2 = v.y + Math.sin(a1 + delta) * r2;
  const doubleArcPath = `M${sx2.toFixed(2)},${sy2.toFixed(2)} A${r2.toFixed(2)},${r2.toFixed(2)} 0 ${large} ${sweep} ${ex2.toFixed(2)},${ey2.toFixed(2)}`;

  const midAngle = a1 + delta / 2;
  let labelR = radius + labelOffset;
  const absDeg = (Math.abs(delta) * 180) / Math.PI;
  if (absDeg > 0.5 && absDeg < 28) {
    const halfSin = Math.sin(Math.abs(delta) / 2);
    if (halfSin > 1e-4) {
      labelR = Math.max(labelR, 16 / halfSin);
    }
  }
  const labelX = v.x + Math.cos(midAngle) * labelR;
  const labelY = v.y + Math.sin(midAngle) * labelR;

  return {
    wedgePath,
    arcPath,
    doubleArcPath,
    labelX,
    labelY,
    startAngle: a1,
    delta,
  };
}

export function circleArcPath(center, from, to, major = false) {
  const radius = Math.hypot(from.x - center.x, from.y - center.y);
  const a0 = Math.atan2(from.y - center.y, from.x - center.x);
  const a1 = Math.atan2(to.y - center.y, to.x - center.x);
  let delta = a1 - a0;
  while (delta <= -Math.PI) delta += Math.PI * 2;
  while (delta > Math.PI) delta -= Math.PI * 2;
  if (major && Math.abs(delta) < Math.PI) {
    delta = delta > 0 ? delta - Math.PI * 2 : delta + Math.PI * 2;
  }

  const large = Math.abs(delta) > Math.PI ? 1 : 0;
  const sweep = delta < 0 ? 0 : 1;

  const p0x = center.x + radius * Math.cos(a0);
  const p0y = center.y + radius * Math.sin(a0);
  const p1x = center.x + radius * Math.cos(a0 + delta);
  const p1y = center.y + radius * Math.sin(a0 + delta);

  const path = `M${p0x.toFixed(2)},${p0y.toFixed(2)} A${radius.toFixed(2)},${radius.toFixed(2)} 0 ${large} ${sweep} ${p1x.toFixed(2)},${p1y.toFixed(2)}`;
  const midAngle = a0 + delta / 2;
  const midX = center.x + radius * Math.cos(midAngle);
  const midY = center.y + radius * Math.sin(midAngle);

  return { path, midX, midY, radius };
}

/**
 * Build closed SVG path & visual anchor for a circular sector or circular segment.
 * - `kind: "sector"` -> `M center L from A ... to Z`
 * - `kind: "segment"` -> `M from A ... to Z` (closed by chord to-from)
 * Handles minor/major arcs (`largeArcFlag`), `sweepFlag`, optional `via` point (for semicircles), and explicit `clockwise`.
 *
 * @param {{ x: number, y: number }} center
 * @param {{ x: number, y: number }} from
 * @param {{ x: number, y: number }} to
 * @param {{ kind?: "sector" | "segment", major?: boolean, via?: { x: number, y: number } | null, clockwise?: boolean }} [options]
 */
export function curvedRegionPath(center, from, to, options = {}) {
  const kind = options.kind === "segment" ? "segment" : "sector";
  const major = Boolean(options.major);
  const via = options.via || null;
  const clockwise = typeof options.clockwise === "boolean" ? options.clockwise : undefined;

  const radius = Math.hypot(from.x - center.x, from.y - center.y);
  const a0 = Math.atan2(from.y - center.y, from.x - center.x);
  const a1 = Math.atan2(to.y - center.y, to.x - center.x);

  const twoPi = Math.PI * 2;
  let delta = a1 - a0;
  while (delta <= -Math.PI) delta += twoPi;
  while (delta > Math.PI) delta -= twoPi;

  if (via) {
    const aVia = Math.atan2(via.y - center.y, via.x - center.x);
    let deltaPos = ((a1 - a0) % twoPi + twoPi) % twoPi;
    if (deltaPos < 1e-6) deltaPos = twoPi;
    const deltaNeg = deltaPos - twoPi;
    const tViaPos = ((aVia - a0) % twoPi + twoPi) % twoPi;
    delta = tViaPos <= deltaPos + 1e-4 ? deltaPos : deltaNeg;
  } else if (clockwise !== undefined) {
    let deltaPos = ((a1 - a0) % twoPi + twoPi) % twoPi;
    if (deltaPos < 1e-6) deltaPos = twoPi;
    delta = clockwise ? deltaPos : deltaPos - twoPi;
  } else if (major && Math.abs(delta) < Math.PI - 1e-6) {
    delta = delta > 0 ? delta - twoPi : delta + twoPi;
  }

  const largeArcFlag = Math.abs(delta) > Math.PI + 1e-6 ? 1 : 0;
  const sweepFlag = delta >= 0 ? 1 : 0;

  const p0x = center.x + radius * Math.cos(a0);
  const p0y = center.y + radius * Math.sin(a0);
  const p1x = center.x + radius * Math.cos(a0 + delta);
  const p1y = center.y + radius * Math.sin(a0 + delta);

  const arcSeg = `A${radius.toFixed(2)},${radius.toFixed(2)} 0 ${largeArcFlag} ${sweepFlag} ${p1x.toFixed(2)},${p1y.toFixed(2)}`;
  const arcPath = `M${p0x.toFixed(2)},${p0y.toFixed(2)} ${arcSeg}`;
  const path =
    kind === "segment"
      ? `M${p0x.toFixed(2)},${p0y.toFixed(2)} ${arcSeg} Z`
      : `M${center.x.toFixed(2)},${center.y.toFixed(2)} L${p0x.toFixed(2)},${p0y.toFixed(2)} ${arcSeg} Z`;

  const midAngle = a0 + delta / 2;
  const midX = center.x + radius * Math.cos(midAngle);
  const midY = center.y + radius * Math.sin(midAngle);
  const chordMidX = (p0x + p1x) / 2;
  const chordMidY = (p0y + p1y) / 2;
  const centerX =
    kind === "segment"
      ? chordMidX * 0.45 + midX * 0.55
      : center.x + radius * 0.56 * Math.cos(midAngle);
  const centerY =
    kind === "segment"
      ? chordMidY * 0.45 + midY * 0.55
      : center.y + radius * 0.56 * Math.sin(midAngle);

  return {
    kind,
    path,
    arcPath,
    centerX,
    centerY,
    midX,
    midY,
    radius,
    largeArcFlag,
    sweepFlag,
    delta,
  };
}

export function polygonCentroid(points) {
  if (!Array.isArray(points) || points.length === 0) return { x: 0, y: 0 };
  let sx = 0;
  let sy = 0;
  for (const p of points) {
    sx += p.x;
    sy += p.y;
  }
  return { x: sx / points.length, y: sy / points.length };
}

export function segmentMidpoint(a, b, offset = [0, 0]) {
  return {
    x: (a.x + b.x) / 2 + (offset[0] || 0),
    y: (a.y + b.y) / 2 + (offset[1] || 0),
  };
}

export function computeLabPoints(templateOps, allExtraOps = [], fixedCrop = null) {
  const baseOps = Array.isArray(templateOps) ? templateOps : [];
  const extras = Array.isArray(allExtraOps) ? allExtraOps : [];
  const crop = fixedCrop || computeLabCrop(baseOps, extras);

  let doc = emptyDiagram();
  doc = applyOps(doc, dedupeDiagramOps([...baseOps, ...extras]));

  const padWorld = LAB_SVG_PAD / LAB_SVG_SCALE;
  const originX = crop.minX - padWorld;
  const originY = crop.minY - padWorld;

  const pointsById = {};
  for (const p of doc.points || []) {
    pointsById[p.id] = {
      id: p.id,
      x: (p.x - originX) * LAB_SVG_SCALE,
      y: (p.y - originY) * LAB_SVG_SCALE,
      worldX: p.x,
      worldY: p.y,
    };
  }
  return pointsById;
}

export function rightAngleSquarePath(v, p1, p2, size = 14) {
  const a1 = Math.atan2(p1.y - v.y, p1.x - v.x);
  const a2 = Math.atan2(p2.y - v.y, p2.x - v.x);
  const u1x = Math.cos(a1);
  const u1y = Math.sin(a1);
  const u2x = Math.cos(a2);
  const u2y = Math.sin(a2);

  const c1x = v.x + u1x * size;
  const c1y = v.y + u1y * size;
  const c2x = v.x + u2x * size;
  const c2y = v.y + u2y * size;
  const cx = v.x + (u1x + u2x) * size;
  const cy = v.y + (u1y + u2y) * size;

  const squarePath = `M${c1x.toFixed(2)},${c1y.toFixed(2)} L${cx.toFixed(2)},${cy.toFixed(2)} L${c2x.toFixed(2)},${c2y.toFixed(2)}`;
  const wedgePath = `M${v.x.toFixed(2)},${v.y.toFixed(2)} L${c1x.toFixed(2)},${c1y.toFixed(2)} L${cx.toFixed(2)},${cy.toFixed(2)} L${c2x.toFixed(2)},${c2y.toFixed(2)} Z`;

  const bx = u1x + u2x;
  const by = u1y + u2y;
  const bLen = Math.hypot(bx, by) || 1;
  const labelX = cx + (bx / bLen) * 14;
  const labelY = cy + (by / bLen) * 14;

  return { squarePath, wedgePath, labelX, labelY };
}

export function equalTickPaths(a, b, count = 1, size = 8, t = 0.5) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const mx = a.x + dx * t;
  const my = a.y + dy * t;

  const offsets = count === 2 ? [-3.8, 3.8] : [0];
  return offsets.map((off) => {
    const px = mx + ux * off;
    const py = my + uy * off;
    const x1 = px + nx * size;
    const y1 = py + ny * size;
    const x2 = px - nx * size;
    const y2 = py - ny * size;
    return `M${x1.toFixed(2)},${y1.toFixed(2)} L${x2.toFixed(2)},${y2.toFixed(2)}`;
  });
}

export function parallelChevronPaths(a, b, count = 1, size = 8, t = 0.5) {
  // Canonical direction: always orient rightwards (dx > 0), or downwards when strictly vertical,
  // so parallel bases (e.g. AB and CD) never point in opposite directions.
  let p1 = a;
  let p2 = b;
  let pos = t;
  if (b.x - a.x < -1e-3 || (Math.abs(b.x - a.x) <= 1e-3 && b.y - a.y < -1e-3)) {
    p1 = b;
    p2 = a;
    pos = 1 - t;
  }
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const mx = p1.x + dx * pos;
  const my = p1.y + dy * pos;

  const offsets = count === 2 ? [-size * 0.55, size * 0.55] : [0];
  return offsets.map((off) => {
    const tipX = mx + ux * (off + size * 0.45);
    const tipY = my + uy * (off + size * 0.45);
    const backX = tipX - ux * size * 0.9;
    const backY = tipY - uy * size * 0.9;
    const w1x = backX + nx * size * 0.65;
    const w1y = backY + ny * size * 0.65;
    const w2x = backX - nx * size * 0.65;
    const w2y = backY - ny * size * 0.65;
    return `M${w1x.toFixed(2)},${w1y.toFixed(2)} L${tipX.toFixed(2)},${tipY.toFixed(2)} L${w2x.toFixed(2)},${w2y.toFixed(2)}`;
  });
}
