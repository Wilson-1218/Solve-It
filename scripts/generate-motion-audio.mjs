#!/usr/bin/env node
/**
 * Generate pre-rendered Cantonese voiceover MP3 clips + exact sentence timestamp manifests
 * using MiniMax Speech 2.8 HD (`t2a_v2`) with `language_boost: "Chinese,Yue"`.
 *
 * Usage:
 *   MINIMAX_API_KEY=... node scripts/generate-motion-audio.mjs
 *   MINIMAX_API_KEY=... node scripts/generate-motion-audio.mjs --voice="Cantonese_PlayfulMan" --speed=1.12
 *   MINIMAX_API_KEY=... node scripts/generate-motion-audio.mjs --clip=clip-2-aux-bc
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import {
  assertNoAvoidedTtsWords,
  CANTONESE_TTS_PRONUNCIATION_DICT,
} from "../lib/motion/cantonese-tts-lexicon.ts";
import { DEFAULT_MOTION_LESSON_ID, getMotionLessonById } from "../lib/motion/registry.ts";

const DEFAULT_ENDPOINT = process.env.MINIMAX_API_ENDPOINT || "https://api.minimax.io/v1/t2a_v2";
const DEFAULT_MODEL = process.env.MINIMAX_TTS_MODEL || "speech-2.8-hd";
const DEFAULT_VOICE = process.env.MINIMAX_VOICE_ID || "Cantonese_ProfessionalHost（F)";
const DEFAULT_SPEED = Number(process.env.MINIMAX_TTS_SPEED || "1.0");

/**
 * Always space 2–4 letter uppercase geometric vertex sequences (`DAE` -> `D A E`, `DAT` -> `D A T`)
 * so MiniMax TTS spells every angle, triangle, chord, and tangent letter-by-letter instead of
 * collapsing pronounceable letter combos (like `DAE`, `DAT`, `ADE`, `CET`) into whole English words.
 */
export function formatGeoLetters(letters) {
  return letters.split("").join(" ");
}

function parseArgs(argv) {
  const opts = {
    endpoint: DEFAULT_ENDPOINT,
    model: DEFAULT_MODEL,
    voice: DEFAULT_VOICE,
    speed: DEFAULT_SPEED,
    lesson: DEFAULT_MOTION_LESSON_ID,
    file: null,
    clip: null,
    pauseSec: 0.32,
  };
  for (const arg of argv) {
    if (arg.startsWith("--voice=")) opts.voice = arg.slice("--voice=".length);
    else if (arg.startsWith("--model=")) opts.model = arg.slice("--model=".length);
    else if (arg.startsWith("--speed=")) opts.speed = Number(arg.slice("--speed=".length));
    else if (arg.startsWith("--endpoint=")) opts.endpoint = arg.slice("--endpoint=".length);
    else if (arg.startsWith("--lesson=")) opts.lesson = arg.slice("--lesson=".length);
    else if (arg.startsWith("--file=")) opts.file = arg.slice("--file=".length);
    else if (arg.startsWith("--clip=")) opts.clip = arg.slice("--clip=".length);
    else if (arg.startsWith("--pause=")) opts.pauseSec = Number(arg.slice("--pause=".length));
  }
  return opts;
}

async function resolveTargetLesson(opts) {
  if (opts.file) {
    const absPath = path.resolve(process.cwd(), opts.file);
    const mod = await import(pathToFileURL(absPath).href);
    const candidate =
      mod.default ||
      Object.values(mod).find(
        (v) => v && typeof v === "object" && "id" in v && Array.isArray(v.clips) && Array.isArray(v.baseOps),
      );
    if (!candidate) {
      throw new Error(`No MotionLesson export found in ${opts.file}`);
    }
    return candidate;
  }
  return getMotionLessonById(opts.lesson);
}

function intToCantonese(num) {
  const digits = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
  if (!Number.isInteger(num) || num < 0 || num > 999) return String(num);
  if (num < 10) return digits[num];
  if (num < 20) return num === 10 ? "十" : `十${digits[num % 10]}`;
  if (num < 100) {
    const tens = Math.floor(num / 10);
    const ones = num % 10;
    return `${digits[tens]}十${ones ? digits[ones] : ""}`;
  }
  const hundreds = Math.floor(num / 100);
  const rem = num % 100;
  if (rem === 0) return `${digits[hundreds]}百`;
  if (rem < 10) return `${digits[hundreds]}百零${digits[rem]}`;
  if (rem < 20) return `${digits[hundreds]}百一十${rem % 10 ? digits[rem % 10] : ""}`;
  return `${digits[hundreds]}百${intToCantonese(rem)}`;
}

