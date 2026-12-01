import katex from "katex";

function mathSpans(text: string) {
  const spans: Array<{ start: number; end: number; token: string }> = [];
  let i = 0;
  while (i < text.length) {
    if (text.startsWith("$$", i)) {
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
      let j = i + 1;
      while (j < text.length) {
        if (text[j] === "\\" && text[j + 1] === "$") {
          j += 2;
          continue;
        }
        if (text[j] === "$") {
          j += 1;
          break;
        }
        if (text[j] === "\n") break;
        j += 1;
      }
      if (text[j - 1] === "$" && j > i + 1) {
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
    .replace(/\$(\d)/g, "&#36;$1");
}

function normalizeParallel(tex: string) {
  return tex.replace(/\\parallel/g, "\\mathrel{/\\!/}");
}

function renderTex(tex: string, display: boolean) {
  return katex
    .renderToString(normalizeParallel(tex.trim()), { ...katexOptions, displayMode: display })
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

/** Turn a marking line into prose plus inline math so English can wrap. */
export function markingLatexToProse(tex: string) {
  const source = tex.trim();
  if (!source) return "";
  const pieces: Array<{ kind: "text" | "math"; body: string }> = [];
  let math = "";
  const flush = () => {
    const body = math.replace(/\s+/g, " ").trim();
    math = "";
    if (body) pieces.push({ kind: "math", body });
  };
  let index = 0;
  while (index < source.length) {
    if (source.startsWith("\\text{", index)) {
      flush();
      const end = consumeBrace(source, index + 5);
      pieces.push({ kind: "text", body: source.slice(index + 6, Math.max(end - 1, index + 6)) });
      index = end;
      continue;
    }
    math += source[index];
    index += 1;
  }
  flush();
  return pieces
    .map((piece) => (piece.kind === "text" ? piece.body : `$${piece.body}$`))
    .join(" ")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

/** A worked line: English wraps, and the remaining formula stays inline. */
export function renderStepProseHtml(tex: string) {
  return renderRichMathHtml(markingLatexToProse(tex));
}

/** A whole calculation line is already TeX, with or without delimiters. */
export function renderTexFieldHtml(tex: string) {
  const trimmed = tex.trim();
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
