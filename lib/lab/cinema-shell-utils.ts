export type LockNoticeKey = "checkpoint_first" | "setup_complete" | "pick_option";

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
