import type {
  GeometryProofReason,
  HighlightSpec,
  HighlightTone,
  LabBackwardNode,
  LabDirectMark,
} from "./types.ts";

export type GuidedStage = "mark" | "translate" | "backward" | "ratio-scale" | "forward";

export type Stage3ReasoningBanner = {
  from: string;
  theorem: string;
  to: string;
  /** True when the user hasn't yet revealed the theorem in progressive hint mode. */
  theoremHidden?: boolean;
  /** True when the user hasn't yet revealed the source/basis in progressive hint mode. */
  fromHidden?: boolean;
};

const VISIBLE_VERTEX_RE = /^[A-Z][0-9']?$/;
const NUMBER_TOKEN_RE = /\d+(?:\.\d+)?/g;

// Symbolic / algebraic / ratio labels that are geometric translations rather than numeric answers
const SYMBOLIC_EXPR_RE = /[a-z]|份|△|[:/÷×]|(?<!\S)[A-Z](?=\s*[+\-−])/;
const UNIT_ONLY_RE = /\b(?:cm|mm|m|km|units?)\b|cm²|m²|°/gi;

function collectNumbers(text: string | undefined, target: Set<string>) {
  if (!text) return;
  for (const m of text.matchAll(NUMBER_TOKEN_RE)) {
    target.add(m[0]);
  }
}

/**
 * Collect numeric tokens that explicitly appear in the question's direct givens
 * (directMarks + stem text), so we never accidentally hide a stem-given number.
 */
export function extractAllowedGivenNumbers(
  directMarks: LabDirectMark[],
  stemTexts: Array<string | undefined> = [],
): Set<string> {
  const allowed = new Set<string>();
  for (const text of stemTexts) {
    collectNumbers(text, allowed);
  }
  for (const dm of directMarks) {
    collectNumbers(dm.stemFact["zh-HK"], allowed);
    collectNumbers(dm.stemFact.en, allowed);
    const ov = dm.persistentOverlay;
    for (const a of ov.angles || []) collectNumbers(a.label, allowed);
    for (const s of ov.segments || []) collectNumbers(s.label, allowed);
    for (const p of ov.polygons || []) collectNumbers(p.label, allowed);
    for (const arc of ov.circleArcs || []) collectNumbers(arc.label, allowed);
    for (const pt of ov.points || []) collectNumbers(pt.label, allowed);
  }
  return allowed;
}

/**
 * Determine whether a label text carries a computed numeric value (not purely
 * symbolic, not already `?`, and not exclusively composed of stem-given numbers).
 */
export function isComputedNumericLabel(
  label: string,
  allowedGivenNumbers: ReadonlySet<string>,
  options?: { isRightAngle?: boolean; isTargetTone?: boolean },
): boolean {
  const trimmed = label.trim();
  if (!trimmed || trimmed.includes("?")) return false;
  if (options?.isRightAngle && /^90°?$/.test(trimmed)) return false;

  // Strip units like cm / cm² / ° before checking whether alphabetic variables remain
  const withoutUnits = trimmed.replace(UNIT_ONLY_RE, "").trim();
  const numbers = [...withoutUnits.matchAll(NUMBER_TOKEN_RE)].map((m) => m[0]);
  if (numbers.length === 0) return false;

  // Keep symbolic/ratio expressions like "25k", "3 份", "3/5 △BCD", "120° - x", "2:3"
  // UNLESS the RHS of an explicit equation `LHS = numeric` is purely numeric (e.g. "EG = 9", "∠BAC = 56°").
  const eqMatch = withoutUnits.match(/^(.+?)\s*=\s*(.+)$/);
  if (eqMatch) {
    const rhs = eqMatch[2].trim();
    const rhsNums = [...rhs.matchAll(NUMBER_TOKEN_RE)].map((m) => m[0]);
    const rhsHasSymbolic = SYMBOLIC_EXPR_RE.test(rhs);
    if (rhsNums.length > 0 && !rhsHasSymbolic) {
      if (options?.isTargetTone) return true;
      return rhsNums.some((n) => !allowedGivenNumbers.has(n));
    }
    return false;
  }

  if (SYMBOLIC_EXPR_RE.test(withoutUnits)) {
    return false;
  }

  // On target tone (e.g. final answer "56°" or "279 cm²" or "15"), always mask numeric value before Stage 4
  if (options?.isTargetTone) return true;

  // On derived / secondary / auxiliary tones, mask if any number isn't a stem given
  return numbers.some((n) => !allowedGivenNumbers.has(n));
}

/**
 * Sanitize a single overlay label when rendering before Stage 4 (`stage !== "forward"`).
 * - Target numeric answers become `?` (or `<LHS> = ?`).
 * - Derived / secondary computed numeric labels become `<LHS> = ?` if equation-shaped,
 *   or `undefined` (omitted) so the geometric shape/arc highlights cleanly without leaking numbers.
 */
export function sanitizeLabelForPreForward(
  label: string | undefined,
  tone: HighlightTone,
  allowedGivenNumbers: ReadonlySet<string>,
  options?: { isRightAngle?: boolean },
): string | undefined {
  if (!label) return label;
  const isTargetTone = tone === "target";
  if (
    !isComputedNumericLabel(label, allowedGivenNumbers, {
      isRightAngle: options?.isRightAngle,
      isTargetTone,
    })
  ) {
    return label;
  }

  const eqMatch = label.trim().match(/^(.+?)\s*=\s*(.+)$/);
  if (eqMatch) {
    return `${eqMatch[1].trim()} = ?`;
  }
  return isTargetTone ? "?" : undefined;
}

function normalizeToneForStage(
  tone: HighlightTone,
  stage: GuidedStage,
  options?: { isDashedAuxPreview?: boolean; maskedToQuestion?: boolean },
): HighlightTone {
  // Always unify dashed preview segments (with no ticks/parallel chevrons) to emerald auxiliary
  if (options?.isDashedAuxPreview && tone === "secondary") {
    return "auxiliary";
  }
  if (stage === "forward") {
    return tone;
  }
  // Never leak purple "already solved" derived badges before Stage 4
  if (tone === "derived") {
    return options?.maskedToQuestion ? "target" : "secondary";
  }
  return tone;
}

/**
 * Normalize highlight tones and strip/mask pre-Stage-4 numeric spoilers on the figure canvas.
 */
export function normalizeHighlightForStage(
  spec: HighlightSpec | null,
  options: {
    stage: GuidedStage;
    allowedGivenNumbers: ReadonlySet<string>;
  },
): HighlightSpec | null {
  if (!spec) return null;
  const { stage, allowedGivenNumbers } = options;
  const preForward = stage !== "forward";

  return {
    ...spec,
    polygons: spec.polygons?.map((poly) => {
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(poly.label, poly.tone, allowedGivenNumbers)
        : poly.label;
      const nextTone = normalizeToneForStage(poly.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return {
        ...poly,
        tone: nextTone,
        label: nextLabel,
      };
    }),
    segments: spec.segments?.map((seg) => {
      const isDashedAuxPreview = Boolean(seg.dashed && !seg.tickCount && !seg.parallelCount);
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(seg.label, seg.tone, allowedGivenNumbers)
        : seg.label;
      const nextTone = normalizeToneForStage(seg.tone, stage, {
        isDashedAuxPreview,
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return {
        ...seg,
        tone: nextTone,
        label: nextLabel,
      };
    }),
    angles: spec.angles?.map((ang) => {
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(ang.label, ang.tone, allowedGivenNumbers, {
            isRightAngle: Boolean(ang.rightAngle),
          })
        : ang.label;
      const nextTone = normalizeToneForStage(ang.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return {
        ...ang,
        tone: nextTone,
        label: nextLabel,
      };
    }),
    circleArcs: spec.circleArcs?.map((arc) => {
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(arc.label, arc.tone, allowedGivenNumbers)
        : arc.label;
      const nextTone = normalizeToneForStage(arc.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return {
        ...arc,
        tone: nextTone,
        label: nextLabel,
      };
    }),
    points: spec.points?.map((pt) => {
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(pt.label, pt.tone, allowedGivenNumbers)
        : pt.label;
      const nextTone = normalizeToneForStage(pt.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return {
        ...pt,
        tone: nextTone,
        label: nextLabel,
      };
    }),
  };
}

/**
 * Extract all visible named vertex IDs referenced by an active highlight spec,
 * so Spotlight Mode can re-render their vertex letters sharply above the soft-focused base SVG.
 */
export function extractHighlightVertexIds(spec: HighlightSpec | null): string[] {
  if (!spec) return [];
  const ids = new Set<string>();
  const add = (id: string | undefined) => {
    if (id && VISIBLE_VERTEX_RE.test(id)) ids.add(id);
  };
  for (const poly of spec.polygons || []) {
    for (const id of poly.points) add(id);
  }
  for (const seg of spec.segments || []) {
    add(seg.a);
    add(seg.b);
  }
  for (const ang of spec.angles || []) {
    add(ang.vertex);
    add(ang.arm1);
    add(ang.arm2);
  }
  for (const arc of spec.circleArcs || []) {
    add(arc.centerId);
    add(arc.from);
    add(arc.to);
  }
  for (const pt of spec.points || []) {
    add(pt.id);
  }
  return [...ids];
}

/**
 * Strip numeric answer tails like "= 56°" or "（= 279 cm²）" from short badge text in Stage 3.
 */
export function stripPreForwardNumericTail(
  text: string,
  allowedGivenNumbers: ReadonlySet<string>,
): string {
  const cleaned = text
    .replace(/\s*[（(]\s*=\s*[^）)]+\s*[）)]/g, "")
    .replace(/\s*=\s*([-+]?\d+(?:\.\d+)?(?:\s*(?:°|cm²|m²|cm|m))?)\s*$/i, (full, numExpr) => {
      const nums = [...String(numExpr).matchAll(NUMBER_TOKEN_RE)].map((m) => m[0]);
      if (nums.length > 0 && nums.every((n) => allowedGivenNumbers.has(n))) {
        return full;
      }
      return " = ?";
    })
    .trim();
  return cleaned || text.trim();
}

function stripLatexDelimiters(text: string): string {
  return text
    .replace(/\$/g, "")
    .replace(/\\angle\s*/g, "∠")
    .replace(/\\triangle\s*/g, "△")
    .replace(/\\perp\s*/g, " ⊥ ")
    .replace(/\\parallel\s*/g, " // ")
    .replace(/\s*∥\s*/g, " // ")
    .replace(/\^\{\s*\\circ\s*\}/g, "°")
    .replace(/\^\\circ/g, "°")
    .replace(/\\circ/g, "°")
    .replace(/\^2\b/g, "²")
    .replace(/\^\{2\}/g, "²")
    .replace(/\\sim\s*/g, "∼")
    .replace(/\\cong\s*/g, "≅")
    .replace(/\\cdot\s*/g, "·")
    .replace(/\\times\s*/g, "×")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\dfrac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\text\{([^}]+)\}/g, "$1")
    .replace(/\\mathrm\{([^}]+)\}/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Build the 3-slot Stage 3 Reasoning Banner (`from` ── `theorem` ──▶ `to`)
 * for the figure canvas. Respects progressive hint level so hovering a card
 * never spoils unrevealed hints!
 */
export function buildStage3ReasoningBanner(options: {
  node: LabBackwardNode;
  proofReasons: GeometryProofReason[];
  locale: "zh-HK" | "en";
  allowedGivenNumbers: ReadonlySet<string>;
  hintLevel: 0 | 1 | 2;
}): Stage3ReasoningBanner {
  const { node, proofReasons, locale, allowedGivenNumbers, hintLevel } = options;
  const zh = locale === "zh-HK";

  const rawTo = node.reasoning
    ? node.reasoning.to[locale]
    : stripPreForwardNumericTail(stripLatexDelimiters(node.targetExpr[locale]), allowedGivenNumbers)
        .replace(/^(?:目標\s*[:：]\s*|Goal\s*:\s*)/i, "")
        .trim();

  const rawTheorem = node.reasoning
    ? node.reasoning.theorem[locale]
    : proofReasons.length > 0
      ? zh
        ? proofReasons
            .slice(0, 2)
            .map((r) => `${r.zh} (${r.en})`)
            .join(" + ")
        : proofReasons
            .slice(0, 2)
            .map((r) => r.en)
            .join(" + ")
      : node.reasonChips[0]
        ? stripPreForwardNumericTail(
            stripLatexDelimiters(node.reasonChips[0].label[locale]),
            allowedGivenNumbers,
          )
        : zh
          ? "幾何性質轉化"
          : "Geometric property";

  const rawFrom = node.reasoning
    ? node.reasoning.from[locale]
    : node.needsLabel
      ? stripPreForwardNumericTail(
          stripLatexDelimiters(node.needsLabel[locale]),
          allowedGivenNumbers,
        )
      : node.kind === "given"
        ? zh
          ? "題幹直接已知條件"
          : "Direct stem givens"
        : zh
          ? "上層依賴條件"
          : "Supporting givens";

  if (hintLevel === 0) {
    return {
      from: zh ? "點擊提示揭曉依據" : "Click hint for basis",
      theorem: zh ? "用哪條定理？" : "Which theorem?",
      to: rawTo,
      theoremHidden: true,
      fromHidden: true,
    };
  }
  if (hintLevel === 1) {
    return {
      from: zh ? "點擊提示揭曉依據" : "Click hint for basis",
      theorem: rawTheorem,
      to: rawTo,
      theoremHidden: false,
      fromHidden: true,
    };
  }
  return {
    from: rawFrom,
    theorem: rawTheorem,
    to: rawTo,
    theoremHidden: false,
    fromHidden: false,
  };
}
