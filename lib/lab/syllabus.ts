export const SYLLABUS_BANS = [
  "不使用微積分導數。",
  "不使用三維叉積或法向量。",
  "不使用 Ceva 定理或 Menelaus 定理。",
  "不使用行列式。",
];

const BANNED_SYLLABUS = [/\\dfrac\s*\{d[yx]/i, /\\det\b/, /\bCeva\b/i, /\bMenelaus\b/i, /叉積/, /法向量/, /導數/];

export const TERMINOLOGY_BANS = [/弦切角/];

export function syllabusWarnings(value: unknown) {
  const text = JSON.stringify(value);
  return BANNED_SYLLABUS.filter((pattern) => pattern.test(text)).map((pattern) => `超出必修部分：${pattern}`);
}

export function terminologyWarnings(value: unknown) {
  const text = JSON.stringify(value);
  return TERMINOLOGY_BANS.filter((pattern) => pattern.test(text)).map(
    (pattern) => `應使用「交錯弓形的圓周角」，禁用：${pattern}`,
  );
}
