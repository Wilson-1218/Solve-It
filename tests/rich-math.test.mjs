import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { renderRichMathHtml, renderTexFieldHtml } from "../lib/math/rich-math.ts";

const bank = JSON.parse(fs.readFileSync("lib/bank/all-questions.json", "utf8"));
const twins = JSON.parse(fs.readFileSync("lib/catalogue/practice-twins.json", "utf8"));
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
  for (const step of question.markingScheme?.steps || []) {
    if (step.latex) htmls.push(["marking", renderTexFieldHtml(step.latex)]);
  }
  for (const part of parts) {
    prose(htmls, "part", part.stem);
    prose(htmls, "partI18n", part.stemI18n);
    prose(htmls, "partAnswer", part.answer);
    for (const step of part.markingScheme?.steps || []) {
      if (step.latex) htmls.push(["partMarking", renderTexFieldHtml(step.latex)]);
    }
  }
  for (const choice of question.choices || []) prose(htmls, `choice.${choice.label}`, choice.text);
  for (const row of question.table?.rows || []) {
    for (const cell of row) prose(htmls, "cell", cell);
  }
  const locate = question.solveIt?.locate;
  prose(htmls, "trigger", locate?.trigger);
  prose(htmls, "prompt", locate?.prompt);
  prose(htmls, "hint", locate?.hint);
  const calculate = question.solveIt?.calculate;
  prose(htmls, "chosen", calculate?.chosen);
  prose(htmls, "reason", calculate?.reason);
  prose(htmls, "result", calculate?.result);
  prose(htmls, "trap", calculate?.trap);
  for (const step of calculate?.steps || []) {
    if (step.tex) htmls.push(["tex", renderTexFieldHtml(step.tex)]);
    prose(htmls, "note", step.note);
    prose(htmls, "chip", step.chip);
  }
  for (const [letter, why] of Object.entries(question.solveIt?.mc?.why || {})) prose(htmls, `why.${letter}`, why);
  return htmls;
}

function assertClean(questions, expected) {
  assert.equal(questions.length, expected);
  const hits = [];
  for (const question of questions) {
    for (const [label, html] of renderedFields(question)) {
      if (forbidden.test(html)) hits.push(`${question.id} ${label}`);
    }
  }
  assert.deepEqual(hits, []);
}

test("past papers and twin practices render without raw TeX delimiters", () => {
  assertClean(bank, 961);
  assertClean(twins, 40);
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

test("twin figures keep given data and red construction inside the viewBox", () => {
  const drawn = twins.filter((question) => question.figure?.ops?.length || question.solveIt?.locate?.solutionOps?.length);
  assert.ok(drawn.length >= 20);
  for (const question of drawn) {
    assert.doesNotMatch(question.figureRender.questionSvg, /NaN/);
    assert.doesNotMatch(question.figureRender.locateSvg, /NaN/);
    assert.equal(textOverflows(question.figureRender.questionSvg).join("|"), "", question.id);
    assert.equal(textOverflows(question.figureRender.locateSvg).join("|"), "", `${question.id} locate`);
    assert.match(question.figureRender.locateSvg, /#dc2626/);
    assert.doesNotMatch(question.figureRender.questionSvg, /#dc2626/);
  }
  const triangle = twins.find((question) => question.id === "practice-cp-14-a");
  assert.match(triangle.figureRender.questionSvg, /40°/);
  assert.match(triangle.figureRender.questionSvg, /65°/);
  assert.match(triangle.figureRender.questionSvg, /8 cm/);
  assert.match(triangle.figureRender.locateSvg, /AC = \?/);
  assert.doesNotMatch(triangle.figureRender.locateSvg, /Sine rule|>rule</);
});
