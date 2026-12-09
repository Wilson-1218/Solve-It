import {
  resolveLabLabel,
  type CinemaPhase,
  type HighlightSpec,
  type HighlightTone,
  type LabLabel,
  type LabOverlaySpec,
  type ResolvedHighlightSpec,
  type ResolvedOverlaySpec,
} from "./types.ts";

export type GuidedStage = "setup" | "solve" | "mark" | "translate" | "backward" | "ratio-scale" | "forward";

const VISIBLE_VERTEX_RE = /^[A-Z][0-9']?$/;
const NUMBER_TOKEN_RE = /\d+(?:\.\d+)?/g;

// Symbolic / algebraic / ratio labels that are geometric translations rather than numeric answers
const SYMBOLIC_EXPR_RE = /[a-z]|份|parts?|△|[:/÷×]|(?<!\S)[A-Z](?=\s*[+\-−])/;
const UNIT_ONLY_RE = /\b(?:cm|mm|m|km|units?)\b|cm²|m²|°/gi;

function collectNumbers(text: string | undefined, target: Set<string>) {
  if (!text) return;
  for (const m of text.matchAll(NUMBER_TOKEN_RE)) {
    target.add(m[0]);
  }
}

function collectLabelNumbers(label: LabLabel | undefined, target: Set<string>) {
  if (!label) return;
  if (typeof label === "string") {
    collectNumbers(label, target);
  } else {
    collectNumbers(label["zh-HK"], target);
    collectNumbers(label.en, target);
  }
}

/**
 * Resolve every bilingual `LabLabel` inside an overlay/highlight spec to a plain string
 * for the requested display locale (`"zh-HK"` in 中文 & 英題中解; `"en"` in EN).
 */
export function resolveOverlayForLocale(
  spec: LabOverlaySpec,
  locale: "zh-HK" | "en",
): ResolvedOverlaySpec {
  return {
    ...spec,
    polygons: spec.polygons?.map((p) => ({
      ...p,
      label: resolveLabLabel(p.label, locale),
    })),
    sectors: spec.sectors?.map((sec) => ({
      ...sec,
      label: resolveLabLabel(sec.label, locale),
    })),
    segments: spec.segments?.map((s) => ({
      ...s,
      label: resolveLabLabel(s.label, locale),
    })),
    angles: spec.angles?.map((a) => ({
      ...a,
      label: resolveLabLabel(a.label, locale),
    })),
    circleArcs: spec.circleArcs?.map((c) => ({
      ...c,
      label: resolveLabLabel(c.label, locale),
    })),
    points: spec.points?.map((pt) => ({
      ...pt,
      label: resolveLabLabel(pt.label, locale),
    })),
    arrows: spec.arrows?.map((arr) => ({
      ...arr,
      label: resolveLabLabel(arr.label, locale),
    })),
  };
}

/**
 * Collect numeric tokens that explicitly appear in the question's pure givens
 * (`givenHighlights` + stem text), so we never accidentally hide a stem-given number.
 */
export function extractAllowedGivenNumbers(
  givenHighlights: Record<string, HighlightSpec> | HighlightSpec[],
  stemTexts: Array<string | undefined> = [],
): Set<string> {
  const allowed = new Set<string>();
  for (const text of stemTexts) {
    collectNumbers(text, allowed);
  }
  const list = Array.isArray(givenHighlights)
    ? givenHighlights
    : Object.values(givenHighlights);
  for (const spec of list) {
    for (const a of spec.angles || []) collectLabelNumbers(a.label, allowed);
    for (const s of spec.segments || []) collectLabelNumbers(s.label, allowed);
    for (const p of spec.polygons || []) collectLabelNumbers(p.label, allowed);
    for (const sec of spec.sectors || []) collectLabelNumbers(sec.label, allowed);
    for (const arc of spec.circleArcs || []) collectLabelNumbers(arc.label, allowed);
    for (const pt of spec.points || []) collectLabelNumbers(pt.label, allowed);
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

  const withoutUnits = trimmed.replace(UNIT_ONLY_RE, "").trim();
  const numbers = [...withoutUnits.matchAll(NUMBER_TOKEN_RE)].map((m) => m[0]);
  if (numbers.length === 0) return false;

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

  if (options?.isTargetTone) return true;

  return numbers.some((n) => !allowedGivenNumbers.has(n));
}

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

function isSolveStage(stage: GuidedStage | CinemaPhase): boolean {
  return stage === "solve" || stage === "forward";
}

function normalizeToneForStage(
  tone: HighlightTone,
  stage: GuidedStage | CinemaPhase,
  options?: { isDashedAuxPreview?: boolean; maskedToQuestion?: boolean },
): HighlightTone {
  if (options?.isDashedAuxPreview && tone === "secondary") {
    return "auxiliary";
  }
  if (isSolveStage(stage)) {
    return tone;
  }
  if (tone === "derived") {
    return options?.maskedToQuestion ? "target" : "secondary";
  }
  return tone;
}

/**
 * Localize labels and normalize highlight tones / strip pre-solve numeric spoilers on the figure canvas.
 */
export function normalizeHighlightForStage(
  spec: HighlightSpec | null,
  options: {
    stage: GuidedStage | CinemaPhase;
    allowedGivenNumbers: ReadonlySet<string>;
    labelLocale?: "zh-HK" | "en";
  },
): ResolvedHighlightSpec | null {
  if (!spec) return null;
  const { stage, allowedGivenNumbers, labelLocale = "zh-HK" } = options;
  const preForward = !isSolveStage(stage);
  const localized = resolveOverlayForLocale(spec, labelLocale);

  return {
    id: spec.id,
    caption: spec.caption,
    calloutOffset: spec.calloutOffset,
    polygons: localized.polygons?.map((poly) => {
      const raw = poly.label;
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(raw, poly.tone, allowedGivenNumbers)
        : raw;
      const nextTone = normalizeToneForStage(poly.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return { ...poly, tone: nextTone, label: nextLabel };
    }),
    sectors: localized.sectors?.map((sec) => {
      const raw = sec.label;
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(raw, sec.tone, allowedGivenNumbers)
        : raw;
      const nextTone = normalizeToneForStage(sec.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return { ...sec, tone: nextTone, label: nextLabel };
    }),
    segments: localized.segments?.map((seg) => {
      const isDashedAuxPreview = Boolean(seg.dashed && !seg.tickCount && !seg.parallelCount);
      const raw = seg.label;
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(raw, seg.tone, allowedGivenNumbers)
        : raw;
      const nextTone = normalizeToneForStage(seg.tone, stage, {
        isDashedAuxPreview,
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return { ...seg, tone: nextTone, label: nextLabel };
    }),
    angles: localized.angles?.map((ang) => {
      const raw = ang.label;
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(raw, ang.tone, allowedGivenNumbers, {
            isRightAngle: Boolean(ang.rightAngle),
          })
        : raw;
      const nextTone = normalizeToneForStage(ang.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return { ...ang, tone: nextTone, label: nextLabel };
    }),
    circleArcs: localized.circleArcs?.map((arc) => {
      const raw = arc.label;
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(raw, arc.tone, allowedGivenNumbers)
        : raw;
      const nextTone = normalizeToneForStage(arc.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return { ...arc, tone: nextTone, label: nextLabel };
    }),
    circles: localized.circles?.map((cir) => ({
      ...cir,
      tone: normalizeToneForStage(cir.tone, stage),
    })),
    points: localized.points?.map((pt) => {
      const raw = pt.label;
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(raw, pt.tone, allowedGivenNumbers)
        : raw;
      const nextTone = normalizeToneForStage(pt.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return { ...pt, tone: nextTone, label: nextLabel };
    }),
    arrows: localized.arrows?.map((arr) => {
      const raw = arr.label;
      const nextLabel = preForward
        ? sanitizeLabelForPreForward(raw, arr.tone, allowedGivenNumbers)
        : raw;
      const nextTone = normalizeToneForStage(arr.tone, stage, {
        maskedToQuestion: Boolean(nextLabel && nextLabel.includes("?")),
      });
      return { ...arr, tone: nextTone, label: nextLabel };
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
  for (const sec of spec.sectors || []) {
    add(sec.centerId);
    add(sec.from);
    add(sec.to);
    add(sec.via);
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
  for (const cir of spec.circles || []) {
    add(cir.centerId);
  }
  for (const pt of spec.points || []) {
    add(pt.id);
  }
  return [...ids];
}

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
