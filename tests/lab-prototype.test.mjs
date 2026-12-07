import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { renderRichMathHtml, renderStepProseHtml, stepLines } from "../lib/math/rich-math.ts";
import {
  angleWedgeGeometry,
  buildLabFigureModel,
  circleArcPath,
  computeLabCrop,
  computeLabPoints,
  equalTickPaths,
  parallelChevronPaths,
  polygonCentroid,
  rightAngleSquarePath,
  segmentMidpoint,
} from "../lib/lab/figure-render.mjs";
import {
  GUIDED_BY_QUESTION_ID,
  LAB_PROTOTYPES,
  WAVE_CATALOG,
  guidedCountsBySiteTopic,
  hasGuidedSolution,
} from "../lib/lab/prototypes.ts";
import {
  extractGeometryProofReasons,
  resolveCardProofReasons,
} from "../lib/lab/geometry-reasons.ts";
import { extractAllowedGivenNumbers } from "../lib/lab/highlight-sanitize.ts";
import { syllabusWarnings, terminologyWarnings } from "../lib/lab/syllabus.ts";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));

test("Wave 1–8 contains 64 real 2012–2026 P2 MC questions with bilingual stems, choices, and figure ops", () => {
  assert.equal(WAVE_CATALOG.length, 8);
  assert.equal(WAVE_CATALOG[0].id, 1);
  assert.equal(WAVE_CATALOG[1].id, 2);
  assert.equal(WAVE_CATALOG[2].id, 3);
  assert.equal(WAVE_CATALOG[3].id, 4);
  assert.equal(WAVE_CATALOG[4].id, 5);
  assert.equal(WAVE_CATALOG[5].id, 6);
  assert.equal(WAVE_CATALOG[6].id, 7);
  assert.equal(WAVE_CATALOG[7].id, 8);
  assert.equal(LAB_PROTOTYPES.length, 64);
  assert.deepEqual(
    LAB_PROTOTYPES.map((p) => p.questionId),
    [
      "dse-2026-p2-q38",
      "dse-2026-p2-q18",
      "dse-2026-p2-q25",
      "dse-2026-p2-q20",
      "dse-2025-p2-q38",
      "dse-2025-p2-q22",
      "dse-2025-p2-q21",
      "dse-2025-p2-q18",
      "dse-2024-p2-q38",
      "dse-2024-p2-q22",
      "dse-2024-p2-q17",
      "dse-2024-p2-q18",
      "dse-2023-p2-q38",
      "dse-2023-p2-q22",
      "dse-2023-p2-q17",
      "dse-2023-p2-q20",
      "dse-2022-p2-q38",
      "dse-2022-p2-q21",
      "dse-2022-p2-q17",
      "dse-2022-p2-q19",
      "dse-2021-p2-q39",
      "dse-2021-p2-q22",
      "dse-2021-p2-q20",
      "dse-2021-p2-q18",
      "dse-2020-p2-q39",
      "dse-2020-p2-q22",
      "dse-2020-p2-q20",
      "dse-2020-p2-q18",
      "dse-2019-p2-q39",
      "dse-2019-p2-q21",
      "dse-2019-p2-q16",
      "dse-2019-p2-q20",
      "dse-2018-p2-q39",
      "dse-2018-p2-q22",
      "dse-2018-p2-q16",
      "dse-2018-p2-q18",
      "dse-2017-p2-q40",
      "dse-2017-p2-q21",
      "dse-2017-p2-q16",
      "dse-2017-p2-q17",
      "dse-2016-p2-q40",
      "dse-2016-p2-q22",
      "dse-2016-p2-q20",
      "dse-2016-p2-q16",
      "dse-2015-p2-q40",
      "dse-2015-p2-q20",
      "dse-2015-p2-q17",
      "dse-2015-p2-q15",
      "dse-2014-p2-q41",
      "dse-2014-p2-q20",
      "dse-2014-p2-q17",
      "dse-2014-p2-q16",
      "dse-2013-p2-q41",
      "dse-2013-p2-q19",
      "dse-2013-p2-q18",
      "dse-2013-p2-q20",
      "dse-2012-p2-q41",
      "dse-2012-p2-q21",
      "dse-2012-p2-q20",
      "dse-2012-p2-q17",
      "dse-2012-p2-q15",
      "dse-2022-p2-q22",
      "dse-2020-p2-q21",
      "dse-2014-p2-q21",
    ],
  );

  for (const proto of LAB_PROTOTYPES) {
    assert.ok(proto.wave >= 1 && proto.wave <= 8, proto.id);
    assert.ok(Array.isArray(proto.topicIds) && proto.topicIds.length > 0, proto.id);
    assert.equal(hasGuidedSolution(proto.questionId), true);
    assert.equal(GUIDED_BY_QUESTION_ID[proto.questionId]?.id, proto.id);

    const q = bank.find((item) => item.id === proto.questionId);
    assert.ok(q, `missing question ${proto.questionId}`);
    assert.ok(q.year >= 2012 && q.year <= 2026, proto.id);
    assert.equal(q.paper, "P2");
    assert.equal(q.type, "mc");
    assert.equal(q.choices?.length, 4);
    assert.equal(q.choicesZh?.length, 4);
    assert.ok(Boolean(q.stemZh), `${proto.id} needs stemZh`);
    assert.ok(Array.isArray(q.figure?.ops) && q.figure.ops.length > 0);
  }

  const counts = guidedCountsBySiteTopic();
  assert.ok(counts["cp-11"] >= 33);
  assert.ok(counts["j-19"] >= 11);
  assert.ok(counts["j-21"] >= 2);
  assert.ok(counts["j-22"] >= 14);
  assert.ok(counts["j-23"] >= 18);
  assert.ok(counts["j-25"] >= 6);
  assert.ok(counts["cp-10"] >= 1);
  assert.ok(counts["cp-14"] >= 1);
  assert.ok(counts["j-20"] >= 1);
});