/**
 * Normalize on-screen Cantonese geometry subtitles into smooth spoken Cantonese for MiniMax TTS:
 * - Spell out ∠, △, //, °, = cleanly
 * - Always space 2–4 letter uppercase geometric vertex sequences (`∠DAE` -> `角 D A E`, `△ADE` -> `三角形 A D E`)
 *   so every angle/segment/triangle is reliably read letter-by-letter
 * - Normalize `Z 字形` -> `Z字形` so `pronunciation_dict` reliably applies HK `"zed"`
 */
export function normalizeCantoneseMathSpeech(text) {
  let out = text
    .replace(/[「」]/g, "")
    .replace(/\s*\/\/+\s*/g, "平行")
    .replace(/∠\s*([A-Z]{2,4})/g, (_, letters) => `角 ${formatGeoLetters(letters)}`)
    .replace(/△\s*([A-Z]{3})/g, (_, letters) => `三角形 ${formatGeoLetters(letters)}`)
    .replace(/(\d+)°/g, (_, n) => `${intToCantonese(Number(n))}度`)
    .replace(/\s*=\s*/g, "等於")
    .replace(/\bZ\s*字形/g, "Z字形")
    .replace(/\b([A-Z]{2,4})\b/g, (_, letters) => formatGeoLetters(letters))
    .replace(/\s+/g, " ")
    .trim();

  // Ensure every spoken sentence ends with punctuation so MiniMax sentence timestamps split cleanly
  if (!/[。！？：，；?!]$/.test(out)) {
    out += "。";
  }
  return out;
}

function extractEntityMentions(subtitles) {
  const mentions = [];
  const g2 = "[A-Z](?:\\s*[A-Z])";
  const g23 = "[A-Z](?:\\s*[A-Z]){1,2}";
  const g3 = "[A-Z](?:\\s*[A-Z]){2}";
  const entityRe = new RegExp(
    `(角\\s*${g23}|弧\\s*${g2}|三角形\\s*${g3}|${g2}\\s*平行\\s*${g2}|切線\\s*${g2}|\\b${g2}\\b)`,
    "g",
  );
  for (const seg of subtitles) {
    const words = seg.timestamped_words || [];
    if (!words.length) continue;
    const text = seg.text || "";
    let match;
    while ((match = entityRe.exec(text)) !== null) {
      const mStart = seg.text_begin + match.index;
      const mEnd = mStart + match[0].length;
      const hitWords = words.filter((w) => w.word_begin < mEnd && w.word_end > mStart);
      if (hitWords.length > 0) {
        mentions.push({
          token: match[0].replace(/\s+/g, ""),
          startSec: Number((hitWords[0].time_begin / 1000).toFixed(2)),
          endSec: Number((hitWords[hitWords.length - 1].time_end / 1000).toFixed(2)),
        });
      }
    }
  }
  return mentions;
}

async function synthesizeClip(clip, opts, apiKey) {
  const spokenCues = clip.narration.map((cue) => ({
    id: cue.id,
    display: cue.text,
    speech: cue.speech ? cue.speech.trim() : normalizeCantoneseMathSpeech(cue.text),
  }));

  const pauseTag = `<#${opts.pauseSec.toFixed(2)}#>`;
  const combinedText = spokenCues.map((c) => c.speech).join(pauseTag);

  const res = await fetch(opts.endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: opts.model,
      text: combinedText,
      stream: false,
      language_boost: "Chinese,Yue",
      pronunciation_dict: {
        tone: [...CANTONESE_TTS_PRONUNCIATION_DICT],
      },
      subtitle_enable: true,
      subtitle_type: "word",
      voice_setting: {
        voice_id: opts.voice,
        speed: opts.speed,
        vol: 1.0,
        pitch: 0,
      },
      audio_setting: {
        sample_rate: 32000,
        bitrate: 64000,
        format: "mp3",
        channel: 1,
      },
      output_format: "hex",
    }),
  });

  const json = await res.json();
  if (!res.ok || json.base_resp?.status_code !== 0 || !json.data?.audio) {
    throw new Error(
      `MiniMax TTS failed for ${clip.id}: HTTP ${res.status} ${JSON.stringify(json.base_resp)}`,
    );
  }

  let subtitles = [];
  if (json.data.subtitle_file && json.data.subtitle_file.startsWith("http")) {
    const subRes = await fetch(json.data.subtitle_file);
    if (subRes.ok) {
      subtitles = await subRes.json();
    }
  }

  // Map spoken cues to MiniMax subtitle timestamps via text_begin offsets in combinedText
  const cueOffsets = [];
  let cursor = 0;
  for (let i = 0; i < spokenCues.length; i += 1) {
    const startIdx = cursor;
    const endIdx = startIdx + spokenCues[i].speech.length;
    cueOffsets.push({ ...spokenCues[i], startIdx, endIdx });
    cursor = endIdx + pauseTag.length;
  }

  const cueTimings = cueOffsets.map((cue, idx) => {
    const overlapping = subtitles.filter(
      (s) => s.text_begin < cue.endIdx && s.text_end > cue.startIdx,
    );
    if (overlapping.length > 0) {
      const startSec = Number((overlapping[0].time_begin / 1000).toFixed(2));
      const endSec = Number((overlapping[overlapping.length - 1].time_end / 1000).toFixed(2));
      return { id: cue.id, startSec, endSec, speech: cue.speech };
    }
    const fallbackStart = idx === 0 ? 0 : Number(((json.extra_info?.audio_length || 0) / 1000).toFixed(2));
    return { id: cue.id, startSec: fallbackStart, endSec: fallbackStart, speech: cue.speech };
  });

  const mentions = extractEntityMentions(subtitles);
  const audioBuffer = Buffer.from(json.data.audio, "hex");
  const durationSec = Number(((json.extra_info?.audio_length || 0) / 1000).toFixed(2));

  return {
    clipId: clip.id,
    audioBuffer,
    durationSec,
    usageCharacters: json.extra_info?.usage_characters || 0,
    audioBytes: audioBuffer.length,
    cues: cueTimings,
    mentions,
  };
}

