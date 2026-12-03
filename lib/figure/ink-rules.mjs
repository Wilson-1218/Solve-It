/** Visual clearance for solution ink. Distances match renderLiveFigures at scale 1.4. */

import { applyOps, emptyDiagram } from "../../vendor/simple-diagram/ops.mjs";
import { documentToSvg } from "../../vendor/simple-diagram/export-svg.mjs";
import { arcDraw } from "../../vendor/simple-diagram/angle-arc.mjs";

const SCALE = 1.4;
const SEG_PX = 13;
const GAP_PX = 18;
const ANGLE_WORLD = 48;

function pointMap(doc) {
  return new Map((doc.points || []).map((point) => [point.id, point]));
}

function distToSegment(px, py, a, b) {
  const abx = b.x - a.x;
  const aby = b.y - a.y;
  const len2 = abx * abx + aby * aby;
  if (len2 < 1e-8) return Math.hypot(px - a.x, py - a.y);
  let t = ((px - a.x) * abx + (py - a.y) * aby) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (a.x + abx * t), py - (a.y + aby * t));
}

function norm(angle) {
  const turn = Math.PI * 2;
  let value = angle % turn;
  if (value < 0) value += turn;
  return value;
}

function arcInterval(arc, pts) {
  const vertex = pts.get(arc.vertex);
  const arm1 = pts.get(arc.arm1);
  const arm2 = pts.get(arc.arm2);
  if (!vertex || !arm1 || !arm2) return null;
  const drawn = arcDraw({ ...arc, text: "" }, vertex, arm1, arm2);
  const span = Math.abs(drawn.delta);
  const start = norm(drawn.delta >= 0 ? drawn.a0 : drawn.a0 + drawn.delta);
  return { start, span };
}

function overlapLength(left, right) {
  const turn = Math.PI * 2;
  const begin = norm(right.start - left.start);
  const end = begin + right.span;
  const pieces = end <= turn + 1e-9 ? [[begin, end]] : [[begin, turn], [0, end - turn]];
  let length = 0;
  for (const [lo, hi] of pieces) {
    const from = Math.max(0, lo);
    const to = Math.min(left.span, hi);
    if (to > from) length += to - from;
  }
  return length;
}

