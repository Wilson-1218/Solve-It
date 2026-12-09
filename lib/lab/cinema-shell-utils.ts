import type { BankQuestion } from "../bank/types.ts";
import type { CinemaStemSegment, LabPrototype } from "./types.ts";

export type LockNoticeKey = "checkpoint_first" | "setup_complete" | "pick_option";

export type ResolvedFinalAnswerItem = {
  part?: string;
  text: string;
};

/**
 * Derive a compact 1-line mathematical target string for the right-panel
 * persistent target pill (e.g. `$\mathrm{Area}(PQTU) : \mathrm{Area}(QRST)$`
 * or `$\angle ADE$`). Uses optional `targetLabel` override if provided,
 * otherwise derives cleanly from `targetHighlight` or target `stemSegments`.
 */
export function extractTargetSummary(
  prototype: Pick<LabPrototype, "targetHighlight" | "stemSegments" | "targetLabel">,
  explainLocale: "zh-HK" | "en",
): string {
  if (prototype.targetLabel) {
    return prototype.targetLabel[explainLocale];
  }
  const polys = prototype.targetHighlight?.polygons;
  if (polys && polys.length > 0) {
    const areaTerms = polys.map((poly) => {
      const name =
        poly.points.length === 3 ? `\\triangle ${poly.points.join("")}` : poly.points.join("");
      return `\\mathrm{Area}(${name})`;
    });
    return `$${areaTerms.join(" : ")}$`;
  }
  const rawStemTarget = prototype.stemSegments
    .filter((s) => s.isTarget)
    .map((s) => s.text[explainLocale])
    .join(" ")
    .trim();
  const sectors = prototype.targetHighlight?.sectors;
  if (sectors && sectors.length > 0) {
    if (rawStemTarget) {
      return rawStemTarget
        .replace(/\s*(?:的面積(?:為|是)|為|是|=|is|:)\s*$/i, "")
        .replace(/[.。]\s*$/, "")
        .trim();
    }
    const sec = sectors[0];
    const kindWord = sec.kind === "segment" ? "Segment" : "Sector";
    return `$\\mathrm{${kindWord}}(${sec.centerId}${sec.from}${sec.to})$`;
  }
  const angles = prototype.targetHighlight?.angles;
  if (angles && angles.length > 0) {
    const mathMatches = [...rawStemTarget.matchAll(/\$[^$]+\$/g)].map((m) =>
      m[0].slice(1, -1).replace(/\s*=\s*$/, "").trim(),
    );
    if (mathMatches.length > 0) {
      return `$${mathMatches.join(",\\; ")}$`;
    }
    const ang = angles[0];
    return `$\\angle ${ang.arm1}${ang.vertex}${ang.arm2}$`;
  }
  if (rawStemTarget) {
    return rawStemTarget
      .replace(/\s*(?:的面積(?:為|是)|為|是|=|is|:)\s*$/i, "")
      .replace(/[.。]\s*$/, "")
      .trim();
  }
  return "";
}

/**
 * Resolve Paper 1 / non-MC final answer items for the last frame & summary modal.
 * Returns empty array for standard 4-choice MC questions (which use choice buttons).
 */
export function resolveFinalAnswerItems(
  prototype: Pick<LabPrototype, "finalAnswers">,
  question: Pick<BankQuestion, "choices" | "choicesZh" | "answer" | "answerZh" | "parts">,
  explainLocale: "zh-HK" | "en",
): ResolvedFinalAnswerItem[] {
  if (prototype.finalAnswers && prototype.finalAnswers.length > 0) {
    return prototype.finalAnswers
      .map((item) => ({
        part: item.part?.trim() || undefined,
        text: item.text[explainLocale].trim(),
      }))
      .filter((item) => item.text.length > 0);
  }
  const hasMc =
    (Array.isArray(question.choices) && question.choices.length > 0) ||
    (Array.isArray(question.choicesZh) && question.choicesZh.length > 0);
  if (hasMc) return [];

  if (Array.isArray(question.parts) && question.parts.length > 0) {
    const out: ResolvedFinalAnswerItem[] = [];
    for (const part of question.parts) {
      const raw =
        explainLocale === "zh-HK"
          ? part.answerZh || part.answer || ""
          : part.answer || part.answerZh || "";
      const cleaned = raw.replace(/\s*[.。]\s*$/, "").trim();
      if (cleaned) {
        out.push({
          part: part.label?.trim() || undefined,
          text: cleaned,
        });
      }
    }
    if (out.length > 0) return out;
  }

  const single =
    explainLocale === "zh-HK"
      ? question.answerZh || question.answer || ""
      : question.answer || question.answerZh || "";
  const cleanedSingle = single.replace(/\s*[.。]\s*$/, "").trim();
  return cleanedSingle ? [{ text: cleanedSingle }] : [];
}

