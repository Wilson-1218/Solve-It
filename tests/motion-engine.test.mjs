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

  const zoomClip = resolveClipAtGlobalTime(MOTION_2026_P2_Q38.clips, 80);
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

test("Every registered MOTION_LESSONS entry satisfies geometry, SVG zero-CJK, MP3, and Cantonese TTS lexicon gates", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const { MOTION_LESSONS } = await import("../lib/motion/registry.ts");
  const {
    CANTONESE_TTS_AVOID_WORDS,
    assertNoAvoidedTtsWords,
    auditLessonTtsLexicon,
    findAvoidedTtsWords,
  } = await import("../lib/motion/cantonese-tts-lexicon.ts");

  assert.ok(MOTION_LESSONS.length >= 1, "MOTION_LESSONS must contain at least one lesson");

  // Lexicon sanity assertions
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

  for (const lesson of MOTION_LESSONS) {
    const scene = compileSimpleDiagramScene(lesson.baseOps);
    assert.ok(Object.keys(scene.points).length > 0, `${lesson.id}: compiled zero points`);

    // Forbidden terminology gate
    const rawJson = JSON.stringify(lesson);
    assert.equal(rawJson.includes("弦切角"), false, `${lesson.id}: forbidden term 弦切角 detected`);

    // Cantonese TTS avoid-word lexicon gate
    const lexiconIssues = auditLessonTtsLexicon(lesson);
    assert.deepEqual(
      lexiconIssues,
      [],
      `${lesson.id}: avoided Cantonese TTS words found: ${JSON.stringify(lexiconIssues)}`,
    );

    // Stem segment hover keys must exist in givenHighlights
    for (const segList of [lesson.stemSegmentsEn, lesson.stemSegmentsZh]) {
      if (!segList) continue;
      for (const seg of segList) {
        if (seg.givenKey) {
          assert.ok(
            lesson.givenHighlights?.[seg.givenKey],
            `${lesson.id}: stemSegment givenKey "${seg.givenKey}" missing in givenHighlights`,
          );
        }
      }
    }

    // Every clip must have valid audio file, non-empty narration, zero CJK inside SVG labels, and valid checkpoints
    for (const clip of lesson.clips) {
      assert.ok(clip.audioSrc && clip.audioSrc.startsWith("/audio/"), `${lesson.id}/${clip.id}: missing audioSrc`);
      const fullPath = path.join(process.cwd(), "public", clip.audioSrc);
      const stat = fs.statSync(fullPath);
      assert.ok(stat.size > 10_000, `${lesson.id}/${clip.id}: audio file too small (${stat.size} bytes)`);

      for (const stamp of clip.carryForward || []) {
        if ("label" in stamp && stamp.label) {
          assert.equal(
            /[\u4e00-\u9fff]/.test(stamp.label),
            false,
            `${lesson.id}/${clip.id}/${stamp.id}: carryForward SVG label "${stamp.label}" must not contain CJK`,
          );
        }
      }

      for (const action of clip.actions) {
        if ("label" in action && action.label) {
          assert.equal(
            /[\u4e00-\u9fff]/.test(action.label),
            false,
            `${lesson.id}/${clip.id}/${action.id}: SVG label "${action.label}" must not contain CJK`,
          );
        }
      }

      if (clip.checkpoint?.kind === "pick-angles") {
        const cp = clip.checkpoint;
        assert.equal(
          cp.hotspots.filter((h) => h.correct).length,
          cp.requiredCount,
          `${lesson.id}/${clip.id}: pick-angles correct hotspot count mismatch`,
        );
        for (const hs of cp.hotspots) {
          assert.ok(
            computeAngleArcGeo(scene.points, hs.vertex, hs.arm1, hs.arm2, hs.radius ?? 28),
            `${lesson.id}/${clip.id}/${hs.id}: failed angle arc geo`,
          );
          assert.equal(
            /[\u4e00-\u9fff]/.test(hs.label),
            false,
            `${lesson.id}/${clip.id}/${hs.id}: hotspot label "${hs.label}" must not contain CJK`,
          );
        }
      }
    }
  }
});

test("computeAngleArcGeo detects 90° right angles and builds perpendicular square paths", () => {
  const pts = {
    D: { x: 100, y: 100 },
    A: { x: 0, y: 100 },
    C: { x: 100, y: 200 },
    B: { x: 200, y: 150 },
  };
  const rightGeo = computeAngleArcGeo(pts, "D", "A", "C", 20);
  assert.ok(rightGeo);
  assert.equal(rightGeo.isRightAngle, true);
  assert.ok(Math.abs(rightGeo.angleDeg - 90) < 0.01);
  assert.match(rightGeo.rightAnglePath(1), /^M .* L .* L /);
  assert.match(rightGeo.rightAngleFillPath(1), /^M .* L .* L .* L .* Z$/);

  const acuteGeo = computeAngleArcGeo(pts, "D", "C", "B", 20);
  assert.ok(acuteGeo);
  assert.equal(acuteGeo.isRightAngle, false);
});

