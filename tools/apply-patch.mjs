import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mergeApproved } from "../lib/solution/merge.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function readPatch(file) {
  const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
  if (Array.isArray(parsed)) return parsed;
  if (Array.isArray(parsed.questions)) return parsed.questions;
  if (parsed.id) return [parsed];
  throw new Error("補丁要是題目陣列，或 { questions: [] }。");
}

export function applyPatchFile(patchFile, bankFile = path.join(root, "lib/bank/all-questions.json")) {
  const bank = JSON.parse(fs.readFileSync(bankFile, "utf8"));
  const next = mergeApproved(bank, readPatch(patchFile));
  fs.writeFileSync(bankFile, `${JSON.stringify(next)}\n`);
  return next.filter((question) => question.isRefined).length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const patchFile = process.argv[2] || path.join(root, "data", "approved.json");
  if (!fs.existsSync(patchFile)) {
    throw new Error(`找不到補丁：${patchFile}`);
  }
  const refined = applyPatchFile(patchFile, process.env.BANK_PATH || path.join(root, "lib/bank/all-questions.json"));
  console.log(JSON.stringify({ patch: patchFile, refined }));
}
