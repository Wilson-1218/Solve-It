/**
 * Check the refined batches: 1A–1C circles and 2A plane geometry.
 * Rule 3c counts a vertex as visible when it has a label or is the vertex of
 * an angle arc, so a hidden centre such as O in 2012-P2-Q21 still anchors 60°.
 */

import fs from "node:fs";
import { applyOps, emptyDiagram } from "../vendor/simple-diagram/ops.mjs";
import { auditSolution } from "../lib/figure/ink-rules.mjs";
import { batch1a } from "../lib/solution/batch-1a.mjs";
import { batch1b } from "../lib/solution/batch-1b.mjs";
import { batch1c } from "../lib/solution/batch-1c.mjs";
import { batch2a } from "../lib/solution/batch-2a.mjs";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
const modules = [
  ["1A", batch1a],
  ["1B", batch1b],
  ["1C", batch1c],
  ["2A", batch2a],
];
const errors = [];

function leavesOf(question) {
  const leaves = [];
  const walk = (node) => {
    const parts = node.parts || [];
    if (!parts.length && node !== question) leaves.push(node);
    for (const part of parts) walk(part);
  };
  walk(question);
  return leaves;
}

function units(question, paper) {
  if (paper.leaves) return Object.entries(paper.leaves);
  return [[question.id, question.solveItSolution]];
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

function isHatch(segment) {
  return /hatch/i.test(String(segment.style || segment.pattern || segment.strokeStyle || ""));
}

/** Rule 3c. Labels and angle-arc vertices, including an unlabelled centre. */
function visibleVertices(doc) {
  const ids = new Set();
  for (const label of doc.labels || []) if (label.pointId) ids.add(label.pointId);
  for (const arc of doc.angleArcs || []) if (arc.vertex) ids.add(arc.vertex);
  for (const mark of doc.rightAngles || []) if (mark.vertex) ids.add(mark.vertex);
  return ids;
}

let questions = 0;
for (const [name, paper] of modules) {
  for (const [id, solutionPaper] of Object.entries(paper)) {
    const question = bank.find((item) => item.id === id);
    if (!question) {
      errors.push(`${id} 不在題庫`);
      continue;
    }
    if (question.isRefined !== true) errors.push(`${id} isRefined 不是 true`);
    if (solutionPaper.leaves) {
      if (question.solveItSolution) errors.push(`${id} 根節點不應有 solveItSolution`);
      for (const [leafId, solution] of Object.entries(solutionPaper.leaves)) {
        const leaf = leavesOf(question).find((part) => part.id === leafId);
        if (!leaf) errors.push(`${id} 缺少葉子 ${leafId}`);
        else if (JSON.stringify(leaf.solveItSolution) !== JSON.stringify(solution)) {
          errors.push(`${leafId} 與模組不一致`);
        }
      }
    } else if (JSON.stringify(question.solveItSolution) !== JSON.stringify(solutionPaper)) {
      errors.push(`${id} 與模組不一致`);
    }
    questions += 1;
    for (const [unitId, solution] of units(question, solutionPaper)) {
      if (!solution) {
        errors.push(`${unitId} 沒有解法`);
        continue;
      }
      let hits = [];
      try {
        hits = auditSolution(question.figure.ops, solution.solutionOps || []);
      } catch (err) {
        hits = [`圖形運算失敗 ${err.message}`];
      }
      for (const hit of hits) errors.push(`${unitId} ${hit}`);
      let doc;
      try {
        doc = applyOps(emptyDiagram(), [...question.figure.ops, ...(solution.solutionOps || [])]);
      } catch (err) {
        errors.push(`${unitId} ${err.message}`);
        continue;
      }
      const pts = new Map((doc.points || []).map((point) => [point.id, point]));
      if (name === "2A") {
        for (const op of solution.solutionOps || []) {
          if (op.op !== "addText") continue;
          let nearest = Infinity;
          let which = "";
          for (const segment of doc.segments || []) {
            if (segment.markHost || isHatch(segment)) continue;
            const a = pts.get(segment.a);
            const b = pts.get(segment.b);
            if (!a || !b) continue;
            const distance = distToSegment(op.x, op.y, a, b) * 1.4;
            if (distance < nearest) {
              nearest = distance;
              which = `${segment.a}-${segment.b}`;
            }
          }
          if (nearest < 14 - 0.05) {
            errors.push(`${unitId} ${op.text} 離線段 ${which} ${nearest.toFixed(1)}px`);
          }
        }
      }
      const visible = visibleVertices(doc);
      for (const op of solution.solutionOps || []) {
        if (op.op !== "addText" || !/°/.test(op.text)) continue;
        let best = null;
        for (const vertexId of visible) {
          const point = pts.get(vertexId);
          if (!point) continue;
          const distance = Math.hypot(op.x - point.x, op.y - point.y);
          if (!best || distance < best.distance) best = { id: vertexId, distance };
        }
        if (!best || best.distance > 48.05) {
          errors.push(`${unitId} Rule 3c ${op.text} 離可見頂點 ${best ? `${best.id} ${best.distance.toFixed(1)}` : "無"}`);
        }
      }
    }
  }
}

if (questions !== 57) errors.push(`題數 ${questions}，應為 57`);
if (errors.length) {
  for (const error of errors) console.error(error);
  console.error(`${errors.length} 項未過`);
  process.exit(1);
}
console.log(`57 題零錯（1A+1B+1C+2A），Rule 3c 含角弧頂點`);
