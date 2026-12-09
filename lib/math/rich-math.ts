import katex from "katex";
import { normalizeMarkingTex, unglueWords } from "./marking-tex.mjs";

function escapedAt(text: string, index: number) {
  let slashes = 0;
  for (let k = index - 1; k >= 0 && text[k] === "\\"; k -= 1) slashes += 1;
  return slashes % 2 === 1;
}

function mathSpans(text: string) {
  const spans: Array<{ start: number; end: number; token: string }> = [];
  let i = 0;
  while (i < text.length) {
    if (text.startsWith("$$", i) && !escapedAt(text, i)) {
      const end = text.indexOf("$$", i + 2);
      if (end < 0) break;
      spans.push({ start: i, end: end + 2, token: text.slice(i, end + 2) });
      i = end + 2;
      continue;
    }
    if (text.startsWith("\\(", i) || text.startsWith("\\[", i)) {
      const close = text.startsWith("\\(", i) ? "\\)" : "\\]";
      const end = text.indexOf(close, i + 2);
      if (end < 0) break;
      spans.push({ start: i, end: end + close.length, token: text.slice(i, end + close.length) });
      i = end + close.length;
      continue;
    }
    if (text[i] === "$") {
      if (escapedAt(text, i)) {
        i += 1;
        continue;
      }
      let j = i + 1;
      while (j < text.length) {
        if (text[j] === "\\" && text[j + 1] === "$") {
          j += 2;
          continue;
        }
        if (text[j] === "$" && !escapedAt(text, j)) {
          j += 1;
          break;
        }
        if (text[j] === "\n") break;
        j += 1;
      }
      if (text[j - 1] === "$" && !escapedAt(text, j - 1) && j > i + 1) {
        spans.push({ start: i, end: j, token: text.slice(i, j) });
        i = j;
        continue;
      }
    }
    i += 1;
  }
  return spans;
}

const katexOptions = {
  throwOnError: false,
  strict: "ignore" as const,
  trust: false,
  output: "html" as const,
};

function escapeText(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\\\$/g, "&#36;")
    .replace(/\$(\d)/g, "&#36;$1")
    .replace(/△/g, '<span class="math-tri">△</span>');
}

function normalizeParallel(tex: string) {
  return tex
    .replace(/\\parallel/g, "\\mathrel{/\\!/}")
    .replace(/\\triangle(?![a-zA-Z])/g, "\\mathord{\\bigtriangleup}");
}

function renderTex(tex: string, display: boolean) {
  const source = tex.replace(/\s*\/\/\s*/g, " \\parallel ");
  return katex
    .renderToString(normalizeParallel(source.trim()), { ...katexOptions, displayMode: display })
    .replaceAll("$", "&#36;");
}

/** HTML for mixed prose. `$...$`, `$$...$$`, `\(...\)`, and `\[...\]` go through KaTeX. */
export function renderRichMathHtml(text: string) {
  if (!text) return "";
  const parts: string[] = [];
  let last = 0;
  for (const span of mathSpans(text)) {
    parts.push(escapeText(text.slice(last, span.start)));
    const token = span.token;
    if (token.startsWith("$$")) parts.push(renderTex(token.slice(2, -2), true));
    else if (token.startsWith("\\[")) parts.push(renderTex(token.slice(2, -2), true));
    else if (token.startsWith("\\(")) parts.push(renderTex(token.slice(2, -2), false));
    else parts.push(renderTex(token.slice(1, -1), false));
    last = span.end;
  }
  parts.push(escapeText(text.slice(last)));
  return parts.join("");
}

function normalizeCinemaParens(text: string): string {
  return String(text || "")
    .replace(/(?<![\\a-zA-Z])\(\s+/g, "(")
    .replace(/\s+(?<!\\)\)/g, ")")
    .replace(/（\s+/g, "（")
    .replace(/\s+）/g, "）")
    .replace(
      /\((?:\\[,;!~]|\s)*(\\(?:text|mathrm)\{)\s*([^}]+?)\s*\}(?:\\[,;!~]|\s)*\)/g,
      "($1$2})",
    );
}

