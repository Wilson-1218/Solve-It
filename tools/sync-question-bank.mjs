import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { prerenderPair } from "./bank-figures.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dest = path.join(root, "bank");
const overlayDir = path.join(root, "content", "bank-overlays");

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

function loadOverlays() {
  if (!fs.existsSync(overlayDir)) return new Map();
  const overlays = new Map();
  for (const name of fs.readdirSync(overlayDir)) {
    if (!name.endsWith(".json")) continue;
    const overlay = readJson(path.join(overlayDir, name));
    overlays.set(overlay.id, overlay.solveIt);
  }
  return overlays;
}

export function mergeQuestion(incoming, local, overlay) {
  const next = structuredClone(incoming);
  if (hasLocalSolveIt(local)) {
    next.solveIt = structuredClone(local.solveIt);
    if (overlay?.methods && !next.solveIt.methods) next.solveIt.methods = structuredClone(overlay.methods);
  }
  else if (overlay) next.solveIt = structuredClone(overlay);
  else if (!next.solveIt) next.solveIt = { locate: null, calculate: null };
  const pair = prerenderPair(next);
  if (pair) {
    next.figureRender = { viewBox: pair.viewBox, questionSvg: pair.questionSvg, locateSvg: pair.locateSvg };
  } else if (local?.figureRender && hasLocalSolveIt(local)) {
    next.figureRender = local.figureRender;
  }
  return next;
}

function hasLocalSolveIt(question) {
  const locate = question?.solveIt?.locate;
  return Boolean(
    locate &&
      locate.prompt &&
      locate.hint &&
      Array.isArray(locate.solutionOps) &&
      locate.solutionOps.length &&
      question.solveIt.calculate,
  );
}

function main() {
  const source = resolveSource();
  const incoming = loadIncoming(source);
  const overlays = loadOverlays();
  const previous = new Map();
  const questionsDir = path.join(dest, "questions");
  if (fs.existsSync(questionsDir)) {
    for (const name of fs.readdirSync(questionsDir)) {
      if (!name.endsWith(".json")) continue;
      const question = readJson(path.join(questionsDir, name));
      previous.set(question.id, question);
    }
  }
  fs.mkdirSync(questionsDir, { recursive: true });
  const merged = incoming.map((question) => mergeQuestion(question, previous.get(question.id), overlays.get(question.id)));
  for (const question of merged) writeJson(path.join(questionsDir, `${question.id}.json`), question);

  const indexPath = path.join(source, "index.json");
  if (fs.existsSync(indexPath)) fs.copyFileSync(indexPath, path.join(dest, "index.json"));
  const topicDir = path.join(source, "by-topic");
  if (fs.existsSync(topicDir)) {
    fs.mkdirSync(path.join(dest, "by-topic"), { recursive: true });
    for (const name of fs.readdirSync(topicDir)) {
      if (name.endsWith(".json")) fs.copyFileSync(path.join(topicDir, name), path.join(dest, "by-topic", name));
    }
  }
  const figureDir = path.join(source, "figures");
  if (fs.existsSync(figureDir)) {
    fs.mkdirSync(path.join(dest, "figures"), { recursive: true });
    for (const name of fs.readdirSync(figureDir)) {
      if (name.endsWith(".svg")) fs.copyFileSync(path.join(figureDir, name), path.join(dest, "figures", name));
    }
  }
  const rendered = merged.filter((question) => question.figureRender).length;
  const bundled = path.join(root, "lib", "bank", "all-questions.json");
  fs.writeFileSync(bundled, JSON.stringify(merged));
  console.log(`Synced ${merged.length} questions from ${source}. Rendered ${rendered} two-act figures.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
