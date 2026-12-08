import {
  angleWedgeGeometry,
  circleArcPath,
  polygonCentroid,
  rightAngleSquarePath,
  segmentMidpoint,
} from "./figure-render.mjs";
import type {
  GeometryProofReason,
  HighlightSpec,
  LabBackwardNode,
  LabForwardStep,
  LabOverlaySpec,
  LabRatioScaleStep,
  LabTranslationItem,
} from "./types.ts";

type Point2D = { x: number; y: number };

export type SvgObstacleBox = {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: "vertex" | "pill" | "angle" | "rightAngle" | "text" | "point";
  weight?: number;
  label?: string;
};

export type SvgCalloutTone = "primary" | "target" | "auxiliary" | "derived";

export type SvgCalloutData = {
  /** 1 or 2 compact single-language theorem lines (never mixed ZH+EN). */
  lines: string[];
  /** Joined display string for accessibility and assertions. */
  text: string;
  tone: SvgCalloutTone;
  /** Optional saved viewBox offset [dx, dy] applied on top of automatic collision-avoidance placement. */
  calloutOffset?: [number, number];
};

export type SvgCalloutPlacement = {
  anchorX: number;
  anchorY: number;
  boxX: number;
  boxY: number;
  boxW: number;
  boxH: number;
  tailStartX: number;
  tailStartY: number;
  tailTipX: number;
  tailTipY: number;
};

const NUMBER_TOKEN_RE = /\d+(?:\.\d+)?/g;
const UNIVERSAL_CONSTANTS = new Set(["0", "1", "2", "3", "4", "5", "60", "90", "180", "360"]);

// Explicit numeric arithmetic like "90° − 68°", "180° - 85°", "2 + 7 + 3", "225 × 5/3", "13² − 5²"
const NUMERIC_ARITHMETIC_RE =
  /(?:\(?\s*\d+(?:\.\d+)?(?:\s*(?:°|²|cm²|cm|m²|m))?\s*[+\-−×÷*/]\s*\d+(?:\.\d+)?(?:\s*(?:°|²|cm²|cm|m²|m))?(?:\s*[+\-−×÷*/]\s*\d+(?:\.\d+)?(?:\s*(?:°|²|cm²|cm|m²|m))?)*\s*\)?)/g;

/**
 * Convert inline LaTeX math into clean, readable plain Unicode math.
 * Parallel lines always use Hong Kong DSE slanted "//" notation (never vertical "∥").
 */