function assertOverlaySpecValid(protoId, label, spec, pts) {
  for (const poly of spec.polygons || []) {
    assert.ok(poly.points.length >= 3, `${protoId} ${label}: polygon needs >=3 pts`);
    const resolved = poly.points.map((id) => {
      assert.ok(pts[id], `${protoId} ${label}: unknown polygon vertex ${id}`);
      return pts[id];
    });
    const c = polygonCentroid(resolved);
    assert.ok(Number.isFinite(c.x) && Number.isFinite(c.y));
  }

  for (const seg of spec.segments || []) {
    assert.ok(pts[seg.a], `${protoId} ${label}: unknown segment vertex ${seg.a}`);
    assert.ok(pts[seg.b], `${protoId} ${label}: unknown segment vertex ${seg.b}`);
    const mid = segmentMidpoint(pts[seg.a], pts[seg.b], seg.labelOffset);
    assert.ok(Number.isFinite(mid.x) && Number.isFinite(mid.y));
    if (seg.parallelCount) {
      const chevrons = parallelChevronPaths(pts[seg.a], pts[seg.b], seg.parallelCount);
      assert.equal(chevrons.length, seg.parallelCount);
      for (const d of chevrons) assert.ok(!/NaN|Infinity/.test(d));
      const shiftedA = parallelChevronPaths(pts[seg.a], pts[seg.b], seg.parallelCount, 9, 0.44);
      const shiftedB = parallelChevronPaths(pts[seg.a], pts[seg.b], seg.parallelCount, 9, 0.56);
      assert.notEqual(shiftedA[0], shiftedB[0]);
    }
    if (seg.tickCount) {
      const ticks = equalTickPaths(pts[seg.a], pts[seg.b], seg.tickCount);
      assert.equal(ticks.length, seg.tickCount);
      for (const d of ticks) assert.ok(!/NaN|Infinity/.test(d));
      const shiftedA = equalTickPaths(pts[seg.a], pts[seg.b], seg.tickCount, 8, 0.44);
      const shiftedB = equalTickPaths(pts[seg.a], pts[seg.b], seg.tickCount, 8, 0.56);
      assert.notEqual(shiftedA[0], shiftedB[0]);
    }
  }

  for (const ang of spec.angles || []) {
    assert.ok(pts[ang.vertex], `${protoId} ${label}: unknown angle vertex ${ang.vertex}`);
    assert.ok(pts[ang.arm1], `${protoId} ${label}: unknown angle arm1 ${ang.arm1}`);
    assert.ok(pts[ang.arm2], `${protoId} ${label}: unknown angle arm2 ${ang.arm2}`);
    if (ang.rightAngle) {
      const sq = rightAngleSquarePath(pts[ang.vertex], pts[ang.arm1], pts[ang.arm2], ang.radius ?? 14);
      assert.ok(!/NaN|Infinity/.test(sq.squarePath), `${protoId} ${label}: invalid right angle square`);
      assert.ok(!/NaN|Infinity/.test(sq.wedgePath), `${protoId} ${label}: invalid right angle wedge`);
      assert.ok(Number.isFinite(sq.labelX) && Number.isFinite(sq.labelY));
    } else {
      const geom = angleWedgeGeometry(
        pts[ang.vertex],
        pts[ang.arm1],
        pts[ang.arm2],
        ang.radius ?? 28,
        20,
        Boolean(ang.reflex),
      );
      assert.ok(!/NaN|Infinity/.test(geom.wedgePath), `${protoId} ${label}: invalid wedgePath`);
      assert.ok(!/NaN|Infinity/.test(geom.arcPath), `${protoId} ${label}: invalid arcPath`);
      assert.ok(!/NaN|Infinity/.test(geom.doubleArcPath), `${protoId} ${label}: invalid doubleArcPath`);
      assert.ok(Number.isFinite(geom.labelX) && Number.isFinite(geom.labelY));
    }
  }

  for (const arc of spec.circleArcs || []) {
    assert.ok(pts[arc.centerId], `${protoId} ${label}: unknown arc center ${arc.centerId}`);
    assert.ok(pts[arc.from], `${protoId} ${label}: unknown arc from ${arc.from}`);
    assert.ok(pts[arc.to], `${protoId} ${label}: unknown arc to ${arc.to}`);
    const geom = circleArcPath(pts[arc.centerId], pts[arc.from], pts[arc.to], Boolean(arc.major));
    assert.ok(!/NaN|Infinity/.test(geom.path), `${protoId} ${label}: invalid circle arc path`);
    assert.ok(Number.isFinite(geom.midX) && Number.isFinite(geom.midY));
  }

  for (const pt of spec.points || []) {
    assert.ok(pts[pt.id], `${protoId} ${label}: unknown point ${pt.id}`);
  }
}

