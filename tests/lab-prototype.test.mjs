import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { buildLabFigureModel, computeLabCrop, computeLabPoints, curvedRegionPath, dedupeDiagramOps } from "../lib/lab/figure-render.mjs";
import { extractAllowedGivenNumbers, isComputedNumericLabel, normalizeHighlightForStage, resolveOverlayForLocale } from "../lib/lab/highlight-sanitize.ts";
import { LAB_PROTOTYPES } from "../lib/lab/prototypes.ts";
import { LAB_BUILD_PROTOTYPES } from "../lib/lab/lab-build-prototypes.ts";
import { terminologyWarnings } from "../lib/lab/syllabus.ts";
import { renderRichMathHtml } from "../lib/math/rich-math.ts";

const CJK_RE = /[\u3400-\u9fff]/;

function loadBankMap() {
  const bankPath = path.resolve(process.cwd(), "lib/bank/all-questions.json");
  const bank = JSON.parse(fs.readFileSync(bankPath, "utf8"));
  return Object.fromEntries(bank.map((q) => [q.id, q]));
}

function collectOverlayLabels(spec, locale) {
  const resolved = resolveOverlayForLocale(spec, locale);
  const labels = [];
  for (const p of resolved.polygons || []) if (p.label) labels.push({ label: p.label, tone: p.tone });
  for (const sec of resolved.sectors || []) if (sec.label) labels.push({ label: sec.label, tone: sec.tone });
  for (const s of resolved.segments || []) if (s.label) labels.push({ label: s.label, tone: s.tone });
  for (const a of resolved.angles || []) if (a.label) labels.push({ label: a.label, tone: a.tone, rightAngle: a.rightAngle });
  for (const c of resolved.circleArcs || []) if (c.label) labels.push({ label: c.label, tone: c.tone });
  for (const pt of resolved.points || []) if (pt.label) labels.push({ label: pt.label, tone: pt.tone });
  return labels;
}

function collectOverlayTones(spec) {
  const tones = [];
  for (const p of spec.polygons || []) tones.push({ tone: p.tone, dashed: Boolean(p.dashed) });
  for (const sec of spec.sectors || []) tones.push({ tone: sec.tone, dashed: Boolean(sec.dashed) });
  for (const s of spec.segments || []) tones.push({ tone: s.tone, dashed: Boolean(s.dashed) });
  for (const a of spec.angles || []) tones.push({ tone: a.tone, dashed: false });
  for (const c of spec.circleArcs || []) tones.push({ tone: c.tone, dashed: false });
  for (const pt of spec.points || []) tones.push({ tone: pt.tone, dashed: false });
  return tones;
}

function collectVertexRefs(spec) {
  const ids = new Set();
  for (const p of spec.polygons || []) for (const id of p.points) ids.add(id);
  for (const sec of spec.sectors || []) {
    ids.add(sec.centerId);
    ids.add(sec.from);
    ids.add(sec.to);
    if (sec.via) ids.add(sec.via);
  }
  for (const s of spec.segments || []) { ids.add(s.a); ids.add(s.b); }
  for (const a of spec.angles || []) { ids.add(a.vertex); ids.add(a.arm1); ids.add(a.arm2); }
  for (const c of spec.circleArcs || []) { ids.add(c.centerId); ids.add(c.from); ids.add(c.to); }
  for (const cir of spec.circles || []) ids.add(cir.centerId);
  for (const pt of spec.points || []) ids.add(pt.id);
  return [...ids];
}

