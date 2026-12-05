import { lessons, questions } from "@/lib/catalogue";
import { getMethod, methods } from "@/lib/catalogue/methods";
import { loadBankQuestions } from "@/lib/bank/load";
import { GUIDED_BY_QUESTION_ID } from "@/lib/lab/prototypes";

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

export function methodList() {
  return Object.values(methods);
}

const juniorMethods = new Set([
  "percentage",
  "ratio",
  "rate",
  "linear-equation",
  "identity",
  "formula",
  "absolute-error",
  "estimation",
  "directed-numbers",
  "surd",
  "algebraic-expression",
  "significant-figures",
  "order-of-operations",
  "percentage-error",
  "coordinates",
  "midpoint",
  "distance-formula",
  "mean",
  "median",
  "mode",
  "stem-and-leaf",
  "frequency",
  "mensuration",
  "corresponding-angles",
  "alternate-angles",
  "allied-angles",
  "polygon-sum",
  "congruent-triangles",
  "similarity-ratio",
  "pythagoras",
  "sohcahtoa",
  "triangle-centres",
  "arc-length",
  "sector-area",
  "probability",
]);

const dataMethods = new Set([
  "permutation",
  "combination",
  "addition-law",
  "multiplication-law",
  "conditional-probability",
  "range",
  "interquartile-range",
  "standard-deviation",
  "sampling",
  "misleading-graph",
  "census-survey",
  "population-sample",
  "sampling-method",
  "questionnaire-design",
]);

const spaceMethods = new Set([
  "slope",
  "parallel-lines",
  "perpendicular-lines",
  "circle-theorem",
  "tangent",
  "alternate-segment",
  "locus",
  "circle-equation",
  "sine-rule",
  "cosine-rule",
  "area-formula",
  "drop-perpendicular",
  "three-perpendiculars",
  "opposite-side",
  "included-angle",
]);

export const methodStrands = [
  { id: "number-algebra", label: { "zh-HK": "數與代數", en: "Number and Algebra" } },
  { id: "measures-shape-space", label: { "zh-HK": "度量圖形與空間", en: "Measures, Shape and Space" } },
  { id: "data-handling", label: { "zh-HK": "數據處理", en: "Data Handling" } },
  { id: "junior", label: { "zh-HK": "初中基礎", en: "Junior foundations" } },
] as const;

export function strandOfMethod(methodId: string) {
  if (juniorMethods.has(methodId)) return "junior";
  if (dataMethods.has(methodId)) return "data-handling";
  if (spaceMethods.has(methodId)) return "measures-shape-space";
  return "number-algebra";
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
    const guided = GUIDED_BY_QUESTION_ID[question.id];
    if (!guided) continue;
    const chips = [
      ...guided.translations.flatMap((t) => t.reasonChips),
      ...guided.backwardNodes.flatMap((n) => n.reasonChips),
      ...guided.forwardSteps.flatMap((s) => s.reasonChips),
    ].map((chip) => chip.label["zh-HK"].trim());
    const chipIds = chips.map((chip) => aliases[chip]).filter(Boolean);
    const labelHit = chips.some((chip) => chip.includes(method.label["zh-HK"]));
    if (!chipIds.includes(methodId) && !labelHit) continue;
    hits.push({
      href: `/papers/${question.year}/${question.paper.toLowerCase()}#${question.id}`,
      title: `${question.year} ${question.paper} Q${question.qNo}`,
      kind: "paper",
    });
  }
  return hits.filter((hit, index, list) => list.findIndex((other) => other.href === hit.href) === index);
}