test("every direct mark, highlight reference, and vertex id in Wave 1 is valid", () => {
  for (const proto of LAB_PROTOTYPES) {
    const q = bank.find((item) => item.id === proto.questionId);
    assert.ok(Array.isArray(proto.directMarks) && proto.directMarks.length > 0, `${proto.id}: needs directMarks`);

    for (const dm of proto.directMarks) {
      assert.ok(proto.highlights[dm.highlightId], `${proto.id} ${dm.id}: missing highlight`);
      const ov = dm.persistentOverlay;
      assert.ok(ov && typeof ov === "object", `${proto.id} ${dm.id}: needs persistentOverlay`);
      const primitiveCount =
        (ov.angles?.length ?? 0) +
        (ov.segments?.length ?? 0) +
        (ov.polygons?.length ?? 0) +
        (ov.circleArcs?.length ?? 0) +
        (ov.points?.length ?? 0);
      assert.ok(primitiveCount > 0, `${proto.id} ${dm.id}: persistentOverlay must contain primitives`);
      for (const seg of ov.segments || []) {
        assert.ok(
          seg.strokeHidden === true || (seg.tone === "target" && seg.dashed === true),
          `${proto.id} ${dm.id}: persistent segment ${seg.a}-${seg.b} must hide edge stroke (unless dashed target indicator)`,
        );
      }
      for (const poly of ov.polygons || []) {
        assert.equal(poly.strokeHidden, true, `${proto.id} ${dm.id}: persistent polygon must hide edge stroke`);
      }
    }

    const allAux = proto.backwardNodes.flatMap((n) => n.unlockAuxOps || []);
    assert.ok(proto.highlights[proto.targetHighlightId], `${proto.id}: missing targetHighlightId`);

    for (const t of proto.translations) {
      assert.ok(proto.highlights[t.highlightId], `${proto.id} ${t.id}: missing highlight`);
      for (const chip of t.reasonChips) {
        assert.ok(proto.highlights[chip.highlightId], `${proto.id} ${chip.id}: missing chip highlight`);
      }
    }

    for (const seg of proto.stemSegments) {
      if (seg.translationId) {
        assert.ok(
          proto.translations.some((t) => t.id === seg.translationId),
          `${proto.id}: stem translationId ${seg.translationId} missing`,
        );
      }
    }

    for (const node of proto.backwardNodes) {
      assert.ok(proto.highlights[node.highlightId], `${proto.id} ${node.id}: missing highlight`);
      for (const chip of node.reasonChips) {
        assert.ok(proto.highlights[chip.highlightId], `${proto.id} ${chip.id}: missing chip highlight`);
      }
    }

    for (const step of proto.forwardSteps) {
      assert.ok(proto.highlights[step.highlightId], `${proto.id} step ${step.step}: missing highlight`);
      for (const chip of step.reasonChips) {
        assert.ok(proto.highlights[chip.highlightId], `${proto.id} ${chip.id}: missing chip highlight`);
      }
    }

    const crop = computeLabCrop(q.figure.ops, allAux);
    const pts = computeLabPoints(q.figure.ops, allAux, crop);

    for (const dm of proto.directMarks) {
      assertOverlaySpecValid(proto.id, dm.id, dm.persistentOverlay, pts);
    }

    for (const step of proto.forwardSteps) {
      for (const chip of step.reasonChips) {
        if (chip.derivedOverlay) {
          assertOverlaySpecValid(proto.id, chip.id, chip.derivedOverlay, pts);
        }
      }
    }

    for (const [hlId, spec] of Object.entries(proto.highlights)) {
      assertOverlaySpecValid(proto.id, hlId, spec, pts);
    }
  }
});

