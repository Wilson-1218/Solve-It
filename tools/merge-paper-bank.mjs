import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function isRefined(question) {
  const locate = question?.solveIt?.locate;
  const steps = question?.solveIt?.calculate?.steps;
  return Boolean(locate?.prompt && Array.isArray(steps) && steps.length);
}

function hasFigureOps(question) {
  const visit = (node) => {
    if (node?.figure?.ops?.length) return true;
    return (node?.parts || []).some(visit);
  };
  return visit(question);
}

function deriveCalculate(marking, answer) {
  const steps = (marking?.steps || [])
    .filter((step) => step && typeof step.latex === "string" && step.latex.trim())
    .map((step) => ({
      tex: step.latex,
      ...(step.markCode ? { mark: step.markCode } : {}),
    }));
  if (!steps.length && !answer) return null;
  return {
    chosen: { "zh-HK": "評卷參考", en: "Marking scheme" },
    reason: {
      "zh-HK": "按官方評卷參考，逐步寫出方法分與答案分。",
      en: "Follow the official marking scheme, one method mark and answer mark at a time.",
    },
    steps: steps.length ? steps : [{ tex: String(answer).replace(/^\$/, "").replace(/\$$/, ""), mark: "1A" }],
    ...(answer ? { result: { "zh-HK": answer, en: answer } } : {}),
  };
}

export function mergePaperQuestion(incoming, local) {
  const next = structuredClone(incoming);
  if (local && isRefined(local)) {
    next.refined = true;
    next.solveIt = structuredClone(local.solveIt);
    if (!hasFigureOps(next)) {
      if (local.figure) next.figure = structuredClone(local.figure);
      if (local.figureRender) next.figureRender = structuredClone(local.figureRender);
    } else {
      delete next.figureRender;
    }
    return next;
  }
  const calculate = deriveCalculate(next.markingScheme, next.answer);
  const mc =
    next.paper === "P2" && typeof next.answer === "string" && /^[A-D]$/.test(next.answer)
      ? { answer: next.answer }
      : undefined;
  next.refined = false;
  next.solveIt = { locate: null, calculate, ...(mc ? { mc } : {}) };
  delete next.figureRender;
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

  const questionsDir = path.join(root, "bank/questions");
  for (const question of merged.filter((item) => item.refined)) {
    const file = path.join(questionsDir, `${question.id}.json`);
    if (!fs.existsSync(file)) continue;
    const previous = JSON.parse(fs.readFileSync(file, "utf8"));
    const stored = { ...question, solveIt: previous.solveIt };
    if (!hasFigureOps(question) && previous.figureRender) stored.figureRender = previous.figureRender;
    fs.writeFileSync(file, `${JSON.stringify(stored, null, 2)}\n`);
  }
  const refined = merged.filter((question) => question.refined).length;
  console.log(JSON.stringify({ questions: merged.length, refined }));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
