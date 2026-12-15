export const AUDIO_QA_TAGS = [
  "字音讀歪",
  "字母符號黏音",
  "停頓／斷句怪",
  "太書面／唔夠口語",
  "吞字／漏字",
  "音畫不同步",
] as const;

export type AudioQaTag = (typeof AUDIO_QA_TAGS)[number];

export type AudioQaEntry = {
  id: string;
  createdAt: number;
  lessonId: string;
  lessonCode: string;
  clipId: string;
  clipIndex: number; // 1-based
  clipTitle: string;
  cueId: string;
  cueIndex: number; // 1-based
  cueAt: number;
  globalTime: number;
  cueText: string;
  effectiveSpeech: string;
  hasCustomSpeech: boolean;
  tags: AudioQaTag[];
  badWord?: string;
  addToLexicon?: boolean;
  suggestedSpeech?: string;
  note?: string;
};

const ENTRIES_STORAGE_KEY = "solveit_play_audio_qa_entries_v1";
const REVIEWED_STORAGE_KEY = "solveit_play_audio_qa_reviewed_v1";

const EMPTY_ENTRIES: AudioQaEntry[] = [];
const EMPTY_REVIEWED: Record<string, boolean> = {};
const listeners = new Set<() => void>();

let cachedEntriesRaw: string | null = null;
let cachedEntries: AudioQaEntry[] = EMPTY_ENTRIES;
let cachedReviewedRaw: string | null = null;
let cachedReviewed: Record<string, boolean> = EMPTY_REVIEWED;

function emitStoreChange(): void {
  for (const listener of listeners) listener();
}

export function subscribeAudioQaStore(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange);
  if (typeof window === "undefined") {
    return () => {
      listeners.delete(onStoreChange);
    };
  }
  const onStorage = (e: StorageEvent) => {
    if (e.key === ENTRIES_STORAGE_KEY || e.key === REVIEWED_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

export function getEmptyAudioQaEntries(): AudioQaEntry[] {
  return EMPTY_ENTRIES;
}

export function getEmptyAudioQaReviewed(): Record<string, boolean> {
  return EMPTY_REVIEWED;
}

export function loadAudioQaEntries(): AudioQaEntry[] {
  if (typeof window === "undefined") return EMPTY_ENTRIES;
  try {
    const raw = window.localStorage.getItem(ENTRIES_STORAGE_KEY);
    if (raw === cachedEntriesRaw) return cachedEntries;
    cachedEntriesRaw = raw;
    if (!raw) {
      cachedEntries = EMPTY_ENTRIES;
      return cachedEntries;
    }
    const parsed = JSON.parse(raw);
    cachedEntries = Array.isArray(parsed) ? (parsed as AudioQaEntry[]) : EMPTY_ENTRIES;
    return cachedEntries;
  } catch {
    return EMPTY_ENTRIES;
  }
}

export function saveAudioQaEntries(entries: AudioQaEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(entries);
    window.localStorage.setItem(ENTRIES_STORAGE_KEY, raw);
    cachedEntriesRaw = raw;
    cachedEntries = entries;
    emitStoreChange();
  } catch {
    // Ignore storage quota errors
  }
}

export function loadAudioQaReviewed(): Record<string, boolean> {
  if (typeof window === "undefined") return EMPTY_REVIEWED;
  try {
    const raw = window.localStorage.getItem(REVIEWED_STORAGE_KEY);
    if (raw === cachedReviewedRaw) return cachedReviewed;
    cachedReviewedRaw = raw;
    if (!raw) {
      cachedReviewed = EMPTY_REVIEWED;
      return cachedReviewed;
    }
    const parsed = JSON.parse(raw);
    cachedReviewed =
      parsed && typeof parsed === "object"
        ? (parsed as Record<string, boolean>)
        : EMPTY_REVIEWED;
    return cachedReviewed;
  } catch {
    return EMPTY_REVIEWED;
  }
}

export function saveAudioQaReviewed(reviewed: Record<string, boolean>): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(reviewed);
    window.localStorage.setItem(REVIEWED_STORAGE_KEY, raw);
    cachedReviewedRaw = raw;
    cachedReviewed = reviewed;
    emitStoreChange();
  } catch {
    // Ignore storage quota errors
  }
}

export function createAudioQaId(): string {
  return `aqa-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function getLessonFileRel(lessonId: string): string {
  if (lessonId === "dse-2026-p2-q38") return "lib/motion/clips-2026-p2-q38.ts";
  return `lib/motion/lessons/q-${lessonId.replace(/^dse-/, "")}.ts`;
}

function escapeTicks(s: string): string {
  return s.replace(/`/g, "'");
}

/**
 * Format flagged Cantonese TTS QA entries into a concise, AI-actionable Markdown batch fix prompt.
 * Groups by lesson -> clip, collects any new avoid-words for cross-lesson sweeps, and lists exact
 * `--clip=<clipId>` regeneration targets to minimize MiniMax TTS API quota usage.
 */
