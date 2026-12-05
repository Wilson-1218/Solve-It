import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { renderRichMathHtml, renderStepProseHtml, renderTexFieldHtml, stepLines } from "../lib/math/rich-math.ts";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
const forbidden = /\$|\\dfrac|\\angle|\\sin|\\parallel|\^\{|\^3/;

function prose(htmls, label, value) {
  if (typeof value === "string" && value) htmls.push([label, renderRichMathHtml(value)]);
  else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (typeof item === "string" && item) htmls.push([`${label}.${key}`, renderRichMathHtml(item)]);
    }
  }
}

function renderedFields(question) {
  const htmls = [];
  prose(htmls, "stem", question.stem);
  prose(htmls, "stemZh", question.stemZh);
  prose(htmls, "stemI18n", question.stemI18n);
  const parts = [];
  const walkParts = (list) => {
    for (const part of list || []) {
      parts.push(part);
      walkParts(part.parts);
    }
  };
  walkParts(question.parts);
  prose(htmls, "answer", question.answer);
  prose(htmls, "answerZh", question.answerZh);
  for (const step of question.markingScheme?.steps || []) {
    if (step.latex) htmls.push(["marking", renderTexFieldHtml(step.latex)]);
  }
  for (const step of question.markingSchemeZh?.steps || []) {
    const src = step.textZh || step.latex || "";
    if (src) htmls.push(["markingZh", renderStepProseHtml(src)]);
  }
  for (const part of parts) {
    prose(htmls, "part", part.stem);
    prose(htmls, "partZh", part.stemZh);
    prose(htmls, "partI18n", part.stemI18n);
    prose(htmls, "partAnswer", part.answer);
    prose(htmls, "partAnswerZh", part.answerZh);
    for (const step of part.markingScheme?.steps || []) {
      if (step.latex) htmls.push(["partMarking", renderTexFieldHtml(step.latex)]);
    }
    for (const step of part.markingSchemeZh?.steps || []) {
      const src = step.textZh || step.latex || "";
      if (src) htmls.push(["partMarkingZh", renderStepProseHtml(src)]);
    }
  }
  for (const choice of question.choices || []) prose(htmls, `choice.${choice.label}`, choice.text);
  for (const choice of question.choicesZh || []) prose(htmls, `choiceZh.${choice.label}`, choice.text);
  for (const row of question.table?.rows || []) {
    for (const cell of row) prose(htmls, "cell", cell);
  }
  for (const row of question.tableZh?.rows || []) {
    for (const cell of row) prose(htmls, "cellZh", cell);
  }
  return htmls;
}