test("Stages 2-4 avoid blue (primary), every Stage 4 chip has derivedOverlay, and angle-chasing Stage 4 labels are pure numeric", () => {
  const assertNoPrimary = (label, spec) => {
    for (const item of [
      ...(spec.polygons || []),
      ...(spec.segments || []),
      ...(spec.angles || []),
      ...(spec.circleArcs || []),
      ...(spec.points || []),
    ]) {
      assert.notEqual(item.tone, "primary", `${label}: Stages 2-4 must not use primary blue`);
    }
  };

  for (const proto of LAB_PROTOTYPES) {
    for (const t of proto.translations) {
      assertNoPrimary(`${proto.id}.${t.highlightId}`, proto.highlights[t.highlightId]);
      for (const chip of t.reasonChips) {
        assertNoPrimary(`${proto.id}.${chip.highlightId}`, proto.highlights[chip.highlightId]);
      }
    }

    for (const node of proto.backwardNodes) {
      assertNoPrimary(`${proto.id}.${node.highlightId}`, proto.highlights[node.highlightId]);
      for (const chip of node.reasonChips) {
        assertNoPrimary(`${proto.id}.${chip.highlightId}`, proto.highlights[chip.highlightId]);
      }
    }

    for (const step of proto.forwardSteps) {
      assertNoPrimary(`${proto.id}.${step.highlightId}`, proto.highlights[step.highlightId]);
      for (const chip of step.reasonChips) {
        assertNoPrimary(`${proto.id}.${chip.highlightId}`, proto.highlights[chip.highlightId]);
        const ov = chip.derivedOverlay;
        assert.ok(ov && typeof ov === "object", `${proto.id} ${chip.id}: needs derivedOverlay`);
        const count =
          (ov.angles?.length ?? 0) +
          (ov.segments?.length ?? 0) +
          (ov.polygons?.length ?? 0) +
          (ov.circleArcs?.length ?? 0) +
          (ov.points?.length ?? 0);
        assert.ok(count > 0, `${proto.id} ${chip.id}: derivedOverlay needs >=1 primitive`);
        for (const seg of ov.segments || []) {
          assert.equal(seg.strokeHidden, true, `${proto.id} ${chip.id}: derivedOverlay segment must hide stroke`);
        }
        for (const poly of ov.polygons || []) {
          assert.equal(poly.strokeHidden, true, `${proto.id} ${chip.id}: derivedOverlay polygon must hide stroke`);
        }
        assertNoPrimary(`${proto.id}.${chip.id}.derivedOverlay`, ov);
      }
    }
  }

  for (const angleId of [
    "dse-2026-p2-q38",
    "dse-2026-p2-q25",
    "dse-2025-p2-q38",
    "dse-2025-p2-q22",
    "dse-2024-p2-q38",
    "dse-2024-p2-q22",
    "dse-2023-p2-q38",
    "dse-2023-p2-q22",
    "dse-2023-p2-q20",
    "dse-2022-p2-q38",
    "dse-2022-p2-q21",
    "dse-2022-p2-q19",
    "dse-2021-p2-q39",
    "dse-2021-p2-q22",
    "dse-2021-p2-q18",
    "dse-2020-p2-q39",
    "dse-2020-p2-q20",
    "dse-2019-p2-q39",
    "dse-2019-p2-q21",
    "dse-2019-p2-q20",
    "dse-2018-p2-q39",
    "dse-2018-p2-q22",
    "dse-2018-p2-q18",
    "dse-2017-p2-q40",
    "dse-2017-p2-q21",
    "dse-2016-p2-q40",
    "dse-2016-p2-q22",
    "dse-2015-p2-q20",
    "dse-2014-p2-q41",
    "dse-2014-p2-q20",
    "dse-2014-p2-q16",
    "dse-2013-p2-q41",
    "dse-2013-p2-q19",
    "dse-2013-p2-q20",
    "dse-2012-p2-q41",
    "dse-2012-p2-q20",
    "dse-2014-p2-q21",
  ]) {
    const proto = LAB_PROTOTYPES.find((p) => p.id === angleId);
    assert.ok(proto);
    const maxStep = Math.max(...proto.forwardSteps.map((s) => s.step));
    for (const step of proto.forwardSteps) {
      const specs = [
        proto.highlights[step.highlightId],
        ...step.reasonChips.flatMap((c) => [proto.highlights[c.highlightId], c.derivedOverlay].filter(Boolean)),
      ];
      for (const spec of specs) {
        for (const ang of spec.angles || []) {
          if (ang.rightAngle) continue;
          assert.ok(ang.label, `${angleId} step ${step.step}: expected angle label`);
          assert.ok(!ang.label.includes("∠"), `${angleId} step ${step.step}: label "${ang.label}" must not contain ∠`);
          if (
            (angleId === "dse-2025-p2-q22" ||
              angleId === "dse-2023-p2-q22" ||
              angleId === "dse-2021-p2-q22" ||
              angleId === "dse-2018-p2-q39" ||
              angleId === "dse-2018-p2-q22" ||
              angleId === "dse-2014-p2-q41" ||
              angleId === "dse-2013-p2-q19" ||
              angleId === "dse-2014-p2-q21") &&
            step.step < maxStep
          ) {
            assert.match(ang.label, /^(\d+°|\d*[xab](\+\d+°)?)$/, `${angleId} step ${step.step}: expected degree or algebraic angle label, got ${ang.label}`);
          } else {
            assert.match(ang.label, /^\d+°$/, `${angleId} step ${step.step}: expected degree value label, got ${ang.label}`);
          }
        }
      }
    }
  }
});

