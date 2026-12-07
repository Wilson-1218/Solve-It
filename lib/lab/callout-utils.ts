import {
  circleArcPath,
  polygonCentroid,
  segmentMidpoint,
} from "./figure-render.mjs";
import type {
  GeometryProofReason,
  HighlightSpec,
  LabBackwardNode,
  LabForwardStep,
  LabTranslationItem,
} from "./types.ts";

type Point2D = { x: number; y: number };

export type SvgCalloutTone = "primary" | "target" | "auxiliary" | "derived";

export type SvgCalloutData = {
  /** 1 or 2 compact single-language theorem lines (never mixed ZH+EN). */
  lines: string[];
  /** Joined display string for accessibility and assertions. */
  text: string;
  tone: SvgCalloutTone;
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
    .replace(/\\because\s*/g, "")
    .replace(/\\therefore\s*/g, "")
    .replace(/\\implies\s*/g, " ⟹ ")
    .replace(/\\Rightarrow\s*/g, " ⟹ ")
    .replace(/\\to\s*/g, " → ")
    .replace(/\\rightarrow\s*/g, " → ")
    .replace(/\\angle\s*/g, "∠")
    .replace(/\\triangle\s*/g, "△")
    .replace(/\\perp\s*/g, " ⊥ ")
    .replace(/\\parallel\s*/g, " // ")
    .replace(/\s*∥\s*/g, " // ")
    .replace(/\\sim\s*/g, " ∼ ")
    .replace(/\\cong\s*/g, " ≅ ")
    .replace(/\\cdot\s*/g, "·")
    .replace(/\\times\s*/g, " × ")
    .replace(/\\div\s*/g, " ÷ ")
    .replace(/\\neq\s*/g, " ≠ ")
    .replace(/\\le\s*/g, " ≤ ")
    .replace(/\\ge\s*/g, " ≥ ")
    .replace(/\\pi\b/g, "π")
    .replace(/\^\{\s*\\circ\s*\}/g, "°")
    .replace(/\^\\circ/g, "°")
    .replace(/\\circ/g, "°")
    .replace(/\^\{2\}/g, "²")
    .replace(/\^2\b/g, "²")
    .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
    .replace(/\\left|\\right/g, "")
    .replace(/\\d?frac\{1\}\{2\}/g, "½")
    .replace(/\\d?frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\mathrm\{([^}]+)\}/g, "$1")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\quad|\\;|\\,|\\!/g, " ")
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
  if (/兩角|相加|合併|拆成|相減|∠|\\angle/.test(zhHint)) {
    return /相減|差/.test(zhHint)
      ? zhOnly
        ? "兩角相減"
        : "Angle difference"
      : zhOnly
        ? "兩角相加"
        : "Sum of angles";
  }
  if (/輔助|連|作垂線/.test(zhHint)) {
    return zhOnly ? "添輔助線" : "Auxiliary line";
  }
  if (/周界|邊長|相加/.test(zhHint)) {
    return zhOnly ? "線段合併" : "Sum of lengths";
  }
  return zhOnly ? "代入計算" : "Substitute & solve";
}

/**
 * Build the compact single-language **Geometry Theorem / Reason** SVG Floating Callout Pill
 * for ANY stage (`translate`, `backward`, `forward`).
 * - Always shows the geometric reason/theorem (NOT duplicate angle values already shown on arcs).
 * - Single-language only: ZH when `calloutLocale === "zh-HK"`, EN abbreviation when `calloutLocale === "en"`.
 * - Up to 2 stacked compact lines when a step uses 2 theorems.
 */