async function main() {
  const apiKey = process.env.MINIMAX_API_KEY;
  if (!apiKey) {
    console.error("Missing MINIMAX_API_KEY in environment.");
    process.exit(1);
  }

  const opts = parseArgs(process.argv.slice(2));
  const lesson = await resolveTargetLesson(opts);
  const outDir = path.resolve(process.cwd(), "public/audio", lesson.id);
  fs.mkdirSync(outDir, { recursive: true });

  const manifestPath = path.join(outDir, "manifest.json");
  let manifest = {
    lessonId: lesson.id,
    model: opts.model,
    voiceId: opts.voice,
    speed: opts.speed,
    generatedAt: new Date().toISOString(),
    clips: {},
  };
  if (opts.clip && fs.existsSync(manifestPath)) {
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
      manifest.generatedAt = new Date().toISOString();
    } catch {
      // ignore corrupted manifest
    }
  }

  const targetClips = opts.clip
    ? lesson.clips.filter((c) => c.id === opts.clip)
    : lesson.clips;

  if (targetClips.length === 0) {
    console.error(`No clip matched --clip=${opts.clip}`);
    process.exit(1);
  }

  // Preflight check: refuse to spend TTS quota if any cue contains avoided Cantonese words
  for (const clip of targetClips) {
    for (const cue of clip.narration) {
      assertNoAvoidedTtsWords(cue.text, `${clip.id}/${cue.id} (text)`);
      const spoken = cue.speech ? cue.speech.trim() : normalizeCantoneseMathSpeech(cue.text);
      assertNoAvoidedTtsWords(spoken, `${clip.id}/${cue.id} (speech)`);
    }
  }

  let totalChars = 0;
  let totalBytes = 0;
  let totalSec = 0;

  for (const clip of targetClips) {
    console.log(`\n▶ Synthesizing ${clip.id} (${clip.phaseLabel})...`);
    const result = await synthesizeClip(clip, opts, apiKey);
    const mp3Path = path.join(outDir, `${clip.id}.mp3`);
    fs.writeFileSync(mp3Path, result.audioBuffer);

    manifest.clips[clip.id] = {
      audioSrc: `/audio/${lesson.id}/${clip.id}.mp3`,
      durationSec: result.durationSec,
      audioBytes: result.audioBytes,
      usageCharacters: result.usageCharacters,
      cues: result.cues,
      mentions: result.mentions,
    };

    totalChars += result.usageCharacters;
    totalBytes += result.audioBytes;
    totalSec += result.durationSec;

    console.log(
      `  ✓ Saved ${mp3Path} (${result.durationSec}s, ${(result.audioBytes / 1024).toFixed(1)} KB, ${result.usageCharacters} chars)`,
    );
    for (const c of result.cues) {
      console.log(`    [${c.startSec.toFixed(2)}s -> ${c.endSec.toFixed(2)}s] ${c.id}: ${c.speech}`);
    }
    if (result.mentions.length) {
      console.log(
        "    mentions:",
        result.mentions.map((m) => `${m.token}@${m.startSec}-${m.endSec}s`).join(" | "),
      );
    }
  }

  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`\n✅ Done! Total audio: ${totalSec.toFixed(2)}s | ${(totalBytes / 1024).toFixed(1)} KB | ${totalChars} billed chars`);
  console.log(`   Manifest saved to ${manifestPath}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
