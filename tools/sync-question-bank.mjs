import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dest = path.join(root, "bank");

function resolveSource() {
  const candidates = [
    process.env.SIMPLE_PAPER_BANK,
    path.resolve(root, "../Simple-Paper/bank"),
    path.resolve(root, "../../Simple-Paper/bank"),
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate, "index.json")) || fs.existsSync(path.join(candidate, "questions.jsonl"))) {
      return candidate;
    }
  }
  throw new Error(
    "Simple-Paper bank was not found. Set SIMPLE_PAPER_BANK or place the bank next to this repo at ../Simple-Paper/bank.",
  );
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function loadIncoming(source) {
  const questionsDir = path.join(source, "questions");
  if (fs.existsSync(questionsDir)) {
    return fs
      .readdirSync(questionsDir)
      .filter((name) => name.endsWith(".json"))
      .map((name) => readJson(path.join(questionsDir, name)));
  }
  return fs
    .readFileSync(path.join(source, "questions.jsonl"), "utf8")
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line));
}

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

export function mergeQuestion(incoming) {
  const next = structuredClone(incoming);
  cleanNode(next);
  next.isRefined = false;
  return next;
}

function main() {
  const source = resolveSource();
  const incoming = loadIncoming(source);
  const questionsDir = path.join(dest, "questions");
  const existingFiles = new Set(
    fs.existsSync(questionsDir)
      ? fs.readdirSync(questionsDir).filter((name) => name.endsWith(".json"))
      : [],
  );
  const merged = incoming
    .map((question) => mergeQuestion(question))
    .sort((a, b) => a.year - b.year || a.paper.localeCompare(b.paper) || a.qNo - b.qNo);

  for (const question of merged) {
    const fileName = `${question.id}.json`;
    if (existingFiles.has(fileName)) {
      writeJson(path.join(questionsDir, fileName), question);
    }
  }

  const indexPath = path.join(source, "index.json");
  if (fs.existsSync(indexPath)) fs.copyFileSync(indexPath, path.join(dest, "index.json"));
  const topicDir = path.join(source, "by-topic");
  if (fs.existsSync(topicDir)) {
    fs.mkdirSync(path.join(dest, "by-topic"), { recursive: true });
    for (const name of fs.readdirSync(topicDir)) {
      if (name.endsWith(".json")) fs.copyFileSync(path.join(topicDir, name), path.join(dest, "by-topic", name));
    }
  }
  const bundled = path.join(root, "lib", "bank", "all-questions.json");
  fs.writeFileSync(bundled, JSON.stringify(merged));
  console.log(`Synced ${merged.length} bilingual questions from ${source}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
