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

export type StemStatementItem = {
  numeral: "I" | "II" | "III";
  label: string;
  segments: CinemaStemSegment[];
};

export type SplitStatementsResult = {
  introSegments: CinemaStemSegment[];
  statements: StemStatementItem[];
};

type StatementMarkerMatch = {
  numeral: "I" | "II" | "III";
  segIdx: number;
  start: number;
  end: number;
};

/**
 * Split `I. ... II. ... III. ...` multiple-statement judgment stems into premise (`introSegments`)
 * plus structured vertical rows (`statements`) while ignoring vertex `I` inside `$...$` math.
 * Returns `statements: []` when fewer than 3 ordered `I.` / `II.` / `III.` markers exist outside math.
 */
export function splitStemSegmentsByStatements(
  stemSegments: CinemaStemSegment[],
  locale: "zh-HK" | "en",
): SplitStatementsResult {
  const markers: StatementMarkerMatch[] = [];

  for (let segIdx = 0; segIdx < stemSegments.length; segIdx += 1) {
    const raw = stemSegments[segIdx].text[locale];
    let inMath = false;
    for (let k = 0; k < raw.length; k += 1) {
      const ch = raw[k];
      if (ch === "$" && (k === 0 || raw[k - 1] !== "\\")) {
        inMath = !inMath;
        continue;
      }
      if (inMath) continue;
      if (k > 0 && /[A-Za-z0-9]/.test(raw[k - 1])) continue;
      const m = raw.slice(k).match(/^(III|II|I)[.．](?=\s|$)/);
      if (m) {
        markers.push({
          numeral: m[1] as "I" | "II" | "III",
          segIdx,
          start: k,
          end: k + m[0].length,
        });
        k += m[0].length - 1;
      }
    }
  }

  const cmpPos = (a: StatementMarkerMatch, b: StatementMarkerMatch) =>
    a.segIdx !== b.segIdx ? a.segIdx - b.segIdx : a.start - b.start;

  const mIII = [...markers].reverse().find((m) => m.numeral === "III");
  if (!mIII) return { introSegments: stemSegments, statements: [] };
  const mII = [...markers].reverse().find((m) => m.numeral === "II" && cmpPos(m, mIII) < 0);
  if (!mII) return { introSegments: stemSegments, statements: [] };
  const mI = [...markers].reverse().find((m) => m.numeral === "I" && cmpPos(m, mII) < 0);
  if (!mI) return { introSegments: stemSegments, statements: [] };

  const ordered = [mI, mII, mIII];
  const introSegments: CinemaStemSegment[] = [];
  const statements: StemStatementItem[] = ordered.map((m) => ({
    numeral: m.numeral,
    label: `${m.numeral}.`,
    segments: [],
  }));

  for (let segIdx = 0; segIdx < stemSegments.length; segIdx += 1) {
    const seg = stemSegments[segIdx];
    const raw = seg.text[locale];
    const segMarkers = ordered
      .map((m, idx) => ({ m, stmtIdx: idx }))
      .filter((x) => x.m.segIdx === segIdx);

    if (segMarkers.length === 0) {
      const firstAfter = ordered.findIndex((m) => segIdx < m.segIdx);
      const targetBucket =
        firstAfter === -1
          ? statements[statements.length - 1].segments
          : firstAfter === 0
            ? introSegments
            : statements[firstAfter - 1].segments;
      let val = raw;
      if (targetBucket !== introSegments && targetBucket.length === 0 && !seg.givenId && !seg.isTarget) {
        val = val.replace(/^[\s\u3000]+/, "");
      }
      pushSubpartTextSegment(targetBucket, seg, locale, val);
      continue;
    }

    let cursor = 0;
    for (const { m, stmtIdx } of segMarkers) {
      const before = raw.slice(cursor, m.start);
      const prevBucket = stmtIdx === 0 ? introSegments : statements[stmtIdx - 1].segments;
      if (before) {
        const cleanBefore =
          prevBucket !== introSegments && prevBucket.length === 0 && !seg.givenId && !seg.isTarget
            ? before.replace(/^[\s\u3000]+/, "")
            : before;
        pushSubpartTextSegment(prevBucket, seg, locale, cleanBefore);
      }
      trimTrailingSpaceSegment(prevBucket, locale);
      cursor = m.end;
    }

    const lastStmtIdx = segMarkers[segMarkers.length - 1].stmtIdx;
    const tail = raw.slice(cursor).replace(/^[\s\u3000]+/, "");
    if (tail) {
      pushSubpartTextSegment(statements[lastStmtIdx].segments, seg, locale, tail);
    }
  }

  trimTrailingSpaceSegment(introSegments, locale);
  for (const st of statements) {
    trimTrailingSpaceSegment(st.segments, locale);
  }

  if (statements.some((st) => st.segments.length === 0)) {
    return { introSegments: stemSegments, statements: [] };
  }
  return { introSegments, statements };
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

export type FormatCinemaFormulaOptions = {
  /** Align `=` / `\approx` vertically inside KaTeX `\begin{aligned}` for multi-step derivations. */
  alignEquals?: boolean;
};

const ARROW_TOKENS = ["\\Longrightarrow", "\\Longleftarrow", "\\implies", "\\iff", "⟹"] as const;

function estimateMathVisualLen(tex: string): number {
  let s = String(tex || "");
  // Fractions stack vertically; visual width equals roughly max(numerator, denominator)
  for (let pass = 0; pass < 4; pass += 1) {
    const next = s.replace(/\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}/g, (_m, a, b) =>
      "X".repeat(Math.max(2, Math.max(String(a).replace(/\\[a-zA-Z]+/g, "X").length, String(b).replace(/\\[a-zA-Z]+/g, "X").length))),
    );
    if (next === s) break;
    s = next;
  }
  return s
    .replace(/\\(?:mathrm|text|mathbf|left|right|overset|frown)\b/g, "")
    .replace(/\\(?:triangle|angle|circ|pi|Delta|sqrt|times|cdot|approx|cong|sim)\b/g, "X")
    .replace(/\\(?:Longrightarrow|Longleftarrow|implies|iff)\b|⟹/g, "XXX")
    .replace(/\\(?:quad|qquad|,|;|!)/g, "")
    .replace(/[{}^_\\$\s]/g, "").length;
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
    for (const tok of ARROW_TOKENS) {
      if (
        innerMath.startsWith(tok, i) &&
        (tok === "⟹" || !/[a-zA-Z]/.test(innerMath[i + tok.length] || ""))
      ) {
        hits.push({ index: i, length: tok.length });
        i += tok.length - 1;
        break;
      }
    }
  }
  return hits;
}

