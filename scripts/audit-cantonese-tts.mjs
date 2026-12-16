#!/usr/bin/env node
/**
 * Cantonese TTS Naturalness Radar & Cross-Lesson Reverse-Lookup CLI.
 *
 * Usage:
 *   node scripts/audit-cantonese-tts.mjs                 # Full 27-lesson prosody & lexicon radar
 *   node scripts/audit-cantonese-tts.mjs --word=睇,翻    # Reverse-lookup exact clips containing word(s)
 *   node scripts/audit-cantonese-tts.mjs --lesson=dse-2026-p2-q38  # Single lesson detailed inspection
 */

import {
  findAvoidedTtsWords,
  resolveEffectiveCueSpeech,
  shouldSpaceGeoToken,
} from "../lib/motion/cantonese-tts-lexicon.ts";
import { MOTION_LESSONS } from "../lib/motion/registry.ts";

// HK Cantonese colloquialisms & common TTS polyphones worth keeping on the radar
const WATCH_WORDS = [
  // Colloquial Cantonese particles / verbs
  "咗", "嘅", "咁", "睇", "喺", "度", "埋", "齊", "晒", "隻", "條", "落", "翻",
  "啱", "點", "仲", "冇", "唔", "咪", "嘛", "啦", "㗎", "咩", "囉", "啫", "呢", "嗰",
  "俾", "畀", "擺", "拆", "搬", "扣", "即刻", "就係", "唔使", "已經",
  // Common Cantonese polyphones in geometry
  "重", "長", "轉", "數", "差", "行", "切", "弦", "弧", "夾", "相交", "垂直",
];

function parseArgs(argv) {
  const opts = { words: [], lesson: null, maxClause: 28 };
  for (const arg of argv) {
    if (arg.startsWith("--word=")) {
      opts.words.push(
        ...arg
          .slice("--word=".length)
          .split(",")
          .map((w) => w.trim())
          .filter(Boolean),
      );
    } else if (arg.startsWith("--lesson=")) {
      opts.lesson = arg.slice("--lesson=".length).trim();
    } else if (arg.startsWith("--max-clause=")) {
      opts.maxClause = Number(arg.slice("--max-clause=".length)) || 28;
    }
  }
  return opts;
}

function getLessonFileRel(lessonId) {
  if (lessonId === "dse-2026-p2-q38") return "lib/motion/clips-2026-p2-q38.ts";
  return `lib/motion/lessons/q-${lessonId.replace(/^dse-/, "")}.ts`;
}

function runReverseLookup(lessons, words) {
  console.log(`=== Cantonese TTS Cross-Lesson Reverse Lookup: [${words.join(", ")}] ===\n`);
  let totalHits = 0;
  const affectedByLesson = new Map();

  for (const lesson of lessons) {
    for (const clip of lesson.clips) {
      for (const cue of clip.narration) {
        const speech = resolveEffectiveCueSpeech(cue);
        const matched = words.filter((w) => speech.includes(w));
        if (matched.length === 0) continue;
        totalHits += 1;
        if (!affectedByLesson.has(lesson.id)) affectedByLesson.set(lesson.id, new Set());
        affectedByLesson.get(lesson.id).add(clip.id);
        console.log(
          `- ${lesson.id} | ${clip.id} | ${cue.id} (@${cue.at}s) [${matched.join(",")}]`,
        );
        console.log(`    text  : ${cue.text}`);
        console.log(`    speech: ${speech}`);
      }
    }
  }

  console.log(`\nTotal matched cues: ${totalHits} across ${affectedByLesson.size} lesson(s).`);
  if (affectedByLesson.size > 0) {
    console.log("\nExact partial regeneration commands (only affected clips):");
    for (const [lessonId, clipIds] of affectedByLesson.entries()) {
      const file = getLessonFileRel(lessonId);
      for (const clipId of clipIds) {
        console.log(`  node scripts/generate-motion-audio.mjs --file=${file} --clip=${clipId}`);
      }
    }
  }
}