const CINEMA_ATOMIC_TOKEN_RE =
  /(\((?:SSS|SAS|ASA|AAS|RHS|AAA)\)|（[\u3400-\u9fffA-Za-z0-9]{1,14}）|[\u3400-\u9fff]{2,14}|\d+(?:\.\d+)?\s*cm²)/g;

function escapeCinemaPlainText(text: string, protectChineseTerms: boolean): string {
  if (!protectChineseTerms) return escapeText(text);
  return text
    .split(CINEMA_ATOMIC_TOKEN_RE)
    .map((part, idx) => {
      if (!part) return "";
      if (idx % 2 === 1) {
        const cleaned = part.replace(/\s+cm²$/, " cm²");
        return `<span class="whitespace-nowrap">${escapeText(cleaned)}</span>`;
      }
      return escapeText(part);
    })
    .join("");
}

/**
 * Direct Cinema formula/prose HTML renderer.
 * Unlike `renderStepProseHtml`, this never pulls `\text{...}` out of KaTeX or
 * adds spaces inside parentheses like `( SSS )`. When `protectChineseTerms` is
 * true, CJK geometric phrases and congruence/similarity reasons stay unbreakable.
 */
export function renderCinemaRichMathHtml(
  text: string,
  options?: { protectChineseTerms?: boolean },
): string {
  const cleaned = normalizeCinemaParens(text);
  if (!cleaned) return "";
  const protect = Boolean(options?.protectChineseTerms);
  const parts: string[] = [];
  let last = 0;
  for (const span of mathSpans(cleaned)) {
    parts.push(escapeCinemaPlainText(cleaned.slice(last, span.start), protect));
    const token = span.token;
    if (token.startsWith("$$")) parts.push(renderTex(token.slice(2, -2), true));
    else if (token.startsWith("\\[")) parts.push(renderTex(token.slice(2, -2), true));
    else if (token.startsWith("\\(")) parts.push(renderTex(token.slice(2, -2), false));
    else parts.push(renderTex(token.slice(1, -1), false));
    last = span.end;
  }
  parts.push(escapeCinemaPlainText(cleaned.slice(last), protect));
  return parts.join("");
}

const PROSE_BREAKS = ["Therefore, ", "Thus, ", ". Then ", ", so ", " and ", "Let "];

export type MarkingPiece = { type: "text" | "math"; body: string };

function cleanSpacing(body: string) {
  return body
    .replace(/\\(?=\s)/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\\+$/g, "")
    .trim();
}

function pushChunk(chunk: string, out: MarkingPiece[]) {
  const bits = chunk.split(/\\\$/);
  bits.forEach((bit, index) => {
    if (index > 0) out.push({ type: "text", body: "$" });
    const body = bit.trim();
    if (!body) return;
    if (/\\|\^|_|=/.test(body)) out.push({ type: "math", body });
    else out.push({ type: "text", body });
  });
}

function splitProse(body: string, out: MarkingPiece[]) {
  let rest = body;
  while (rest) {
    let at = -1;
    let phrase = "";
    for (const candidate of PROSE_BREAKS) {
      let from = 0;
      while (from < rest.length) {
        const found = rest.indexOf(candidate, from);
        if (found < 0) break;
        if (found > 0 && rest[found - 1] === "\\") {
          from = found + 1;
          continue;
        }
        if (at < 0 || found < at) {
          at = found;
          phrase = candidate;
        }
        break;
      }
    }
    if (at < 0) {
      pushChunk(rest, out);
      return;
    }
    if (at > 0) pushChunk(rest.slice(0, at), out);
    out.push({ type: "text", body: phrase });
    rest = rest.slice(at + phrase.length);
  }
}

/**
 * A marking line with no `$` delimiters. Top-level `\text{}` and the prose
 * words Let / . Then / and / , so / Thus, / Therefore, become text. The
 * formula between them is math. Nested `\text` stays inside the formula.
 */
