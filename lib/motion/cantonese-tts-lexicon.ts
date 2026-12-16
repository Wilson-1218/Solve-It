import type { MotionLesson } from "./types";

/**
 * Single source of truth for Cantonese characters / words that MiniMax Speech 2.8 HD
 * (`language_boost: "Chinese,Yue"`) mispronounces in math narration.
 *
 * Add new entries here whenever QA catches a mispronounced word; both the TTS generator
 * (`scripts/generate-motion-audio.mjs`) and unit tests (`tests/motion-engine.test.mjs`)
 * enforce this list automatically before spending API quota or deploying.
 */
export type CantoneseTtsAvoidEntry = {
  /** Primary character or phrase to avoid in Cantonese TTS narration */
  word: string;
  /** Optional orthographic variants with the same TTS issue */
  variants?: readonly string[];
  /** Expected HK Cantonese Jyutping */
  jyutping: string;
  /** Observed TTS mispronunciation issue */
  issue: string;
  /** Natural HK classroom Cantonese replacements that pronounce accurately */
  alternatives: readonly string[];
  /** Concrete rewrite examples */
  examples: readonly string[];
};

export const CANTONESE_TTS_AVOID_WORDS: readonly CantoneseTtsAvoidEntry[] = [
  {
    word: "搵",
    variants: ["揾"],
    jyutping: "wan2",
    issue: "MiniMax Cantonese TTS 發音不準（未能準確讀出粵語 wan2 音）",
    alternatives: ["找", "求", "計", "齊晒"],
    examples: [
      "改搵 ∠ACB → 改求 ∠ACB",
      "點搵呢兩隻角 → 點求呢兩隻角",
      "路線搵齊啦 → 路線齊晒啦",
      "搵解題路線 → 找解題路線",
    ],
  },
  {
    word: "返",
    variants: [],
    jyutping: "faan1",
    issue: "MiniMax Cantonese TTS 粵語口語「返」(faan1) 發音不準",
    alternatives: ["回", "對住", "入去", "望住"],
    examples: [
      "搬返去 ∠ADE → 搬回 ∠ADE",
      "搬返入去 △ABC → 搬入去 △ABC",
      "對返切線 TC → 對住切線 TC",
      "望返 △ABC → 望住 △ABC",
    ],
  },
];

/**
 * MiniMax `t2a_v2` `pronunciation_dict.tone` overrides enforcing HK classroom pronunciation.
 * - Letter "Z" is pronounced British/HK "zed" (/zɛd/), never American "zee".
 */
export const CANTONESE_TTS_PRONUNCIATION_DICT: readonly string[] = [
  "Z字形/zed字形",
  "Z形/zed形",
  "Z/zed",
  "k/kay",
  "K/kay",
];

/**
 * Always space 2–4 letter uppercase geometric vertex sequences (`DAE` -> `D A E`, `DAT` -> `D A T`)
 * so MiniMax TTS spells every angle, triangle, chord, and tangent letter-by-letter instead of
 * collapsing pronounceable letter combos (like `DAE`, `DAT`, `ADE`, `CET`) into whole English words.
 */
export function formatGeoLetters(letters: string): string {
  return letters.split("").join(" ");
}