export function buildSvgCalloutForCard(options: {
  stage: "translate" | "backward" | "forward";
  calloutLocale: "zh-HK" | "en";
  allowedGivenNumbers: ReadonlySet<string>;
  translationItem?: LabTranslationItem | null;
  backwardNode?: LabBackwardNode | null;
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
        : backwardNode?.unlockAuxOps?.length || hasAuxSeg
          ? "auxiliary"
          : "primary";

  // 1. Primary source: official HKDSE GeometryProofReason list (single-language, up to 2 stacked lines)
  if (proofReasons.length > 0) {
    const maxChars = zhOnly ? 13 : 22;
    const lines: string[] = [];
    for (const reason of proofReasons) {
      const label = stripLatexToUnicode(zhOnly ? reason.zh : reason.en);
      const compact = truncatePillLine(label, maxChars);
      if (compact && !lines.includes(compact)) {
        lines.push(compact);
      }
      if (lines.length >= 2) break;
    }
    if (lines.length > 0) {
      return { lines, text: lines.join(" / "), tone };
    }
  }

  // 2. Fallback when no matched proof reason (e.g. auxiliary construction, area split, final sum)
  let fallbackLines: string[] = [];
  if (stage === "backward" && backwardNode) {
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
  return Math.min(188, Math.max(66, units + 20));
}

/**
 * Compute spatial-contiguity anchor & non-clipping placement for a 1- or 2-line SVG Callout Pill.
 * Anchors to the most salient geometric primitive of the active highlight, offsets outward
 * away from the diagram center, avoids overlapping vertex letters, and clamps safely inside viewBoxBounds.
 */
export function computeSvgCalloutPlacement(
  spec: HighlightSpec | null,
  pts: Record<string, Point2D | undefined>,
  viewBoxBounds: { x: number; y: number; w: number; h: number },
  pillLines: string | string[],
  avoidLabels: Array<{ x: number; y: number }> = [],
): SvgCalloutPlacement | null {
  const lines = Array.isArray(pillLines) ? pillLines.filter(Boolean) : pillLines ? [pillLines] : [];
  if (!spec || lines.length === 0) return null;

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
    return { point: segmentMidpoint(a, b), dir: null };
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
    if (targetSeg) anchor = segAnchor(targetSeg)?.point || null;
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
    if (derivedSeg) anchor = segAnchor(derivedSeg)?.point || null;
  }
  if (!anchor) {
    const derivedPoly = spec.polygons?.find((p) => p.tone === "derived");
    if (derivedPoly) anchor = polyAnchor(derivedPoly)?.point || null;
  }

  // Priority 3: auxiliary segment -> any angle -> any segment -> arc -> polygon -> point
  if (!anchor) {
    const auxSeg = spec.segments?.find((s) => s.tone === "auxiliary" || s.dashed);
    if (auxSeg) anchor = segAnchor(auxSeg)?.point || null;
  }
  if (!anchor && spec.angles?.[0]) {
    const res = angleAnchor(spec.angles[0]);
    if (res) {
      anchor = res.point;
      preferredDir = res.dir;
    }
  }
  if (!anchor && spec.segments?.[0]) {
    anchor = segAnchor(spec.segments[0])?.point || null;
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

  // 3. Evaluate candidate outward directions to avoid overlapping vertex letters (A, B, C, D...)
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
  const pad = 10;
  const minX = viewBoxBounds.x + boxW / 2 + pad;
  const maxX = viewBoxBounds.x + viewBoxBounds.w - boxW / 2 - pad;
  const minY = viewBoxBounds.y + boxH / 2 + pad;
  const maxY = viewBoxBounds.y + viewBoxBounds.h - boxH / 2 - pad;

  const normDir = (x: number, y: number): Point2D => {
    const l = Math.hypot(x, y) || 1;
    return { x: x / l, y: y / l };
  };

  const candidates: Array<{ dir: Point2D; basePenalty: number }> = [
    { dir: normDir(outX, outY), basePenalty: 0 },
    { dir: normDir(outX * 0.7, outY - 0.85), basePenalty: 2 },
    { dir: normDir(outX * 0.7, outY + 0.85), basePenalty: 3 },
    { dir: normDir(0, -1), basePenalty: 6 },
    { dir: normDir(0, 1), basePenalty: 7 },
    { dir: normDir(-outX, -outY), basePenalty: 12 },
  ];

  const offsetDist = 38;
  let bestCenter: Point2D | null = null;
  let bestScore = Infinity;

  for (const cand of candidates) {
    const rawX = anchor.x + cand.dir.x * (offsetDist + boxW * 0.22);
    const rawY = anchor.y + cand.dir.y * (offsetDist + boxH * 0.55);
    const clampedCX = Math.max(minX, Math.min(maxX, rawX));
    const clampedCY = Math.max(minY, Math.min(maxY, rawY));
    const bx = clampedCX - boxW / 2;
    const by = clampedCY - boxH / 2;

    let score = cand.basePenalty;
    score += Math.hypot(clampedCX - rawX, clampedCY - rawY) * 0.35;
    if (
      anchor.x >= bx - 8 &&
      anchor.x <= bx + boxW + 8 &&
      anchor.y >= by - 8 &&
      anchor.y <= by + boxH + 8
    ) {
      score += 180;
    }
    for (const lab of avoidLabels) {
      if (
        lab.x >= bx - 14 &&
        lab.x <= bx + boxW + 14 &&
        lab.y >= by - 14 &&
        lab.y <= by + boxH + 14
      ) {
        score += 140;
      }
    }
    if (score < bestScore) {
      bestScore = score;
      bestCenter = { x: clampedCX, y: clampedCY };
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