export function stripLatexToUnicode(raw: string): string {
  return String(raw || "")
    .replace(/\$/g, "")
    .replace(/\\left\b|\\right\b/g, "")
    .replace(/\\because\s*/g, "")
    .replace(/\\therefore\s*/g, "")
    .replace(/\\implies\s*/g, " ⟹ ")
    .replace(/\\Rightarrow\s*/g, " ⟹ ")
    .replace(/\\to\b\s*/g, " → ")
    .replace(/\\rightarrow\s*/g, " → ")
    .replace(/\\angle\s*/g, "∠")
    .replace(/\\triangle\s*/g, "△")
    .replace(/\\perp\s*/g, " ⊥ ")
    .replace(/\\parallel\s*/g, " // ")
    .replace(/\s*∥\s*/g, " // ")
    .replace(/\\sim\b\s*/g, " ∼ ")
    .replace(/\\cong\b\s*/g, " ≅ ")
    .replace(/\\cdot\s*/g, "·")
    .replace(/\\times\s*/g, " × ")
    .replace(/\\div\b\s*/g, " ÷ ")
    .replace(/\\neq\b\s*/g, " ≠ ")
    .replace(/\\le\b\s*/g, " ≤ ")
    .replace(/\\ge\b\s*/g, " ≥ ")
    .replace(/\\pi\b/g, "π")
    .replace(/\^\{\s*\\circ\s*\}/g, "°")
    .replace(/\^\\circ/g, "°")
    .replace(/\\circ\b/g, "°")
    .replace(/\^\{2\}/g, "²")
    .replace(/\^2\b/g, "²")
    .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
    .replace(/\\[dt]?frac\{1\}\{2\}/g, "½")
    .replace(/\\[dt]?frac12\b/g, "½")
    .replace(/\\[dt]?frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\mathrm\{([^}]+)\}/g, "$1")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\quad|\\;|\\,|\\!|\\ /g, " ")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Enforce the Global Anti-Spoiler Rule before Stage "forward":
 * - Strips computed non-given numeric results (e.g. "= 22°", "= 48°", "= 375 cm²").
 * - Strips explicit numeric arithmetic expressions (e.g. "90° − 68°", "180° − 85°", "√(10² − 6²)")
 *   so students do the arithmetic mentally until the final "順向計算" stage.
 * - Preserves pure geometric symbols (DE ⊥ OA, AB // TC, OA = OB = OC, ∠ABC = ∠OBA + ∠OBC),
 *   universal theorem constants (90°, 180°, 360°, 60°), and stem-given ratios (3 : 5).
 */
export function sanitizePreForwardFormula(
  raw: string,
  allowedGivenNumbers: ReadonlySet<string>,
): string {
  let text = stripLatexToUnicode(raw);
  if (!text) return "";

  // 1. Strip parenthetical computed spoilers like "（= 22°）" or "(= 48°)"
  text = text.replace(/\s*[（(]\s*=\s*[^）)]+\s*[）)]/g, "");

  // 2. Replace explicit square-root numeric arithmetic like "√(10² − 6²)" or "√(13² - 5²)"
  text = text.replace(/√\s*\([^)]*\d[^)]*[+\-−×÷*/][^)]*\d[^)]*\)/g, "?");

  // 3. Handle equations with numeric arithmetic on RHS:
  // e.g. "∠OAB = 90° − 68°" or "∠OAB = 90° − 68° = 22°" -> "∠OAB = ?"
  text = text.replace(
    /([∠△A-Za-z][A-Za-z0-9()]*)\s*=\s*[^,，;；→⟹且及與和]+/g,
    (full, lhs: string) => {
      const rhs = full.slice(full.indexOf("=") + 1).trim();
      if (/^(?:90°|180°|360°|60°)$/.test(rhs)) {
        return full;
      }
      if (NUMERIC_ARITHMETIC_RE.test(rhs)) {
        NUMERIC_ARITHMETIC_RE.lastIndex = 0;
        return `${lhs.trim()} = ?`;
      }
      NUMERIC_ARITHMETIC_RE.lastIndex = 0;

      const parts = rhs.split(/\s*=\s*/).map((s) => s.trim());
      if (parts.length > 1) {
        const cleanedParts = parts.filter((part) => {
          if (/^(?:90°|180°|360°|60°)$/.test(part)) return true;
          const nums = [...part.matchAll(NUMBER_TOKEN_RE)].map((m) => m[0]);
          if (nums.length === 0) return true;
          const withoutUnits = part.replace(/\b(?:cm|mm|m)\b|cm²|m²|°|份/gi, "").trim();
          if (/^\d+(?:\.\d+)?$/.test(withoutUnits)) return false;
          return nums.every((n) => allowedGivenNumbers.has(n) || UNIVERSAL_CONSTANTS.has(n));
        });
        if (cleanedParts.length > 0) {
          return `${lhs.trim()} = ${cleanedParts.join(" = ")}`;
        }
        return `${lhs.trim()} = ?`;
      }

      const nums = [...rhs.matchAll(NUMBER_TOKEN_RE)].map((m) => m[0]);
      const hasComputed = nums.some(
        (n) => !allowedGivenNumbers.has(n) && !UNIVERSAL_CONSTANTS.has(n),
      );
      if (hasComputed) {
        return `${lhs.trim()} = ?`;
      }
      return full;
    },
  );

  // 4. Strip any remaining standalone numeric arithmetic expressions like "90° − 68°"
  text = text.replace(NUMERIC_ARITHMETIC_RE, (match) => {
    if (/^\d+\/\d+$/.test(match.trim())) {
      const nums = [...match.matchAll(NUMBER_TOKEN_RE)].map((m) => m[0]);
      if (nums.every((n) => allowedGivenNumbers.has(n) || UNIVERSAL_CONSTANTS.has(n))) {
        return match;
      }
    }
    return "?";
  });

  // 5. Strip any remaining non-allowed computed number tokens
  text = text.replace(/\b\d+(?:\.\d+)?(?:\s*(?:°|cm²|m²|cm|m))?/g, (token) => {
    const num = token.match(/\d+(?:\.\d+)?/)?.[0];
    if (!num) return token;
    if (allowedGivenNumbers.has(num) || UNIVERSAL_CONSTANTS.has(num)) return token;
    return "?";
  });

  // 6. Tidy redundant arrows/punctuation after masking
  text = text
    .replace(/→\s*([∠△A-Za-z][A-Za-z0-9()]*)\s*=\s*\?/g, "⟹ $1")
    .replace(/⟹\s*([∠△A-Za-z][A-Za-z0-9()]*)\s*=\s*\?/g, "⟹ $1")
    .replace(/=\s*\?\s*=\s*\?/g, "= ?")
    .replace(/\(\s*\?\s*\)/g, "")
    .replace(/（\s*\?\s*）/g, "")
    .replace(/\s+/g, " ")
    .trim();

  return text;
}

function truncatePillLine(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  const slice = clean.slice(0, maxChars);
  const breakIdx = Math.max(
    slice.lastIndexOf("，"),
    slice.lastIndexOf(", "),
    slice.lastIndexOf("；"),
    slice.lastIndexOf(" "),
  );
  if (breakIdx >= Math.floor(maxChars * 0.5)) {
    return `${slice.slice(0, breakIdx).trim()}…`;
  }
  return `${slice.slice(0, maxChars - 1).replace(/\d+$/, "").trim()}…`;
}

const REASON_ABBR_RE =
  /^(?:adj\.|alt\.|corr\.|int\.|opp\.|ext\.|vert\.|base\s|∠\s*sum|∠s\s|sum\s|isos\.|equil\.|prop\.|cyclic|tangent|radii|Pyth|AAA|SAS|AAS|ASA|SSS|RHS|equal\s)/i;

/**
 * Extract the parenthetical geometric relation from a reasonChip label if present,
 * e.g. "切線垂直於半徑 (∠OAD = 90°)" -> "∠OAD = 90°", ignoring English theorem names.
 */
function extractChipParenthetical(label: string): string | null {
  const m = label.match(/[（(]([^）)]+)[）)]/);
  if (!m) return null;
  const inner = m[1].trim();
  if (REASON_ABBR_RE.test(inner)) return null;
  if (/[∠△⊥∼≅=:]|\/\/|\b[A-Z]{2,3}\b/.test(inner)) {
    return inner;
  }
  return null;
}

/**
 * Build the crisp 1-line symbolic formula for Stage "translate" (① 審題線索) cards.
 */
export function buildTranslateFormulaLine(
  item: LabTranslationItem,
  locale: "zh-HK" | "en",
  allowedGivenNumbers: ReadonlySet<string>,
): string {
  const cueClean = sanitizePreForwardFormula(item.cue[locale], allowedGivenNumbers);
  const chipLabel = item.reasonChips[0]?.label[locale] || "";
  const chipParen = chipLabel ? extractChipParenthetical(stripLatexToUnicode(chipLabel)) : null;
  const chipFormula = chipParen
    ? sanitizePreForwardFormula(chipParen, allowedGivenNumbers)
    : "";

  if (/[⟹→]/.test(cueClean)) {
    return cueClean;
  }

  if (chipFormula && !cueClean.includes(chipFormula) && chipFormula !== "?") {
    return `${cueClean} ⟹ ${chipFormula}`;
  }

  return cueClean;
}

