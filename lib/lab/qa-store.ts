export const QA_STORAGE_KEY = "solve-it-lab-qa-entries-v1";

export const QA_ISSUE_TAGS = [
  "數值/標籤壓線",
  "氣泡遮擋重疊",
  "定理名稱有誤",
  "倒推因果/順序不順",
  "算式/符號錯誤",
  "前兩步劇透了數值",
  "輔助線/高光漏畫或畫錯",
  "分拆成2步解釋",
] as const;

export type QaIssueTag = (typeof QA_ISSUE_TAGS)[number];

export type QaOffsetEntry = {
  kind: "offset";
  id: string;
  questionId: string;
  questionCode: string;
  topicTag: string;
  tabLabel: string;
  stepLabel: string;
  elementKey: string;
  elementDesc: string;
  labelText: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  dx: number;
  dy: number;
  updatedAt: number;
};

export type QaIssueEntry = {
  kind: "issue";
  id: string;
  questionId: string;
  questionCode: string;
  topicTag: string;
  tabLabel: string;
  stepLabel: string;
  tags: string[];
  originalContent: string;
  note: string;
  updatedAt: number;
};

export type QaEntry = QaOffsetEntry | QaIssueEntry;

export type QaIssueContext = {
  questionId: string;
  questionCode: string;
  topicTag: string;
  tabLabel: string;
  stepLabel: string;
  originalContent: string;
};

export function makeOffsetEntryId(questionId: string, elementKey: string): string {
  return `${questionId}::offset::${elementKey}`;
}

export function loadQaEntries(): QaEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(QA_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is QaEntry =>
        Boolean(item && typeof item === "object" && (item.kind === "offset" || item.kind === "issue")),
    );
  } catch {
    return [];
  }
}

export function saveQaEntries(entries: QaEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(QA_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota / private mode failures
  }
}

export function upsertQaOffset(
  entries: QaEntry[],
  input: Omit<QaOffsetEntry, "kind" | "id" | "updatedAt">,
): QaEntry[] {
  const id = makeOffsetEntryId(input.questionId, input.elementKey);
  const dx = Math.round(input.dx);
  const dy = Math.round(input.dy);
  const filtered = entries.filter((item) => item.id !== id);
  if (dx === 0 && dy === 0) {
    return filtered;
  }
  const nextEntry: QaOffsetEntry = {
    ...input,
    kind: "offset",
    id,
    x0: Math.round(input.x0),
    y0: Math.round(input.y0),
    x1: Math.round(input.x1),
    y1: Math.round(input.y1),
    dx,
    dy,
    updatedAt: Date.now(),
  };
  return [...filtered, nextEntry];
}

export function addQaIssue(
  entries: QaEntry[],
  input: Omit<QaIssueEntry, "kind" | "id" | "updatedAt">,
): QaEntry[] {
  const now = Date.now();
  const id = `${input.questionId}::issue::${now}-${Math.random().toString(36).slice(2, 6)}`;
  const nextEntry: QaIssueEntry = {
    ...input,
    kind: "issue",
    id,
    tags: [...input.tags],
    originalContent: input.originalContent.trim(),
    note: input.note.trim(),
    updatedAt: now,
  };
  return [...entries, nextEntry];
}

export function removeQaEntry(entries: QaEntry[], id: string): QaEntry[] {
  return entries.filter((item) => item.id !== id);
}

export function getOffsetsForQuestion(
  entries: QaEntry[],
  questionId: string,
): Record<string, { dx: number; dy: number }> {
  const map: Record<string, { dx: number; dy: number }> = {};
  for (const item of entries) {
    if (item.kind === "offset" && item.questionId === questionId) {
      map[item.elementKey] = { dx: item.dx, dy: item.dy };
    }
  }
  return map;
}

export function formatSignedDelta(n: number): string {
  const rounded = Math.round(n);
  return rounded >= 0 ? `+${rounded}` : `${rounded}`;
}

/**
 * Format accumulated QA offsets and issue notes into a copy-ready Markdown batch fix prompt
 * grouped by question.
 */
export function formatQaBatchPrompt(
  entries: QaEntry[],
  questionOrder?: string[],
): string {
  if (entries.length === 0) {
    return "# QA 批次修正清單（目前 0 項紀錄）\n尚未記錄任何座標微調或問題批註。";
  }

  const orderIndex = new Map<string, number>();
  if (questionOrder) {
    questionOrder.forEach((id, idx) => orderIndex.set(id, idx));
  }

  const grouped = new Map<
    string,
    { questionId: string; questionCode: string; topicTag: string; items: QaEntry[] }
  >();

  for (const entry of entries) {
    let group = grouped.get(entry.questionId);
    if (!group) {
      group = {
        questionId: entry.questionId,
        questionCode: entry.questionCode,
        topicTag: entry.topicTag,
        items: [],
      };
      grouped.set(entry.questionId, group);
    }
    group.items.push(entry);
  }

  const sortedGroups = [...grouped.values()].sort((a, b) => {
    const ia = orderIndex.has(a.questionId) ? orderIndex.get(a.questionId)! : 9999;
    const ib = orderIndex.has(b.questionId) ? orderIndex.get(b.questionId)! : 9999;
    if (ia !== ib) return ia - ib;
    return a.questionCode.localeCompare(b.questionCode);
  });

  const lines: string[] = [
    `# QA 批次修正清單（共 ${sortedGroups.length} 題 / ${entries.length} 項修正）`,
    "請根據以下我在 `/lab` QA 模式實測標記的清單，逐一修正對應題目的 JSON 資料、解題 Logic 與 SVG 標籤偏移座標：",
    "",
  ];

  sortedGroups.forEach((group, idx) => {
    const topicPart = group.topicTag ? ` (${group.topicTag})` : "";
    lines.push(`## ${idx + 1}. ${group.questionCode}${topicPart}`);

    // Show offsets first, then issue notes
    const offsets = group.items.filter((i): i is QaOffsetEntry => i.kind === "offset");
    const issues = group.items.filter((i): i is QaIssueEntry => i.kind === "issue");

    for (const off of offsets) {
      lines.push(`- **[座標微調]** (Tab: ${off.tabLabel} | ${off.stepLabel})`);
      lines.push(`  - 目標元素：${off.elementDesc}`);
      lines.push(
        `  - 調整數值：由原座標 \`(${off.x0}, ${off.y0})\` 拖曳至 \`(${off.x1}, ${off.y1})\`，請套用偏移 \`dx: ${formatSignedDelta(off.dx)}, dy: ${formatSignedDelta(off.dy)}\`（或更新對應 \`labelOffset\` / \`ox\` / \`oy\`）避免壓線或遮擋。`,
      );
    }

    for (const iss of issues) {
      lines.push(`- **[問題批註]** (Tab: ${iss.tabLabel} | ${iss.stepLabel})`);
      if (iss.tags.length > 0) {
        lines.push(`  - 問題分類：${iss.tags.map((t) => `\`[${t}]\``).join(" ")}`);
      }
      if (iss.originalContent) {
        lines.push(`  - 卡片原始內容：\`${iss.originalContent.replace(/`/g, "'")}\``);
      }
      lines.push(`  - 修改指示：${iss.note || "（請依上述問題分類檢查並修正）"}`);
    }

    lines.push("");
  });

  return lines.join("\n").trim();
}