export function segmentMarkingLine(tex: string): MarkingPiece[] {
  const source = tex.trim();
  if (!source) return [];
  const rough: Array<{ type: "text" | "raw"; body: string }> = [];
  let math = "";
  let depth = 0;
  const flush = () => {
    if (math) rough.push({ type: "raw", body: math });
    math = "";
  };
  let index = 0;
  while (index < source.length) {
    const char = source[index];
    const escaped = index > 0 && source[index - 1] === "\\";
    if (depth === 0 && source.startsWith("\\text{", index)) {
      flush();
      const end = consumeBrace(source, index + 5);
      rough.push({ type: "text", body: source.slice(index + 6, Math.max(end - 1, index + 6)) });
      index = end;
      continue;
    }
    if (char === "{" && !escaped) depth += 1;
    else if (char === "}" && !escaped) depth = Math.max(0, depth - 1);
    math += char;
    index += 1;
  }
  flush();
  const pieces: MarkingPiece[] = [];
  for (const part of rough) {
    if (part.type === "text") {
      if (part.body) pieces.push({ type: "text", body: part.body });
      continue;
    }
    splitProse(cleanSpacing(part.body), pieces);
  }
  return pieces;
}

function joinPieces(pieces: MarkingPiece[], mathOf: (body: string) => string) {
  let out = "";
  for (const piece of pieces) {
    const body = piece.type === "text" ? piece.body : mathOf(piece.body);
    if (!body) continue;
    if (out && !/\s$/.test(out) && !/^\s/.test(body)) out += " ";
    out += body;
  }
  return out.replace(/[ \t]{2,}/g, " ").trim();
}

