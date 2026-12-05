import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function normalizeZhTerms(value) {
  return typeof value === "string" ? value.replace(/弦切角(定理)?/g, "交錯弓形的圓周角") : value;
}

function normalizeZhDeep(value) {
  if (typeof value === "string") return normalizeZhTerms(value);
  if (Array.isArray(value)) return value.map((item) => normalizeZhDeep(item));
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = normalizeZhDeep(item);
    }
    return out;
  }
  return value;
}

function cleanNode(node) {
  if (!node || typeof node !== "object") return;
  delete node.refined;
  delete node.solveIt;
  delete node.figureRender;
  delete node.solveItSolution;
  if (typeof node.stemZh === "string") node.stemZh = normalizeZhTerms(node.stemZh);
  if (typeof node.answerZh === "string") node.answerZh = normalizeZhTerms(node.answerZh);
  if (node.tableZh !== undefined && node.tableZh !== null) {
    node.tableZh = normalizeZhDeep(node.tableZh);
  }
  if (Array.isArray(node.choicesZh)) {
    for (const choice of node.choicesZh) {
      if (choice && typeof choice.text === "string") {
        choice.text = normalizeZhTerms(choice.text);
      }
    }
  }
  if (Array.isArray(node.markingSchemeZh?.steps)) {
    for (const step of node.markingSchemeZh.steps) {
      if (step && typeof step.textZh === "string") {
        step.textZh = normalizeZhTerms(step.textZh);
      }
    }
  }
  if (Array.isArray(node.parts)) {
    for (const part of node.parts) cleanNode(part);
  }
}

export function mergePaperQuestion(incoming) {
  const next = structuredClone(incoming);
  cleanNode(next);
  next.isRefined = false;
  return next;
}

function readJsonl(file) {
  return fs
    .readFileSync(file, "utf8")
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line));
}

function main() {
  const source = process.argv[2];
  if (!source) throw new Error("Usage: node tools/merge-paper-bank.mjs <questions.jsonl>");
  const incoming = readJsonl(source);
  const local = JSON.parse(fs.readFileSync(path.join(root, "lib/bank/all-questions.json"), "utf8"));
  const localById = new Map(local.map((question) => [question.id, question]));
  const merged = incoming.map((question) => mergePaperQuestion(question, localById.get(question.id)));
  merged.sort((a, b) => a.year - b.year || a.paper.localeCompare(b.paper) || a.qNo - b.qNo);
  fs.writeFileSync(path.join(root, "lib/bank/all-questions.json"), `${JSON.stringify(merged)}\n`);

  console.log(JSON.stringify({ questions: merged.length, isRefined: merged.filter((question) => question.isRefined).length }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
