import type { MotionLesson } from "./types.ts";

export type LessonSectionKey = "P2-A" | "P2-B" | "P1";

export type LessonPickerMeta = {
  id: string;
  questionId: string;
  code: string;
  title: string;
  year: number;
  paper: "P1" | "P2";
  qNo: number;
  sectionKey: LessonSectionKey;
  sectionLabel: string;
  sectionShort: string;
  /** Primary topic category parsed from title prefix (e.g. "圓形求角", "弧弦比例", "面積比例") */
  category: string;
  /** Concise non-spoiler descriptor after "·" */
  subtitle: string;
  /** Non-spoiler concept tags extracted from title */
  tags: string[];
  clipCount: number;
  totalDuration: number;
  /** Lowercased search haystack */
  searchText: string;
};

const TAG_RULES: Array<{ tag: string; pattern: RegExp }> = [
  { tag: "切線", pattern: /切線/ },
  { tag: "直徑／半圓", pattern: /直徑|半圓/ },
  { tag: "圓內接四邊形", pattern: /圓內接四邊形/ },
  { tag: "平行線", pattern: /平行(?!四邊形)/ },
  { tag: "等弦／等腰", pattern: /等弦|等腰/ },
  { tag: "弧長／等弧", pattern: /弧|等弧/ },
  { tag: "雙圓", pattern: /雙圓/ },
  { tag: "圓心／內心", pattern: /圓心|內心/ },
  { tag: "設未知數", pattern: /方程|設\s*x|設角|二次/i },
  { tag: "梯形", pattern: /梯形/ },
  { tag: "平行四邊形", pattern: /平行四邊形/ },
  { tag: "正方形", pattern: /正方形/ },
  { tag: "相似三角形", pattern: /相似/ },
  { tag: "同高底比", pattern: /同高|底比|等底|中點/ },
];

export type LessonPickerFilter = {
  query?: string;
  category?: string;
  section?: "all" | LessonSectionKey;
  tag?: string | null;
};

export type LessonPickerGroup = {
  key: string;
  category: string;
  sectionKey: LessonSectionKey;
  label: string;
  items: LessonPickerMeta[];
};

export type LessonPickerFacets = {
  categories: Array<{ name: string; count: number }>;
  sections: Array<{ key: LessonSectionKey; label: string; short: string; count: number }>;
  tags: Array<{ name: string; count: number }>;
};

export function parseLessonMeta(
  lesson: Pick<MotionLesson, "id" | "questionId" | "code" | "title" | "clips">,
): LessonPickerMeta {
  const codeMatch = lesson.code.match(/(\d{4})\s+(P[12])\s+Q(\d+)/i);
  const year = codeMatch ? Number(codeMatch[1]) : 0;
  const paper: "P1" | "P2" = codeMatch && codeMatch[2].toUpperCase() === "P1" ? "P1" : "P2";
  const qNo = codeMatch ? Number(codeMatch[3]) : 0;

  let sectionKey: LessonSectionKey = "P2-A";
  let sectionLabel = "卷二甲部 · 基礎必攞分";
  let sectionShort = "MC 甲部";
  if (paper === "P1") {
    sectionKey = "P1";
    sectionLabel = "卷一長題 · 結構作答";
    sectionShort = "卷一 P1";
  } else if (qNo >= 31) {
    sectionKey = "P2-B";
    sectionLabel = "卷二乙部 · 壓軸進階";
    sectionShort = "MC 乙部";
  }

  const parts = lesson.title.split(/\s*·\s*/);
  const category = parts.length > 1 ? parts[0].trim() : "幾何專題";
  const subtitle = parts.length > 1 ? parts.slice(1).join(" · ").trim() : lesson.title.trim();

  const tags = TAG_RULES.filter((rule) => rule.pattern.test(lesson.title)).map((rule) => rule.tag);
  const totalDuration = lesson.clips.reduce((acc, c) => acc + c.duration, 0);

  const searchText = [
    lesson.id,
    lesson.code,
    `${year}p${paper === "P1" ? "1" : "2"}q${qNo}`,
    `q${qNo}`,
    String(year),
    lesson.title,
    category,
    subtitle,
    sectionShort,
    sectionLabel,
    ...tags,
  ]
    .join(" ")
    .toLowerCase();

  return {
    id: lesson.id,
    questionId: lesson.questionId,
    code: lesson.code,
    title: lesson.title,
    year,
    paper,
    qNo,
    sectionKey,
    sectionLabel,
    sectionShort,
    category,
    subtitle,
    tags,
    clipCount: lesson.clips.length,
    totalDuration,
    searchText,
  };
}