test("v2 Cinema prototypes have valid structure, checkpoints, and bank linkage", () => {
  const bankById = loadBankMap();
  assert.ok(LAB_PROTOTYPES.length >= 2, "Expected at least 2 gold-standard cinema prototypes");

  for (const proto of LAB_PROTOTYPES) {
    const q = bankById[proto.questionId];
    assert.ok(q, `Bank question ${proto.questionId} must exist`);
    const baseOps = (proto.customBaseOps?.length ? proto.customBaseOps : q.figure?.ops) || [];
    assert.ok(baseOps.length > 0, `${proto.id} must have figure ops or customBaseOps`);

    const setupFrames = proto.frames.filter((f) => f.phase === "setup");
    const solveFrames = proto.frames.filter((f) => f.phase === "solve");
    assert.ok(setupFrames.length >= 1, `${proto.id} needs >= 1 setup frame`);
    assert.ok(solveFrames.length >= 1, `${proto.id} needs >= 1 solve frame`);

    // Setup frames must come strictly before solve frames (2-segment cinema bar!)
    const firstSolveIdx = proto.frames.findIndex((f) => f.phase === "solve");
    for (let i = firstSolveIdx; i < proto.frames.length; i += 1) {
      assert.equal(proto.frames[i].phase, "solve", `${proto.id} has setup frame after solve frame`);
    }

    // At least 1 turning-point checkpoint in Part 1 (except prototypes with 0 checkpoints by design, e.g. dse-2014-p2-q17)
    const checkpoints = setupFrames.filter((f) => Boolean(f.checkpoint));
    if (proto.id !== "dse-2014-p2-q17") {
      assert.ok(checkpoints.length >= 1, `${proto.id} must include >= 1 Part 1 checkpoint`);
    }
    for (const { checkpoint } of checkpoints) {
      assert.ok(checkpoint.options.length >= 2, `${proto.id} checkpoint needs >= 2 options`);
      const correctCount = checkpoint.options.filter((o) => o.correct).length;
      assert.equal(correctCount, 1, `${proto.id} checkpoint ${checkpoint.id} must have exactly 1 correct option`);
    }
  }
});

test("stem givenHighlights are 100% pure givens (zero derived/auxiliary spoilers or dashed aux lines)", () => {
  for (const proto of LAB_PROTOTYPES) {
    for (const seg of proto.stemSegments) {
      if (seg.givenId) {
        assert.ok(
          proto.givenHighlights[seg.givenId],
          `${proto.id} stemSegment references missing givenId ${seg.givenId}`,
        );
      }
    }
    for (const [gid, spec] of Object.entries(proto.givenHighlights)) {
      for (const { tone, dashed } of collectOverlayTones(spec)) {
        assert.notEqual(tone, "derived", `${proto.id} givenHighlight ${gid} leaked derived tone`);
        assert.notEqual(tone, "auxiliary", `${proto.id} givenHighlight ${gid} leaked auxiliary tone`);
        assert.equal(dashed, false, `${proto.id} givenHighlight ${gid} leaked dashed aux line`);
      }
    }
  }
});