/**
 * Build the crisp 1-line symbolic chain for Stage "backward" (② 從所求倒推) cards.
 */
export function buildBackwardFormulaLine(
  node: LabBackwardNode,
  locale: "zh-HK" | "en",
  allowedGivenNumbers: ReadonlySet<string>,
): string {
  if (node.reasoning) {
    const from = sanitizePreForwardFormula(node.reasoning.from[locale], allowedGivenNumbers);
    const to = sanitizePreForwardFormula(node.reasoning.to[locale], allowedGivenNumbers)
      .replace(/^(?:目標角\s*|目標\s*[:：]?\s*|Goal\s*:\s*)/i, "")
      .trim();
    if (from && to && from !== to) {
      return `${from} ⟹ ${to}`;
    }
    return to || from;
  }
  return sanitizePreForwardFormula(node.targetExpr[locale], allowedGivenNumbers);
}

/**
 * Build the crisp 1-line symbolic derivation chain for `strategy: "ratio-area"`
 * Tab 1 ("① 建立比例尺" / "① Build Ratio Scale") cards.
 * Preserves pure dimensionless scale ratios (e.g. `6 : 15 : 25`, `6k, 15k, 25k`, `1 : r`, `1 : 4 : 9`),
 * while still preventing any unit-bearing computed area values (e.g. `375 cm²`, `90 cm²`).
 */
export function buildRatioScaleFormulaLine(
  step: LabRatioScaleStep,
  locale: "zh-HK" | "en",
): string {
  return stripLatexToUnicode(step.formula[locale])
    .replace(/\b\d+(?:\.\d+)?\s*(?:cm²|m²|cm\^2|m\^2)\b/gi, "?")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Clean a fallback theorem phrase into 1 or 2 compact single-language lines
 * (never mixing Chinese + English inside the same bubble, never including numeric results).
 */
function formatFallbackTheoremLines(
  raw: string,
  calloutLocale: "zh-HK" | "en",
  allowedGivenNumbers: ReadonlySet<string>,
): string[] {
  let cleaned = stripLatexToUnicode(raw);
  if (calloutLocale === "zh-HK") {
    // Strip parenthetical English abbreviations or formula tails like "(tangent ⊥ radius)" or "(∠OAD = 90°)"
    cleaned = cleaned.replace(/\s*[（(][^）)]*[）)]/g, "").trim();
  } else {
    const parenMatch = cleaned.match(/\(([^)]+)\)/);
    if (parenMatch && /^[A-Za-z∠△⊥∼≅/.,\s-]+$/.test(parenMatch[1].trim()) && !parenMatch[1].includes("=")) {
      cleaned = parenMatch[1].trim();
    } else {
      cleaned = cleaned.replace(/\s*\([^)]*=[^)]*\)/g, "").trim();
    }
  }
  cleaned = sanitizePreForwardFormula(cleaned, allowedGivenNumbers);

  // Reject pure equation / arithmetic fallback strings (never render "? = ?" or "A = B" as a theorem name)
  if (!cleaned || /[?=]/.test(cleaned) || /^\d/.test(cleaned)) {
    return [];
  }

  // Split composite reasons joined by "+" or "＋" into at most 2 compact lines
  const rawParts = cleaned
    .split(/\s*[+＋]\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && !/[?=]/.test(s));

  const maxChars = calloutLocale === "zh-HK" ? 13 : 22;
  const unique: string[] = [];
  for (const part of rawParts) {
    const t = truncatePillLine(part, maxChars);
    if (t && !unique.includes(t)) unique.push(t);
    if (unique.length >= 2) break;
  }
  return unique;
}

function inferSemanticStepReason(
  zhHint: string,
  zhOnly: boolean,
): string {
  if (/面積|Area/i.test(zhHint)) {
    return /減|扣|剩|差/.test(zhHint)
      ? zhOnly
        ? "面積補減"
        : "Area subtraction"
      : zhOnly
        ? "面積相加"
        : "Sum of areas";
  }
  if (/兩角|∠|\\angle|角/.test(zhHint) && /相加|合併|拆成|相減|差/.test(zhHint)) {
    return /相減|差/.test(zhHint)
      ? zhOnly
        ? "兩角相減"
        : "Angle difference"
      : zhOnly
        ? "兩角相加"
        : "Sum of angles";
  }
  if (/相減|差/.test(zhHint)) {
    return zhOnly ? "線段相減" : "Difference of lengths";
  }
  if (/輔助|連|作垂線/.test(zhHint)) {
    return zhOnly ? "添輔助線" : "Auxiliary line";
  }
  if (/周界|邊長|相加|合併/.test(zhHint)) {
    return zhOnly ? "線段合併" : "Sum of lengths";
  }
  return zhOnly ? "代入計算" : "Substitute & solve";
}

const ISOLATED_EN_REASON_EXPANSIONS: Record<string, string> = {
  AAA: "similar △s (AAA)",
  SAS: "congruent △s (SAS)",
  AAS: "congruent △s (AAS)",
  ASA: "congruent △s (ASA)",
  SSS: "congruent △s (SSS)",
  RHS: "congruent △s (RHS)",
};

const EN_CALLOUT_OVERRIDES_BY_ID: Record<string, string> = {
  "area-ratio-sim": "area ratio of ~ △s",
  "equal-height-area": "equal heights, area ratio",
  "centre-twice": "∠ at centre twice ∠ at circ.",
};