test("Q38 Stage 2 translation highlights directly visualize BC, angles ACB/ABC, both alternate angle pairs, and CET=95", () => {
  const q38 = LAB_PROTOTYPES.find((p) => p.id === "dse-2026-p2-q38");
  assert.ok(q38);

  const hasSeg = (spec, x, y, dashed) =>
    (spec.segments || []).some(
      (s) =>
        ((s.a === x && s.b === y) || (s.a === y && s.b === x)) &&
        (dashed === undefined || Boolean(s.dashed) === dashed),
    );
  const hasAngle = (spec, v, a1, a2) =>
    (spec.angles || []).some(
      (a) =>
        a.vertex === v &&
        ((a.arm1 === a1 && a.arm2 === a2) || (a.arm1 === a2 && a.arm2 === a1)),
    );

  const hCircle = q38.highlights["h-circle"];
  assert.ok(hasSeg(hCircle, "B", "C", true), "h-circle needs dashed BC");
  assert.ok(hasAngle(hCircle, "C", "A", "B"), "h-circle needs ∠ACB");

  const hTangent = q38.highlights["h-tangent"];
  assert.ok(hasSeg(hTangent, "B", "C", true), "h-tangent needs dashed BC");
  assert.ok(hasAngle(hTangent, "B", "A", "C"), "h-tangent needs ∠ABC");

  const hParallel = q38.highlights["h-parallel"];
  assert.ok(hasAngle(hParallel, "A", "B", "C"), "h-parallel needs ∠BAC");
  assert.ok(hasAngle(hParallel, "C", "T", "E"), "h-parallel needs ∠TCE");
  assert.ok(hasAngle(hParallel, "B", "A", "D"), "h-parallel needs ∠ABD");
  assert.ok(hasAngle(hParallel, "T", "C", "E"), "h-parallel needs ∠CTE");

  const hAngles = q38.highlights["h-given-angles"];
  const cetAngle = (hAngles.angles || []).find(
    (a) => a.vertex === "E" && ((a.arm1 === "C" && a.arm2 === "T") || (a.arm1 === "T" && a.arm2 === "C")),
  );
  assert.ok(cetAngle && cetAngle.label === "95°", "h-given-angles needs ∠CET = 95°");
});

