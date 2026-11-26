export type Jump = { href: string; label: string };

const aliases: Array<{ keys: string[]; href: string; label: string }> = [
  { keys: ["內切圓", "incircle", "jr-24", "j-24"], href: "/topics/j-24", label: "jr-24 內切圓 / centres of triangles" },
  { keys: ["線性規劃", "線性規畫", "linear programming", "cp-08"], href: "/topics/cp-08", label: "cp-08 不等式與線性規畫" },
  { keys: ["log", "對數", "cp-03"], href: "/topics/cp-03", label: "cp-03 指數與對數" },
  { keys: ["三垂線", "three perpendicular"], href: "/topics/cp-14#dse-2021-p1-q18", label: "2021 P1 Q18 三垂線" },
];

export function matchJump(raw: string): Jump | null {
  const query = raw.trim().toLowerCase();
  if (!query) return null;
  const paper = query.match(/(20\d{2})\s*(p1|p2|卷一|卷二)\s*q?\s*(\d+)/i) || query.match(/(p1|p2)\s*q\s*(\d+)/i);
  if (paper && paper.length === 4) {
    const year = paper[1];
    const which = /2|卷二/.test(paper[2]) ? "p2" : "p1";
    const q = paper[3];
    const code = which === "p1" ? "P1" : "P2";
    return { href: `/papers/${year}/${which}#dse-${year}-${which}-q${q}`, label: `${year} ${code} Q${q}` };
  }
  if (paper && paper.length === 3) {
    const which = /2/.test(paper[1]) ? "p2" : "p1";
    return { href: `/papers/2021/${which}#dse-2021-${which}-q${paper[2]}`, label: `2021 ${which.toUpperCase()} Q${paper[2]}` };
  }
  const topic = query.match(/\b(cp|jr|j)-(\d{1,2})\b/);
  if (topic) {
    const kind = topic[1] === "cp" ? "cp" : "j";
    const id = `${kind}-${topic[2].padStart(2, "0")}`;
    return { href: `/topics/${id}`, label: id };
  }
  const alias = aliases.find((item) => item.keys.some((key) => query.includes(key.toLowerCase())));
  if (alias) return { href: alias.href, label: alias.label };
  return null;
}
