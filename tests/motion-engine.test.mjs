import assert from "node:assert/strict";
import test from "node:test";
import { MOTION_2026_P2_Q38 } from "../lib/motion/clips-2026-p2-q38.ts";
import {
  circleMinorArcPath,
  compileSimpleDiagramScene,
  computeAngleArcGeo,
  computeFocusViewBox,
  resolveClipAtGlobalTime,
} from "../lib/motion/scene-compiler.ts";

function angleDeg(pts, v, a, b) {
  const pv = pts[v];
  const pa = pts[a];
  const pb = pts[b];
  const d1 = Math.atan2(pa.y - pv.y, pa.x - pv.x);
  const d2 = Math.atan2(pb.y - pv.y, pb.x - pv.x);
  let d = (Math.abs(d1 - d2) * 180) / Math.PI;
  if (d > 180) d = 360 - d;
  return d;
}

test("MOTION_2026_P2_Q38 compiles via Simple-Diagram with exact parallel & angle geometry", () => {
  const scene = compileSimpleDiagramScene(MOTION_2026_P2_Q38.baseOps);
  assert.ok(scene.points.A && scene.points.B && scene.points.C && scene.points.D && scene.points.E && scene.points.T);
  assert.equal(scene.circles.length, 1);

  // Verify exact mathematical fidelity of the calibrated diagram
  const slopeAB =
    (Math.atan2(scene.points.A.y - scene.points.B.y, scene.points.A.x - scene.points.B.x) * 180) /
    Math.PI;
  const slopeTC =
    (Math.atan2(scene.points.T.y - scene.points.C.y, scene.points.T.x - scene.points.C.x) * 180) /
    Math.PI;
  assert.ok(Math.abs(slopeAB - slopeTC) < 0.05, `AB // TC mismatch: ${slopeAB} vs ${slopeTC}`);
  assert.ok(Math.abs(angleDeg(scene.points, "E", "A", "D") - 85) < 0.05);
  assert.ok(Math.abs(angleDeg(scene.points, "T", "C", "E") - 23) < 0.05);
  assert.ok(Math.abs(angleDeg(scene.points, "C", "T", "E") - 62) < 0.05);
  assert.ok(Math.abs(angleDeg(scene.points, "D", "A", "B") - 56) < 0.05);

  // Focus viewBox maintains aspect ratio of fullViewBox
  const focus = computeFocusViewBox(scene.points, ["C", "E", "T"], scene.fullViewBox, 46);
  const fullAr = scene.fullViewBox.w / scene.fullViewBox.h;
  const focusAr = focus.w / focus.h;
  assert.ok(Math.abs(fullAr - focusAr) < 0.01);

  // Angle & arc path helpers generate non-empty valid SVG path strings
  const arcGeo = computeAngleArcGeo(scene.points, "C", "E", "T", 28);
  assert.ok(arcGeo);
  assert.match(arcGeo.arcPath(0.5), /^M /);
  assert.match(arcGeo.wedgePath(1), /Z$/);
  const minorArc = circleMinorArcPath(scene.circles[0], scene.points.B, scene.points.A, 0.7);
  assert.match(minorArc, /^M .* A /);
});

test("resolveClipAtGlobalTime maps 0..53s seamlessly across all 6 Q38 micro-clips", () => {
  const start = resolveClipAtGlobalTime(MOTION_2026_P2_Q38.clips, 0);
  assert.equal(start.clipIndex, 0);
  assert.equal(start.localTime, 0);

  const zoomClip = resolveClipAtGlobalTime(MOTION_2026_P2_Q38.clips, 26);
  assert.equal(zoomClip.clip.id, "clip-4-solve-cet");
  assert.equal(zoomClip.clip.phase, "solve");

  const end = resolveClipAtGlobalTime(MOTION_2026_P2_Q38.clips, 999);
  assert.equal(end.clipIndex, MOTION_2026_P2_Q38.clips.length - 1);
  assert.equal(end.localTime, end.clip.duration);
});