test("Part 1 (setup) frames enforce zero computed numeric spoilers and pure edge ratios for ratio-area", () => {
  const bankById = loadBankMap();

  for (const proto of LAB_PROTOTYPES) {
    const q = bankById[proto.questionId];
    const allowed = extractAllowedGivenNumbers(proto.givenHighlights, [q.stem, q.stemZh]);

    for (const frame of proto.frames.filter((f) => f.phase === "setup")) {
      for (const { tone } of collectOverlayTones(frame.highlight)) {
        assert.notEqual(tone, "derived", `${proto.id} setup frame ${frame.id} must not use derived tone`);
      }
      for (const item of collectOverlayLabels(frame.highlight, "zh-HK")) {
        assert.equal(
          isComputedNumericLabel(item.label, allowed, {
            isRightAngle: Boolean(item.rightAngle),
            isTargetTone: item.tone === "target",
          }),
          false,
          `${proto.id} setup frame ${frame.id} leaked computed number "${item.label}"`,
        );
      }
      if (proto.strategy === "ratio-area") {
        const text = `${frame.subtitle["zh-HK"]} ${frame.formula?.["zh-HK"] || ""} ${frame.subtitle.en} ${frame.formula?.en || ""}`;
        assert.equal(
          /Area\(|面積/.test(text),
          false,
          `${proto.id} ratio-area setup frame ${frame.id} must not mention area: ${text}`,
        );
      }
    }
  }
});

test("STRICT zero-CJK-in-EN gate across every English field and English diagram label", () => {
  for (const proto of LAB_PROTOTYPES) {
    const enFields = [
      ["badge.en", proto.badge.en],
      ["title.en", proto.title.en],
      ["topicTag.en", proto.topicTag.en],
      ["partLabels.setup.en", proto.partLabels.setup.en],
      ["partLabels.solve.en", proto.partLabels.solve.en],
      ["finalTakeaway.en", proto.finalTakeaway.en],
      ...proto.stemSegments.map((s, i) => [`stemSegments[${i}].en`, s.text.en]),
    ];

    for (const [gid, spec] of Object.entries(proto.givenHighlights)) {
      enFields.push([`givenHighlights.${gid}.caption.en`, spec.caption.en]);
      for (const item of collectOverlayLabels(spec, "en")) {
        enFields.push([`givenHighlights.${gid}.label.en`, item.label]);
      }
    }
    for (const item of collectOverlayLabels(proto.targetHighlight, "en")) {
      enFields.push(["targetHighlight.label.en", item.label]);
    }

    for (const frame of proto.frames) {
      enFields.push([`${frame.id}.subtitle.en`, frame.subtitle.en]);
      if (frame.formula) enFields.push([`${frame.id}.formula.en`, frame.formula.en]);
      if (frame.callout?.theorem) enFields.push([`${frame.id}.callout.theorem.en`, frame.callout.theorem.en]);
      if (frame.callout?.custom) enFields.push([`${frame.id}.callout.custom.en`, frame.callout.custom.en]);
      if (frame.checkpoint) {
        enFields.push([`${frame.id}.checkpoint.prompt.en`, frame.checkpoint.prompt.en]);
        for (const opt of frame.checkpoint.options) {
          enFields.push([`${frame.id}.checkpoint.${opt.id}.label.en`, opt.label.en]);
          enFields.push([`${frame.id}.checkpoint.${opt.id}.hint.en`, opt.hint.en]);
        }
      }
      for (const item of collectOverlayLabels(frame.highlight, "en")) {
        enFields.push([`${frame.id}.highlight.label.en`, item.label]);
      }
      if (frame.persistOverlay) {
        for (const item of collectOverlayLabels(frame.persistOverlay, "en")) {
          enFields.push([`${frame.id}.persistOverlay.label.en`, item.label]);
        }
      }
    }

    for (const [field, value] of enFields) {
      assert.equal(
        CJK_RE.test(value),
        false,
        `${proto.id} leaked CJK into EN field ${field}: "${value}"`,
      );
    }
  }
});

function collectArrowVertexRefs(spec) {
  const ids = [];
  for (const arr of spec.arrows || []) {
    for (const anchor of [arr.from, arr.to]) {
      if (anchor.kind === "point") ids.push(anchor.id);
      else if (anchor.kind === "segment") ids.push(anchor.a, anchor.b);
      else if (anchor.kind === "polygon") ids.push(...anchor.points);
      else if (anchor.kind === "sector") {
        ids.push(anchor.centerId, anchor.from, anchor.to);
        if (anchor.via) ids.push(anchor.via);
      } else if (anchor.kind === "angle") ids.push(anchor.vertex, anchor.arm1, anchor.arm2);
    }
  }
  return ids;
}

test("every referenced vertex exists in Simple-Diagram figure and zero forbidden terms appear", () => {
  const bankById = loadBankMap();

  for (const proto of LAB_PROTOTYPES) {
    const q = bankById[proto.questionId];
    const templateOps =
      (proto.customBaseOps?.length ? proto.customBaseOps : q.figure?.ops) || [];
    const allAux = proto.frames.flatMap((f) => f.unlockAuxOps || []);
    const crop = computeLabCrop(templateOps, allAux);
    const model = buildLabFigureModel(templateOps, allAux, crop);
    const pts = computeLabPoints(templateOps, allAux, crop);
    assert.ok(model.svg.includes("<svg"), `${proto.id} SVG must render`);

    const allSpecs = [
      ...Object.values(proto.givenHighlights),
      proto.targetHighlight,
      ...proto.frames.map((f) => f.highlight),
      ...proto.frames.map((f) => f.persistOverlay).filter(Boolean),
    ];
    for (const spec of allSpecs) {
      for (const id of [...collectVertexRefs(spec), ...collectArrowVertexRefs(spec)]) {
        assert.ok(pts[id], `${proto.id} references unknown vertex "${id}"`);
      }
    }

    for (const frame of proto.frames) {
      // Strict 1-theorem-per-frame atomicity (no "+" combining two theorems in one frame)
      if (frame.callout?.theorem) {
        assert.equal(
          frame.callout.theorem.zh.includes("+"),
          false,
          `${proto.id} frame ${frame.id} combines 2 theorems in 1 frame: ${frame.callout.theorem.zh}`,
        );
      }
      // Relation arrow guardrail: max 2 arrows per frame; NO conceptual prose labels (only arithmetic multipliers/ratios like × 5/3 or 2 : 5)
      const arrows = frame.highlight.arrows || [];
      assert.ok(
        arrows.length <= 2,
        `${proto.id} frame ${frame.id} has ${arrows.length} arrows (max 2)`,
      );
      const ARITH_ARROW_LABEL_RE = /^[×÷+\-−·\d/:.\sk^²³()r]+$/i;
      for (const arr of arrows) {
        if (!arr.label) continue;
        const rawLabels = typeof arr.label === "string" ? [arr.label] : [arr.label["zh-HK"], arr.label.en];
        for (const text of rawLabels) {
          assert.equal(
            CJK_RE.test(text),
            false,
            `${proto.id} frame ${frame.id} arrow label must not contain CJK prose: "${text}"`,
          );
          assert.ok(
            ARITH_ARROW_LABEL_RE.test(text.trim()),
            `${proto.id} frame ${frame.id} arrow label must be a pure arithmetic/ratio expression (e.g. "× 5/3"), got: "${text}"`,
          );
        }
      }
      // KaTeX formula rendering validity (both zh-HK and en)
      if (frame.formula) {
        for (const loc of ["zh-HK", "en"]) {
          const html = renderRichMathHtml(frame.formula[loc]);
          assert.ok(html.length > 0, `${proto.id} frame ${frame.id} formula.${loc} rendered empty`);
          assert.equal(
            html.includes("katex-error"),
            false,
            `${proto.id} frame ${frame.id} formula.${loc} has KaTeX error: ${frame.formula[loc]}`,
          );
        }
      }
    }

    const fullText = JSON.stringify(proto);
    assert.equal(terminologyWarnings(fullText).length, 0, `${proto.id} has forbidden HKDSE terminology`);
    assert.equal(fullText.includes("大股"), false, `${proto.id} uses non-HK term 大股`);
    assert.equal(fullText.includes("cm ²"), false, `${proto.id} has broken 'cm ²' spacing`);
  }
});

test("v2 Cinema P0/P1 guardrails: zero title/checkpoint spoilers, staggered answers, complete summary metadata, and canonical chevrons", () => {
  const TITLE_SPOILERS = [/連弦/, /Join Chord/i, /統一連比/, /6k/, /15k/, /25k/, /輔助線/, /橋樑角/, /Bridge Angle/i];
  const OPTION_SPOILERS = [/[（(]/, /最小公倍數/, /\bLCM\b/i];
  const correctIndices = [];

  for (const proto of LAB_PROTOTYPES) {
    for (const pat of TITLE_SPOILERS) {
      assert.equal(pat.test(proto.title["zh-HK"]), false, `${proto.id} title.zh-HK leaked spoiler ${pat}: ${proto.title["zh-HK"]}`);
      assert.equal(pat.test(proto.title.en), false, `${proto.id} title.en leaked spoiler ${pat}: ${proto.title.en}`);
    }

    assert.ok((proto.setupSummary?.length || 0) >= 1, `${proto.id} must define setupSummary for Step Summary modal`);
    for (const [idx, item] of (proto.setupSummary || []).entries()) {
      if (item.badge) {
        assert.equal(CJK_RE.test(item.badge.en), false, `${proto.id} setupSummary[${idx}].badge.en has CJK`);
      }
      assert.equal(CJK_RE.test(item.text.en), false, `${proto.id} setupSummary[${idx}].text.en has CJK`);
      for (const loc of ["zh-HK", "en"]) {
        const html = renderRichMathHtml(item.text[loc]);
        assert.equal(html.includes("katex-error"), false, `${proto.id} setupSummary[${idx}].text.${loc} KaTeX error`);
      }
    }

    for (const frame of proto.frames) {
      if (frame.phase === "solve") {
        assert.ok(
          frame.callout?.theorem || frame.callout?.custom,
          `${proto.id} solve frame ${frame.id} must define callout theorem or custom badge for Step Summary`,
        );
      }
      if (frame.checkpoint) {
        const idx = frame.checkpoint.options.findIndex((o) => o.correct);
        assert.ok(idx > 0, `${proto.id} checkpoint ${frame.checkpoint.id} must not put correct answer at index 0`);
        correctIndices.push(idx);
        for (const opt of frame.checkpoint.options) {
          for (const pat of OPTION_SPOILERS) {
            assert.equal(pat.test(opt.label["zh-HK"]), false, `${proto.id} option ${opt.id} label.zh-HK has spoiler/parens: ${opt.label["zh-HK"]}`);
            assert.equal(pat.test(opt.label.en), false, `${proto.id} option ${opt.id} label.en has spoiler/parens: ${opt.label.en}`);
          }
        }
      }
    }
  }

  assert.ok(new Set(correctIndices).size >= 2, `Expected staggered checkpoint answer indices across prototypes, got [${correctIndices.join(", ")}]`);
});

test("curvedRegionPath builds exact sector & segment SVG paths with largeArcFlag, sweepFlag, and semicircle via", () => {
  const O = { x: 100, y: 100 };
  const A = { x: 200, y: 100 }; // angle 0
  const B = { x: 100, y: 200 }; // angle +pi/2 (90 deg clockwise on screen)
  const C = { x: 0, y: 100 };   // angle pi (semicircle from A)
  const Top = { x: 100, y: 0 }; // angle -pi/2
  const Bot = { x: 100, y: 200 };

  // 1. Minor sector OAB: M center L from A ... Z, largeArc=0, sweep=1
  const minorSec = curvedRegionPath(O, A, B, { kind: "sector" });
  assert.equal(minorSec.largeArcFlag, 0);
  assert.equal(minorSec.sweepFlag, 1);
  assert.match(minorSec.path, /^M100\.00,100\.00 L200\.00,100\.00 A100\.00,100\.00 0 0 1 100\.00,200\.00 Z$/);
  assert.ok(minorSec.centerX > 100 && minorSec.centerY > 100);

  // 2. Minor segment AB: M from A ... Z (closed by chord), largeArc=0, sweep=1
  const minorSeg = curvedRegionPath(O, A, B, { kind: "segment" });
  assert.equal(minorSeg.largeArcFlag, 0);
  assert.equal(minorSeg.sweepFlag, 1);
  assert.match(minorSeg.path, /^M200\.00,100\.00 A100\.00,100\.00 0 0 1 100\.00,200\.00 Z$/);
  assert.ok(minorSeg.centerX > 150 && minorSeg.centerY > 150);

  // 3. Major sector OAB: reflex arc (270 deg), flips largeArc=1 and sweep=0
  const majorSec = curvedRegionPath(O, A, B, { kind: "sector", major: true });
  assert.equal(majorSec.largeArcFlag, 1);
  assert.equal(majorSec.sweepFlag, 0);
  assert.match(majorSec.path, / 1 0 100\.00,200\.00 Z$/);
  assert.ok(majorSec.centerX < 100 && majorSec.centerY < 100);

  // 4. Semicircle disambiguation via intermediate point (Top vs Bot)
  const upperSemi = curvedRegionPath(O, A, C, { kind: "segment", via: Top });
  assert.equal(upperSemi.sweepFlag, 0);
  assert.ok(upperSemi.midY < 100);
  const lowerSemi = curvedRegionPath(O, A, C, { kind: "segment", via: Bot });
  assert.equal(lowerSemi.sweepFlag, 1);
  assert.ok(lowerSemi.midY > 100);

  // 5. Explicit clockwise override
  const cwMajor = curvedRegionPath(O, A, Top, { kind: "sector", clockwise: true });
  assert.equal(cwMajor.sweepFlag, 1);
  assert.equal(cwMajor.largeArcFlag, 1);
});

test("normalizeHighlightForStage sanitizes numeric sector labels in Part 1 and restores them in Part 2", () => {
  const spec = {
    id: "sec-test",
    caption: { "zh-HK": "弓形陰影", en: "Shaded segment" },
    sectors: [
      { kind: "segment", centerId: "O", from: "A", to: "B", tone: "target", label: { "zh-HK": "面積 = 12.5 cm²", en: "Area = 12.5 cm²" } },
    ],
  };
  const preSolve = normalizeHighlightForStage(spec, {
    stage: "setup",
    allowedGivenNumbers: new Set(["6"]),
    labelLocale: "en",
  });
  assert.equal(preSolve.sectors[0].label, "Area = ?");
  const solve = normalizeHighlightForStage(spec, {
    stage: "solve",
    allowedGivenNumbers: new Set(["6"]),
    labelLocale: "en",
  });
  assert.equal(solve.sectors[0].label, "Area = 12.5 cm²");
});

test("5-question QA fixes maintain expected steps, terminology, and angle label offsets", () => {
  const byId = Object.fromEntries(LAB_PROTOTYPES.map((p) => [p.id, p]));

  // 1. 2014 P2 Q17 (jr-23): atomic setup without confusing checkpoint
  const q14 = byId["dse-2014-p2-q17"];
  assert.ok(q14);
  assert.equal(
    q14.frames.filter((f) => f.phase === "setup" && Boolean(f.checkpoint)).length,
    0,
  );
  assert.equal(q14.frames[1].id, "s2-aux-ad");

  // 2. 2012 P2 Q41 (cp-11): ∠BOC / 144° offset shifted right & down cleanly
  const q12 = byId["dse-2012-p2-q41"];
  assert.ok(q12);
  const f4 = q12.frames.find((f) => f.id === "f4-boc");
  assert.ok(f4);
  const bocAngle = f4.highlight.angles?.find(
    (a) => a.vertex === "O" && a.arm1 === "B" && a.arm2 === "C",
  );
  assert.deepEqual(bocAngle?.labelOffset, [38, 43]);

  // 3. 2025 P2 Q22 (cp-11): explicit equal-arcs formation step present in Part 1 and Part 2
  const q25 = byId["dse-2025-p2-q22"];
  assert.ok(q25);
  assert.ok(q25.frames.some((f) => f.id === "s7-equal-arcs-form" && f.callout?.theorem?.zh === "等角對等弧"));
  assert.ok(q25.frames.some((f) => f.id === "f5-equal-arcs-form" && f.callout?.theorem?.zh === "等角對等弧"));

  // 4. 2023 P2 Q22 (cp-11): uses base angles of isosceles triangle instead of equal arcs detour
  const q23 = byId["dse-2023-p2-q22"];
  assert.ok(q23);
  const f1 = q23.frames.find((f) => f.id === "f1-base-x");
  assert.equal(f1?.callout?.theorem?.zh, "等腰三角形底角");
  assert.equal(f1?.callout?.theorem?.en, "base ∠s, isos. △");
  assert.equal(f1?.highlight?.circleArcs?.length ?? 0, 0);

  // 5. 2019 P2 Q39 (cp-11): alt segment steps do not mention arc AE / 弧 AE
  const q19 = byId["dse-2019-p2-q39"];
  assert.ok(q19);
  const q19Text = JSON.stringify(q19);
  assert.equal(/弧\s*AE|arc\s*AE/i.test(q19Text), false);
});

test("QA batch fixes (items 6-10) satisfy algebra, trigonometry, coordinates, labels, and HKDSE syllabus", () => {
  const byId = Object.fromEntries(LAB_PROTOTYPES.map((p) => [p.id, p]));

  // 6. 2022 P2 Q22: defines x = CD, y = CE and displays simultaneous linear equations before elimination
  const q22 = byId["dse-2022-p2-q22"];
  assert.ok(q22);
  const q22f6 = q22.frames.find((f) => f.id === "f6-corr-sides");
  const q22f7 = q22.frames.find((f) => f.id === "f7-final");
  assert.match(q22f6?.formula?.["zh-HK"] || "", /\\begin\{cases\}.*20x\s*-\s*13y\s*=\s*3575/s);
  assert.match(q22f7?.formula?.["zh-HK"] || "", /231x\s*=\s*168168/);

  // 7. 2015 P2 Q40: finds ∠E (sin E = 3/5) directly to solve r instead of similar triangles
  const q40 = byId["dse-2015-p2-q40"];
  assert.ok(q40);
  assert.ok(q40.frames.some((f) => f.id === "f3-angle-e" && /sin\\angle E/.test(f.formula?.["zh-HK"] || "")));
  assert.ok(q40.frames.some((f) => f.id === "f5-radius-trig" && /8\s*-\s*r/.test(f.formula?.["zh-HK"] || "")));
  assert.equal(JSON.stringify(q40).includes("OCE \\sim"), false);

  // 8. 2023 P2 Q16: point C lies accurately on circle c1 opposite A (AC is true diameter)
  const pts2023 = computeLabPoints([{ op: "insertTemplate", id: "2023-P2-Q16" }]);
  const rA = Math.hypot(pts2023.A.x - pts2023.O1.x, pts2023.A.y - pts2023.O1.y);
  const rC = Math.hypot(pts2023.C.x - pts2023.O1.x, pts2023.C.y - pts2023.O1.y);
  assert.equal(Math.abs(rC - rA) < 1e-6, true);

  // 9. 2020 P1 Q18: places 1547π circumference label outside circle and persists onto (b)(ii) Frame 7/10
  const q20 = byId["dse-2020-p1-q18"];
  assert.ok(q20);
  const q20f4 = q20.frames.find((f) => f.id === "f4-circumference");
  assert.ok(q20f4?.highlight?.points?.some((pt) => typeof pt.label === "object" && /1547π/.test(pt.label["zh-HK"])));
  assert.ok(q20f4?.persistOverlay?.points?.some((pt) => typeof pt.label === "object" && /1547π/.test(pt.label["zh-HK"])));

  // 10. 2018 P1 Q19: uses HKDSE simultaneous equations + Δ = 0 (no out-of-syllabus point-to-line distance formula)
  const q18 = byId["dse-2018-p1-q19"];
  assert.ok(q18);
  const q18Json = JSON.stringify(q18);
  assert.equal(/\\sqrt\{k\^2\s*\+\s*25\}|垂距|perpendicular distance/i.test(q18Json), false);
  const q18f2 = q18.frames.find((f) => f.id === "f2-r2-in-k");
  assert.match(q18f2?.formula?.["zh-HK"] || "", /\\Delta\s*=\s*0/);
});

test("lab-build progressive prototypes start blank, stage compact crops, use HKDSE methods, and keep EN 0-CJK", () => {
  assert.equal(LAB_BUILD_PROTOTYPES.length, 2);

  for (const proto of LAB_BUILD_PROTOTYPES) {
    assert.equal(proto.blankStart, true, proto.id);
    assert.equal(proto.customBaseOps?.length ?? 0, 0, `${proto.id} starts blank`);
    assert.ok(proto.givenBuildOps && Object.keys(proto.givenBuildOps).length >= 3, proto.id);

    // Every frame & callout EN text has zero CJK and zero forbidden 弦切角
    for (const f of proto.frames) {
      assert.equal(CJK_RE.test(f.subtitle.en), false, `${proto.id}/${f.id} subtitle.en`);
      if (f.formula?.en) assert.equal(CJK_RE.test(f.formula.en), false, `${proto.id}/${f.id} formula.en`);
      if (f.callout?.custom?.en) assert.equal(CJK_RE.test(f.callout.custom.en), false, `${proto.id}/${f.id} callout.en`);
      if (f.callout?.theorem?.en) assert.equal(CJK_RE.test(f.callout.theorem.en), false, `${proto.id}/${f.id} theorem.en`);
      if (f.checkpoint) {
        assert.equal(CJK_RE.test(f.checkpoint.prompt.en), false);
        for (const opt of f.checkpoint.options) {
          assert.equal(CJK_RE.test(opt.label.en), false);
          assert.equal(CJK_RE.test(opt.hint.en), false);
        }
      }
      assert.equal(JSON.stringify(f).includes("弦切角"), false);
    }

    // All vertices referenced in highlights resolve cleanly when all progressive ops are applied
    const allOps = dedupeDiagramOps([
      ...proto.frames.flatMap((f) => [...(f.unlockBaseOps || []), ...(f.unlockAuxOps || [])]),
      ...Object.values(proto.givenBuildOps || {}).flat(),
    ]);
    const pts = computeLabPoints([], allOps);
    for (const f of proto.frames) {
      for (const s of f.highlight.segments || []) {
        assert.ok(pts[s.a], `${proto.id}/${f.id} missing ${s.a}`);
        assert.ok(pts[s.b], `${proto.id}/${f.id} missing ${s.b}`);
      }
      for (const p of f.highlight.polygons || []) {
        for (const v of p.points) assert.ok(pts[v], `${proto.id}/${f.id} missing ${v}`);
      }
    }

    // Verify each stem givenBuildOps hover preview renders cleanly without duplicate IDs even alongside all frame ops
    const frameAllOps = proto.frames.flatMap((f) => [
      ...(f.unlockBaseOps || []),
      ...(f.unlockAuxOps || []),
    ]);
    for (const [givenKey, hoverOps] of Object.entries(proto.givenBuildOps || {})) {
      const hoverCrop = computeLabCrop(hoverOps, frameAllOps);
      const hoverPts = computeLabPoints(hoverOps, frameAllOps, hoverCrop);
      const hoverModel = buildLabFigureModel(hoverOps, [], hoverCrop);
      assert.ok(Object.keys(hoverPts).length > 0, `${proto.id} hover ${givenKey} produced no points`);
      assert.ok(hoverModel.svg.includes("<svg"), `${proto.id} hover ${givenKey} produced no SVG`);
    }

    // Verify no out-of-syllabus point-to-line perpendicular distance formula in either pilot
    const jsonAll = JSON.stringify(proto);
    assert.equal(/\\sqrt\{k\^2\s*\+\s*25\}|3\(56\)|perpendicular distance|垂距/i.test(jsonAll), false, proto.id);
  }

  // Verify staged crop groups start compactly zoomed and expand smoothly
  const [q19Build, q20Build] = LAB_BUILD_PROTOTYPES;
  const cropBoxArea = (ops) => {
    const c = computeLabCrop([], ops);
    return (c.maxX - c.minX) * (c.maxY - c.minY);
  };
  const opsUpToGroup = (proto, group) => {
    let last = -1;
    proto.frames.forEach((f, idx) => {
      if (f.cropGroup === group) last = idx;
    });
    return proto.frames.slice(0, last + 1).flatMap((f) => [...(f.unlockBaseOps || []), ...(f.unlockAuxOps || [])]);
  };
  assert.ok(cropBoxArea(opsUpToGroup(q19Build, "part-a")) < cropBoxArea(opsUpToGroup(q19Build, "part-b")));
  assert.ok(cropBoxArea(opsUpToGroup(q20Build, "part-a")) < cropBoxArea(opsUpToGroup(q20Build, "part-bi")));
  assert.ok(cropBoxArea(opsUpToGroup(q20Build, "part-bi")) < cropBoxArea(opsUpToGroup(q20Build, "part-bii")));
});