function findTopLevelEqIndices(
  innerMath: string,
): Array<{ index: number; length: number; op: string }> {
  const hits: Array<{ index: number; length: number; op: string }> = [];
  let brace = 0;
  let paren = 0;
  for (let i = 0; i < innerMath.length; i += 1) {
    const ch = innerMath[i];
    if (ch === "\\" && (innerMath[i + 1] === "{" || innerMath[i + 1] === "}" || innerMath[i + 1] === "(" || innerMath[i + 1] === ")")) {
      i += 1;
      continue;
    }
    if (ch === "{") {
      brace += 1;
      continue;
    }
    if (ch === "}") {
      brace = Math.max(0, brace - 1);
      continue;
    }
    if (ch === "(") {
      paren += 1;
      continue;
    }
    if (ch === ")") {
      paren = Math.max(0, paren - 1);
      continue;
    }
    if (brace !== 0 || paren !== 0) continue;
    if (innerMath.startsWith("\\approx", i) && !/[a-zA-Z]/.test(innerMath[i + 7] || "")) {
      hits.push({ index: i, length: 7, op: "\\approx" });
      i += 6;
      continue;
    }
    if (ch === "=") {
      hits.push({ index: i, length: 1, op: "=" });
    }
  }
  return hits;
}

function splitTopLevelCommas(innerMath: string): string[] {
  const parts: string[] = [];
  let brace = 0;
  let paren = 0;
  let bracket = 0;
  let start = 0;
  for (let i = 0; i < innerMath.length; i += 1) {
    const ch = innerMath[i];
    if (ch === "\\" && /[{}()\[\],;:!]/.test(innerMath[i + 1] || "")) {
      i += 1;
      continue;
    }
    if (ch === "{") {
      brace += 1;
      continue;
    }
    if (ch === "}") {
      brace = Math.max(0, brace - 1);
      continue;
    }
    if (ch === "(") {
      paren += 1;
      continue;
    }
    if (ch === ")") {
      paren = Math.max(0, paren - 1);
      continue;
    }
    if (ch === "[") {
      bracket += 1;
      continue;
    }
    if (ch === "]") {
      bracket = Math.max(0, bracket - 1);
      continue;
    }
    if (brace === 0 && paren === 0 && bracket === 0 && (ch === "," || ch === ";")) {
      parts.push(innerMath.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(innerMath.slice(start));
  return parts;
}

function countTopLevelConditions(lhs: string): number {
  const parts = splitTopLevelCommas(lhs);
  if (parts.length >= 2) return parts.length;
  const eqCount = findTopLevelEqIndices(lhs).length;
  return Math.max(1, eqCount);
}

const trimMathEdge = (s: string) =>
  s.replace(/^(?:\\[,;:!~]|\\quad|\\qquad|\s)+|(?:\\[,;:!~]|\\quad|\\qquad|\s)+$/g, "").trim();

function isPureSingleMathBlock(line: string): boolean {
  return (
    line.startsWith("$") &&
    line.endsWith("$") &&
    line.length > 2 &&
    !/(?<!\\)\$/.test(line.slice(1, -1))
  );
}

type StructuredLine =
  | { kind: "eq"; lhs: string; op: string; rhs: string; fromChain: boolean; rawMath: string }
  | { kind: "other"; text: string };

function expandMathInnerToRows(inner: string, allowChainSplit: boolean): StructuredLine[] {
  if (/\\begin\{(?:aligned|cases|array|matrix|pmatrix|bmatrix)\}/.test(inner)) {
    return [{ kind: "other", text: `$${inner}$` }];
  }

  // 1. Split at top-level arrows if warranted
  const arrows = findTopLevelArrowIndices(inner);
  let arrowSegments: string[];
  if (arrows.length === 0) {
    arrowSegments = [inner];
  } else {
    const firstLhs = trimMathEdge(inner.slice(0, arrows[0].index));
    const afterFirst = trimMathEdge(inner.slice(arrows[0].index + arrows[0].length));
    const lhsCond = countTopLevelConditions(firstLhs);
    const firstHasEq = findTopLevelEqIndices(firstLhs).length >= 1;
    const afterHasEq = findTopLevelEqIndices(afterFirst).length >= 1;
    const afterHasCommaEq = splitTopLevelCommas(afterFirst).filter((p) => findTopLevelEqIndices(p).length >= 1).length >= 2;
    const totalVis = estimateMathVisualLen(inner);
    const shouldSplitArrows =
      arrows.length >= 2 ||
      lhsCond >= 2 ||
      totalVis >= 34 ||
      (firstHasEq && afterHasEq && (totalVis >= 26 || /\\(?:d|t)?frac/.test(inner))) ||
      (firstHasEq && afterHasCommaEq);

    if (!shouldSplitArrows) {
      arrowSegments = [inner];
    } else {
      arrowSegments = [];
      if (firstLhs) arrowSegments.push(firstLhs);
      for (let k = 0; k < arrows.length; k += 1) {
        const start = arrows[k].index;
        const end = k + 1 < arrows.length ? arrows[k + 1].index : inner.length;
        const seg = trimMathEdge(inner.slice(start, end));
        if (seg) arrowSegments.push(seg);
      }
    }
  }

  // 2. Within each arrow segment, split top-level equation-separating commas / semicolons
  const stmtSegments: string[] = [];
  for (const seg of arrowSegments) {
    const rawCommaParts = splitTopLevelCommas(seg).map(trimMathEdge).filter(Boolean);
    if (rawCommaParts.length >= 2) {
      const partEqCounts = rawCommaParts.map((p) => findTopLevelEqIndices(p).length);
      const eqPartsCount = partEqCounts.filter((c) => c >= 1).length;
      const allEqOrLeadingCoord =
        eqPartsCount === rawCommaParts.length ||
        (eqPartsCount === rawCommaParts.length - 1 &&
          /^[A-Z]\([^)]*\)$/.test(rawCommaParts[0].replace(/^\\(?:implies|Longrightarrow|Longleftarrow)\s*/, "")));
      const hasChainedEq = partEqCounts.some((c) => c >= 2);
      const hasComplexExpr = /\\(?:d|t)?frac|\\sqrt/.test(seg);
      const segVis = estimateMathVisualLen(seg);
      const allShortSimple =
        rawCommaParts.every((p, idx) => partEqCounts[idx] <= 1 && estimateMathVisualLen(p) <= 13) &&
        !hasComplexExpr;
      const shouldSplitCommas =
        allEqOrLeadingCoord &&
        !allShortSimple &&
        (hasChainedEq || hasComplexExpr || (rawCommaParts.length === 2 && segVis >= 23) || segVis >= 28);

      if (shouldSplitCommas) {
        stmtSegments.push(...rawCommaParts);
        continue;
      }
    }
    stmtSegments.push(seg);
  }

  // 3. Expand chained equalities (`A = B = C = D`) & convert pure single-eq lines into StructuredLine
  const rows: StructuredLine[] = [];
  for (const stmt of stmtSegments) {
    const stmtArrows = findTopLevelArrowIndices(stmt);
    const stmtCommas = splitTopLevelCommas(stmt).filter((p) => trimMathEdge(p).length > 0);
    if (stmtArrows.length > 0 && stmtArrows[0].index > 0) {
      rows.push({ kind: "other", text: `$${stmt}$` });
      continue;
    }
    if (stmtCommas.length >= 2) {
      rows.push({ kind: "other", text: `$${stmt}$` });
      continue;
    }

    const eqs = findTopLevelEqIndices(stmt);
    if (eqs.length === 0) {
      rows.push({ kind: "other", text: `$${stmt}$` });
      continue;
    }

    if (eqs.length === 1) {
      const lhs = trimMathEdge(stmt.slice(0, eqs[0].index));
      const rhs = trimMathEdge(stmt.slice(eqs[0].index + eqs[0].length));
      if (lhs && rhs) {
        rows.push({ kind: "eq", lhs, op: eqs[0].op, rhs, fromChain: false, rawMath: stmt });
      } else {
        rows.push({ kind: "other", text: `$${stmt}$` });
      }
      continue;
    }

    // eqs.length >= 2 (chained equality like `A = B = C` or `Area(...) = ... = ... = 225 cm²`)
    const stmtVis = estimateMathVisualLen(stmt);
    const hasComplex = /\\(?:d|t)?frac|\\sqrt/.test(stmt);
    const trailingZeroEq =
      eqs.length === 2 && trimMathEdge(stmt.slice(eqs[1].index + eqs[1].length)) === "0";
    const shouldExpandChain =
      allowChainSplit &&
      !trailingZeroEq &&
      ((eqs.length >= 3 && stmtVis >= 21) ||
        (eqs.length === 2 && (stmtVis >= 27 || (hasComplex && stmtVis >= 20))));

    const firstLhs = trimMathEdge(stmt.slice(0, eqs[0].index));
    if (!shouldExpandChain || !firstLhs) {
      if (firstLhs) {
        const restAfterFirst = trimMathEdge(stmt.slice(eqs[0].index + eqs[0].length));
        rows.push({
          kind: "eq",
          lhs: firstLhs,
          op: eqs[0].op,
          rhs: restAfterFirst,
          fromChain: false,
          rawMath: stmt,
        });
      } else {
        rows.push({ kind: "other", text: `$${stmt}$` });
      }
      continue;
    }

    // Expand chain into aligned rows: first row has LHS, subsequent rows have empty LHS
    for (let k = 0; k < eqs.length; k += 1) {
      const rhsStart = eqs[k].index + eqs[k].length;
      const rhsEnd = k + 1 < eqs.length ? eqs[k + 1].index : stmt.length;
      const rhs = trimMathEdge(stmt.slice(rhsStart, rhsEnd));
      if (k === 0) {
        rows.push({
          kind: "eq",
          lhs: firstLhs,
          op: eqs[0].op,
          rhs,
          fromChain: true,
          rawMath: `${firstLhs} ${eqs[0].op} ${rhs}`,
        });
      } else {
        rows.push({
          kind: "eq",
          lhs: "",
          op: eqs[k].op,
          rhs,
          fromChain: true,
          rawMath: `${eqs[k].op} ${rhs}`,
        });
      }
    }
  }
  return rows;
}

function splitMixedOrMultiDollarLine(line: string): string[] {
  // Check pattern: `<prose> \Longrightarrow <math>` (e.g. `作輔助線 $EC \Longrightarrow ...$`)
  if (!isPureSingleMathBlock(line)) {
    const arrowBreak = line.match(/^([\s\S]+?)\s*\\(Longrightarrow|implies)\s*([\s\S]+)$/);
    if (arrowBreak && /(?<!\\)\$/.test(arrowBreak[1])) {
      let part1 = arrowBreak[1].trim();
      const unescapedBefore = (part1.match(/(?<!\\)\$/g) || []).length;
      if (unescapedBefore % 2 === 1) {
        part1 = part1.endsWith("$") ? part1.slice(0, -1).trim() : `${part1}$`;
      }
      const part2Body = arrowBreak[3].replace(/^\$/, "").trim();
      const unescapedAfter = (part2Body.match(/(?<!\\)\$/g) || []).length;
      const part2 =
        unescapedAfter % 2 === 1
          ? `$\\${arrowBreak[2]} ${part2Body}`
          : `$\\${arrowBreak[2]} ${part2Body}$`;
      return [part1, part2].filter(Boolean);
    }
    // Check multiple `$...$` blocks separated solely by outside-math punctuation (`；`, `，`, `;`, `,`)
    if (/^\s*\$[^$]+\$(?:\s*[；;，,]\s*\$[^$]+\$)+\s*$/.test(line)) {
      const spans = line.match(/\$[^$]+\$/g) || [];
      if (
        spans.length >= 2 &&
        spans.filter((p) => findTopLevelEqIndices(p.slice(1, -1)).length >= 1).length >= 2
      ) {
        return spans;
      }
    }
  }
  return [line];
}

function flushAlignedRun(run: Array<Extract<StructuredLine, { kind: "eq" }>>, alignEquals: boolean): string[] {
  if (run.length === 0) return [];
  if (!alignEquals || run.length === 1) {
    return run.map((r) => `$${r.rawMath}$`);
  }

  // Greedily group sub-runs that fit safely within the 284px right-panel formula card (~35 visual chars)
  const out: string[] = [];
  let idx = 0;
  while (idx < run.length) {
    let end = idx + 1;
    while (end <= run.length) {
      const slice = run.slice(idx, end);
      const maxLhs = Math.max(...slice.map((r) => estimateMathVisualLen(r.lhs)));
      const maxRhs = Math.max(...slice.map((r) => estimateMathVisualLen(r.rhs)));
      // Greedily group sub-runs that fit safely within the 280px inner right-panel formula card (~26 visual chars at 1.08em KaTeX)
      const isPureChain = slice.slice(1).every((r) => r.fromChain && !r.lhs);
      if (slice.length >= 2 && !isPureChain && maxLhs + maxRhs > 26) {
        break;
      }
      end += 1;
    }
    const validEnd = Math.max(idx + 1, end - 1);
    const group = run.slice(idx, validEnd);
    if (group.length >= 2) {
      const body = group.map((r) => `${r.lhs} &${r.op} ${r.rhs}`).join(" \\\\ ");
      out.push(`$\\begin{aligned} ${body} \\end{aligned}$`);
    } else {
      out.push(`$${group[0].rawMath}$`);
    }
    idx = validEnd;
  }
  return out;
}

/**
 * Format a Cinema formula string into clean display lines for the right spotlight card:
 * strips `( SSS )` inner spaces, breaks chained derivations/equations cleanly onto
 * separate rows, and optionally aligns `=` / `\approx` via KaTeX `\begin{aligned}`.
 */
export function formatCinemaFormulaLines(
  raw: string,
  options?: FormatCinemaFormulaOptions,
): string[] {
  const cleaned = normalizeFormulaParens(raw).trim();
  if (!cleaned) return [];
  const alignEquals = Boolean(options?.alignEquals);

  const initialLines = cleaned
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .flatMap(splitMixedOrMultiDollarLine);

  const structured: StructuredLine[] = [];
  for (const line of initialLines) {
    if (isPureSingleMathBlock(line)) {
      const inner = line.slice(1, -1).trim();
      structured.push(...expandMathInnerToRows(inner, alignEquals));
    } else {
      structured.push({ kind: "other", text: line });
    }
  }

  const out: string[] = [];
  let eqRun: Array<Extract<StructuredLine, { kind: "eq" }>> = [];
  for (const item of structured) {
    if (item.kind === "eq") {
      eqRun.push(item);
    } else {
      if (eqRun.length > 0) {
        out.push(...flushAlignedRun(eqRun, alignEquals));
        eqRun = [];
      }
      out.push(item.text);
    }
  }
  if (eqRun.length > 0) {
    out.push(...flushAlignedRun(eqRun, alignEquals));
  }
  return out.length > 0 ? out : [cleaned];
}


