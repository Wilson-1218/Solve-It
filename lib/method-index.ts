import { lessons, questions } from "@/lib/catalogue";
import { getMethod, methods } from "@/lib/catalogue/methods";
import { loadBankQuestions } from "@/lib/bank/load";
import type { Bilingual } from "@/lib/bank/types";

export type MethodHit = {
  href: string;
  title: string;
  kind: "lesson" | "practice" | "paper";
};

const aliases: Record<string, string> = {
  三垂線定理: "three-perpendiculars",
  頂點檢驗: "vertex-test",
  頂點檢驗法: "vertex-test",
  頂點代值: "vertex-test",
  對數換底: "change-of-base",
  換底: "change-of-base",
  完成平方: "completing-the-square",
  配方法: "completing-the-square",
  對數斜截式: "logarithm",
  斜截式: "line-forms",
  正弦公式: "sine-rule",
  餘弦公式: "cosine-rule",
  三角形面積公式: "area-formula",
};

function textOf(value: Bilingual | string | undefined) {
  if (!value) return "";
  return typeof value === "string" ? value : value["zh-HK"];
}

export function methodList() {
  return Object.values(methods);
}

export function hitsForMethod(methodId: string): MethodHit[] {
  const method = getMethod(methodId);
  if (!method) return [];
  const hits: MethodHit[] = [];
  for (const lesson of lessons) {
    if (!lesson.methodIds.includes(methodId)) continue;
    hits.push({ href: `/topics/${lesson.topicId}`, title: lesson.topicId, kind: "lesson" });
  }
  for (const question of questions) {
    if (!question.methodTags.some((tag) => tag.id === methodId)) continue;
    hits.push({
      href: question.role === "worked-example" ? `/topics/${question.primaryTopicId}#${question.id}` : `/topics/${question.primaryTopicId}/${question.id}`,
      title: question.id,
      kind: question.role === "worked-example" ? "lesson" : "practice",
    });
  }
  for (const question of loadBankQuestions()) {
    const named = question.solveIt?.methods || [];
    const chips = (question.solveIt?.calculate?.steps || []).map((step) => textOf(step.chip).trim());
    const chipIds = chips.map((chip) => aliases[chip]).filter(Boolean);
    const labelHit = chips.some((chip) => chip.includes(method.label["zh-HK"]));
    if (!named.includes(methodId) && !chipIds.includes(methodId) && !labelHit) continue;
    hits.push({
      href: `/papers/${question.year}/${question.paper.toLowerCase()}#${question.id}`,
      title: `${question.year} ${question.paper} Q${question.qNo}`,
      kind: "paper",
    });
  }
  return hits.filter((hit, index, list) => list.findIndex((other) => other.href === hit.href) === index);
}