/**
 * Normalize bank MC choice text so `cm$^{2}$` never splits and trailing periods
 * (`.` or Chinese `。`, which visually resembles a degree symbol `°` next to ratios)
 * are cleanly stripped.
 */
export function normalizeChoiceText(raw: string): string {
  return String(raw || "")
    .replace(/\$(\d+(?:\.\d+)?)\$\s*cm\$\^\{?2\}?\$\s*[.。]?/g, "$$$1\\,\\mathrm{cm}^2$$")
    .replace(/cm\$\^\{?2\}?\$/g, "$\\mathrm{cm}^2$")
    .replace(/\s*[.。]\s*$/, "")
    .trim();
}

/**
 * Resolve semantic lock notice key dynamically at render time according to the
 * active explanation locale (`zh-HK` for 中文 / 英題中解, `en` for EN), preventing
 * stale strings in the opposite language during the 2.6 s notice timer.
 */
export function formatLockNotice(
  key: LockNoticeKey,
  explainLocale: "zh-HK" | "en",
  lastSetupFrameNo: number,
): string {
  const isZh = explainLocale === "zh-HK";
  switch (key) {
    case "checkpoint_first":
      return isZh
        ? "先完成上半場的「動動腦」小提問，即可解鎖後續步驟！"
        : "Answer the quick checkpoint first to unlock the next steps!";
    case "setup_complete":
      return isZh
        ? `請先完整播至上半場第 ${lastSetupFrameNo} 步，即可解鎖下半場計算！`
        : `Step through Part 1 (up to step ${lastSetupFrameNo}) to unlock Part 2!`;
    case "pick_option":
      return isZh
        ? "請先點選下方一個選項再繼續！"
        : "Pick an option below before continuing!";
  }
}

function normalizeMathComparable(text: string): string {
  return String(text || "")
    .replace(/\s+/g, "")
    .replace(/\{(\d+|\\circ)\}/g, "$1")
    .replace(/[.。]+$/g, "")
    .trim();
}

/**
 * Determine whether zh and en checkpoint option labels represent identical
 * pure-math expressions so `英題中解` avoids printing duplicate lines.
 */
export function areCheckpointLabelsEquivalent(zhText: string, enText: string): boolean {
  const a = normalizeMathComparable(zhText);
  const b = normalizeMathComparable(enText);
  return a.length > 0 && a === b;
}

export type OnboardingTourTarget =
  | "question-stem"
  | "draw-toggle"
  | "stage-progress"
  | "next-step";

export type OnboardingTourStepSpec = {
  target: OnboardingTourTarget;
  title: string;
  body: string;
};

export type OnboardingTourCopy = {
  steps: OnboardingTourStepSpec[];
  skipLabel: string;
  prevLabel: string;
  nextLabel: string;
  finishLabel: string;
  stepCounter: (index: number, total: number) => string;
};

/**
 * Resolve the 4-step `/lab` Spotlight Onboarding Tour copy dynamically from the
 * active question's two part labels and explanation locale (`zh-HK` or `en`).
 */
export function getOnboardingTourCopy(
  stage1Title: string,
  stage2Title: string,
  explainLocale: "zh-HK" | "en",
): OnboardingTourCopy {
  const isZh = explainLocale === "zh-HK";
  if (isZh) {
    return {
      skipLabel: "先跳過",
      prevLabel: "上一步",
      nextLabel: "下一步",
      finishLabel: "開始推演 ▶",
      stepCounter: (i, total) => `${i + 1} / ${total}`,
      steps: [
        {
          target: "question-stem",
          title: "① 先看題，對照下圖",
          body: "滑鼠掃過彩色條件，圖上會即時亮出對應已知——先看清手上有什麼線索。",
        },
        {
          target: "draw-toggle",
          title: "② 不妨先「試畫」兩筆（可選）",
          body: "按這裡可直接在圖上畫輔助線、標角度。就算卡住也沒關係，試過再看精講會通透得多！",
        },
        {
          target: "stage-progress",
          title: "③ 拆成兩段：先找路，再計數",
          body: `這題分「${stage1Title}」和「${stage2Title}」兩段——上半場專心拆思路、絕不劇透，下半場才動手計數。`,
        },
        {
          target: "next-step",
          title: "④ 準備好？開始推演！",
          body: "按這裡一步步看推演，去到關鍵位會停一停考你一下。",
        },
      ],
    };
  }
  return {
    skipLabel: "Skip",
    prevLabel: "Back",
    nextLabel: "Next",
    finishLabel: "Start Solving ▶",
    stepCounter: (i, total) => `${i + 1} / ${total}`,
    steps: [
      {
        target: "question-stem",
        title: "1. Check the Givens First",
        body: "Hover over the colour-coded clues to see them light up on the figure.",
      },
      {
        target: "draw-toggle",
        title: "2. Have a Quick Sketch (Optional)",
        body: "Draw auxiliary lines or mark angles right on the figure. Even getting stuck helps the steps click faster.",
      },
      {
        target: "stage-progress",
        title: "3. Two Parts: Plan First, Calculate Next",
        body: `Split into ${stage1Title} and ${stage2Title}: map out the strategy spoiler-free first, then crunch the numbers.`,
      },
      {
        target: "next-step",
        title: "4. Ready? Let's Walk Through It",
        body: "Step through at your own pace—we'll pause at key turning points for a quick check.",
      },
    ],
  };
}

