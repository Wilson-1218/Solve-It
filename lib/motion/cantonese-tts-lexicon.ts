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
 * Uppercase 2–4 letter geometric vertex sequences that MiniMax Cantonese TTS tends to
 * misread as English words (e.g. `TAB` -> "tap", `SAT` -> "set", `ATE` -> "at",
 * `DAE`/`DAT`/`ADE`/`CET` -> collapsed words, `OR`/`AT`/`IN`/`ON`/`TO` -> English prepositions).
 *
 * Non-word geometric clusters (`AB`, `CD`, `EF`, `BD`, `ED`, `BE`, `AD`, `BF`, `EC`,
 * `BCD`, `ABD`, `EBF`, `EDC`, `EFC`, `CDEF`, `ABCD`, etc.) are kept connected so MiniMax
 * speaks them smoothly without awkward staccato pauses.
 */
export const WORDLIKE_GEO_TOKENS: ReadonlySet<string> = new Set([
  // Risky 2-letter English function words (tested: AB, AD, BE, CD, EF, BD, ED, BF, EC read smoothly connected)
  "AM", "AN", "AS", "AT", "BY", "DO", "GO", "HE", "HI", "ID", "IF", "IN",
  "IS", "IT", "ME", "MY", "NO", "OF", "OH", "OK", "ON", "OR", "OX", "SO",
  "TO", "UP", "US", "WE",
  // Risky 3-letter English words & observed MiniMax traps (DAE, DAT, ADE, CET, TAB, SAT, ATE...)
  "ACE", "ACT", "ADD", "ADE", "AGE", "AID", "AIM", "AIR", "ALE", "ALL", "AND", "ANT", "APE", "APT",
  "ARC", "ARE", "ARK", "ARM", "ART", "ATE", "BAD", "BAG", "BAN", "BAR", "BAT", "BAY", "BED", "BEE",
  "BEG", "BET", "BID", "BIG", "BIN", "BIT", "CAB", "CAD", "CAM", "CAN", "CAP", "CAR", "CAT", "CET",
  "COB", "COD", "COG", "COP", "COT", "CUB", "CUD", "CUP", "CUR", "CUT", "DAB", "DAD", "DAE", "DAM",
  "DAN", "DAT", "DAY", "DEN", "DEW", "DID", "DIE", "DIG", "DIM", "DIN", "DIP", "DOC", "DOE", "DOG",
  "DON", "DOT", "DRY", "DUB", "DUD", "DUE", "DUG", "DYE", "EAR", "EAT", "EEL", "EGG", "EGO", "ELM",
  "END", "ERA", "EVE", "EWE", "EYE", "FAB", "FAD", "FAN", "FAR", "FAT", "FAX", "FED", "FEE", "FEN",
  "FEW", "FIB", "FIG", "FIN", "FIR", "FIT", "FIX", "FLY", "FOB", "FOE", "FOG", "FOP", "FOR", "FOX",
  "FRY", "FUN", "FUR", "GAB", "GAD", "GAG", "GAP", "GAS", "GAY", "GEL", "GEM", "GET", "GIG", "GIN",
  "GOD", "GOT", "GUM", "GUN", "GUT", "GUY", "GYM", "HAD", "HAG", "HAM", "HAS", "HAT", "HAY", "HEM",
  "HEN", "HER", "HEW", "HEX", "HID", "HIM", "HIP", "HIS", "HIT", "HOB", "HOD", "HOE", "HOG", "HOP",
  "HOT", "HOW", "HUB", "HUE", "HUG", "HUM", "HUT", "ICE", "ICY", "ILL", "IMP", "INK", "INN", "ION",
  "IRE", "IRK", "IVY", "JAB", "JAG", "JAM", "JAR", "JAW", "JAY", "JET", "JIG", "JOB", "JOG", "JOT",
  "JOY", "JUG", "JUT", "KEG", "KEN", "KEY", "KID", "KIN", "KIT", "LAB", "LAC", "LAD", "LAG", "LAP",
  "LAW", "LAX", "LAY", "LEA", "LED", "LEE", "LEG", "LET", "LID", "LIE", "LIP", "LIT", "LOB", "LOG",
  "LOP", "LOT", "LOW", "LUG", "LYE", "MAD", "MAG", "MAN", "MAP", "MAR", "MAT", "MAW", "MAX", "MAY",
  "MEN", "MET", "MEW", "MID", "MIX", "MOB", "MOD", "MOM", "MOP", "MOW", "MUD", "MUG", "MUM", "NAB",
  "NAG", "NAP", "NAY", "NET", "NEW", "NIB", "NIL", "NIP", "NIT", "NOD", "NOR", "NOT", "NOW", "NUB",
  "NUN", "NUT", "OAF", "OAK", "OAR", "OAT", "ODD", "ODE", "OFF", "OFT", "OHM", "OIL", "OLD", "ONE",
  "OPT", "ORB", "ORE", "OUR", "OUT", "OVA", "OWE", "OWL", "OWN", "PAD", "PAL", "PAN", "PAP", "PAR",
  "PAT", "PAW", "PAY", "PEA", "PEG", "PEN", "PEP", "PER", "PET", "PEW", "PIE", "PIG", "PIN", "PIT",
  "PLY", "POD", "POI", "POP", "POT", "POW", "PRO", "PRY", "PUB", "PUG", "PUN", "PUP", "PUS", "PUT",
  "RAG", "RAM", "RAN", "RAP", "RAT", "RAW", "RAY", "RED", "REF", "REP", "RIB", "RID", "RIG", "RIM",
  "RIP", "ROB", "ROD", "ROE", "ROT", "ROW", "RUB", "RUE", "RUG", "RUM", "RUN", "RUT", "RYE", "SAC",
  "SAD", "SAG", "SAP", "SAT", "SAW", "SAX", "SAY", "SEA", "SEC", "SEE", "SET", "SEW", "SHE", "SHY",
  "SIN", "SIP", "SIR", "SIS", "SIT", "SIX", "SKI", "SKY", "SLY", "SOB", "SOD", "SON", "SOP", "SOT",
  "SOW", "SOY", "SPA", "SPY", "STY", "SUB", "SUE", "SUM", "SUN", "SUP", "TAB", "TAD", "TAG", "TAN",
  "TAP", "TAR", "TAT", "TAX", "TEA", "TED", "TEE", "TEN", "THE", "THY", "TIC", "TIE", "TIN", "TIP",
  "TOE", "TOG", "TOM", "TON", "TOO", "TOP", "TOT", "TOW", "TOY", "TRY", "TUB", "TUG", "TUN", "TWO",
  "URN", "USE", "VAN", "VAT", "VET", "VEX", "VIA", "VIE", "VOW", "WAD", "WAG", "WAN", "WAR", "WAS",
  "WAX", "WAY", "WEB", "WED", "WEE", "WET", "WHO", "WHY", "WIG", "WIN", "WIT", "WOE", "WOK", "WON",
  "WOO", "WOW", "WRY", "YAK", "YAM", "YAP", "YAW", "YEA", "YEN", "YES", "YET", "YEW", "YIN", "YIP",
  "YOU", "ZAP", "ZED", "ZEE", "ZEN", "ZIP", "ZIT", "ZOO",
  // Common 4-letter English words that could occur as quadrilateral names
  "AREA", "BASE", "BEAT", "BENT", "BEST", "CAFE", "CAGE", "CANE", "CAPE", "CARD", "CARE", "CART",
  "CASE", "CAST", "CAVE", "CENT", "CODE", "CONE", "CORE", "COST", "CUBE", "DARE", "DATA", "DATE",
  "DEAF", "DEAL", "DEAN", "DEAR", "DEBT", "DECK", "DEED", "DEEP", "DEER", "DENT", "EAST", "EDGE",
  "FACE", "FACT", "FADE", "FAIL", "FAIR", "FAKE", "FALL", "FAME", "FARE", "FARM", "FAST", "FATE",
  "FEAR", "FEAT", "FEED", "FEEL", "FEET", "GATE", "GEAR", "PACE", "PAGE", "PAID", "PAIR", "PALE",
  "PANE", "PART", "PASS", "PAST", "PATH", "PEAK", "PEAR", "PEST", "PORT", "POSE", "POST", "RACE",
  "RAGE", "RAID", "RAIL", "RAIN", "RATE", "READ", "REAL", "REAR", "REST", "RICE", "RIDE", "RING",
  "RISE", "ROAD", "RODE", "ROLE", "ROPE", "ROSE", "SAFE", "SAGE", "SAID", "SAIL", "SALE", "SAME",
  "SAND", "SANE", "SAVE", "SCAN", "SEAL", "SEAT", "SEED", "SIDE", "SITE", "SIZE", "STAR", "STAY",
  "STEP", "STOP", "TALE", "TAPE", "TASK", "TEAM", "TEAR", "TERM", "TEST", "TIDE", "TILE", "TIME",
  "TINT", "TOAD", "TONE", "TORE", "TORN", "TUBE", "TUNE", "TURN", "VANE", "VAST", "VEST", "VIEW",
  "WADE", "WAGE", "WAIT", "WAKE", "WALK", "WALL", "WAND", "WARD", "WARE", "WARM", "WARN", "WAVE",
  "WEAK", "WEAR", "WEED", "WEEK", "WEST", "WIDE", "WIFE", "WILD", "WIND", "WINE", "WING", "WIRE",
  "WISE", "WORD", "WORK", "YARD", "YEAR", "ZONE",
]);

