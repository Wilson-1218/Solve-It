/**
 * Marking lines use one spelling: English stays outside `$`, formulas stay
 * inside a matched pair. A pure formula keeps no added `$`.
 * `\parallel` in these fields becomes `//`.
 */

const TEXT_COMMANDS = ["text", "mbox", "textrm", "textit", "textbf"];
const SPACER = /^(?:\\quad|\\qquad|\\,|\\;|\\:|\\!|\\ |~|\s)+/;
const SPACER_END = /(?:\\quad|\\qquad|\\,|\\;|\\:|\\!|\\ |~|\s)+$/;
const GLUED_PREFIX = /([A-Za-z0-9])(and|or|so|then|thus|therefore|let)(?=\\)/gi;
const GLUED_WORD = /\b(Let|Then|Thus|Therefore|Hence|Since|and|or|so|rejected)(?=\\)/gi;

export function replaceParallel(value) {
  return String(value).replace(/\s*\\parallel\s*/g, " // ");
}

/** `xand\angle` becomes `x and \angle`, and `Let\angle` keeps a space before the command. */
export function unglueWords(value) {
  return String(value).replace(GLUED_PREFIX, "$1 $2 ").replace(GLUED_WORD, "$1 ");
}

function readBraced(src, openBrace) {
  let depth = 1;
  let k = openBrace + 1;
  let inner = "";
  while (k < src.length && depth) {
    if (src[k] === "\\") {
      inner += src[k];
      if (k + 1 < src.length) inner += src[k + 1];
      k += 2;
      continue;
    }
    if (src[k] === "{") {
      depth += 1;
      inner += "{";
    } else if (src[k] === "}") {
      depth -= 1;
      if (depth) inner += "}";
    } else inner += src[k];
    k += 1;
  }
  if (depth) throw new Error(`未閉合的括號：${src}`);
  return { inner, next: k };
}

/** Split a math run into text and math. Nested `\text` stays in the formula. */
export function splitMathMode(src) {
  const parts = [];
  let math = "";
  let depth = 0;
  const pushMath = () => {
    if (math) parts.push({ type: "math", value: math });
    math = "";
  };
  for (let i = 0; i < src.length; i += 1) {
    if (src[i] === "\\" && (src[i + 1] === "{" || src[i + 1] === "}")) {
      math += src[i] + src[i + 1];
      i += 1;
      continue;
    }
    if (src[i] === "\\") {
      let j = i + 1;
      while (j < src.length && /[a-zA-Z]/.test(src[j])) j += 1;
      const cmd = src.slice(i + 1, j);
      if (depth === 0 && TEXT_COMMANDS.includes(cmd) && src[j] === "{") {
        pushMath();
        const { inner, next } = readBraced(src, j);
        parts.push({ type: "text", value: unescapeText(inner) });
        i = next - 1;
        continue;
      }
    }
    if (src[i] === "{") depth += 1;
    else if (src[i] === "}") depth = Math.max(0, depth - 1);
    math += src[i];
  }
  pushMath();
  return parts;
}

function unescapeText(inner) {
  return inner.replace(/\\%/g, "%").replace(/\\ /g, " ").replace(/~/g, " ");
}

function explodeCurrency(text) {
  const parts = [];
  const re = /\\\$(\d[\d,]*(?:\.\d+)?)?/g;
  let last = 0;
  for (const match of text.matchAll(re)) {
    if (match.index > last) parts.push({ type: "text", value: text.slice(last, match.index) });
    parts.push({ type: "math", value: `\\$${match[1] || ""}` });
    last = match.index + match[0].length;
  }
  if (!parts.length) return [{ type: "text", value: text }];
  if (last < text.length) parts.push({ type: "text", value: text.slice(last) });
  return parts;
}

function trimSpacers(value, { left, right }) {
  let next = value;
  let trimmedLeft = false;
  let trimmedRight = false;
  if (left) {
    const stripped = next.replace(SPACER, "");
    trimmedLeft = stripped !== next;
    next = stripped;
  }
  if (right) {
    const stripped = next.replace(SPACER_END, "");
    trimmedRight = stripped !== next;
    next = stripped;
  }
  return { value: next, trimmedLeft, trimmedRight };
}

function peelEdges(value, { end, start, finalPeriod }) {
  let prefix = "";
  let suffix = "";
  if (start && value.startsWith(")")) {
    prefix = ")";
    value = value.slice(1).replace(SPACER, "");
  }
  if (end && value.endsWith("(")) {
    suffix = "(";
    value = value.slice(0, -1).replace(SPACER_END, "");
  }
  if ((end || finalPeriod) && /[.,;:!?]$/.test(value) && (end || value.endsWith("."))) {
    suffix = value.slice(-1) + suffix;
    value = value.slice(0, -1).replace(SPACER_END, "");
  }
  if (end || finalPeriod) {
    const opens = (value.match(/\(/g) || []).length;
    const closes = (value.match(/\)/g) || []).length;
    if (closes > opens && value.endsWith(")")) {
      suffix = `)${suffix}`;
      value = value.slice(0, -1).replace(SPACER_END, "");
    }
  }
  return { value, prefix, suffix };
}

function isPunctuationOnly(value) {
  return /^[\s()[\].,;:!?]*$/.test(value);
}

