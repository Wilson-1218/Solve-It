import assert from "node:assert/strict";
import test from "node:test";
import {
  distancePointToSegment,
  hitTestStroke,
  pointsToSmoothSvgPath,
  segmentsIntersect,
  snapToNearestVertex,
} from "../lib/lab/sketch-utils.ts";

test("snapToNearestVertex snaps to visible named vertices and ignores hidden helpers", () => {
  const vertices = {
    A: { id: "A", x: 100, y: 200, worldX: 0, worldY: 0 },
    B: { id: "B", x: 300, y: 200, worldX: 1, worldY: 0 },
    B_dir: { id: "B_dir", x: 104, y: 201, worldX: 0, worldY: 0 },
    tB1: { id: "tB1", x: 102, y: 202, worldX: 0, worldY: 0 },
  };

  // Near A (dist = 5 <= 14): snaps to A, ignoring closer hidden points B_dir / tB1
  const snapped = snapToNearestVertex({ x: 103, y: 204 }, vertices, 14);
  assert.equal(snapped.snappedId, "A");
  assert.deepEqual(snapped.point, { x: 100, y: 200 });

  // Far from all visible vertices: stays at raw pointer position
  const free = snapToNearestVertex({ x: 180, y: 250 }, vertices, 14);
  assert.equal(free.snappedId, null);
  assert.deepEqual(free.point, { x: 180, y: 250 });
});

test("pointsToSmoothSvgPath handles empty, single dot, 2-point, and multi-point curves", () => {
  assert.equal(pointsToSmoothSvgPath([]), "");
  assert.match(pointsToSmoothSvgPath([{ x: 10, y: 20 }]), /^M 10\.0 20\.0 L 10\.1 20\.0$/);
  assert.equal(
    pointsToSmoothSvgPath([
      { x: 0, y: 0 },
      { x: 10, y: 20 },
    ]),
    "M 0.0 0.0 L 10.0 20.0",
  );
  const smooth = pointsToSmoothSvgPath([
    { x: 0, y: 0 },
    { x: 10, y: 0 },
    { x: 20, y: 10 },
    { x: 30, y: 10 },
  ]);
  assert.ok(smooth.startsWith("M 0.0 0.0 Q "));
  assert.ok(smooth.endsWith("L 30.0 10.0"));
});

test("hitTestStroke detects clicks and fast rubber swipes across lines and pen strokes", () => {
  assert.equal(distancePointToSegment({ x: 50, y: 10 }, { x: 0, y: 0 }, { x: 100, y: 0 }), 10);
  assert.equal(
    segmentsIntersect({ x: 0, y: 0 }, { x: 100, y: 100 }, { x: 0, y: 100 }, { x: 100, y: 0 }),
    true,
  );
  assert.equal(
    segmentsIntersect({ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 0, y: 20 }, { x: 100, y: 20 }),
    false,
  );

  const lineStroke = {
    id: "l1",
    kind: "line",
    color: "orange",
    a: { x: 100, y: 100 },
    b: { x: 300, y: 100 },
  };
  // Direct tap near line
  assert.equal(hitTestStroke(lineStroke, { x: 200, y: 108 }, { x: 200, y: 108 }, 12), true);
  // Fast vertical swipe crossing the line (endpoints far from line!)
  assert.equal(hitTestStroke(lineStroke, { x: 200, y: 40 }, { x: 200, y: 160 }, 12), true);
  // Miss far away
  assert.equal(hitTestStroke(lineStroke, { x: 200, y: 200 }, { x: 240, y: 210 }, 12), false);

  const penStroke = {
    id: "p1",
    kind: "pen",
    color: "green",
    points: [
      { x: 10, y: 10 },
      { x: 50, y: 50 },
      { x: 90, y: 50 },
    ],
  };
  assert.equal(hitTestStroke(penStroke, { x: 70, y: 58 }, { x: 70, y: 58 }, 12), true);
  assert.equal(hitTestStroke(penStroke, { x: 70, y: 10 }, { x: 70, y: 90 }, 12), true);
  assert.equal(hitTestStroke(penStroke, { x: 200, y: 200 }, { x: 210, y: 210 }, 12), false);
});
