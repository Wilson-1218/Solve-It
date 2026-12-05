import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { renderRichMathHtml, renderStepProseHtml, stepLines } from "../lib/math/rich-math.ts";
import {
  angleWedgeGeometry,
  buildLabFigureModel,
  circleArcPath,
  computeLabCrop,
  parallelChevronPaths,
  polygonCentroid,
  segmentMidpoint,
} from "../lib/lab/figure-render.mjs";
import { LAB_PROTOTYPES } from "../lib/lab/prototypes.ts";
import { syllabusWarnings } from "../lib/solution/schema.ts";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));

test("both /lab prototypes map to real 2026 P2 MC questions with 4 choices and figure ops", () => {
  assert.equal(LAB_PROTOTYPES.length, 2);
  assert.deepEqual(
    LAB_PROTOTYPES.map((p) => p.questionId),
    ["dse-2026-p2-q38", "dse-2026-p2-q18"],
  );

  for (const proto of LAB_PROTOTYPES) {
    const q = bank.find((item) => item.id === proto.questionId);
    assert.ok(q, `missing question ${proto.questionId}`);
    assert.equal(q.year, 2026);
    assert.equal(q.paper, "P2");
    assert.equal(q.type, "mc");
    assert.equal(q.choices?.length, 4);
    assert.ok(Array.isArray(q.figure?.ops) && q.figure.ops.length > 0);
  }
});

test("every direct mark, highlight reference, and vertex id in /lab prototypes is valid", () => {
  for (const proto of LAB_PROTOTYPES) {
    const q = bank.find((item) => item.id === proto.questionId);
    assert.ok(Array.isArray(proto.directMarks) && proto.directMarks.length > 0, `${proto.id}: needs directMarks`);

    for (const dm of proto.directMarks) {
      assert.ok(proto.highlights[dm.highlightId], `${proto.id} ${dm.id}: missing highlight`);
      assert.ok(Array.isArray(dm.markOps) && dm.markOps.length > 0, `${proto.id} ${dm.id}: needs markOps`);
      for (const op of dm.markOps) {
        assert.equal(op.role, "solution", `${proto.id} ${dm.id}: op missing role solution`);
        assert.equal(op.solutionStep, 1, `${proto.id} ${dm.id}: direct mark op should be solutionStep 1`);
      }
    }

    const allMarks = proto.directMarks.flatMap((dm) => dm.markOps);
    const allAux = proto.backwardNodes.flatMap((n) => n.unlockAuxOps || []);
    const allOps = [...allMarks, ...allAux];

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

    const crop = computeLabCrop(q.figure.ops, allOps);
    const model = buildLabFigureModel(q.figure.ops, allOps, crop);
    const pts = model.pointsById;

    for (const [hlId, spec] of Object.entries(proto.highlights)) {
      for (const poly of spec.polygons || []) {
        assert.ok(poly.points.length >= 3, `${proto.id} ${hlId}: polygon needs >=3 pts`);
        const resolved = poly.points.map((id) => {
          assert.ok(pts[id], `${proto.id} ${hlId}: unknown polygon vertex ${id}`);
          return pts[id];
        });
        const c = polygonCentroid(resolved);
        assert.ok(Number.isFinite(c.x) && Number.isFinite(c.y));
      }

      for (const seg of spec.segments || []) {
        assert.ok(pts[seg.a], `${proto.id} ${hlId}: unknown segment vertex ${seg.a}`);
        assert.ok(pts[seg.b], `${proto.id} ${hlId}: unknown segment vertex ${seg.b}`);
        const mid = segmentMidpoint(pts[seg.a], pts[seg.b], seg.labelOffset);
        assert.ok(Number.isFinite(mid.x) && Number.isFinite(mid.y));
        if (seg.parallelCount) {
          const chevrons = parallelChevronPaths(pts[seg.a], pts[seg.b], seg.parallelCount);
          assert.equal(chevrons.length, seg.parallelCount);
          for (const d of chevrons) assert.ok(!/NaN|Infinity/.test(d));
        }
      }

      for (const ang of spec.angles || []) {
        assert.ok(pts[ang.vertex], `${proto.id} ${hlId}: unknown angle vertex ${ang.vertex}`);
        assert.ok(pts[ang.arm1], `${proto.id} ${hlId}: unknown angle arm1 ${ang.arm1}`);
        assert.ok(pts[ang.arm2], `${proto.id} ${hlId}: unknown angle arm2 ${ang.arm2}`);
        const geom = angleWedgeGeometry(
          pts[ang.vertex],
          pts[ang.arm1],
          pts[ang.arm2],
          ang.radius ?? 28,
          20,
          Boolean(ang.reflex),
        );
        assert.ok(!/NaN|Infinity/.test(geom.wedgePath), `${proto.id} ${hlId}: invalid wedgePath`);
        assert.ok(!/NaN|Infinity/.test(geom.arcPath), `${proto.id} ${hlId}: invalid arcPath`);
        assert.ok(!/NaN|Infinity/.test(geom.doubleArcPath), `${proto.id} ${hlId}: invalid doubleArcPath`);
        assert.ok(Number.isFinite(geom.labelX) && Number.isFinite(geom.labelY));
      }

      for (const arc of spec.circleArcs || []) {
        assert.ok(pts[arc.centerId], `${proto.id} ${hlId}: unknown arc center ${arc.centerId}`);
        assert.ok(pts[arc.from], `${proto.id} ${hlId}: unknown arc from ${arc.from}`);
        assert.ok(pts[arc.to], `${proto.id} ${hlId}: unknown arc to ${arc.to}`);
        const geom = circleArcPath(pts[arc.centerId], pts[arc.from], pts[arc.to], Boolean(arc.major));
        assert.ok(!/NaN|Infinity/.test(geom.path), `${proto.id} ${hlId}: invalid circle arc path`);
        assert.ok(Number.isFinite(geom.midX) && Number.isFinite(geom.midY));
      }

      for (const pt of spec.points || []) {
        assert.ok(pts[pt.id], `${proto.id} ${hlId}: unknown point ${pt.id}`);
      }
    }
  }
});