test("Cantonese TTS normalizer keeps safe geo tokens connected, spaces risky English-word traps, and enforces Z/zed & K/kay", async () => {
  const { normalizeCantoneseMathSpeech } = await import("../scripts/generate-motion-audio.mjs");
  const { CANTONESE_TTS_PRONUNCIATION_DICT } = await import("../lib/motion/cantonese-tts-lexicon.ts");

  assert.equal(
    normalizeCantoneseMathSpeech("求 △ADE 入面嘅 ∠DAE、∠DAT 同 ∠TAB，沿截線 AC 望 Z 字形內錯角"),
    "求 三角形 A D E 入面嘅 角 D A E、角 D A T 同 角 T A B，沿截線 AC 望 Z字形內錯角。",
  );
  assert.equal(
    normalizeCantoneseMathSpeech("把 AB 設為幾多 k，得到 CD : AB = 25k : 15k，對角線 ED : BD"),
    "把 AB 設為幾多 K，得到 CD比AB等於二十五 K比十五 K，對角線 ED比BD。",
  );
  assert.ok(CANTONESE_TTS_PRONUNCIATION_DICT.includes("Z/zed"));
  assert.ok(CANTONESE_TTS_PRONUNCIATION_DICT.includes("Z字形/zed字形"));
  assert.ok(CANTONESE_TTS_PRONUNCIATION_DICT.includes("k/kay"));
  assert.ok(CANTONESE_TTS_PRONUNCIATION_DICT.includes("K/kay"));
});

test("compileSimpleDiagramScene compiles Simple-Diagram semicircle/arc sectors (e.g. dse-2012-p2-q41)", async () => {
  const fs = await import("node:fs");
  const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
  const q = bank.find((x) => x.id === "dse-2012-p2-q41");
  assert.ok(q?.figure?.ops, "Expected dse-2012-p2-q41 figure ops");

  const scene = compileSimpleDiagramScene(q.figure.ops);
  assert.equal(scene.circles.length, 1, "Expected top circle ABC");
  assert.equal(scene.arcs.length, 1, "Expected semicircle PBQ arc");
  assert.equal(scene.arcs[0].centerId, "O");
  assert.match(scene.arcs[0].d, /^M .* A .* 0 0 1 /);
});

test("lightweight MOTION_LESSON_IDS catalog stays in 1:1 parity with MOTION_LESSONS registry", async () => {
  const { MOTION_LESSONS } = await import("../lib/motion/registry.ts");
  const { MOTION_LESSON_IDS, MOTION_LESSON_COUNT, hasMotionLesson } = await import(
    "../lib/motion/catalog.ts"
  );
  assert.equal(MOTION_LESSON_COUNT, MOTION_LESSONS.length);
  assert.deepEqual(
    [...MOTION_LESSON_IDS],
    MOTION_LESSONS.map((l) => l.id),
  );
  for (const lesson of MOTION_LESSONS) {
    assert.equal(hasMotionLesson(lesson.id), true);
  }
  assert.equal(hasMotionLesson("non-existent-q"), false);
});

test("LessonPicker metadata parser, facets, search, and grouping work across all registered lessons", async () => {
  const { MOTION_LESSONS } = await import("../lib/motion/registry.ts");
  const {
    parseLessonMeta,
    extractPickerFacets,
    filterAndGroupLessons,
    formatDurationCompact,
  } = await import("../lib/motion/picker-meta.ts");

  const metas = MOTION_LESSONS.map((l) => parseLessonMeta(l));
  assert.equal(metas.length, MOTION_LESSONS.length);

  const facets = extractPickerFacets(metas);
  const secA = facets.sections.find((s) => s.key === "P2-A");
  const secB = facets.sections.find((s) => s.key === "P2-B");
  const expectedA = metas.filter((m) => m.sectionKey === "P2-A").length;
  const expectedB = metas.filter((m) => m.sectionKey === "P2-B").length;
  const expectedP1 = metas.filter((m) => m.sectionKey === "P1").length;
  assert.equal(secA?.count ?? 0, expectedA);
  assert.equal(secB?.count ?? 0, expectedB);
  assert.equal((secA?.count ?? 0) + (secB?.count ?? 0) + expectedP1, MOTION_LESSONS.length);
  assert.ok(expectedA >= 11 && expectedB >= 12);
  assert.ok(facets.tags.some((t) => t.name === "切線" && t.count >= 9));
  assert.ok(facets.tags.some((t) => t.name === "弧長／等弧" && t.count >= 2));
  assert.ok(facets.categories.some((c) => c.name === "圓形求角" && c.count >= 27));
  assert.ok(facets.categories.some((c) => c.name === "面積比例" && c.count >= 1));

  const allGroups = filterAndGroupLessons(metas);
  assert.ok(allGroups.length >= 3, `Expected >= 3 groups across 圓形求角 & 面積比例, got ${allGroups.length}`);
  for (const group of allGroups) {
    for (let i = 1; i < group.items.length; i++) {
      assert.ok(
        group.items[i - 1].year >= group.items[i].year,
        `${group.key}: expected newest-first year sorting`,
      );
    }
  }

  const areaOnly = filterAndGroupLessons(metas, { category: "面積比例" });
  assert.ok(areaOnly.some((g) => g.items.some((i) => i.id === "dse-2026-p2-q18")));

  const search2014 = filterAndGroupLessons(metas, { query: "2014" });
  const count2014 = search2014.reduce((acc, g) => acc + g.items.length, 0);
  assert.ok(count2014 >= 3, `Expected >= 3 lessons from 2014, got ${count2014}`);

  const searchSemi = filterAndGroupLessons(metas, { query: "半圓" });
  assert.ok(
    searchSemi.some((g) => g.items.some((i) => i.id === "dse-2012-p2-q41")),
    "Search for 半圓 should surface 2012 P2 Q41",
  );

  const filteredB = filterAndGroupLessons(metas, { section: "P2-B", tag: "切線" });
  assert.equal(filteredB.length, 1);
  assert.ok(filteredB[0].items.every((i) => i.sectionKey === "P2-B" && i.tags.includes("切線")));

  assert.equal(formatDurationCompact(137), "2:17");
});

