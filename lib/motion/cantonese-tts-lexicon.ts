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
];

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