export type StemSubpartBucket = {
  partKey: "a" | "b" | "c";
  label: string;
  segments: CinemaStemSegment[];
};

export type SplitStemResult = {
  introSegments: CinemaStemSegment[];
  parts: StemSubpartBucket[];
};

/**
 * Extract major subpart key (`"a" | "b" | "c"`) from `frame.partTag`
 * such as `"(a)"`, `"(b)"`, `"(b)(i)"`, or `"(b)(ii)"`.
 */
export function extractMajorPartKey(partTag?: string | null): "a" | "b" | "c" | null {
  if (!partTag) return null;
  const m = String(partTag).match(/\(([a-c])\)/i);
  return m ? (m[1].toLowerCase() as "a" | "b" | "c") : null;
}

const SUBPART_MARKER_RE = /(?:^|(?<=[\s.。:：;；]))\(([a-c])\)\s*/g;

function pushSubpartTextSegment(
  target: CinemaStemSegment[],
  template: CinemaStemSegment,
  locale: "zh-HK" | "en",
  value: string,
) {
  if (!value) return;
  target.push({
    ...template,
    text: {
      ...template.text,
      [locale]: value,
    },
  });
}

function trimTrailingSpaceSegment(segments: CinemaStemSegment[], locale: "zh-HK" | "en") {
  while (segments.length > 0) {
    const last = segments[segments.length - 1];
    const trimmed = last.text[locale].replace(/\s+$/, "");
    if (!trimmed) {
      segments.pop();
      continue;
    }
    if (trimmed !== last.text[locale]) {
      segments[segments.length - 1] = {
        ...last,
        text: { ...last.text, [locale]: trimmed },
      };
    }
    break;
  }
}

/**
 * Split multi-part Paper 1 `stemSegments` into shared premise (`introSegments`)
 * plus structured `(a)`, `(b)` subpart rows while preserving `givenId` and `isTarget`.
 * Returns `parts: []` for single-part MC / single-goal P1 stems.
 */
export function splitStemSegmentsBySubparts(
  stemSegments: CinemaStemSegment[],
  locale: "zh-HK" | "en",
): SplitStemResult {
  const fullText = stemSegments.map((s) => s.text[locale]).join("");
  if (!/\(a\)/.test(fullText) || !/\(b\)/.test(fullText)) {
    return { introSegments: stemSegments, parts: [] };
  }

  const introSegments: CinemaStemSegment[] = [];
  const parts: StemSubpartBucket[] = [];
  let activeBucket: CinemaStemSegment[] = introSegments;
  let needTrimLeadingSpace = false;

  for (const seg of stemSegments) {
    let raw = seg.text[locale];
    if (needTrimLeadingSpace && !seg.givenId && !seg.isTarget) {
      raw = raw.replace(/^\s+/, "");
    }
    needTrimLeadingSpace = false;

    const matches = [...raw.matchAll(SUBPART_MARKER_RE)];
    if (matches.length === 0) {
      pushSubpartTextSegment(activeBucket, seg, locale, raw);
      continue;
    }

    let cursor = 0;
    for (const m of matches) {
      const idx = m.index ?? 0;
      const before = raw.slice(cursor, idx);
      if (before) {
        pushSubpartTextSegment(activeBucket, seg, locale, before);
      }
      trimTrailingSpaceSegment(activeBucket, locale);

      const key = m[1].toLowerCase() as "a" | "b" | "c";
      let bucket = parts.find((p) => p.partKey === key);
      if (!bucket) {
        bucket = { partKey: key, label: `(${key})`, segments: [] };
        parts.push(bucket);
      }
      activeBucket = bucket.segments;
      cursor = idx + m[0].length;
    }

    const tail = raw.slice(cursor).replace(/^\s+/, "");
    if (tail) {
      pushSubpartTextSegment(activeBucket, seg, locale, tail);
    } else if (activeBucket.length === 0) {
      needTrimLeadingSpace = true;
    }
  }

  trimTrailingSpaceSegment(introSegments, locale);
  for (const p of parts) {
    trimTrailingSpaceSegment(p.segments, locale);
  }

  if (parts.length < 2) {
    return { introSegments: stemSegments, parts: [] };
  }
  return { introSegments, parts };
}