function formatProofReasonForCallout(
  reason: GeometryProofReason,
  zhOnly: boolean,
): string {
  if (!zhOnly && EN_CALLOUT_OVERRIDES_BY_ID[reason.id]) {
    return EN_CALLOUT_OVERRIDES_BY_ID[reason.id];
  }
  const raw = stripLatexToUnicode(zhOnly ? reason.zh : reason.en);
  if (zhOnly) {
    // Strip parenthetical Latin acronym codes like "(AAA)", "(SAS)", "(RHS)" in Chinese callouts
    return raw.replace(/\s*[（(]\s*[A-Z]{2,4}\s*[）)]/g, "").trim();
  }
  return ISOLATED_EN_REASON_EXPANSIONS[raw] || raw;
}

/**
 * Build the compact single-language **Geometry Theorem / Reason** SVG Floating Callout Pill
 * for ANY stage (`translate`, `backward`, `forward`).
 * - Always shows the geometric reason/theorem (NOT duplicate angle values already shown on arcs).
 * - Single-language only: ZH when `calloutLocale === "zh-HK"`, EN abbreviation when `calloutLocale === "en"`.
 * - Up to 2 stacked compact lines when a step uses 2 theorems.
 */
export function buildSvgCalloutForCard(options: {
  stage: "translate" | "backward" | "ratio-scale" | "forward";
  calloutLocale: "zh-HK" | "en";
  allowedGivenNumbers: ReadonlySet<string>;
  translationItem?: LabTranslationItem | null;
  backwardNode?: LabBackwardNode | null;
  ratioScaleStep?: LabRatioScaleStep | null;
  forwardStep?: LabForwardStep | null;
  proofReasons?: GeometryProofReason[];
  highlight?: HighlightSpec | null;
}): SvgCalloutData | null {
  const {
    stage,
    calloutLocale,
    allowedGivenNumbers,
    translationItem,
    backwardNode,
    ratioScaleStep,
    forwardStep,
    proofReasons = [],
    highlight,
  } = options;

  const zhOnly = calloutLocale === "zh-HK";
  const hasAuxSeg = Boolean(
    highlight?.segments?.some((s) => s.tone === "auxiliary" || s.dashed),
  );
  const hasTarget = Boolean(
    highlight?.angles?.some((a) => a.tone === "target") ||
      highlight?.segments?.some((s) => s.tone === "target") ||
      highlight?.polygons?.some((p) => p.tone === "target") ||
      highlight?.points?.some((pt) => pt.tone === "target"),
  );

  const tone: SvgCalloutTone =
    stage === "forward"
      ? hasTarget
        ? "target"
        : "derived"
      : backwardNode?.kind === "goal" || hasTarget
        ? "target"
        : backwardNode?.unlockAuxOps?.length || ratioScaleStep?.unlockAuxOps?.length || hasAuxSeg
          ? "auxiliary"
          : "primary";

  const calloutOffset =
    translationItem?.calloutOffset ??
    backwardNode?.calloutOffset ??
    ratioScaleStep?.calloutOffset ??
    forwardStep?.calloutOffset ??
    highlight?.calloutOffset;

  // 0. Explicit per-card custom callout label override (single-language)
  const customLabel =
    translationItem?.calloutLabel ??
    backwardNode?.calloutLabel ??
    ratioScaleStep?.calloutLabel ??
    forwardStep?.calloutLabel;
  if (customLabel) {
    const rawCustom = stripLatexToUnicode(customLabel[calloutLocale]);
    const customLines = rawCustom
      .split(/\s*\/\s*/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 2);
    if (customLines.length > 0) {
      return {
        lines: customLines,
        text: customLines.join(" / "),
        tone,
        calloutOffset,
      };
    }
  }

  // 1. Primary source: official HKDSE GeometryProofReason list (single-language, up to 2 stacked lines)
  if (proofReasons.length > 0) {
    const maxChars = zhOnly ? 13 : 26;
    const lines: string[] = [];
    for (const reason of proofReasons) {
      const label = formatProofReasonForCallout(reason, zhOnly);
      const compact = truncatePillLine(label, maxChars);
      if (compact && !lines.includes(compact)) {
        lines.push(compact);
      }
      if (lines.length >= 2) break;
    }
    if (lines.length > 0) {
      return { lines, text: lines.join(" / "), tone, calloutOffset };
    }
  }

  // 2. Fallback when no matched proof reason (e.g. auxiliary construction, area split, final sum)
  let fallbackLines: string[] = [];
  if (stage === "ratio-scale" && ratioScaleStep) {
    const chipText = ratioScaleStep.reasonChips[0]?.label[calloutLocale];
    if (chipText) {
      fallbackLines = formatFallbackTheoremLines(chipText, calloutLocale, allowedGivenNumbers);
    }
    if (fallbackLines.length === 0) {
      fallbackLines = formatFallbackTheoremLines(
        ratioScaleStep.title[calloutLocale],
        calloutLocale,
        allowedGivenNumbers,
      );
    }
    if (fallbackLines.length === 0) {
      fallbackLines = [
        inferSemanticStepReason(
          `${ratioScaleStep.title["zh-HK"]} ${ratioScaleStep.detail["zh-HK"]}`,
          zhOnly,
        ),
      ];
    }
  } else if (stage === "backward" && backwardNode) {
    if (backwardNode.reasoning?.theorem) {
      fallbackLines = formatFallbackTheoremLines(
        backwardNode.reasoning.theorem[calloutLocale],
        calloutLocale,
        allowedGivenNumbers,
      );
    }
    if (fallbackLines.length === 0) {
      fallbackLines = [
        inferSemanticStepReason(
          `${backwardNode.targetExpr["zh-HK"]} ${backwardNode.move["zh-HK"]}`,
          zhOnly,
        ),
      ];
    }
  } else if (stage === "translate" && translationItem) {
    const chipText = translationItem.reasonChips[0]?.label[calloutLocale];
    if (chipText) {
      fallbackLines = formatFallbackTheoremLines(chipText, calloutLocale, allowedGivenNumbers);
    }
    if (fallbackLines.length === 0) {
      fallbackLines = [
        inferSemanticStepReason(
          `${translationItem.cue["zh-HK"]} ${translationItem.translation["zh-HK"]}`,
          zhOnly,
        ),
      ];
    }
  } else if (stage === "forward" && forwardStep) {
    const chipText = forwardStep.reasonChips[0]?.label[calloutLocale];
    if (chipText) {
      fallbackLines = formatFallbackTheoremLines(chipText, calloutLocale, allowedGivenNumbers);
    }
    if (fallbackLines.length === 0) {
      fallbackLines = [
        inferSemanticStepReason(
          `${forwardStep.title["zh-HK"]} ${forwardStep.explanation["zh-HK"]}`,
          zhOnly,
        ),
      ];
    }
  }

  if (fallbackLines.length === 0) return null;
  return {
    lines: fallbackLines,
    text: fallbackLines.join(" / "),
    tone,
    calloutOffset,
  };
}

