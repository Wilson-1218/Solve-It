import type { Localized, RichBlock, RichRun } from "./types";

export function L(zhHK: string, en: string): Localized {
  return { "zh-HK": zhHK, en };
}

export function text(zhHK: string, en: string): RichRun {
  return { kind: "text", text: L(zhHK, en) };
}

export function math(tex: string): RichRun {
  return { kind: "math", tex };
}

export function p(...runs: RichRun[]): RichBlock {
  return { kind: "p", runs };
}

export function ul(items: RichRun[][]): RichBlock {
  return { kind: "ul", items };
}

export function display(tex: string): RichBlock {
  return { kind: "math", tex };
}