test("computeLabCrop locks the exact same viewBox across clean and auxiliary-line stages", () => {
  for (const proto of LAB_PROTOTYPES) {
    const q = bank.find((item) => item.id === proto.questionId);
    const stage3Aux = proto.backwardNodes.flatMap((n) => n.unlockAuxOps || []);
    const fixedCrop = computeLabCrop(q.figure.ops, stage3Aux);

    const clean = buildLabFigureModel(q.figure.ops, [], fixedCrop);
    const withAux = buildLabFigureModel(q.figure.ops, stage3Aux, fixedCrop);

    assert.equal(clean.viewBox, withAux.viewBox);

    for (const model of [clean, withAux]) {
      assert.match(model.svg, /^<svg\b/);
      const attr = model.svg.match(/viewBox="([^"]+)"/)?.[1];
      assert.equal(attr, model.viewBox);
    }

    if (stage3Aux.length > 0) {
      assert.match(withAux.svg, /#dc2626/);
    }
  }
});

test("all bilingual prose and TeX lines in Wave 1 render cleanly without raw TeX, ** markdown, or KaTeX errors", () => {
  const leaked = /\$|\\dfrac|\\frac|\\angle|\\sqrt|\\circ|\\parallel|\\triangle/;
  const texts = [];

  const pushBilingual = (label, obj) => {
    if (!obj) return;
    for (const lang of ["zh-HK", "en"]) {
      if (obj[lang]) texts.push([`${label}.${lang}`, obj[lang]]);
    }
  };

  for (const proto of LAB_PROTOTYPES) {
    pushBilingual(`${proto.id}.badge`, proto.badge);
    pushBilingual(`${proto.id}.title`, proto.title);
    pushBilingual(`${proto.id}.summary`, proto.summary);
    pushBilingual(`${proto.id}.takeaway`, proto.takeaway);
    pushBilingual(`${proto.id}.commonTrap`, proto.commonTrap);

    for (const seg of proto.stemSegments) pushBilingual(`${proto.id}.stem`, seg.text);
    for (const dm of proto.directMarks) {
      pushBilingual(`${proto.id}.${dm.id}.kindLabel`, dm.kindLabel);
      pushBilingual(`${proto.id}.${dm.id}.stemFact`, dm.stemFact);
      pushBilingual(`${proto.id}.${dm.id}.markNote`, dm.markNote);
    }
    for (const t of proto.translations) {
      pushBilingual(`${proto.id}.${t.id}.cue`, t.cue);
      pushBilingual(`${proto.id}.${t.id}.translation`, t.translation);
      pushBilingual(`${proto.id}.${t.id}.figureAction`, t.figureAction);
      for (const chip of t.reasonChips) pushBilingual(`${proto.id}.${chip.id}`, chip.label);
    }
    for (const n of proto.backwardNodes) {
      pushBilingual(`${proto.id}.${n.id}.targetExpr`, n.targetExpr);
      pushBilingual(`${proto.id}.${n.id}.questionPrompt`, n.questionPrompt);
      pushBilingual(`${proto.id}.${n.id}.move`, n.move);
      pushBilingual(`${proto.id}.${n.id}.needsLabel`, n.needsLabel);
      for (const chip of n.reasonChips) pushBilingual(`${proto.id}.${chip.id}`, chip.label);
    }
    for (const s of proto.forwardSteps) {
      pushBilingual(`${proto.id}.step${s.step}.title`, s.title);
      pushBilingual(`${proto.id}.step${s.step}.explanation`, s.explanation);
      for (const chip of s.reasonChips) pushBilingual(`${proto.id}.${chip.id}`, chip.label);
      for (const line of stepLines(s.latex)) {
        const rawHtml = renderStepProseHtml(line);
        assert.equal(
          /#cc0000|rgb\(204,\s*0,\s*0\)/i.test(rawHtml),
          false,
          `${proto.id} step ${s.step} KaTeX unsupported macro (#cc0000): ${line}`,
        );
        const html = rawHtml.replace(/&#36;/g, "").replace(/<svg[\s\S]*?<\/svg>/g, "");
        assert.ok(!html.includes("katex-error"), `${proto.id} step ${s.step} KaTeX error: ${line}`);
        assert.equal(leaked.test(html), false, `${proto.id} step ${s.step} leaked TeX: ${line}`);
      }
    }
    for (const d of proto.distractors) {
      pushBilingual(`${proto.id}.dist${d.choice}.why`, d.why);
      pushBilingual(`${proto.id}.dist${d.choice}.check`, d.check);
    }
    for (const [hlId, spec] of Object.entries(proto.highlights)) {
      pushBilingual(`${proto.id}.${hlId}.caption`, spec.caption);
    }
  }

  for (const [label, raw] of texts) {
    assert.equal(/\*\*/.test(raw), false, `${label} must not contain raw markdown **`);
    const rawHtml = renderRichMathHtml(raw);
    assert.equal(
      /#cc0000|rgb\(204,\s*0,\s*0\)/i.test(rawHtml),
      false,
      `${label} KaTeX unsupported macro (#cc0000): ${raw}`,
    );
    const html = rawHtml.replace(/&#36;/g, "").replace(/<svg[\s\S]*?<\/svg>/g, "");
    assert.ok(!html.includes("katex-error"), `${label} KaTeX error: ${raw}`);
    assert.equal(leaked.test(html), false, `${label} leaked TeX: ${raw}`);
  }
});

test("Wave 1 respects Solve-It syllabus rules and forbids 弦切角 terminology", () => {
  assert.deepEqual(syllabusWarnings(LAB_PROTOTYPES), []);
  assert.deepEqual(terminologyWarnings(LAB_PROTOTYPES), []);
  assert.ok(JSON.stringify(LAB_PROTOTYPES).includes("交錯弓形的圓周角"));
  assert.ok(terminologyWarnings({ bad: "使用弦切角" }).length > 0);
});

test("geometry proof reason extractor maps HKDSE reasons accurately and covers all 64 guided walkthroughs", () => {
  const sampleChecks = [
    ["交錯弓形的圓周角與內錯角", "∠ in alt. segment"],
    ["平行線內錯角及同位角", "alt. ∠s, // lines"],
    ["圓內接四邊形對角互補", "opp. ∠s, cyclic quad."],
    ["半圓上的圓周角得 90°", "∠ in semi-circle"],
    ["相似三角形 (AAA) 對應邊成比例", "AAA"],
    ["全等三角形 (SAS)", "SAS"],
    ["由畢氏定理求斜邊", "Pyth. theorem"],
    ["$\\angle CAE=\\angle DBE$（內錯$\\angle$，$AC // DB$）", "alt. ∠s, // lines"],
    ["$\\angle AEC=\\angle BED$（對頂$\\angle$）", "vert. opp. ∠s"],
    ["$\\angle ACE=\\angle BDE\\ (\\angle$之和$\\triangle$)", "∠ sum of △"],
    ["等弧對等圓心角", "equal arcs, equal ∠s"],
    ["等弦對等圓周角", "equal chords, equal ∠s"],
    ["等弦與圓心等距", "equal chords, equidistant from centre"],
    ["菱形性質與平行線內錯角", "prop. of rhombus"],
  ];
  for (const [input, expectedEn] of sampleChecks) {
    const reasons = extractGeometryProofReasons(input);
    assert.ok(
      reasons.some((r) => r.en === expectedEn),
      `Expected "${expectedEn}" from "${input}", got ${JSON.stringify(reasons)}`,
    );
  }

  const converseOnly = extractGeometryProofReasons("利用畢氏定理的逆定理證直角");
  assert.deepEqual(
    converseOnly.map((r) => r.id),
    ["converse-pyth"],
  );

  const semiCircleConverseOnly = extractGeometryProofReasons("半圓上的圓周角逆定理證得直徑");
  assert.deepEqual(
    semiCircleConverseOnly.map((r) => r.id),
    ["converse-semi-circle"],
  );

  assert.deepEqual(extractGeometryProofReasons("解出 m = 1 cm²，四邊相加得 100"), []);

  for (const proto of LAB_PROTOTYPES) {
    let cardsWithReasons = 0;
    for (const t of proto.translations) {
      const reasons = resolveCardProofReasons({
        proofReasons: t.proofReasons,
        texts: [t.cue["zh-HK"], t.translation["zh-HK"], ...t.reasonChips.map((c) => c.label["zh-HK"])],
      });
      if (reasons.length > 0) cardsWithReasons += 1;
      for (const r of reasons) {
        assert.ok(r.en.length > 0 && !/弦切角/.test(r.zh));
      }
    }
    for (const n of proto.backwardNodes) {
      const reasons = resolveCardProofReasons({
        proofReasons: n.proofReasons,
        texts: [n.targetExpr["zh-HK"], n.move["zh-HK"], ...n.reasonChips.map((c) => c.label["zh-HK"])],
      });
      if (reasons.length > 0) cardsWithReasons += 1;
      for (const r of reasons) {
        assert.ok(r.en.length > 0 && !/弦切角/.test(r.zh));
      }
    }
    for (const s of proto.forwardSteps) {
      const reasons = resolveCardProofReasons({
        proofReasons: s.proofReasons,
        texts: [s.title["zh-HK"], s.explanation["zh-HK"], ...s.reasonChips.map((c) => c.label["zh-HK"])],
      });
      if (reasons.length > 0) cardsWithReasons += 1;
      for (const r of reasons) {
        assert.ok(r.en.length > 0 && !/弦切角/.test(r.zh));
      }
    }
    assert.ok(cardsWithReasons >= 4, `${proto.id}: expected >= 4 cards with proof reasons, got ${cardsWithReasons}`);
  }
});

test("every Stage 3 backwardNode across all 64 questions has plain-Unicode bilingual reasoning and Stages 2–3 have zero computed numeric spoilers", () => {
  const numRe = /\b\d+(?:\.\d+)?\b/g;
  const universalConstants = new Set(["0", "1", "2", "3", "4", "5", "60", "90", "180", "360"]);
  let totalBackwardNodes = 0;

  for (const proto of LAB_PROTOTYPES) {
    const q = bank.find((item) => item.id === proto.questionId);
    assert.ok(q, `Missing bank question for ${proto.questionId}`);
    const model = buildLabFigureModel(q.figure?.ops || []);
    const allowed = extractAllowedGivenNumbers(proto.directMarks, [
      q.stem,
      q.stemZh,
      ...(model.figureTexts || []),
    ]);

    const assertNoComputedSpoiler = (label, text) => {
      const unexpected = [...String(text || "").matchAll(numRe)]
        .map((m) => m[0])
        .filter((n) => !allowed.has(n) && !universalConstants.has(n));
      assert.equal(
        unexpected.length,
        0,
        `${proto.questionId} ${label} leaks computed numeric spoiler(s) ${JSON.stringify(unexpected)}: ${text}`,
      );
    };

    for (const t of proto.translations) {
      assertNoComputedSpoiler(`T:${t.id}.translation.zh`, t.translation["zh-HK"]);
      assertNoComputedSpoiler(`T:${t.id}.translation.en`, t.translation.en);
      assertNoComputedSpoiler(`T:${t.id}.figureAction.zh`, t.figureAction["zh-HK"]);
      assertNoComputedSpoiler(`T:${t.id}.figureAction.en`, t.figureAction.en);
      for (const chip of t.reasonChips) {
        assertNoComputedSpoiler(`T:${t.id}.chip.${chip.id}.zh`, chip.label["zh-HK"]);
        assertNoComputedSpoiler(`T:${t.id}.chip.${chip.id}.en`, chip.label.en);
      }
    }

    for (const node of proto.backwardNodes) {
      totalBackwardNodes += 1;
      assert.ok(node.reasoning, `${proto.questionId} ${node.id}: missing bilingual reasoning link`);
      for (const slot of ["from", "theorem", "to"]) {
        for (const loc of ["zh-HK", "en"]) {
          const val = node.reasoning[slot]?.[loc];
          assert.ok(
            typeof val === "string" && val.trim().length > 0,
            `${proto.questionId} ${node.id}: empty reasoning.${slot}.${loc}`,
          );
          assert.ok(
            !/[$\\]/.test(val),
            `${proto.questionId} ${node.id}: reasoning.${slot}.${loc} must use plain Unicode (no $ or \\): ${val}`,
          );
          assertNoComputedSpoiler(`B:${node.id}.reasoning.${slot}.${loc}`, val);
        }
      }
      assertNoComputedSpoiler(`B:${node.id}.targetExpr.zh`, node.targetExpr["zh-HK"]);
      assertNoComputedSpoiler(`B:${node.id}.targetExpr.en`, node.targetExpr.en);
      assertNoComputedSpoiler(`B:${node.id}.questionPrompt.zh`, node.questionPrompt["zh-HK"]);
      assertNoComputedSpoiler(`B:${node.id}.questionPrompt.en`, node.questionPrompt.en);
      assertNoComputedSpoiler(`B:${node.id}.move.zh`, node.move["zh-HK"]);
      assertNoComputedSpoiler(`B:${node.id}.move.en`, node.move.en);
      if (node.needsLabel) {
        assertNoComputedSpoiler(`B:${node.id}.needsLabel.zh`, node.needsLabel["zh-HK"]);
        assertNoComputedSpoiler(`B:${node.id}.needsLabel.en`, node.needsLabel.en);
      }
      for (const chip of node.reasonChips) {
        assertNoComputedSpoiler(`B:${node.id}.chip.${chip.id}.zh`, chip.label["zh-HK"]);
        assertNoComputedSpoiler(`B:${node.id}.chip.${chip.id}.en`, chip.label.en);
      }
    }
  }

  assert.ok(totalBackwardNodes >= 200, `Expected >= 200 backward nodes across 64 questions, got ${totalBackwardNodes}`);
});


