import fs from "node:fs";
import path from "node:path";
import { applySolution, mergeApproved } from "@/lib/solution/merge.mjs";

export type StagingItem = {
  id: string;
  status: "pending" | "approved";
  kind: "refinement" | "new";
  question: Record<string, unknown>;
  createdAt: string;
};

const filePath = path.join(process.cwd(), "data", "staging.json");
const approvedPath = path.join(process.cwd(), "data", "approved.json");
const bankPath = path.join(process.cwd(), "lib", "bank", "all-questions.json");
const APPROVED_INDEX = "approved:__index__";

type KvBinding = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
  list(options?: { prefix?: string }): Promise<{ keys: Array<{ name: string }> }>;
};

async function binding(): Promise<KvBinding | null> {
  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    const kv = (env as { STAGING?: KvBinding }).STAGING;
    return kv || null;
  } catch {
    return null;
  }
}

function readFile(): StagingItem[] {
  if (!fs.existsSync(filePath)) return [];
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as StagingItem[];
}

function writeFile(items: StagingItem[]) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, `${JSON.stringify(items, null, 2)}\n`);
}

export async function saveStaging(item: StagingItem) {
  const kv = await binding();
  if (kv) {
    await kv.put(`item:${item.id}`, JSON.stringify(item));
    return item;
  }
  const items = readFile().filter((entry) => entry.id !== item.id);
  items.push(item);
  writeFile(items);
  return item;
}

export async function listStaging() {
  const kv = await binding();
  if (kv) {
    const listed = await kv.list({ prefix: "item:" });
    const items: StagingItem[] = [];
    for (const key of listed.keys) {
      const raw = await kv.get(key.name);
      if (raw) items.push(JSON.parse(raw) as StagingItem);
    }
    return items;
  }
  return readFile();
}

function readApprovedFile(): Array<Record<string, unknown>> {
  if (!fs.existsSync(approvedPath)) return [];
  return JSON.parse(fs.readFileSync(approvedPath, "utf8")) as Array<Record<string, unknown>>;
}

export async function listApproved() {
  const kv = await binding();
  if (kv) {
    const raw = await kv.get(APPROVED_INDEX);
    const ids = raw ? (JSON.parse(raw) as string[]) : [];
    const questions: Array<Record<string, unknown>> = [];
    for (const id of ids) {
      const item = await kv.get(`approved:${id}`);
      if (item) questions.push(JSON.parse(item) as Record<string, unknown>);
    }
    return questions;
  }
  try {
    return readApprovedFile();
  } catch {
    return [];
  }
}

function writeApprovedFile(questions: Array<Record<string, unknown>>) {
  fs.mkdirSync(path.dirname(approvedPath), { recursive: true });
  fs.writeFileSync(approvedPath, `${JSON.stringify(questions, null, 2)}\n`);
}

function writeBank(question: Record<string, unknown>) {
  if (!fs.existsSync(bankPath)) return;
  const bank = JSON.parse(fs.readFileSync(bankPath, "utf8")) as Array<Record<string, unknown>>;
  const next = mergeApproved(bank, [question]);
  fs.writeFileSync(bankPath, `${JSON.stringify(next)}\n`);
}

export async function saveApproved(question: Record<string, unknown>) {
  const id = String(question.id || "");
  if (!id) throw new Error("需要 id。");
  const record = { ...question, id, isRefined: true };
  const kv = await binding();
  if (kv) {
    await kv.put(`approved:${id}`, JSON.stringify(record));
    const raw = await kv.get(APPROVED_INDEX);
    const ids = raw ? (JSON.parse(raw) as string[]) : [];
    if (!ids.includes(id)) ids.push(id);
    await kv.put(APPROVED_INDEX, JSON.stringify(ids));
  }
  try {
    const current = readApprovedFile().filter((item) => item.id !== id);
    current.push(record);
    writeApprovedFile(current);
    writeBank(record);
  } catch {
    // The Worker filesystem is read-only. KV is the live copy.
  }
  return record;
}

export async function approveStaging(id: string) {
  const items = await listStaging();
  const item = items.find((entry) => entry.id === id);
  if (!item) return null;
  item.status = "approved";
  await saveStaging(item);
  const question = applySolution(item.question, item.question) as Record<string, unknown>;
  return saveApproved(question);
}