test("computeLabCrop locks the exact same viewBox across clean, direct-marked, and auxiliary stages", () => {
  for (const proto of LAB_PROTOTYPES) {
    const q = bank.find((item) => item.id === proto.questionId);
    const stage1Marks = proto.directMarks.flatMap((dm) => dm.markOps);
    const stage3Aux = proto.backwardNodes.flatMap((n) => n.unlockAuxOps || []);
    const allOps = [...stage1Marks, ...stage3Aux];
    const fixedCrop = computeLabCrop(q.figure.ops, allOps);

    const clean = buildLabFigureModel(q.figure.ops, [], fixedCrop);
    const marked = buildLabFigureModel(q.figure.ops, stage1Marks, fixedCrop);
    const withAux = buildLabFigureModel(q.figure.ops, allOps, fixedCrop);

    assert.equal(clean.viewBox, marked.viewBox);
    assert.equal(marked.viewBox, withAux.viewBox);

    for (const model of [clean, marked, withAux]) {
      assert.match(model.svg, /^<svg\b/);
      const attr = model.svg.match(/viewBox="([^"]+)"/)?.[1];
      assert.equal(attr, model.viewBox);
    }

    // Stage 1 alone renders crimson (#dc2626); adding step-2 aux turns step-1 blue (#2563eb) and step-2 crimson (#dc2626).
    assert.match(marked.svg, /#dc2626/);
    assert.match(withAux.svg, /#dc2626/);
    assert.match(withAux.svg, /#2563eb/);
  }
});

test("all bilingual prose and TeX lines in /lab prototypes render cleanly without raw TeX or KaTeX errors", () => {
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
        const html = renderStepProseHtml(line).replace(/&#36;/g, "");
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
    const html = renderRichMathHtml(raw).replace(/&#36;/g, "");
    assert.ok(!html.includes("katex-error"), `${label} KaTeX error: ${raw}`);
    assert.equal(leaked.test(html), false, `${label} leaked TeX: ${raw}`);
  }
});

test("/lab prototypes respect Solve-It syllabus rules", () => {
  assert.deepEqual(syllabusWarnings(LAB_PROTOTYPES), []);
});