function prepareParts(parts) {
  const prepared = parts.map((part) => ({ ...part }));
  const hasText = prepared.some((part) => part.type === "text");
  if (!hasText) return prepared;
  const lastMath = prepared.findLastIndex((part) => part.type === "math");
  for (let i = 0; i < prepared.length; i += 1) {
    if (prepared[i].type !== "math") continue;
    const prevText = prepared.slice(0, i).some((part) => part.type === "text");
    const nextText = prepared.slice(i + 1).some((part) => part.type === "text");
    const trimmed = trimSpacers(prepared[i].value, { left: prevText, right: nextText || i === lastMath });
    const peeled = peelEdges(trimmed.value, {
      end: nextText,
      start: prevText,
      finalPeriod: i === lastMath && hasText,
    });
    prepared[i] = {
      ...prepared[i],
      value: peeled.value,
      trimmedLeft: trimmed.trimmedLeft,
      trimmedRight: trimmed.trimmedRight,
      prefix: peeled.prefix,
      suffix: peeled.suffix,
    };
  }
  const flat = [];
  for (const part of prepared) {
    if (part.type === "text") {
      flat.push(...explodeCurrency(part.value));
      continue;
    }
    if (part.prefix) flat.push({ type: "text", value: part.prefix, fromPunct: true });
    if (part.value && !isPunctuationOnly(part.value)) {
      flat.push({ type: "math", value: part.value, trimmedLeft: part.trimmedLeft, trimmedRight: part.trimmedRight });
    } else if (part.value && isPunctuationOnly(part.value)) {
      flat.push({ type: "text", value: part.value, fromPunct: true });
    }
    if (part.suffix) flat.push({ type: "text", value: part.suffix, fromPunct: true });
  }
  return flat;
}

function needsSpaceBefore(text) {
  if (!text || /^\s/.test(text) || /^[.,;:!?]/.test(text)) return false;
  return /^(?:Let|Then|Thus|Therefore|Hence|Since|Note|The|This|and|or|so|if|is|are|rejected)\b/i.test(text.trimStart());
}

function joinParts(parts) {
  let out = "";
  for (let i = 0; i < parts.length; i += 1) {
    const part = parts[i];
    if (part.type === "text") {
      let text = part.value;
      if (out && !/\s$/.test(out) && !/[(\[]$/.test(out) && needsSpaceBefore(text)) text = ` ${text}`;
      if (out.endsWith("$") && /^[A-Za-z(]/.test(text) && !/^\s/.test(text)) text = ` ${text}`;
      out += text;
      continue;
    }
    if (out && !/\s$/.test(out) && !/[(\[{]$/.test(out)) {
      if (/[A-Za-z0-9)]$/.test(out) || part.trimmedLeft) out += " ";
    }
    out += `$${part.value}$`;
    const next = parts[i + 1];
    if (next?.type === "text" && part.trimmedRight && next.value && !/^\s/.test(next.value) && !/^[.,;:!?]/.test(next.value)) {
      next.value = ` ${next.value}`;
    }
  }
  return out.replace(/[ \t]{2,}/g, " ").replace(/\s+([.,;:!?])/g, "$1").trim();
}

function hasUnescapedDollar(src) {
  for (let i = 0; i < src.length; i += 1) {
    if (src[i] === "\\" && src[i + 1]) {
      i += 1;
      continue;
    }
    if (src[i] === "$") return true;
  }
  return false;
}

function splitDollars(src) {
  const parts = [];
  let buf = "";
  let mode = "text";
  for (let i = 0; i < src.length; i += 1) {
    if (src[i] === "\\" && src[i + 1]) {
      buf += src[i] + src[i + 1];
      i += 1;
      continue;
    }
    if (src[i] === "$") {
      parts.push({ type: mode, value: buf });
      buf = "";
      mode = mode === "text" ? "math" : "text";
      continue;
    }
    buf += src[i];
  }
  parts.push({ type: mode, value: buf });
  if (mode === "math") {
    const error = new Error(`未配對的 $：${src}`);
    error.code = "unpaired";
    throw error;
  }
  return parts.filter((part, index) => part.value || (part.type === "text" && index !== 0 && index !== parts.length - 1));
}

function hasTextCommand(src) {
  return /\\(?:text|mbox|textrm|textit|textbf)\{/.test(src);
}

/** Put English outside `$` and formulas inside matched `$`. */
export function normalizeMarkingTex(raw) {
  const replaced = unglueWords(replaceParallel(raw));
  if (!hasTextCommand(replaced) && !hasUnescapedDollar(replaced)) return replaced;
  if (!hasTextCommand(replaced) && hasUnescapedDollar(replaced)) {
    const dollars = splitDollars(replaced);
    if (dollars.every((part) => part.type === "text" || !hasTextCommand(part.value))) return replaced;
  }

  let pieces;
  if (hasUnescapedDollar(replaced)) {
    pieces = [];
    for (const part of splitDollars(replaced)) {
      if (part.type === "text") pieces.push(...explodeCurrency(part.value));
      else pieces.push(...splitMathMode(part.value));
    }
  } else {
    pieces = splitMathMode(replaced);
  }

  const flat = prepareParts(pieces);
  if (!flat.some((part) => part.type === "text")) {
    if (!hasTextCommand(replaced)) return replaced;
    const body = replaced.trim();
    if (body.startsWith("$") && body.endsWith("$") && !hasUnescapedDollar(body.slice(1, -1))) return body;
    return `$${body}$`;
  }
  return joinParts(flat);
}
