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

  const zoomClip = resolveClipAtGlobalTime(MOTION_2026_P2_Q38.clips, 76);
  assert.equal(zoomClip.clip.id, "clip-4-solve-cet");
  assert.equal(zoomClip.clip.phase, "solve");

  const end = resolveClipAtGlobalTime(MOTION_2026_P2_Q38.clips, 999);
  assert.equal(end.clipIndex, MOTION_2026_P2_Q38.clips.length - 1);
  assert.equal(end.localTime, end.clip.duration);
});

test("MOTION_2026_P2_Q38 pick-angles checkpoint hotspots resolve cleanly with spoken question cue", () => {
  const scene = compileSimpleDiagramScene(MOTION_2026_P2_Q38.baseOps);
  const clip2 = MOTION_2026_P2_Q38.clips.find((c) => c.id === "clip-2-aux-bc");
  assert.ok(clip2?.checkpoint && clip2.checkpoint.kind === "pick-angles");

  const cp = clip2.checkpoint;
  assert.ok(typeof cp.askAt === "number" && cp.askAt < clip2.duration);
  const askCue = clip2.narration.find((n) => Math.abs(n.at - cp.askAt) < 0.05);
  assert.ok(askCue && askCue.text.includes("停一停"), "Clip 2 narration should read the checkpoint question at askAt");

  const correctHotspots = cp.hotspots.filter((h) => h.correct);
  assert.equal(correctHotspots.length, cp.requiredCount);

  for (const hs of cp.hotspots) {
    const geo = computeAngleArcGeo(scene.points, hs.vertex, hs.arm1, hs.arm2, hs.radius ?? 28);
    assert.ok(geo, `Hotspot ${hs.id} failed to compute angle arc geometry`);
    assert.equal(
      /[\u4e00-\u9fff]/.test(hs.label),
      false,
      `Hotspot SVG label ${hs.label} should not contain CJK characters`,
    );
  }
});

test("MOTION_2026_P2_Q38 has pre-rendered MiniMax Cantonese MP3 files for every clip", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  for (const clip of MOTION_2026_P2_Q38.clips) {
    assert.ok(clip.audioSrc && clip.audioSrc.startsWith("/audio/"), `Missing audioSrc on ${clip.id}`);
    const fullPath = path.join(process.cwd(), "public", clip.audioSrc);
    const stat = fs.statSync(fullPath);
    assert.ok(stat.size > 10_000, `Audio file too small for ${clip.id}: ${stat.size} bytes`);
  }
});

test("Cantonese TTS avoid-word lexicon flags 搵/揾/返 and MOTION_2026_P2_Q38 has zero violations", async () => {
  const {
    CANTONESE_TTS_AVOID_WORDS,
    assertNoAvoidedTtsWords,
    auditLessonTtsLexicon,
    findAvoidedTtsWords,
  } = await import("../lib/motion/cantonese-tts-lexicon.ts");

  const avoidedWords = CANTONESE_TTS_AVOID_WORDS.map((e) => e.word);
  assert.ok(avoidedWords.includes("搵"), "Lexicon must include 搵");
  assert.ok(avoidedWords.includes("返"), "Lexicon must include 返");

  const sampleHits = findAvoidedTtsWords("改搵 ∠ACB 再搬返去，唔好用揾");
  assert.deepEqual(
    sampleHits.map((h) => h.matched),
    ["搵", "返", "揾"],
  );
  assert.throws(() => assertNoAvoidedTtsWords("點搵呢隻角", "unit-test"), /搵/);
  assert.throws(() => assertNoAvoidedTtsWords("搬返去", "unit-test"), /返/);

  const issues = auditLessonTtsLexicon(MOTION_2026_P2_Q38);
  assert.deepEqual(
    issues,
    [],
    `Found avoided Cantonese TTS words in Q38 narration: ${JSON.stringify(issues)}`,
  );
});