function runRadar(lessons, maxClause) {
  let totalClips = 0;
  let totalCues = 0;
  let customSpeechCount = 0;

  const avoidHits = [];
  const unspacedUpperHits = [];
  const symbolLeftoverHits = [];
  const arabicDegreeHits = [];
  const longClauseHits = [];
  const asciiAlnumHits = [];

  const wordStats = new Map();
  for (const w of WATCH_WORDS) {
    wordStats.set(w, { count: 0, lessons: new Set(), sample: null });
  }

  for (const lesson of lessons) {
    for (const clip of lesson.clips) {
      totalClips += 1;
      for (const cue of clip.narration) {
        totalCues += 1;
        if (cue.speech && cue.speech.trim()) customSpeechCount += 1;
        const speech = resolveEffectiveCueSpeech(cue);

        // 1. Avoid-word hits
        const avoided = findAvoidedTtsWords(speech);
        if (avoided.length > 0) {
          avoidHits.push({
            loc: `${lesson.id}/${clip.id}/${cue.id}`,
            words: avoided.map((a) => a.matched),
            speech,
          });
        }

        // 2. Risky word-like unspaced 2-4 uppercase clusters (e.g. TAB, SAT, ATE, DAE, DAT, ADE, CET, OR, AT)
        const strippedZ = speech.replace(/\bZ字形|\bZ形/g, "");
        const upperMatches = [...strippedZ.matchAll(/\b([A-Z]{2,4})\b/g)]
          .map((m) => m[1])
          .filter((tok) => shouldSpaceGeoToken(tok));
        if (upperMatches.length > 0) {
          unspacedUpperHits.push({
            loc: `${lesson.id}/${clip.id}/${cue.id}`,
            tokens: upperMatches,
            speech,
          });
        }

        // 3. Raw symbol / LaTeX leftovers in effective speech
        const symMatch = speech.match(/[$\\∠△°^_{}|]|\/\//g);
        if (symMatch) {
          symbolLeftoverHits.push({
            loc: `${lesson.id}/${clip.id}/${cue.id}`,
            symbols: [...new Set(symMatch)],
            speech,
          });
        }

        // 4. Raw Arabic digits right before 度 or fused with x (e.g., "180度", "2x", "360")
        const degMatch = speech.match(/\d+\s*度|\d+[a-zA-Z]/g);
        if (degMatch) {
          arabicDegreeHits.push({
            loc: `${lesson.id}/${clip.id}/${cue.id}`,
            tokens: degMatch,
            speech,
          });
        }

        // 5. Suspicious English words or lowercase letter clusters (allow safe connected uppercase geo tokens)
        const enMatch = [...speech.matchAll(/\b([a-zA-Z]{2,})\b/g)]
          .map((m) => m[1])
          .filter(
            (tok) =>
              !/^(zed|OK|MC|DSE|SSS|SAS|ASA|AAS|RHS|AAA)$/i.test(tok) &&
              !(/^[A-Z]{2,4}$/.test(tok) && !shouldSpaceGeoToken(tok)),
          );
        if (enMatch.length > 0) {
          asciiAlnumHits.push({
            loc: `${lesson.id}/${clip.id}/${cue.id}`,
            tokens: enMatch,
            speech,
          });
        }

        // 6. Long unbroken clauses without punctuation (> maxClause non-space chars)
        const clauses = speech
          .split(/[，。！？：；、,?!:;]/)
          .map((s) => s.replace(/\s+/g, "").trim())
          .filter(Boolean);
        for (const cl of clauses) {
          if (cl.length > maxClause) {
            longClauseHits.push({
              loc: `${lesson.id}/${clip.id}/${cue.id}`,
              len: cl.length,
              clause: cl,
            });
          }
        }

        // 7. Watch-word frequency stats
        for (const w of WATCH_WORDS) {
          if (speech.includes(w)) {
            const st = wordStats.get(w);
            const occ = speech.split(w).length - 1;
            st.count += occ;
            st.lessons.add(lesson.id);
            if (!st.sample) {
              st.sample = `${lesson.id}/${clip.id}: ${speech.slice(0, 44)}`;
            }
          }
        }
      }
    }
  }

  console.log(`=== Cantonese TTS Radar Report ===`);
  console.log(
    `Scope: ${lessons.length} lessons | ${totalClips} clips | ${totalCues} cues (custom speech: ${customSpeechCount}/${totalCues})\n`,
  );

  console.log(`1. Avoided Lexicon Hits: ${avoidHits.length}`);
  for (const h of avoidHits.slice(0, 10)) {
    console.log(`   - [${h.loc}] (${h.words.join(",")}) ${h.speech}`);
  }

  console.log(`\n2. Unspaced 2–4 Uppercase Vertex Clusters (黏讀風險): ${unspacedUpperHits.length}`);
  for (const h of unspacedUpperHits.slice(0, 15)) {
    console.log(`   - [${h.loc}] ${h.tokens.join(", ")} -> ${h.speech}`);
  }

  console.log(`\n3. Raw Math / LaTeX Symbol Leftovers in Speech: ${symbolLeftoverHits.length}`);
  for (const h of symbolLeftoverHits.slice(0, 15)) {
    console.log(`   - [${h.loc}] ${h.symbols.join(" ")} -> ${h.speech}`);
  }

  console.log(`\n4. Arabic Digits + 「度」 or Fused Variable (e.g. 180度 / 2x): ${arabicDegreeHits.length}`);
  for (const h of arabicDegreeHits.slice(0, 15)) {
    console.log(`   - [${h.loc}] ${h.tokens.join(", ")} -> ${h.speech}`);
  }

  console.log(`\n5. Multi-letter ASCII Tokens in Speech (check pronunciation): ${asciiAlnumHits.length}`);
  for (const h of asciiAlnumHits.slice(0, 15)) {
    console.log(`   - [${h.loc}] ${h.tokens.join(", ")} -> ${h.speech}`);
  }

  console.log(`\n6. Long Unbroken Clauses (> ${maxClause} chars without pause, 易吞字加速): ${longClauseHits.length}`);
  for (const h of longClauseHits.sort((a, b) => b.len - a.len).slice(0, 15)) {
    console.log(`   - [${h.loc}] (${h.len}字) ${h.clause}`);
  }

  console.log(`\n7. Cantonese Colloquial & Polyphone Radar (by frequency):`);
  const ranked = [...wordStats.entries()]
    .filter(([, st]) => st.count > 0)
    .sort((a, b) => b[1].count - a[1].count);
  for (const [w, st] of ranked) {
    console.log(
      `   - 「${w}」: ${String(st.count).padStart(3)} 次 (${String(st.lessons.size).padStart(2)} 題)  e.g. ${st.sample}`,
    );
  }
}

const opts = parseArgs(process.argv.slice(2));
const targetLessons = opts.lesson
  ? MOTION_LESSONS.filter((l) => l.id === opts.lesson || l.questionId === opts.lesson)
  : MOTION_LESSONS;

if (opts.words.length > 0) {
  runReverseLookup(targetLessons, opts.words);
} else {
  runRadar(targetLessons, opts.maxClause);
}