/**
 * Estimate SVG pill width in viewBox pixels for plain Unicode text (compact max width).
 */
export function estimateCalloutWidth(text: string): number {
  let units = 0;
  for (const ch of text) {
    units += /[\u3400-\u9fff]/.test(ch) ? 12.6 : 7.3;
  }
  return Math.min(212, Math.max(66, units + 20));
}

function estimateOverlayPillWidth(text: string): number {
  let width = 18;
  for (const ch of text) {
    width += /[\u3400-\u9fff]/.test(ch) ? 12.2 : 7.4;
  }
  return Math.max(30, width);
}

/**
 * Collect exact SVG bounding boxes for all visible overlay labels and marks
 * (segment pills like "XY = ?" / "65", angle labels, right-angle squares, polygon pills,
 * circle arc pills, and point markers/labels) so the floating callout never overlaps them.
 */
export function collectOverlayObstacleBoxes(
  specs: Array<LabOverlaySpec | HighlightSpec | null | undefined>,
  pts: Record<string, Point2D | undefined>,
): SvgObstacleBox[] {
  const boxes: SvgObstacleBox[] = [];

  for (const spec of specs) {
    if (!spec) continue;

    for (const seg of spec.segments || []) {
      if (!seg.label) continue;
      const a = pts[seg.a];
      const b = pts[seg.b];
      if (!a || !b) continue;
      const mid = segmentMidpoint(a, b, seg.labelOffset);
      const w = estimateOverlayPillWidth(seg.label);
      const h = 22;
      boxes.push({
        x: mid.x - w / 2,
        y: mid.y - h / 2,
        w,
        h,
        kind: "pill",
        weight: seg.tone === "target" ? 3.5 : 3.0,
        label: seg.label,
      });
    }

    for (const poly of spec.polygons || []) {
      if (!poly.label) continue;
      const coords = poly.points
        .map((id) => pts[id])
        .filter((p): p is Point2D => Boolean(p));
      if (coords.length < 3) continue;
      const c = polygonCentroid(coords);
      const lx = c.x + (poly.labelOffset?.[0] || 0);
      const ly = c.y + (poly.labelOffset?.[1] || 0);
      const w = estimateOverlayPillWidth(poly.label);
      const h = 22;
      boxes.push({
        x: lx - w / 2,
        y: ly - h / 2,
        w,
        h,
        kind: "pill",
        weight: 2.8,
        label: poly.label,
      });
    }

    for (const arc of spec.circleArcs || []) {
      if (!arc.label) continue;
      const center = pts[arc.centerId];
      const from = pts[arc.from];
      const to = pts[arc.to];
      if (!center || !from || !to) continue;
      const geom = circleArcPath(center, from, to, Boolean(arc.major));
      const dx = geom.midX - center.x;
      const dy = geom.midY - center.y;
      const len = Math.hypot(dx, dy) || 1;
      const lx = geom.midX + (dx / len) * 18 + (arc.labelOffset?.[0] || 0);
      const ly = geom.midY + (dy / len) * 18 + (arc.labelOffset?.[1] || 0);
      const w = estimateOverlayPillWidth(arc.label);
      const h = 22;
      boxes.push({
        x: lx - w / 2,
        y: ly - h / 2,
        w,
        h,
        kind: "pill",
        weight: 2.8,
        label: arc.label,
      });
    }

    for (const ang of spec.angles || []) {
      const v = pts[ang.vertex];
      const a1 = pts[ang.arm1];
      const a2 = pts[ang.arm2];
      if (!v || !a1 || !a2) continue;

      if (ang.rightAngle) {
        const size = ang.radius ?? 14;
        const sq = rightAngleSquarePath(v, a1, a2, size);
        const rad1 = Math.atan2(a1.y - v.y, a1.x - v.x);
        const rad2 = Math.atan2(a2.y - v.y, a2.x - v.x);
        const xs = [
          v.x,
          v.x + Math.cos(rad1) * size,
          v.x + Math.cos(rad2) * size,
          v.x + (Math.cos(rad1) + Math.cos(rad2)) * size,
        ];
        const ys = [
          v.y,
          v.y + Math.sin(rad1) * size,
          v.y + Math.sin(rad2) * size,
          v.y + (Math.sin(rad1) + Math.sin(rad2)) * size,
        ];
        const minBx = Math.min(...xs);
        const maxBx = Math.max(...xs);
        const minBy = Math.min(...ys);
        const maxBy = Math.max(...ys);
        boxes.push({
          x: minBx,
          y: minBy,
          w: Math.max(12, maxBx - minBx),
          h: Math.max(12, maxBy - minBy),
          kind: "rightAngle",
          weight: 2.2,
        });
        if (ang.label) {
          const lx = sq.labelX + (ang.labelOffset?.[0] || 0);
          const ly = sq.labelY + (ang.labelOffset?.[1] || 0);
          const w = Math.max(22, estimateOverlayPillWidth(ang.label) - 4);
          const h = 18;
          boxes.push({
            x: lx - w / 2,
            y: ly - h / 2,
            w,
            h,
            kind: "angle",
            weight: 2.8,
            label: ang.label,
          });
        }
        continue;
      }

      const geom = angleWedgeGeometry(
        v,
        a1,
        a2,
        ang.radius ?? 28,
        20,
        Boolean(ang.reflex),
      );
      if (ang.label) {
        const lx = geom.labelX + (ang.labelOffset?.[0] || 0);
        const ly = geom.labelY + (ang.labelOffset?.[1] || 0);
        const w = Math.max(22, estimateOverlayPillWidth(ang.label) - 4);
        const h = 18;
        boxes.push({
          x: lx - w / 2,
          y: ly - h / 2,
          w,
          h,
          kind: "angle",
          weight: ang.tone === "target" ? 3.2 : 2.8,
          label: ang.label,
        });
      }
    }

    for (const pt of spec.points || []) {
      const coord = pts[pt.id];
      if (!coord) continue;
      if (!pt.dotHidden) {
        boxes.push({
          x: coord.x - 11,
          y: coord.y - 11,
          w: 22,
          h: 22,
          kind: "point",
          weight: 1.4,
        });
      }
      if (pt.label) {
        const lx = coord.x + (pt.labelOffset ? pt.labelOffset[0] : 0);
        const ly = coord.y + (pt.labelOffset ? pt.labelOffset[1] : -16);
        const w = Math.max(18, estimateOverlayPillWidth(pt.label) - 6);
        const h = 18;
        boxes.push({
          x: lx - w / 2,
          y: ly - h / 2,
          w,
          h,
          kind: "point",
          weight: 2.4,
          label: pt.label,
        });
      }
    }
  }

  return boxes;
}

