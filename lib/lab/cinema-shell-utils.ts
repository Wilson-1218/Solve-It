import type { BankQuestion } from "../bank/types.ts";
import type { LabPrototype } from "./types.ts";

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
