import type { GeometryProofReason } from "./types.ts";

export type GeometryReasonRule = {
  id: string;
  zh: string;
  en: string;
  pattern: RegExp;
  stripMatchedForPyth?: boolean;
};

export const GEOMETRY_REASON_RULES: GeometryReasonRule[] = [
  {
    id: "alt-segment",
    zh: "交錯弓形的圓周角",
    en: "∠ in alt. segment",
    pattern:
      /交錯弓形的圓周角|切線與弦.*交錯弓形|(?:∠|\\angle)\s*in\s*alt\.?\s*segment|tangent-chord,\s*alternate\s*segment/i,
  },
  {
    id: "same-segment",
    zh: "同弓形內的圓周角",
    en: "∠s in the same segment",
    pattern:
      /同弓形內的?圓周角|同弧圓周角|同弧對等圓周角|(?:∠|\\angle)s?\s*in\s*(?:the\s*)?same\s*segment/i,
  },
  {
    id: "converse-semi-circle",
    zh: "半圓上的圓周角逆定理",
    en: "converse of ∠ in semi-circle",
    pattern:
      /半圓上的圓周角(?:的)?逆定理|半圓直角逆定理|converse\s*of\s*(?:∠|\\angle)\s*in\s*semi-?circle/i,
  },
  {
    id: "semi-circle",
    zh: "半圓上的圓周角",
    en: "∠ in semi-circle",
    pattern: /半圓上的圓周角|半圓直角|直徑所對.*圓周角|(?:∠|\\angle)\s*in\s*semi-?circle/i,
  },
  {
    id: "centre-twice",
    zh: "圓心角兩倍於圓周角",
    en: "∠ at centre twice ∠ at circumference",
    pattern:
      /圓心角兩倍於圓周角|圓心角.*(?:兩倍|2\s*倍|二倍).*圓周角|圓周角.*(?:一半|為圓心角之半).*圓心角|(?:∠|\\angle)\s*at\s*centre\s*twice/i,
  },
  {
    id: "opp-cyclic",
    zh: "圓內接四邊形對角",
    en: "opp. ∠s, cyclic quad.",
    pattern: /圓內接四邊形對角|對角互補|opp\.?\s*(?:∠|\\angle)\s*s?,?\s*cyclic\s*quad/i,
  },
  {
    id: "ext-cyclic",
    zh: "圓內接四邊形外角",
    en: "ext. ∠, cyclic quad.",
    pattern: /圓內接四邊形外角|ext\.?\s*(?:∠|\\angle),?\s*cyclic\s*quad/i,
  },
  {
    id: "tangent-perp-radius",
    zh: "切線垂直於半徑",
    en: "tangent ⊥ radius",
    pattern: /切線垂直於?半徑|切線\s*⊥\s*半徑|半徑.*垂直.*切線|tangent\s*(?:⊥|\\perp)\s*radius/i,
  },
  {
    id: "tangent-prop",
    zh: "切線性質",
    en: "tangent properties",
    pattern: /切線性質|圓外一點.*兩條切線|等長切線|tangent\s*prop/i,
  },
  {
    id: "equal-chords-arcs",
    zh: "等弦對等弧",
    en: "equal chords, equal arcs",
    pattern: /等弦對等弧|等弦.*等弧|equal\s*chords,\s*equal\s*arcs/i,
  },
  {
    id: "equal-chords-angles",
    zh: "等弦對等圓周角",
    en: "equal chords, equal ∠s",
    pattern: /等弦對等圓周角|等弦對等角|equal\s*chords,\s*equal\s*(?:∠|\\angle)s?/i,
  },
  {
    id: "equal-chords-equidistant",
    zh: "等弦與圓心等距",
    en: "equal chords, equidistant from centre",
    pattern: /等弦.*等距|弦相等.*圓心距離相等|equal\s*chords,?\s*equidistant\s*from\s*centre/i,
  },
  {
    id: "equal-arcs-centre",
    zh: "等弧對等圓心角",
    en: "equal arcs, equal ∠s",
    pattern: /等弧對等圓心角|等弧.*圓心角/,
  },
  {
    id: "equal-arcs-angles",
    zh: "等弧對等圓周角",
    en: "equal arcs, equal ∠s",
    pattern: /等弧對等圓周角|等弧.*圓周角|equal\s*arcs,\s*equal\s*(?:∠|\\angle)s?/i,
  },
  {
    id: "radii",
    zh: "同圓半徑相等",
    en: "radii",
    pattern: /半徑相等|同圓半徑|雙半徑|兩條半徑|連半徑.*等腰|equal\s*radii/i,
  },
  {
    id: "alt-angles",
    zh: "平行線內錯角",
    en: "alt. ∠s, // lines",
    pattern: /內錯角|內錯\\angle|alt\.?\s*(?:∠|\\angle)\s*s?/i,
  },
  {
    id: "corr-angles",
    zh: "平行線同位角",
    en: "corr. ∠s, // lines",
    pattern: /同位角|同位\\angle|corr\.?\s*(?:∠|\\angle)\s*s?,[^.\n]*(?:\/\/|\\parallel)/i,
  },
  {
    id: "int-angles",
    zh: "平行線同旁內角",
    en: "int. ∠s, // lines",
    pattern: /同旁內角|同旁內\\angle|int\.?\s*(?:∠|\\angle)\s*s?/i,
  },
  {
    id: "adj-st-line",
    zh: "直線上的鄰角",
    en: "adj. ∠s on st. line",
    pattern: /直線上的鄰角|鄰補角|直線鄰角|adj\.?\s*(?:∠|\\angle)\s*s?\s*on\s*st\.?\s*line/i,
  },
  {
    id: "vert-opp",
    zh: "對頂角",
    en: "vert. opp. ∠s",
    pattern: /對頂角|對頂\\angle|vert\.?\s*opp\.?\s*(?:∠|\\angle)\s*s?/i,
  },
  {
    id: "angles-at-pt",
    zh: "同頂角",
    en: "∠s at a pt.",
    pattern: /同頂角|(?<!圓)周角|(?:∠|\\angle)s?\s*at\s*a\s*pt\.?/i,
  },
  {
    id: "angle-sum-tri",
    zh: "三角形內角和",
    en: "∠ sum of △",
    pattern:
      /三角形內角和|內角和(?:解出|求|得|為|是|算|\s*\(|（|\/|$)|(?:∠|\\angle)\s*sum\s*of\s*(?:△|\\triangle)|\\angle\s*之和|(?:△|\\triangle)\s*內角和/i,
  },
  {
    id: "ext-angle-tri",
    zh: "三角形外角",
    en: "ext. ∠ of △",
    pattern:
      /三角形外角|外角定理|外角等於.*兩(?:隻|個)?內對角|△[A-Z]{3}\s*外角|\\triangle\s*[A-Z]{3}\s*(?:的)?外角|ext\.?\s*(?:∠|\\angle)\s*of\s*(?:△|\\triangle)/i,
  },
  {
    id: "base-isos",
    zh: "等腰三角形底角",
    en: "base ∠s, isos. △",
    pattern: /等腰(?:三角形)?底角|等腰.*底角|等邊對等角|底角相等|base\s*(?:∠|\\angle)\s*s?,?\s*isos\.?\s*(?:△|\\triangle)/i,
  },
  {
    id: "sides-opp-eq-angles",
    zh: "等角對邊相等",
    en: "sides opp. eq. ∠s",
    pattern: /等角對邊|等角對等邊|sides\s*opp\.?\s*eq\.?\s*(?:∠|\\angle)s?/i,
  },
  {
    id: "equil-tri",
    zh: "等邊三角形性質",
    en: "prop. of equil. △",
    pattern: /等邊三角形|等邊內角|等邊性質|prop\.?\s*of\s*equil\.?\s*(?:△|\\triangle)/i,
  },
  {
    id: "polygon-sum",
    zh: "多邊形內角和",
    en: "∠ sum of polygon",
    pattern: /正多邊形內角|多邊形內角和|(?:∠|\\angle)\s*sum\s*of\s*polygon/i,
  },
  {
    id: "converse-pyth",
    zh: "畢氏定理的逆定理",
    en: "converse of Pyth. theorem",
    pattern: /畢氏定理的?逆定理|畢氏逆定理|converse\s*of\s*Pyth/i,
    stripMatchedForPyth: true,
  },
  {
    id: "pyth",
    zh: "畢氏定理",
    en: "Pyth. theorem",
    pattern: /畢氏定理|3-4-5|Pyth\.?\s*theorem/i,
  },
  {
    id: "similar-aaa",
    zh: "相似三角形 (AAA)",
    en: "AAA",
    pattern: /\bAAA\b|等角.*相似|K\s*字.*相似|子母.*相似/,
  },
  {
    id: "similar-2sides",
    zh: "兩邊成比例且夾角相等",
    en: "ratio of 2 sides, inc. ∠",
    pattern: /兩邊成比例且夾角相等|ratio\s*of\s*2\s*sides,\s*inc\.?\s*(?:∠|\\angle)/i,
  },
  {
    id: "corr-sides-sim",
    zh: "相似三角形對應邊",
    en: "corr. sides, ~ △s",
    pattern:
      /相似三角形對應邊|對應邊成比例|對應邊比例|相似對應邊|相似比|corr\.?\s*sides,?\s*(?:similar\s*(?:△|\\triangle)s|(?:\sim|~)\s*(?:△|\\triangle)s)/i,
  },
  {
    id: "area-ratio-sim",
    zh: "相似三角形面積比",
    en: "ratio of areas of ~ △s = (ratio of sides)²",
    pattern: /相似(?:三角形)?(?:的)?面積比|面積比.*(?:平方|二次)|邊比平方|相似比平方/,
  },
  {
    id: "cong-sas",
    zh: "全等三角形 (SAS)",
    en: "SAS",
    pattern: /\bSAS\b/,
  },
  {
    id: "cong-aas",
    zh: "全等三角形 (AAS)",
    en: "AAS",
    pattern: /\bAAS\b/,
  },
  {
    id: "cong-asa",
    zh: "全等三角形 (ASA)",
    en: "ASA",
    pattern: /\bASA\b/,
  },
  {
    id: "cong-sss",
    zh: "全等三角形 (SSS)",
    en: "SSS",
    pattern: /\bSSS\b/,
  },
  {
    id: "cong-rhs",
    zh: "全等三角形 (RHS)",
    en: "RHS",
    pattern: /\bRHS\b/,
  },
  {
    id: "corr-angles-cong",
    zh: "全等三角形對應角",
    en: "corr. ∠s, ≅ △s",
    pattern: /全等.*對應角|對應角相等|corr\.?\s*(?:∠|\\angle)\s*s?,?\s*(?:≅|\\cong)\s*(?:△|\\triangle)s?/i,
  },
  {
    id: "corr-sides-cong",
    zh: "全等三角形對應邊",
    en: "corr. sides, ≅ △s",
    pattern: /全等.*對應邊|corr\.?\s*sides,?\s*(?:≅|\\cong)\s*(?:△|\\triangle)s?/i,
  },
  {
    id: "opp-sides-pgram",
    zh: "平行四邊形對邊",
    en: "opp. sides of //gram",
    pattern: /平行四邊形對邊|opp\.?\s*sides\s*of\s*\/\/gram/i,
  },
  {
    id: "prop-pgram",
    zh: "平行四邊形性質",
    en: "prop. of //gram",
    pattern: /對角線.*平分平行四邊形|平行四邊形.*平分|prop\.?\s*of\s*\/\/gram/i,
  },
  {
    id: "prop-rect",
    zh: "長方形性質",
    en: "prop. of rectangle",
    pattern: /長方形對邊|長方形(?:四個)?內角|長方形四角|長方形直角|prop\.?\s*of\s*rect/i,
  },
  {
    id: "prop-square",
    zh: "正方形性質",
    en: "prop. of square",
    pattern: /正方形(?:性質|.*(?:四邊相等|90|四個外框直角|四直角))|prop\.?\s*of\s*square/i,
  },
  {
    id: "prop-rhombus",
    zh: "菱形性質",
    en: "prop. of rhombus",
    pattern: /菱形(?:性質|四邊相等|對邊平行|四條邊相等)|prop\.?\s*of\s*rhombus/i,
  },
  {
    id: "angle-bisector",
    zh: "角平分線",
    en: "angle bisector",
    pattern: /角平分線/,
  },
  {
    id: "equal-height-area",
    zh: "同高三角形面積比",
    en: "equal heights, area ratio = base ratio",
    pattern: /同高.*面積比|等高.*面積比|面積比.*底邊比|共高.*比|同高比|共頂點.*同高/,
  },
];

export function extractGeometryProofReasons(
  zhText: string,
  enRefText?: string,
): GeometryProofReason[] {
  const combined = [zhText, enRefText]
    .filter(Boolean)
    .join(" ")
    .replace(/\$/g, "")
    .trim();
  if (!combined) return [];

  // Strip converse / cyclic-ext phrases on clean copies before testing base theorems
  const textWithoutConversePyth = combined
    .replace(/畢氏定理的?逆定理|畢氏逆定理|converse\s*of\s*Pyth\.?(?:\s*theorem)?/gi, " ");
  const textWithoutConverseSemiCircle = combined
    .replace(
      /半圓上的圓周角(?:的)?逆定理|半圓直角逆定理|converse\s*of\s*(?:∠|\\angle)\s*in\s*semi-?circle/gi,
      " ",
    );
  const textWithoutExtCyclic = combined
    .replace(/圓內接四邊形外角[^。；;\n]*/g, " ");

  const seen = new Set<string>();
  const out: GeometryProofReason[] = [];

  for (const rule of GEOMETRY_REASON_RULES) {
    if (seen.has(rule.id)) continue;
    // Prevent English `equal arcs, equal ∠s` from firing equal-arcs-angles when equal-arcs-centre already matched
    if (rule.id === "equal-arcs-angles" && seen.has("equal-arcs-centre")) {
      if (!/等弧對等圓周角|等弧.*圓周角/.test(combined)) continue;
    }
    const targetText =
      rule.id === "pyth"
        ? textWithoutConversePyth
        : rule.id === "semi-circle"
          ? textWithoutConverseSemiCircle
          : rule.id === "ext-angle-tri"
            ? textWithoutExtCyclic
            : combined;
    if (rule.pattern.test(targetText)) {
      seen.add(rule.id);
      out.push({
        id: rule.id,
        zh: rule.zh,
        en: rule.en,
      });
    }
  }

  return out;
}

export function resolveCardProofReasons(card: {
  proofReasons?: GeometryProofReason[];
  texts: Array<string | undefined>;
}): GeometryProofReason[] {
  if (card.proofReasons && card.proofReasons.length > 0) {
    return card.proofReasons;
  }
  return extractGeometryProofReasons(card.texts.filter(Boolean).join(" "));
}