function solutionTexts(svg) {
  const texts = [];
  const seen = new Set();
  for (const match of svg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attrs = match[1];
    const fill = (attrs.match(/\bfill="([^"]+)"/) || [])[1] || "";
    if (fill !== "#dc2626" && fill !== "#2563eb") continue;
    const x = Number((attrs.match(/\bx="([^"]+)"/) || [])[1]);
    const y = Number((attrs.match(/\by="([^"]+)"/) || [])[1]);
    const body = match[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (!Number.isFinite(x) || !Number.isFinite(y) || !body) continue;
    const key = `${x.toFixed(1)}|${y.toFixed(1)}|${body}`;
    if (seen.has(key)) continue;
    seen.add(key);
    texts.push({ x, y, body });
  }
  return texts;
}

function lineKey(tag) {
  const xs = [...tag.matchAll(/(?:x1|x2)="([^"]+)"/g)].map((item) => Number(item[1]));
  const ys = [...tag.matchAll(/(?:y1|y2)="([^"]+)"/g)].map((item) => Number(item[1]));
  if (xs.length < 2 || ys.length < 2) return "";
  return [0, 1]
    .map((index) => `${xs[index].toFixed(1)},${ys[index].toFixed(1)}`)
    .sort()
    .join("|");
}

function isHatch(segment) {
  const style = String(segment.style || segment.pattern || segment.strokeStyle || "");
  return /hatch/i.test(style);
}

/**
 * @param {object[]} templateOps
 * @param {object[]} solutionOps
 * @returns {string[]}
 */
export function auditSolution(templateOps, solutionOps) {
  const violations = [];
  const base = applyOps(emptyDiagram(), templateOps);
  const full = applyOps(emptyDiagram(), [...templateOps, ...solutionOps]);
  const pts = pointMap(full);
  const maxStep = solutionOps.reduce((max, op) => Math.max(max, Number(op.solutionStep) || 0), 0);

  for (const op of solutionOps) {
    if (op.role !== "solution") violations.push(`${op.op} 缺少 role solution`);
    if (!Number.isInteger(op.solutionStep) || op.solutionStep < 1) violations.push(`${op.op} 的 solutionStep 不是正整數`);
    if (op.color != null) violations.push(`${op.op} 手填了 color`);
    if (op.op === "addSegment") {
      const exists = base.segments.some(
        (segment) =>
          !segment.markHost &&
          ((segment.a === op.a && segment.b === op.b) || (segment.a === op.b && segment.b === op.a)),
      );
      if (exists) violations.push(`addSegment 蓋住原黑邊 ${op.a}-${op.b}`);
    }
  }

  const templateArcs = base.angleArcs || [];
  const byVertex = new Map();
  for (const arc of full.angleArcs || []) {
    const list = byVertex.get(arc.vertex) || [];
    list.push(arc);
    byVertex.set(arc.vertex, list);
  }
  for (const [vertex, arcs] of byVertex) {
    if (arcs.length > 2) violations.push(`${vertex} 有 ${arcs.length} 條角弧`);
    for (let i = 0; i < arcs.length; i += 1) {
      for (let j = i + 1; j < arcs.length; j += 1) {
        const left = arcInterval(arcs[i], pts);
        const right = arcInterval(arcs[j], pts);
        if (!left || !right) continue;
        const shared = overlapLength(left, right);
        const smaller = Math.min(left.span, right.span);
        const nested = shared > smaller - 0.04 && Math.abs(left.span - right.span) > 0.05;
        if (nested) violations.push(`${vertex} 的角弧互相嵌套`);
        else if (shared > (3 * Math.PI) / 180) violations.push(`${vertex} 的角弧重疊`);
      }
    }
  }
  for (const arc of solutionOps.filter((op) => op.op === "addAngleArc")) {
    const duplicate = templateArcs.some(
      (black) =>
        black.vertex === arc.vertex &&
        ((black.arm1 === arc.arm1 && black.arm2 === arc.arm2) || (black.arm1 === arc.arm2 && black.arm2 === arc.arm1)),
    );
    if (duplicate) violations.push(`重複黑弧 ${arc.vertex}(${arc.arm1}-${arc.arm2})`);
  }

  const plain = documentToSvg(base, { scale: SCALE, pad: 40, autoScaleText: false, hidePoints: true });
  const blackLines = new Set(
    [...plain.matchAll(/<line\b[^>]*>/g)].map((match) => lineKey(match[0])).filter(Boolean),
  );
  for (let step = 1; step <= Math.max(1, maxStep); step += 1) {
    const shown = solutionOps.filter((op) => Number(op.solutionStep) <= step);
    const doc = applyOps(emptyDiagram(), [...templateOps, ...shown]);
    doc.layers = {
      ...(doc.layers || {}),
      solutionShow: true,
      solutionMaxStep: step,
      solutionCurrentStep: step,
    };
    const svg = documentToSvg(doc, { scale: SCALE, pad: 40, autoScaleText: false, hidePoints: true });
    const here = solutionOps.some((op) => op.solutionStep === step);
    const before = solutionOps.some((op) => op.solutionStep < step);
    if (here && !svg.includes("#dc2626")) violations.push(`第 ${step} 步沒有紅色墨水`);
    if (!here && svg.includes("#dc2626")) violations.push(`第 ${step} 步不該有紅色墨水`);
    if (before && !svg.includes("#2563eb")) violations.push(`第 ${step} 步沒有藍色墨水`);
    if (!before && svg.includes("#2563eb")) violations.push(`第 ${step} 步不該有藍色墨水`);
    const colored = [...svg.matchAll(/<line\b[^>]*>/g)]
      .map((match) => match[0])
      .filter((line) => /#dc2626|#2563eb/.test(line));
    if (colored.some((line) => blackLines.has(lineKey(line)))) violations.push(`第 ${step} 步蓋住黑邊`);
  }

  const shown = applyOps(emptyDiagram(), [...templateOps, ...solutionOps]);
  shown.layers = {
    ...(shown.layers || {}),
    solutionShow: true,
    solutionMaxStep: maxStep,
    solutionCurrentStep: maxStep,
  };
  const svg = documentToSvg(shown, { scale: SCALE, pad: 40, autoScaleText: false, hidePoints: true });
  const texts = solutionTexts(svg);
  const anchor = solutionOps.find((op) => op.op === "addText");
  let originX = 0;
  let originY = 0;
  if (anchor) {
    const hit = texts.find((item) => item.body === anchor.text);
    if (!hit) violations.push(`SVG 找不到 ${anchor.text}`);
    else {
      originX = anchor.x - hit.x / SCALE;
      originY = anchor.y - hit.y / SCALE;
    }
  }
  const world = texts.map((item) => ({
    body: item.body,
    x: item.x / SCALE + originX,
    y: item.y / SCALE + originY,
  }));
  const segments = (full.segments || []).filter((segment) => !segment.markHost && !isHatch(segment));
  const labels = (full.labels || [])
    .map((label) => {
      const point = pts.get(label.pointId);
      if (!point) return null;
      return { body: String(label.text || ""), x: point.x + (label.ox || 0), y: point.y + (label.oy || 0) };
    })
    .filter(Boolean);
  const marks = [];
  for (const mark of [...(full.equalMarks || []), ...(full.parallelMarks || [])]) {
    const segment = (full.segments || []).find((item) => item.id === mark.segmentId);
    if (!segment) continue;
    const a = pts.get(segment.a);
    const b = pts.get(segment.b);
    if (!a || !b) continue;
    const t = mark.pos != null ? Number(mark.pos) : 0.5;
    marks.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  }
  const arcVertices = [...new Set((full.angleArcs || []).map((arc) => arc.vertex))];
  let angleCount = 0;
  for (const text of world) {
    if (/°/.test(text.body)) angleCount += 1;
    let nearest = Infinity;
    let which = "";
    for (const segment of segments) {
      const a = pts.get(segment.a);
      const b = pts.get(segment.b);
      if (!a || !b) continue;
      const distance = distToSegment(text.x, text.y, a, b) * SCALE;
      if (distance < nearest) {
        nearest = distance;
        which = `${segment.a}-${segment.b}`;
      }
    }
    if (nearest < SEG_PX - 0.05) violations.push(`${text.body} 離線段 ${which} ${nearest.toFixed(1)}px`);
    for (const label of labels) {
      const distance = Math.hypot(text.x - label.x, text.y - label.y) * SCALE;
      if (distance < GAP_PX - 0.05) violations.push(`${text.body} 離標籤 ${label.body} ${distance.toFixed(1)}px`);
    }
    for (const mark of marks) {
      const distance = Math.hypot(text.x - mark.x, text.y - mark.y) * SCALE;
      if (distance < GAP_PX - 0.05) violations.push(`${text.body} 離刻痕 ${distance.toFixed(1)}px`);
    }
    for (const other of world) {
      if (other === text) continue;
      const distance = Math.hypot(text.x - other.x, text.y - other.y) * SCALE;
      if (distance < GAP_PX - 0.05) violations.push(`${text.body} 離 ${other.body} ${distance.toFixed(1)}px`);
    }
    if (/°/.test(text.body) && arcVertices.length) {
      let best = null;
      for (const id of arcVertices) {
        const point = pts.get(id);
        if (!point) continue;
        const distance = Math.hypot(text.x - point.x, text.y - point.y);
        if (!best || distance < best.distance) best = { id, distance };
      }
      if (best && best.distance > ANGLE_WORLD + 0.05) {
        violations.push(`${text.body} 離頂點 ${best.id} ${best.distance.toFixed(1)}`);
      }
    }
  }
  if (angleCount > 5) violations.push(`角度數字 ${angleCount} 個`);
  return violations;
}
