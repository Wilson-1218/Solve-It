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

function graftSolutions(incomingParts, localParts) {
  return (incomingParts || []).map((part) => {
    const match = (localParts || []).find((item) => item && (item.id === part.id || item.label === part.label));
    const next = { ...part };
    if (match?.solveItSolution) next.solveItSolution = match.solveItSolution;
    if (part.parts || match?.parts) next.parts = graftSolutions(part.parts || [], match?.parts || []);
    return next;
  });
}

function hasSchemaSolution(question) {
  if (!question) return false;
  if (question.solveItSolution) return true;
  const walk = (parts) => (parts || []).some((part) => part?.solveItSolution || walk(part.parts));
  return walk(question.parts);
}

export function mergePaperQuestion(incoming, local) {
  const next = structuredClone(incoming);
  delete next.refined;
  delete next.solveIt;
  delete next.figureRender;
  delete next.solveItSolution;
  next.isRefined = false;
  if (hasSchemaSolution(local)) {
    if (local.solveItSolution) next.solveItSolution = local.solveItSolution;
    next.parts = graftSolutions(next.parts || [], local.parts || []);
    next.isRefined = Boolean(local.isRefined || hasSchemaSolution(next));
  }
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