/**
 * Strip accidental leading spaces before English/Chinese punctuation marks
 * immediately following an inline highlight chip (`OR ,` -> `OR,`).
 */
export function stripLeadingPunctuationSpace(text: string): string {
  return String(text || "").replace(/^\s+([,.;:?!，。；：？！）)])/, "$1");
}

/**
 * Clean inner spaces inside ASCII/CJK parentheses without touching `\(` / `\)`.
 */
export function normalizeFormulaParens(raw: string): string {
  return String(raw || "")
    .replace(/(?<![\\a-zA-Z])\(\s+/g, "(")
    .replace(/\s+(?<!\\)\)/g, ")")
    .replace(/（\s+/g, "（")
    .replace(/\s+）/g, "）")
    .replace(
      /\((?:\\[,;!~]|\s)*(\\(?:text|mathrm)\{)\s*([^}]+?)\s*\}(?:\\[,;!~]|\s)*\)/g,
      "($1$2})",
    );
}

function findTopLevelArrowIndices(innerMath: string): Array<{ index: number; length: number }> {
  const hits: Array<{ index: number; length: number }> = [];
  let depth = 0;
  for (let i = 0; i < innerMath.length; i += 1) {
    const ch = innerMath[i];
    if (ch === "\\" && (innerMath[i + 1] === "{" || innerMath[i + 1] === "}")) {
      i += 1;
      continue;
    }
    if (ch === "{") {
      depth += 1;
      continue;
    }
    if (ch === "}") {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth !== 0) continue;
    if (innerMath.startsWith("\\Longrightarrow", i) && !/[a-zA-Z]/.test(innerMath[i + 15] || "")) {
      hits.push({ index: i, length: 15 });
      i += 14;
      continue;
    }
    if (innerMath.startsWith("\\implies", i) && !/[a-zA-Z]/.test(innerMath[i + 8] || "")) {
      hits.push({ index: i, length: 8 });
      i += 7;
      continue;
    }
    if (ch === "⟹") {
      hits.push({ index: i, length: 1 });
    }
  }
  return hits;
}

function countTopLevelConditions(lhs: string): number {
  let depth = 0;
  let separators = 0;
  for (let i = 0; i < lhs.length; i += 1) {
    const ch = lhs[i];
    if (ch === "{") depth += 1;
    else if (ch === "}") depth = Math.max(0, depth - 1);
    else if (depth === 0 && (ch === "," || ch === ";")) {
      separators += 1;
    }
  }
  if (separators >= 1) return separators + 1;
  const eqCount = (lhs.match(/=/g) || []).length;
  return Math.max(1, eqCount);
}

/**
 * Format a Cinema formula string into clean display lines for the narrow right
 * spotlight card: strips `( SSS )` inner spaces and splits multi-condition or
 * long derivations onto stacked lines cleanly before `\implies` / `\Longrightarrow`.
 */
export function formatCinemaFormulaLines(raw: string): string[] {
  const cleaned = normalizeFormulaParens(raw).trim();
  if (!cleaned) return [];
  if (cleaned.includes("\n")) {
    return cleaned
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }

  // Single `$...$` formula block
  if (
    cleaned.startsWith("$") &&
    cleaned.endsWith("$") &&
    cleaned.length > 2 &&
    !/(?<!\\)\$/.test(cleaned.slice(1, -1))
  ) {
    const inner = cleaned.slice(1, -1).trim();
    const arrows = findTopLevelArrowIndices(inner);
    if (arrows.length === 0) return [cleaned];

    const trimMathEdge = (s: string) =>
      s.replace(/^(?:\\[,;!~]|\\quad|\\qquad|\s)+|(?:\\[,;!~]|\\quad|\\qquad|\s)+$/g, "").trim();

    const firstLhs = trimMathEdge(inner.slice(0, arrows[0].index));
    const lhsConditionCount = countTopLevelConditions(firstLhs);
    const plainApproxLen = inner.replace(/\\[a-zA-Z]+|\{|\}/g, "").length;
    const shouldSplit =
      lhsConditionCount >= 2 ||
      (arrows.length >= 2 && plainApproxLen >= 38) ||
      (plainApproxLen >= 46 && firstLhs.length >= 20);

    if (!shouldSplit) return [cleaned];

    const out: string[] = [];
    if (firstLhs) out.push(`$${firstLhs}$`);
    for (let k = 0; k < arrows.length; k += 1) {
      const start = arrows[k].index;
      const end = k + 1 < arrows.length ? arrows[k + 1].index : inner.length;
      const seg = trimMathEdge(inner.slice(start, end));
      if (seg) out.push(`$${seg}$`);
    }
    return out.length > 0 ? out : [cleaned];
  }

  return [cleaned];
}