export function intToCantonese(num: number): string {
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
 * - Normalize `Z 字形` -> `Z字形` so `pronunciation_dict` reliably applies HK `"zed"`
 * - Normalize variable `k` (`6k` -> `六 K`, standalone `k` -> `K`) so `pronunciation_dict` applies crisp `/keɪ/`
 */
export function normalizeCantoneseMathSpeech(text: string): string {
  let out = text
    .replace(/[「」]/g, "")
    .replace(/\s*\/\/+\s*/g, "平行")
    .replace(/∠\s*([A-Z]{2,4})/g, (_, letters: string) => `角 ${formatGeoLetters(letters)}`)
    .replace(/△\s*([A-Z]{3})/g, (_, letters: string) => `三角形 ${formatGeoLetters(letters)}`)
    .replace(/(\d+)\s*cm²/gi, (_, n: string) => `${intToCantonese(Number(n))}平方厘米`)
    .replace(/\bcm²\b/gi, "平方厘米")
    .replace(/(\d+)°/g, (_, n: string) => `${intToCantonese(Number(n))}度`)
    .replace(/(\d+)\s*[kK]\b/g, (_, n: string) => `${intToCantonese(Number(n))} K`)
    .replace(/\bk\b/g, "K")
    .replace(/\s*~\s*/g, "相似於")
    .replace(/\s*×\s*/g, "乘")
    .replace(/\s*÷\s*/g, "除")
    .replace(/(?<=[A-Za-z0-9])\s*:\s*(?=[A-Za-z0-9])/g, "比")
    .replace(/²/g, "平方")
    .replace(/\s*=\s*/g, "等於")
    .replace(/\bZ\s*字形/g, "Z字形")
    .replace(/\b([A-Z]{2,4})\b/g, (_, letters: string) => formatGeoLetters(letters))
    .replace(/\s+/g, " ")
    .trim();

  if (!/[。！？：，；?!]$/.test(out)) {
    out += "。";
  }
  return out;
}

/**
 * Resolve the exact string sent to MiniMax Speech 2.8 HD for a narration cue.
 */
export function resolveEffectiveCueSpeech(cue: { text: string; speech?: string }): string {
  return cue.speech && cue.speech.trim().length > 0
    ? cue.speech.trim()
    : normalizeCantoneseMathSpeech(cue.text);
}

export type CantoneseTtsAvoidHit = {
  matched: string;
  index: number;
  entry: CantoneseTtsAvoidEntry;
};

/**
 * Scan any Cantonese script string for characters/phrases in the TTS avoid-word lexicon.
 */
export function findAvoidedTtsWords(text: string): CantoneseTtsAvoidHit[] {
  const hits: CantoneseTtsAvoidHit[] = [];
  for (const entry of CANTONESE_TTS_AVOID_WORDS) {
    const targets = [entry.word, ...(entry.variants ?? [])];
    for (const token of targets) {
      let from = 0;
      while (from < text.length) {
        const idx = text.indexOf(token, from);
        if (idx === -1) break;
        hits.push({ matched: token, index: idx, entry });
        from = idx + token.length;
      }
    }
  }
  return hits.sort((a, b) => a.index - b.index);
}

/**
 * Throw an actionable error if `text` contains any avoided Cantonese TTS word.
 */
export function assertNoAvoidedTtsWords(text: string, contextLabel = "narration"): void {
  const hits = findAvoidedTtsWords(text);
  if (hits.length === 0) return;
  const details = hits
    .map(
      (h) =>
        `「${h.matched}」(${h.entry.jyutping}) -> 建議改用：${h.entry.alternatives.join(" / ")}`,
    )
    .join("; ");
  throw new Error(
    `[Cantonese TTS Lexicon] ${contextLabel} contains avoided word(s): ${details}\n  Text: ${text}`,
  );
}

export type LessonLexiconIssue = {
  clipId: string;
  cueId: string;
  field: "text" | "speech";
  value: string;
  hits: CantoneseTtsAvoidHit[];
};

/**
 * Audit every narration cue (both on-screen `text` and optional custom `speech`)
 * across a MotionLesson against the Cantonese TTS avoid-word lexicon.
 */
export function auditLessonTtsLexicon(lesson: MotionLesson): LessonLexiconIssue[] {
  const issues: LessonLexiconIssue[] = [];
  for (const clip of lesson.clips) {
    for (const cue of clip.narration) {
      const textHits = findAvoidedTtsWords(cue.text);
      if (textHits.length > 0) {
        issues.push({
          clipId: clip.id,
          cueId: cue.id,
          field: "text",
          value: cue.text,
          hits: textHits,
        });
      }
      if (cue.speech) {
        const speechHits = findAvoidedTtsWords(cue.speech);
        if (speechHits.length > 0) {
          issues.push({
            clipId: clip.id,
            cueId: cue.id,
            field: "speech",
            value: cue.speech,
            hits: speechHits,
          });
        }
      }
    }
  }
  return issues;
}