export function formatAudioQaBatchPrompt(
  entries: readonly AudioQaEntry[],
  reviewedMap: Record<string, boolean> = {},
  totalLessons = 0,
  lessonOrder?: readonly string[],
): string {
  const reviewedCount = Object.values(reviewedMap).filter(Boolean).length;

  if (entries.length === 0) {
    const progress = totalLessons > 0 ? `（已審核 ${reviewedCount}/${totalLessons} 題）` : "";
    return `# 粵語配音檢修清單${progress}\n目前 0 項需修正紀錄。`;
  }

  const orderIndex = new Map<string, number>();
  if (lessonOrder) {
    lessonOrder.forEach((id, idx) => orderIndex.set(id, idx));
  }

  const grouped = new Map<
    string,
    { lessonId: string; lessonCode: string; items: AudioQaEntry[] }
  >();
  for (const entry of entries) {
    let group = grouped.get(entry.lessonId);
    if (!group) {
      group = {
        lessonId: entry.lessonId,
        lessonCode: entry.lessonCode,
        items: [],
      };
      grouped.set(entry.lessonId, group);
    }
    group.items.push(entry);
  }

  const sortedGroups = [...grouped.values()].sort((a, b) => {
    const ia = orderIndex.has(a.lessonId) ? orderIndex.get(a.lessonId)! : 9999;
    const ib = orderIndex.has(b.lessonId) ? orderIndex.get(b.lessonId)! : 9999;
    if (ia !== ib) return ia - ib;
    return a.lessonCode.localeCompare(b.lessonCode);
  });

  // Collect global lexicon candidates
  const lexiconWords = [
    ...new Set(
      entries
        .filter((e) => e.addToLexicon && e.badWord?.trim())
        .map((e) => e.badWord!.trim()),
    ),
  ];

  const progressSuffix =
    totalLessons > 0 ? `｜已審進度 ${reviewedCount}/${totalLessons} 題` : "";
  const lines: string[] = [
    `# 粵語配音批次檢修清單（共 ${sortedGroups.length} 題 / ${entries.length} 處標記${progressSuffix}）`,
    "請根據以下我在 `/play?qa=1` 實聽標記的清單，修改對應 `cue.speech`（必要時同步微調字幕），**只對受影響的 `--clip=<clipId>` 局部重配 MP3** 並同步更新時間軸與 `manifest.json`：",
    "",
  ];

  if (lexiconWords.length > 0) {
    lines.push("## 全站避用字庫／讀音字典更新（需跨題反查）");
    lines.push(
      `- 建議收錄壞字／詞：${lexiconWords.map((w) => `「${w}」`).join("、")}`,
    );
    lines.push(
      `- 請更新 \`lib/motion/cantonese-tts-lexicon.ts\`，並先跑 \`node scripts/audit-cantonese-tts.mjs --word=${lexiconWords.join(",")}\` 找出其餘受影響的 clip 一併處理。`,
    );
    lines.push("");
  }

  sortedGroups.forEach((group, idx) => {
    const fileRel = getLessonFileRel(group.lessonId);
    const affectedClips = [...new Set(group.items.map((i) => i.clipId))];
    lines.push(`## ${idx + 1}. ${group.lessonCode} (\`${group.lessonId}\`)`);
    lines.push(`- 檔案：\`${fileRel}\``);
    lines.push(`- 只需局部重配的 clips：${affectedClips.map((c) => `\`${c}\``).join("、")}`);

    const sortedItems = [...group.items].sort((a, b) => {
      if (a.clipIndex !== b.clipIndex) return a.clipIndex - b.clipIndex;
      return a.cueAt - b.cueAt;
    });

    for (const item of sortedItems) {
      const tagStr =
        item.tags.length > 0 ? item.tags.map((t) => `[${t}]`).join(" ") : "[一般備註]";
      lines.push(
        `- **Clip ${item.clipIndex} \`${item.clipId}\` · Cue \`${item.cueId}\` (@${item.cueAt.toFixed(1)}s)** ${tagStr}`,
      );
      lines.push(`  - 螢幕字幕：\`${escapeTicks(item.cueText)}\``);
      lines.push(
        `  - 實際 TTS 送讀稿${item.hasCustomSpeech ? "（自訂 speech）" : "（自動正規化）"}：\`${escapeTicks(item.effectiveSpeech)}\``,
      );
      if (item.badWord?.trim()) {
        lines.push(
          `  - 發音異常字詞：「${item.badWord.trim()}」${item.addToLexicon ? "（建議加入全站字庫）" : ""}`,
        );
      }
      if (item.suggestedSpeech?.trim()) {
        lines.push(`  - 建議改讀：\`${escapeTicks(item.suggestedSpeech.trim())}\``);
      }
      if (item.note?.trim()) {
        lines.push(`  - 補充說明：${item.note.trim()}`);
      }
    }
    lines.push("");
  });

  return lines.join("\n").trim();
}