const MIXED_STEP = /\b(?:Let|Then|Thus|Therefore|and|or|so)\b|\(rejected\)|\\(?:text|mbox|textrm|textit|textbf)\{/;

/** A step mixes English with a formula, so it has to flow instead of one display block. */
export function isMixedStep(value: string) {
  return MIXED_STEP.test(value);
}

/** Turn a marking line into prose plus inline math so English can wrap. */
export function markingLatexToProse(tex: string) {
  return normalizeMarkingTex(tex);
}

/**
 * A worked line. `$...$` and top-level `\text{}` are the delimiters.
 * `x and \angle` keeps the English word outside the formula. Nested `\text`
 * stays inside the formula. The HTML never keeps a raw `$` or a raw command.
 */
export function renderStepProseHtml(tex: string) {
  const trimmed = unglueWords(tex.trim());
  if (!trimmed) return "";
  const mixed = isMixedStep(trimmed) || /(?<!\\)\$/.test(trimmed);
  if (!mixed) return renderTex(trimmed.replace(/\s*\/\/\s*/g, " \\parallel "), false);
  let normalized = trimmed;
  try {
    normalized = normalizeMarkingTex(trimmed);
  } catch {
    normalized = trimmed.replace(/(?<!\\)\$/g, "");
  }
  return renderRichMathHtml(wrapBareTex(normalized)).replaceAll("$", "&#36;");
}

/** One visual line per newline, or each entry when the field is already a list. */
export function stepLines(value: string | string[] | null | undefined) {
  if (value == null || value === "") return [];
  const list = Array.isArray(value) ? value : String(value).split("\n");
  return list.map((line) => line.trim()).filter(Boolean);
}

/** A whole calculation line is already TeX, with or without delimiters. */
export function renderTexFieldHtml(tex: string) {
  const trimmed = unglueWords(tex.trim());
  if (isMixedStep(trimmed) || /(?<!\\)\$/.test(trimmed)) return renderStepProseHtml(trimmed);
  const body =
    trimmed.startsWith("$$") && trimmed.endsWith("$$")
      ? trimmed.slice(2, -2)
      : (trimmed.startsWith("$") && trimmed.endsWith("$")) || (trimmed.startsWith("\\(") && trimmed.endsWith("\\)"))
        ? trimmed.slice(1, -1).replace(/^\\?\(/, "").replace(/\\?\)$/, "")
        : trimmed;
  return renderTex(body, true);
}

function consumeBrace(text: string, index: number) {
  if (text[index] !== "{") return index;
  let depth = 0;
  for (let i = index; i < text.length; i += 1) {
    if (text[i] === "{") depth += 1;
    else if (text[i] === "}") {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return index;
}

const ATOM_CHAR = /[A-Za-z0-9.αβγθπμωφΦ]/;

function consumeAtom(text: string, index: number) {
  let i = index;
  if (text[i] === "\\") {
    i += 1;
    if (!/[a-zA-Z]/.test(text[i] || "")) return index;
    while (/[a-zA-Z]/.test(text[i] || "")) i += 1;
    while (text[i] === "{") {
      const next = consumeBrace(text, i);
      if (next === i) break;
      i = next;
    }
  } else if (text[i] === "(") {
    let depth = 0;
    for (let j = i; j < text.length; j += 1) {
      if (text[j] === "(") depth += 1;
      else if (text[j] === ")") {
        depth -= 1;
        if (depth === 0) {
          i = j + 1;
          break;
        }
      } else if (/[一-龥]/.test(text[j] || "")) return index;
    }
    if (i === index) return index;
  } else if (ATOM_CHAR.test(text[i] || "")) {
    while (ATOM_CHAR.test(text[i] || "")) i += 1;
  } else return index;

  while (text[i] === "^" || text[i] === "_") {
    const mark = text[i];
    i += 1;
    if (text[i] === "{") {
      const next = consumeBrace(text, i);
      if (next === i) return index;
      i = next;
    } else {
      if (text[i] === "-" || text[i] === "+") i += 1;
      const start = i;
      while (/[A-Za-z0-9]/.test(text[i] || "")) i += 1;
      if (i === start) return index;
    }
    if (mark !== "^" && mark !== "_") break;
  }
  return i;
}

function isMathAtom(text: string, start: number, end: number) {
  return /\\|\^|_/.test(text.slice(start, end));
}

function extendMath(text: string, start: number) {
  let end = consumeAtom(text, start);
  if (end === start || !isMathAtom(text, start, end)) return start;
  while (end < text.length) {
    let j = end;
    while (text[j] === " ") j += 1;
    let op = 0;
    if (text.startsWith("\\cdot", j)) op = 5;
    else if (text.startsWith("\\times", j)) op = 6;
    else if (text.startsWith("\\approx", j)) op = 7;
    else if ("+-=/*·×".includes(text[j] || "")) op = 1;
    if (!op) {
      const next = consumeAtom(text, j);
      if (j === end || next === j || !isMathAtom(text, j, next)) break;
      end = next;
      continue;
    }
    j += op;
    while (text[j] === " ") j += 1;
    const next = consumeAtom(text, j);
    if (next === j) break;
    end = next;
  }
  return end;
}

function wrapPlain(text: string) {
  let out = "";
  let i = 0;
  while (i < text.length) {
    const rest = text.slice(i);
    const command = rest.search(/\\[a-zA-Z]/);
    const power = rest.search(/[A-Za-z0-9.αβγθπμωφΦ]+\^|[A-Za-z0-9.αβγθπμωφΦ]+_/);
    const paren = rest.search(/\([^()\n]*[\^\\][^()\n]*\)/);
    const trailed = rest.search(/\)\^/);
    const candidates = [command, power, paren, trailed].filter((index) => index >= 0);
    if (!candidates.length) {
      out += rest;
      break;
    }
    const at = i + Math.min(...candidates);
    if (text[at] !== "\\" && text[at] !== "(" && text[at] !== ")" && !ATOM_CHAR.test(text[at] || "")) {
      out += text[i];
      i += 1;
      continue;
    }
    let start = at;
    if (text[start] === ")") {
      let depth = 0;
      for (let cursor = start; cursor >= i; cursor -= 1) {
        if (text[cursor] === ")") depth += 1;
        else if (text[cursor] === "(") {
          depth -= 1;
          if (depth === 0) {
            start = cursor;
            break;
          }
        }
      }
    } else if (text[start] !== "\\" && text[start] !== "(") {
      while (start > i && ATOM_CHAR.test(text[start - 1] || "")) start -= 1;
    }
    out += text.slice(i, start);
    const end = extendMath(text, start);
    if (end <= start) {
      out += text[start];
      i = start + 1;
      continue;
    }
    const token = text.slice(start, end).replace(/·/g, "\\cdot ");
    out += `$${token}$`;
    i = end;
  }
  return out;
}

/** Wrap bare TeX such as `4^{2n}`, `2^3`, and `\dfrac` in `$...$`, leaving existing math alone. */
export function wrapBareTex(input: string) {
  const parts: string[] = [];
  let last = 0;
  for (const span of mathSpans(input)) {
    parts.push(wrapPlain(input.slice(last, span.start)));
    parts.push(span.token);
    last = span.end;
  }
  parts.push(wrapPlain(input.slice(last)));
  return parts.join("");
}
