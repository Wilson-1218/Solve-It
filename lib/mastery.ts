export const MASTERY_KEY = "solve-it.mastery.v1";

export type MasteryRecord = {
  earned: number;
  total: number;
  solved: boolean;
  topicIds: string[];
  claimed?: boolean[];
  pick?: string;
};

export type MasteryMap = Record<string, MasteryRecord>;

export function readMastery(): MasteryMap {
  if (typeof window === "undefined") return {};
  try {
    const parsed = JSON.parse(window.localStorage.getItem(MASTERY_KEY) || "{}");
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function writeMastery(id: string, record: MasteryRecord) {
  const all = readMastery();
  all[id] = record;
  window.localStorage.setItem(MASTERY_KEY, JSON.stringify(all));
  window.dispatchEvent(new Event("solve-it-mastery"));
}

export function topicIdsOf(topics: { primaryTopic?: string; topicIds?: string[] } | undefined) {
  const ids = new Set<string>();
  if (topics?.primaryTopic) ids.add(topics.primaryTopic);
  for (const id of topics?.topicIds || []) ids.add(id);
  for (const id of [...ids]) {
    if (id.startsWith("jr-")) ids.add(`j-${id.slice(3)}`);
    if (id.startsWith("j-")) ids.add(`jr-${id.slice(2)}`);
  }
  return [...ids];
}