export function rectOverlapArea(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
  pad = 0,
): number {
  const ox = Math.min(a.x + a.w + pad, b.x + b.w) - Math.max(a.x - pad, b.x);
  if (ox <= 0) return 0;
  const oy = Math.min(a.y + a.h + pad, b.y + b.h) - Math.max(a.y - pad, b.y);
  if (oy <= 0) return 0;
  return ox * oy;
}

function segmentIntersectsBox(
  p1: Point2D,
  p2: Point2D,
  box: { x: number; y: number; w: number; h: number },
): boolean {
  const minX = box.x;
  const maxX = box.x + box.w;
  const minY = box.y;
  const maxY = box.y + box.h;
  let t0 = 0;
  let t1 = 1;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const checks: Array<[number, number]> = [
    [-dx, p1.x - minX],
    [dx, maxX - p1.x],
    [-dy, p1.y - minY],
    [dy, maxY - p1.y],
  ];
  for (const [p, q] of checks) {
    if (Math.abs(p) < 1e-8) {
      if (q < 0) return false;
    } else {
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }
  return t0 <= t1;
}

function normalizeObstacleInput(
  items: Array<SvgObstacleBox | { x: number; y: number }>,
): SvgObstacleBox[] {
  return items.map((item) => {
    if ("w" in item && "h" in item && Number.isFinite(item.w) && Number.isFinite(item.h)) {
      return item;
    }
    return {
      x: item.x - 10,
      y: item.y - 10,
      w: 20,
      h: 20,
      kind: "vertex",
      weight: 2.5,
    };
  });
}

/**
 * Compute spatial-contiguity anchor & 8-direction Bounding-Box collision-free placement
 * for a 1- or 2-line SVG Callout Pill.
 * - Anchors to the most salient geometric primitive of the active highlight.
 * - Tests 8 cardinal/diagonal directions (+ outward vector & segment normals) across
 *   multiple offset rings (28px–76px) and selects the placement with minimal obstacle
 *   bounding-box overlap inside viewBoxBounds.
 */
export function computeSvgCalloutPlacement(
  spec: HighlightSpec | null,
  pts: Record<string, Point2D | undefined>,
  viewBoxBounds: { x: number; y: number; w: number; h: number },
  pillLines: string | string[],
  avoidObstacles: Array<SvgObstacleBox | { x: number; y: number }> = [],
): SvgCalloutPlacement | null {
  const lines = Array.isArray(pillLines) ? pillLines.filter(Boolean) : pillLines ? [pillLines] : [];
  if (!spec || lines.length === 0) return null;

  const obstacles = normalizeObstacleInput(avoidObstacles);

  // 1. Compute diagram center for smart outward direction
  const allPts = Object.values(pts).filter(
    (p): p is Point2D => Boolean(p && Number.isFinite(p.x) && Number.isFinite(p.y)),
  );
  const cx =
    allPts.length > 0
      ? allPts.reduce((acc, p) => acc + p.x, 0) / allPts.length
      : viewBoxBounds.x + viewBoxBounds.w / 2;
  const cy =
    allPts.length > 0
      ? allPts.reduce((acc, p) => acc + p.y, 0) / allPts.length
      : viewBoxBounds.y + viewBoxBounds.h / 2;

  // 2. Pick highest-priority anchor from active highlight
  let anchor: Point2D | null = null;
  let preferredDir: Point2D | null = null;
  let segmentNormals: Point2D[] = [];

  const angleAnchor = (ang: NonNullable<HighlightSpec["angles"]>[number]) => {
    const v = pts[ang.vertex];
    if (!v) return null;
    const a1 = pts[ang.arm1];
    const a2 = pts[ang.arm2];
    let dir: Point2D | null = null;
    if (a1 && a2) {
      const u1x = a1.x - v.x;
      const u1y = a1.y - v.y;
      const l1 = Math.hypot(u1x, u1y) || 1;
      const u2x = a2.x - v.x;
      const u2y = a2.y - v.y;
      const l2 = Math.hypot(u2x, u2y) || 1;
      const bx = -(u1x / l1 + u2x / l2);
      const by = -(u1y / l1 + u2y / l2);
      const bl = Math.hypot(bx, by);
      if (bl > 0.25) dir = { x: bx / bl, y: by / bl };
    }
    return { point: v, dir };
  };

  const segAnchor = (seg: NonNullable<HighlightSpec["segments"]>[number]) => {
    const a = pts[seg.a];
    const b = pts[seg.b];
    if (!a || !b) return null;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const normals: Point2D[] = [
      { x: -dy / len, y: dx / len },
      { x: dy / len, y: -dx / len },
    ];
    return { point: segmentMidpoint(a, b), dir: null, normals };
  };

  const polyAnchor = (poly: NonNullable<HighlightSpec["polygons"]>[number]) => {
    const pPts = poly.points
      .map((id) => pts[id])
      .filter((p): p is Point2D => Boolean(p));
    if (pPts.length < 3) return null;
    return { point: polygonCentroid(pPts), dir: null };
  };

  // Priority 1: target angle / segment / point / polygon
  const targetAngle = spec.angles?.find((a) => a.tone === "target");
  if (targetAngle) {
    const res = angleAnchor(targetAngle);
    if (res) {
      anchor = res.point;
      preferredDir = res.dir;
    }
  }
  if (!anchor) {
    const targetSeg = spec.segments?.find((s) => s.tone === "target");
    if (targetSeg) {
      const res = segAnchor(targetSeg);
      if (res) {
        anchor = res.point;
        segmentNormals = res.normals;
      }
    }
  }
  if (!anchor) {
    const targetPt = spec.points?.find((p) => p.tone === "target");
    if (targetPt && pts[targetPt.id]) anchor = pts[targetPt.id]!;
  }
  if (!anchor) {
    const targetPoly = spec.polygons?.find((p) => p.tone === "target");
    if (targetPoly) anchor = polyAnchor(targetPoly)?.point || null;
  }

  // Priority 2: derived angle/segment/polygon (Stage forward)
  if (!anchor) {
    const derivedAngle = spec.angles?.find((a) => a.tone === "derived");
    if (derivedAngle) {
      const res = angleAnchor(derivedAngle);
      if (res) {
        anchor = res.point;
        preferredDir = res.dir;
      }
    }
  }
  if (!anchor) {
    const derivedSeg = spec.segments?.find((s) => s.tone === "derived");
    if (derivedSeg) {
      const res = segAnchor(derivedSeg);
      if (res) {
        anchor = res.point;
        segmentNormals = res.normals;
      }
    }
  }
  if (!anchor) {
    const derivedPoly = spec.polygons?.find((p) => p.tone === "derived");
    if (derivedPoly) anchor = polyAnchor(derivedPoly)?.point || null;
  }

  // Priority 3: auxiliary segment -> any angle -> any segment -> arc -> polygon -> point
  if (!anchor) {
    const auxSeg = spec.segments?.find((s) => s.tone === "auxiliary" || s.dashed);
    if (auxSeg) {
      const res = segAnchor(auxSeg);
      if (res) {
        anchor = res.point;
        segmentNormals = res.normals;
      }
    }
  }
  if (!anchor && spec.angles?.[0]) {
    const res = angleAnchor(spec.angles[0]);
    if (res) {
      anchor = res.point;
      preferredDir = res.dir;
    }
  }
  if (!anchor && spec.segments?.[0]) {
    const res = segAnchor(spec.segments[0]);
    if (res) {
      anchor = res.point;
      segmentNormals = res.normals;
    }
  }
  if (!anchor && spec.circleArcs?.[0]) {
    const arc = spec.circleArcs[0];
    const c = pts[arc.centerId];
    const f = pts[arc.from];
    const t = pts[arc.to];
    if (c && f && t) {
      const geom = circleArcPath(c, f, t, Boolean(arc.major));
      anchor = { x: geom.midX, y: geom.midY };
    }
  }
  if (!anchor && spec.polygons?.[0]) {
    anchor = polyAnchor(spec.polygons[0])?.point || null;
  }
  if (!anchor && spec.points?.[0] && pts[spec.points[0].id]) {
    anchor = pts[spec.points[0].id]!;
  }

  if (!anchor) return null;

  // 3. Outward unit vector from diagram centroid
  let outX = anchor.x - cx;
  let outY = anchor.y - cy;
  const distC = Math.hypot(outX, outY);
  if (distC > 12) {
    outX /= distC;
    outY /= distC;
  } else if (preferredDir) {
    outX = preferredDir.x;
    outY = preferredDir.y;
  } else {
    outX = 0;
    outY = -1;
  }

  const boxW = Math.max(...lines.map(estimateCalloutWidth));
  const boxH = lines.length >= 2 ? 42 : 28;
  const pad = 8;
  const minX = viewBoxBounds.x + boxW / 2 + pad;
  const maxX = viewBoxBounds.x + viewBoxBounds.w - boxW / 2 - pad;
  const minY = viewBoxBounds.y + boxH / 2 + pad;
  const maxY = viewBoxBounds.y + viewBoxBounds.h - boxH / 2 - pad;

  const normDir = (x: number, y: number): Point2D => {
    const l = Math.hypot(x, y) || 1;
    return { x: x / l, y: y / l };
  };

  // 8 cardinal & diagonal directions + outward vector + segment perpendiculars
  const S2 = Math.SQRT1_2;
  const rawDirections: Point2D[] = [
    normDir(outX, outY),
    ...(preferredDir ? [normDir(preferredDir.x, preferredDir.y)] : []),
    ...segmentNormals.map((n) => normDir(n.x, n.y)),
    { x: 0, y: -1 }, // N
    { x: S2, y: -S2 }, // NE
    { x: 1, y: 0 }, // E
    { x: S2, y: S2 }, // SE
    { x: 0, y: 1 }, // S
    { x: -S2, y: S2 }, // SW
    { x: -1, y: 0 }, // W
    { x: -S2, y: -S2 }, // NW
  ];

  // Deduplicate near-identical directions
  const directions: Point2D[] = [];
  for (const d of rawDirections) {
    if (!directions.some((ex) => ex.x * d.x + ex.y * d.y > 0.985)) {
      directions.push(d);
    }
  }

  // Offset rings from 28px–48px primary, plus fallback escape rings 62px–80px when crowded
  const ringConfigs: Array<{ dist: number; ringPenalty: number }> = [
    { dist: 30, ringPenalty: 0 },
    { dist: 40, ringPenalty: 5 },
    { dist: 48, ringPenalty: 12 },
    { dist: 64, ringPenalty: 28 },
    { dist: 82, ringPenalty: 52 },
  ];

  let bestCenter: Point2D | null = null;
  let bestScore = Infinity;

  for (const ring of ringConfigs) {
    for (const dir of directions) {
      // Push box center outward so the box's nearest edge sits ~ring.dist away from anchor
      const halfSpanX = Math.abs(dir.x) * (boxW / 2);
      const halfSpanY = Math.abs(dir.y) * (boxH / 2);
      const rawX = anchor.x + dir.x * (ring.dist + halfSpanX * 0.72);
      const rawY = anchor.y + dir.y * (ring.dist + halfSpanY * 0.85);

      const clampedCX =
        minX <= maxX
          ? Math.max(minX, Math.min(maxX, rawX))
          : viewBoxBounds.x + viewBoxBounds.w / 2;
      const clampedCY =
        minY <= maxY
          ? Math.max(minY, Math.min(maxY, rawY))
          : viewBoxBounds.y + viewBoxBounds.h / 2;

      const boxRect = {
        x: clampedCX - boxW / 2,
        y: clampedCY - boxH / 2,
        w: boxW,
        h: boxH,
      };

      // Alignment bonus: slightly prefer outward direction away from diagram centroid
      const outwardDot = dir.x * outX + dir.y * outY;
      let score = ring.ringPenalty + (1 - outwardDot) * 9;

      // Boundary clamping penalty (keep boxes naturally positioned inside viewBox)
      const clampShift = Math.hypot(clampedCX - rawX, clampedCY - rawY);
      score += clampShift * 0.9;

      // Strong penalty if the callout box covers the anchor itself
      const anchorBox = { x: anchor.x - 10, y: anchor.y - 10, w: 20, h: 20 };
      const anchorOverlap = rectOverlapArea(boxRect, anchorBox, 2);
      if (anchorOverlap > 0) {
        score += 1800 + anchorOverlap * 10;
      }

      // Exact AABB collision penalty against every obstacle (vertices, pills, angle labels, right angles)
      const tailStart = {
        x: Math.max(boxRect.x + 10, Math.min(boxRect.x + boxRect.w - 10, anchor.x)),
        y: Math.max(boxRect.y + 6, Math.min(boxRect.y + boxRect.h - 6, anchor.y)),
      };

      for (const obs of obstacles) {
        const weight = obs.weight ?? 2.5;
        const overlap = rectOverlapArea(boxRect, obs, 5);
        if (overlap > 0) {
          score += 900 * weight + overlap * 4.5 * weight;
        } else if (obs.kind !== "point") {
          // Very mild preference for not running the dotted pointer directly through another text pill
          const distObsToAnchor = Math.hypot(
            obs.x + obs.w / 2 - anchor.x,
            obs.y + obs.h / 2 - anchor.y,
          );
          if (distObsToAnchor > 16 && segmentIntersectsBox(tailStart, anchor, obs)) {
            score += 35 * weight;
          }
        }
      }

      if (score < bestScore) {
        bestScore = score;
        bestCenter = { x: clampedCX, y: clampedCY };
      }
    }
  }

  const centerX = bestCenter ? bestCenter.x : Math.max(minX, Math.min(maxX, anchor.x));
  const centerY = bestCenter ? bestCenter.y : Math.max(minY, Math.min(maxY, anchor.y - 42));
  const boxX = centerX - boxW / 2;
  const boxY = centerY - boxH / 2;

  const clampedX = Math.max(boxX + 10, Math.min(boxX + boxW - 10, anchor.x));
  const clampedY = Math.max(boxY + 6, Math.min(boxY + boxH - 6, anchor.y));
  const vx = anchor.x - clampedX;
  const vy = anchor.y - clampedY;
  const vLen = Math.hypot(vx, vy) || 1;
  const tipStop = Math.min(9, vLen * 0.35);

  return {
    anchorX: anchor.x,
    anchorY: anchor.y,
    boxX,
    boxY,
    boxW,
    boxH,
    tailStartX: clampedX,
    tailStartY: clampedY,
    tailTipX: anchor.x - (vx / vLen) * tipStop,
    tailTipY: anchor.y - (vy / vLen) * tipStop,
  };
}