export function extractPickerFacets(metas: readonly LessonPickerMeta[]): LessonPickerFacets {
  const catMap = new Map<string, number>();
  const secOrder: LessonSectionKey[] = ["P2-A", "P2-B", "P1"];
  const secInfo: Record<LessonSectionKey, { label: string; short: string; count: number }> = {
    "P2-A": { label: "卷二甲部 (MC A)", short: "甲部 MC-A", count: 0 },
    "P2-B": { label: "卷二乙部 (MC B)", short: "乙部 MC-B", count: 0 },
    P1: { label: "卷一長題 (P1)", short: "卷一 P1", count: 0 },
  };
  const tagMap = new Map<string, number>();

  for (const m of metas) {
    catMap.set(m.category, (catMap.get(m.category) ?? 0) + 1);
    secInfo[m.sectionKey].count += 1;
    for (const t of m.tags) {
      tagMap.set(t, (tagMap.get(t) ?? 0) + 1);
    }
  }

  return {
    categories: Array.from(catMap.entries()).map(([name, count]) => ({ name, count })),
    sections: secOrder
      .filter((key) => secInfo[key].count > 0)
      .map((key) => ({ key, ...secInfo[key] })),
    tags: TAG_RULES.map((r) => r.tag)
      .filter((t) => (tagMap.get(t) ?? 0) > 0)
      .map((name) => ({ name, count: tagMap.get(name) ?? 0 })),
  };
}

const SECTION_SORT_RANK: Record<LessonSectionKey, number> = {
  "P2-A": 0,
  "P2-B": 1,
  P1: 2,
};

export function filterAndGroupLessons(
  metas: readonly LessonPickerMeta[],
  filter: LessonPickerFilter = {},
): LessonPickerGroup[] {
  const rawQuery = (filter.query ?? "").trim().toLowerCase();
  const tokens = rawQuery ? rawQuery.split(/\s+/).filter(Boolean) : [];
  const category = filter.category && filter.category !== "all" ? filter.category : null;
  const section = filter.section && filter.section !== "all" ? filter.section : null;
  const tag = filter.tag || null;

  const matched = metas.filter((m) => {
    if (category && m.category !== category) return false;
    if (section && m.sectionKey !== section) return false;
    if (tag && !m.tags.includes(tag)) return false;
    if (tokens.length > 0 && !tokens.every((tok) => m.searchText.includes(tok))) return false;
    return true;
  });

  // Sort newest year first; within same year sort by Q# descending (or ascending) -> ascending Q# is natural exam order
  const sorted = [...matched].sort((a, b) => {
    if (a.category !== b.category) return a.category.localeCompare(b.category, "zh-Hant");
    if (a.sectionKey !== b.sectionKey) {
      return SECTION_SORT_RANK[a.sectionKey] - SECTION_SORT_RANK[b.sectionKey];
    }
    if (b.year !== a.year) return b.year - a.year;
    return a.qNo - b.qNo;
  });

  const groups: LessonPickerGroup[] = [];
  const byKey = new Map<string, LessonPickerGroup>();

  for (const item of sorted) {
    const key = `${item.category}__${item.sectionKey}`;
    let group = byKey.get(key);
    if (!group) {
      group = {
        key,
        category: item.category,
        sectionKey: item.sectionKey,
        label: `${item.category} · ${item.sectionLabel}`,
        items: [],
      };
      byKey.set(key, group);
      groups.push(group);
    }
    group.items.push(item);
  }

  return groups;
}

export function formatDurationCompact(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}