function assertClean(questions, expected) {
  assert.equal(questions.length, expected);
  const hits = [];
  for (const question of questions) {
    for (const [label, html] of renderedFields(question)) {
      if (forbidden.test(html.replace(/&#36;/g, "").replace(/<svg[\s\S]*?<\/svg>/g, ""))) {
        hits.push(`${question.id} ${label}`);
      }
    }
  }
  assert.deepEqual(hits, []);
}

test("past papers render without raw TeX delimiters", () => {
  assertClean(bank, 961);
});

test("every marking line renders with no naked dollars or commands", () => {
  assert.equal(bank.length, 961);
  const leaked = /\$|\\angle|\\frac|\\sqrt|\\circ/;
  const hits = [];
  const visit = (id, steps) => {
    for (const step of steps || []) {
      const src = step?.textZh || step?.latex;
      if (!src) continue;
      const html = renderStepProseHtml(src).replace(/&#36;/g, "").replace(/<svg[\s\S]*?<\/svg>/g, "");
      if (leaked.test(html)) hits.push(`${id} ${String(src).slice(0, 80)}`);
    }
  };
  for (const question of bank) {
    visit(question.id, question.markingScheme?.steps);
    visit(question.id, question.markingSchemeZh?.steps);
    const walk = (parts) => {
      for (const part of parts || []) {
        visit(question.id, part.markingScheme?.steps);
        visit(question.id, part.markingSchemeZh?.steps);
        walk(part.parts);
      }
    };
    walk(question.parts);
  }
  assert.deepEqual(hits, []);
  const glued = [];
  const visitText = (id, value) => {
    if (typeof value !== "string" || !value) return;
    const html = renderStepProseHtml(value);
    const plain = html.replace(/<[^>]+>/g, "");
    if (html.includes("$") || /xand\\angle|xand∠/.test(plain)) glued.push(id);
  };
  const walkNode = (id, node) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      for (const item of node) walkNode(id, item);
      return;
    }
    for (const [key, value] of Object.entries(node)) {
      if (key === "stem" || key === "answer" || key === "latex" || key === "text") visitText(id, value);
      else if (value && typeof value === "object") walkNode(id, value);
    }
  };
  for (const question of bank) walkNode(question.id, question);
  assert.deepEqual(glued, []);
});

test("mixed marking words stay outside the formula", () => {
  const cases = [
    String.raw`Let $\angle ADE=x$. Then $\angle BAD=157^{\circ}-x$ and $\angle DAC=95^{\circ}-x$`,
    String.raw`x and \angle BAD`,
    String.raw`$\ell=\dfrac{11}{4}$ or $\ell=-\dfrac{54}{5}$ (rejected)`,
    String.raw`Thus $\triangle AEB$ is right-angled, so $AC\perp BD$.`,
    String.raw`Let $\$x$ be the cost of the fan.`,
    String.raw`Let $\$x$ be the price of a pear and $\$y$ be the price of an orange.`,
    String.raw`The wage is \$480 and then $x=2$.`,
    String.raw`xand\angle BAD=20^{\circ}`,
    String.raw`$1.25z=\dfrac{kx_{\text{new}}}{\sqrt{0.36y}}$`,
  ];
  for (const line of cases) {
    const html = renderStepProseHtml(line).replace(/&#36;/g, "");
    assert.equal(html.includes("$"), false, line);
    assert.equal(html.includes("\\angle"), false, line);
    assert.equal(html.includes("\\frac"), false, line);
    assert.equal(html.includes("\\sqrt"), false, line);
  }
  const q38 = renderStepProseHtml(cases[0]);
  assert.match(q38, /Let/);
  assert.match(q38, /Then/);
  assert.match(q38, /and/);
  const rejected = renderStepProseHtml(cases[2]);
  assert.match(rejected, /or/);
  assert.match(rejected, /\(rejected\)/);
  const thus = renderStepProseHtml(cases[3]);
  assert.match(thus, /Thus/);
  assert.match(thus, /so/);
  const price = renderStepProseHtml(cases[5]);
  const priceOutside = price.replace(/<span class="katex">[\s\S]*?<\/span><\/span>/g, "§");
  assert.match(priceOutside, /Let /);
  assert.match(priceOutside, / be the price of a pear and /);
  assert.match(priceOutside, / be the price of an orange/);
  const wage = renderStepProseHtml(cases[6]);
  const wageOutside = wage.replace(/<span class="katex">[\s\S]*?<\/span><\/span>/g, "§");
  assert.match(wageOutside, /The wage is/);
  assert.match(wageOutside, /and then/);
  assert.doesNotMatch(wageOutside, /x=/);
  const glued = renderStepProseHtml(cases[7]);
  const gluedOutside = glued.replace(/<span class="katex">[\s\S]*?<\/span><\/span>/g, "");
  assert.match(gluedOutside, /x and/);
  assert.equal(glued.includes("xand"), false);
});

test("2026 P2 Q38 splits Let and Then out of the formula", () => {
  const question = bank.find((item) => item.id === "dse-2026-p2-q38");
  const html = renderStepProseHtml(question.markingScheme.steps[1].latex);
  assert.match(html, /Let/);
  assert.match(html, /Then/);
  assert.match(html, /and/);
  assert.equal((html.match(/\$/g) || []).length, 0);
  assert.equal(html.includes("\\angle"), false);
  assert.equal(html.includes("\\circ"), false);
});

test("a step field with newlines or a list renders one line at a time", () => {
  assert.deepEqual(stepLines("第一行\n第二行"), ["第一行", "第二行"]);
  assert.deepEqual(stepLines(["AB \\parallel TC", "\\angle ADE = 56^\\circ"]), ["AB \\parallel TC", "\\angle ADE = 56^\\circ"]);
});

function textOverflows(svg) {
  const raw = String(svg).match(/viewBox="([^"]+)"/);
  const [minX, minY, width, height] = raw[1].split(/\s+/).map(Number);
  const maxX = minX + width;
  const maxY = minY + height;
  const clipped = [];
  for (const match of String(svg).matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const attrs = match[1];
    const text = match[2].replace(/<[^>]+>/g, "");
    const moved = attrs.match(/translate\(\s*([0-9.-]+)[\s,]+([0-9.-]+)\s*\)/);
    const x = Number(attrs.match(/\bx="([^"]+)"/)?.[1] ?? moved?.[1]);
    const y = Number(attrs.match(/\by="([^"]+)"/)?.[1] ?? moved?.[2]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return [text || "unpositioned"];
    const size = Number(attrs.match(/font-size="([^"]+)"/)?.[1] || 16);
    const anchor = attrs.match(/text-anchor="([^"]+)"/)?.[1] || "start";
    const textWidth = Math.max(size * 0.45, [...text].length * size * 0.5);
    const rotated = /rotate\(/.test(attrs);
    const left = rotated ? x - textWidth / 2 - size : anchor === "middle" ? x - textWidth / 2 : anchor === "end" ? x - textWidth : x;
    const right = rotated ? x + textWidth / 2 + size : left + textWidth;
    const top = rotated ? y - textWidth / 2 : y - size * 0.8;
    const bottom = rotated ? y + textWidth / 2 : y + size * 0.3;
    if (left < minX - 2 || top < minY - 2 || right > maxX + 2 || bottom > maxY + 2) clipped.push(text);
  }
  return clipped;
}

test("official figures have no baked solution SVG", () => {
  assert.equal(bank.some((question) => question.figureRender), false);
});