test("circleMinorArcPath honors viaPt for 180° semicircles & major arcs, and circleArcMidpoint places outer labels", async () => {
  const { circleMinorArcPath, circleArcMidpoint } = await import("../lib/motion/scene-compiler.ts");
  const cir = { cx: 100, cy: 100, r: 50 };
  const left = { x: 50, y: 100 };
  const right = { x: 150, y: 100 };
  const top = { x: 100, y: 50 };
  const bottom = { x: 100, y: 150 };

  // Upper semicircle left -> right via top: midpoint should be above center (y < 100)
  const upperMid = circleArcMidpoint(cir, left, right, top, 15);
  assert.ok(Math.abs(upperMid.x - 100) < 0.1);
  assert.ok(Math.abs(upperMid.y - 35) < 0.1, `Expected y=35, got ${upperMid.y}`);

  // Lower semicircle left -> right via bottom: midpoint should be below center (y > 100)
  const lowerMid = circleArcMidpoint(cir, left, right, bottom, 15);
  assert.ok(Math.abs(lowerMid.x - 100) < 0.1);
  assert.ok(Math.abs(lowerMid.y - 165) < 0.1, `Expected y=165, got ${lowerMid.y}`);

  // Major arc (> 180°) from top to right via bottom -> large-arc flag must be 1
  const majorPath = circleMinorArcPath(cir, top, right, 1, bottom);
  assert.match(majorPath, /A 50 50 0 1 /);
});

test("resolveEffectiveCueSpeech and formatAudioQaBatchPrompt support /play?qa=1 voice auditing", async () => {
  const { resolveEffectiveCueSpeech } = await import("../lib/motion/cantonese-tts-lexicon.ts");
  const { formatAudioQaBatchPrompt } = await import("../lib/motion/audio-qa-store.ts");

  assert.equal(
    resolveEffectiveCueSpeech({ text: "由 AB // TC 知 ∠DAE = 85°" }),
    "由 AB平行TC 知 角 D A E等於八十五度。",
  );
  assert.equal(
    resolveEffectiveCueSpeech({ text: "螢幕字幕", speech: "  自訂粵語讀稿。  " }),
    "自訂粵語讀稿。",
  );

  const emptyMd = formatAudioQaBatchPrompt([], { "dse-2026-p2-q38": true }, 27);
  assert.match(emptyMd, /已審核 1\/27 題/);
  assert.match(emptyMd, /0 項需修正紀錄/);

  const md = formatAudioQaBatchPrompt(
    [
      {
        id: "aqa-1",
        createdAt: 1,
        lessonId: "dse-2022-p2-q38",
        lessonCode: "2022 P2 Q38",
        clipId: "clip-1-read",
        clipIndex: 1,
        clipTitle: "先讀題",
        cueId: "n1-1",
        cueIndex: 1,
        cueAt: 0.4,
        globalTime: 0.4,
        cueText: "先睇清題目已知：PA 同 QB 係兩條切線。",
        effectiveSpeech: "先睇清題目已知：P A 同 QB 係兩條切線。",
        hasCustomSpeech: true,
        tags: ["字母符號黏音", "字音讀歪"],
        badWord: "QB",
        addToLexicon: true,
        suggestedSpeech: "先睇清題目已知：P A 同 Q B 係兩條切線。",
        note: "QB 連讀咗",
      },
    ],
    { "dse-2022-p2-q38": true },
    27,
    ["dse-2026-p2-q38", "dse-2022-p2-q38"],
  );
  assert.match(md, /全站避用字庫／讀音字典更新/);
  assert.match(md, /audit-cantonese-tts\.mjs --word=QB/);
  assert.match(md, /只需局部重配的 clips：`clip-1-read`/);
  assert.match(md, /lib\/motion\/lessons\/q-2022-p2-q38\.ts/);
  assert.match(md, /建議改讀：`先睇清題目已知：P A 同 Q B 係兩條切線。`/);
});





