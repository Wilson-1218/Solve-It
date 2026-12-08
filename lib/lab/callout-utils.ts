import {
  angleWedgeGeometry,
  circleArcPath,
  polygonCentroid,
  rightAngleSquarePath,
  segmentMidpoint,
} from "./figure-render.mjs";
import {
  resolveLabLabel,
  type CinemaCallout,
  type HighlightSpec,
  type HighlightTone,
  type LabOverlaySpec,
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
  /** Primary bold line(s) displayed inside the theorem plaque / callout. */
  lines: string[];
  /**
   * Optional compact secondary line (smaller, muted ink) — used intentionally in `英題中解`
   * mode to pair a Chinese theorem name with its official HKEAA English reasoning abbreviation.
   */
  subline?: string;
  /** Joined display string for accessibility and assertions. */
  text: string;
  tone: SvgCalloutTone;
  /** Preferred side for fixed outer theorem plaque (defaults to "right") */
  dockSide?: "right" | "left";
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
 * Strip computed numeric results & arithmetic spoilers before the solve phase.
 */
export function sanitizePreForwardFormula(
  raw: string,
  allowedGivenNumbers: ReadonlySet<string>,
): string {
  let text = stripLatexToUnicode(raw);
  if (!text) return "";

  text = text.replace(/\s*[（(]\s*=\s*[^）)]+\s*[）)]/g, "");
  text = text.replace(/√\s*\([^)]*\d[^)]*[+\-−×÷*/][^)]*\d[^)]*\)/g, "?");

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
        return cleanedParts.length > 0
          ? `${lhs.trim()} = ${cleanedParts.join(" = ")}`
          : `${lhs.trim()} = ?`;
      }

      const nums = [...rhs.matchAll(NUMBER_TOKEN_RE)].map((m) => m[0]);
      if (nums.length === 0) return full;
      const isPureNumericRhs = /^\d+(?:\.\d+)?\s*(?:°|cm²|cm|m²|m|份)?$/i.test(rhs);
      if (isPureNumericRhs && nums.some((n) => !allowedGivenNumbers.has(n))) {
        return `${lhs.trim()} = ?`;
      }
      return full;
    },
  );

  return text
    .replace(/\s*⟹\s*$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function mapToneToCalloutTone(tone: HighlightTone): SvgCalloutTone {
  if (tone === "target") return "target";
  if (tone === "auxiliary") return "auxiliary";
  if (tone === "derived") return "derived";
  return "primary";
}

/**
 * Build the single active floating callout bubble for Cinema mode:
 * - `zh`: single-line Chinese (theorem zh or custom zh)
 * - `en-q-zh-exp`:
 *     - standard geometry theorem -> deliberate 2-line bilingual bubble (ZH bold + smaller muted HKEAA EN reasoning)
 *     - non-theorem cue -> pure Chinese single line
 * - `en`: single-line pure English (theorem en or custom en)
 */
export function buildCinemaCallout(
  callout: CinemaCallout | undefined,
  studyLangMode: "zh" | "en-q-zh-exp" | "en",
): SvgCalloutData | null {
  if (!callout) return null;
  const tone = mapToneToCalloutTone(callout.tone);

  if (callout.theorem) {
    if (studyLangMode === "zh") {
      return {
        lines: [callout.theorem.zh],
        text: callout.theorem.zh,
        tone,
        dockSide: callout.dockSide,
        calloutOffset: callout.calloutOffset,
      };
    }
    if (studyLangMode === "en-q-zh-exp") {
      return {
        lines: [callout.theorem.zh],
        subline: callout.theorem.en,
        text: `${callout.theorem.zh} · ${callout.theorem.en}`,
        tone,
        dockSide: callout.dockSide,
        calloutOffset: callout.calloutOffset,
      };
    }
    return {
      lines: [callout.theorem.en],
      text: callout.theorem.en,
      tone,
      dockSide: callout.dockSide,
      calloutOffset: callout.calloutOffset,
    };
  }

  if (callout.custom) {
    const line = studyLangMode === "en" ? callout.custom.en : callout.custom["zh-HK"];
    return {
      lines: [line],
      text: line,
      tone,
      dockSide: callout.dockSide,
      calloutOffset: callout.calloutOffset,
    };
  }

  return null;
}

/**
 * Estimate SVG pill width in viewBox pixels for plain Unicode text.
 */
export function estimateCalloutWidth(text: string, scale = 1): number {
  let units = 0;
  for (const ch of text) {
    units += /[\u3400-\u9fff]/.test(ch) ? 12.6 : 7.3;
  }
  return Math.min(238, Math.max(66, units * scale + 22));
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
 * so the floating callout automatically avoids them.
 */
export function collectOverlayObstacleBoxes(
  specs: Array<LabOverlaySpec | HighlightSpec | null | undefined>,
  pts: Record<string, Point2D | undefined>,
  labelLocale: "zh-HK" | "en" = "zh-HK",
): SvgObstacleBox[] {
  const boxes: SvgObstacleBox[] = [];

  for (const spec of specs) {
    if (!spec) continue;

    for (const seg of spec.segments || []) {
      const label = resolveLabLabel(seg.label, labelLocale);
      if (!label) continue;
      const a = pts[seg.a];
      const b = pts[seg.b];
      if (!a || !b) continue;
      const mid = segmentMidpoint(a, b, seg.labelOffset);
      const w = estimateOverlayPillWidth(label);
      const h = 22;
      boxes.push({
        x: mid.x - w / 2,
        y: mid.y - h / 2,
        w,
        h,
        kind: "pill",
        weight: seg.tone === "target" ? 3.5 : 3.0,
        label,
      });
    }

    for (const poly of spec.polygons || []) {
      const label = resolveLabLabel(poly.label, labelLocale);
      if (!label) continue;
      const coords = poly.points
        .map((id) => pts[id])
        .filter((p): p is Point2D => Boolean(p));
      if (coords.length < 3) continue;
      const c = polygonCentroid(coords);
      const lx = c.x + (poly.labelOffset?.[0] || 0);
      const ly = c.y + (poly.labelOffset?.[1] || 0);
      const w = estimateOverlayPillWidth(label);
      const h = 22;
      boxes.push({
        x: lx - w / 2,
        y: ly - h / 2,
        w,
        h,
        kind: "pill",
        weight: 2.8,
        label,
      });
    }

    for (const arc of spec.circleArcs || []) {
      const label = resolveLabLabel(arc.label, labelLocale);
      if (!label) continue;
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
      const w = estimateOverlayPillWidth(label);
      const h = 22;
      boxes.push({
        x: lx - w / 2,
        y: ly - h / 2,
        w,
        h,
        kind: "pill",
        weight: 2.8,
        label,
      });
    }

    for (const ang of spec.angles || []) {
      const v = pts[ang.vertex];
      const a1 = pts[ang.arm1];
      const a2 = pts[ang.arm2];
      if (!v || !a1 || !a2) continue;
      const label = resolveLabLabel(ang.label, labelLocale);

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
        boxes.push({
          x: Math.min(...xs),
          y: Math.min(...ys),
          w: Math.max(12, Math.max(...xs) - Math.min(...xs)),
          h: Math.max(12, Math.max(...ys) - Math.min(...ys)),
          kind: "rightAngle",
          weight: 2.2,
        });
        if (label) {
          const lx = sq.labelX + (ang.labelOffset?.[0] || 0);
          const ly = sq.labelY + (ang.labelOffset?.[1] || 0);
          const w = Math.max(22, estimateOverlayPillWidth(label) - 4);
          const h = 18;
          boxes.push({
            x: lx - w / 2,
            y: ly - h / 2,
            w,
            h,
            kind: "angle",
            weight: 2.8,
            label,
          });
        }
        continue;
      }

      const geom = angleWedgeGeometry(v, a1, a2, ang.radius ?? 28, 20, Boolean(ang.reflex));
      if (label) {
        const lx = geom.labelX + (ang.labelOffset?.[0] || 0);
        const ly = geom.labelY + (ang.labelOffset?.[1] || 0);
        const w = Math.max(22, estimateOverlayPillWidth(label) - 4);
        const h = 18;
        boxes.push({
          x: lx - w / 2,
          y: ly - h / 2,
          w,
          h,
          kind: "angle",
          weight: ang.tone === "target" ? 3.2 : 2.8,
          label,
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
      const label = resolveLabLabel(pt.label, labelLocale);
      if (label) {
        const lx = coord.x + (pt.labelOffset ? pt.labelOffset[0] : 0);
        const ly = coord.y + (pt.labelOffset ? pt.labelOffset[1] : -16);
        const w = Math.max(18, estimateOverlayPillWidth(label) - 6);
        const h = 18;
        boxes.push({
          x: lx - w / 2,
          y: ly - h / 2,
          w,
          h,
          kind: "point",
          weight: 2.4,
          label,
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
 * for a 1-line or deliberate 2-line (ZH + HKEAA EN subline) SVG Callout Pill.
 */
export function computeSvgCalloutPlacement(
  spec: HighlightSpec | null,
  pts: Record<string, Point2D | undefined>,
  viewBoxBounds: { x: number; y: number; w: number; h: number },
  pillLines: string | string[],
  avoidObstacles: Array<SvgObstacleBox | { x: number; y: number }> = [],
  subline?: string,
): SvgCalloutPlacement | null {
  const lines = Array.isArray(pillLines) ? pillLines.filter(Boolean) : pillLines ? [pillLines] : [];
  if (!spec || lines.length === 0) return null;

  const obstacles = normalizeObstacleInput(avoidObstacles);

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

  const mainW = Math.max(...lines.map((l) => estimateCalloutWidth(l, 1)));
  const subW = subline ? estimateCalloutWidth(subline, 0.84) : 0;
  const boxW = Math.max(mainW, subW);
  const boxH = subline ? 40 : lines.length >= 2 ? 42 : 28;
  const pad = 8;
  const minX = viewBoxBounds.x + boxW / 2 + pad;
  const maxX = viewBoxBounds.x + viewBoxBounds.w - boxW / 2 - pad;
  const minY = viewBoxBounds.y + boxH / 2 + pad;
  const maxY = viewBoxBounds.y + viewBoxBounds.h - boxH / 2 - pad;

  const normDir = (x: number, y: number): Point2D => {
    const l = Math.hypot(x, y) || 1;
    return { x: x / l, y: y / l };
  };

  const S2 = Math.SQRT1_2;
  const rawDirections: Point2D[] = [
    normDir(outX, outY),
    ...(preferredDir ? [normDir(preferredDir.x, preferredDir.y)] : []),
    ...segmentNormals.map((n) => normDir(n.x, n.y)),
    { x: 0, y: -1 },
    { x: S2, y: -S2 },
    { x: 1, y: 0 },
    { x: S2, y: S2 },
    { x: 0, y: 1 },
    { x: -S2, y: S2 },
    { x: -1, y: 0 },
    { x: -S2, y: -S2 },
  ];

  const directions: Point2D[] = [];
  for (const d of rawDirections) {
    if (!directions.some((ex) => ex.x * d.x + ex.y * d.y > 0.985)) {
      directions.push(d);
    }
  }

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

      const outwardDot = dir.x * outX + dir.y * outY;
      let score = ring.ringPenalty + (1 - outwardDot) * 9;
      const clampShift = Math.hypot(clampedCX - rawX, clampedCY - rawY);
      score += clampShift * 0.9;

      const anchorBox = { x: anchor.x - 10, y: anchor.y - 10, w: 20, h: 20 };
      const anchorOverlap = rectOverlapArea(boxRect, anchorBox, 2);
      if (anchorOverlap > 0) {
        score += 1800 + anchorOverlap * 10;
      }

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