/**
 * Return true only when an uppercase geometric token risks being collapsed into an English word
 * by MiniMax Cantonese TTS (e.g. `TAB`, `SAT`, `ATE`, `DAE`, `DAT`, `ADE`, `CET`, `OR`, `AT`).
 */
export function shouldSpaceGeoToken(letters: string): boolean {
  return WORDLIKE_GEO_TOKENS.has(letters.toUpperCase());
}

/**
 * Smart geometric vertex formatter for Cantonese TTS:
 * - Default: keep connected (`CD`, `AB`, `EF`, `BD`, `ED`, `BCD`, `EBF`, `CDEF`) so MiniMax
 *   reads segment/triangle names fluently with zero awkward mid-token pause.
 * - Guard: automatically space ONLY word-like/ambiguous clusters (`TAB` -> `T A B`,
 *   `SAT` -> `S A T`, `DAE` -> `D A E`, `OR` -> `O R`) so they are never read as English words.
 */
export function formatGeoLetters(letters: string): string {
  return shouldSpaceGeoToken(letters) ? letters.split("").join(" ") : letters;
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
 * - Keep non-word geometric sequences connected (`CD`, `AB`, `EF`, `BCD`) for fluent cadence,
 *   while automatically spacing risky English-word clusters (`∠DAE` -> `角 D A E`, `△ADE` -> `三角形 A D E`, `TAB` -> `T A B`)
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
    .replace(/(?<=[A-Za-z0-9])\s*:\s*(?=[A-Za-z0-9])/g, "比")
    .replace(/(\d+)\s*[kK]\b/g, (_, n: string) => `${intToCantonese(Number(n))} K`)
    .replace(/\bk\b/g, "K")
    .replace(/\s*~\s*/g, "相似於")
    .replace(/\s*×\s*/g, "乘")
    .replace(/\s*÷\s*/g, "除")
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
