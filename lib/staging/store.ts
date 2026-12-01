import fs from "node:fs";
import path from "node:path";

export type StagingItem = {
  id: string;
  status: "pending" | "approved";
  kind: "refinement" | "new";
  question: Record<string, unknown>;
  createdAt: string;
};

const filePath = path.join(process.cwd(), "data", "staging.json");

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

export async function approveStaging(id: string) {
  const items = await listStaging();
  const item = items.find((entry) => entry.id === id);
  if (!item) return null;
  item.status = "approved";
  await saveStaging(item);
  const patchPath = path.join(process.cwd(), "data", "approved-patch.json");
  let patch: StagingItem[] = [];
  if (fs.existsSync(patchPath)) patch = JSON.parse(fs.readFileSync(patchPath, "utf8")) as StagingItem[];
  patch = patch.filter((entry) => entry.id !== id);
  patch.push(item);
  try {
    fs.mkdirSync(path.dirname(patchPath), { recursive: true });
    fs.writeFileSync(patchPath, `${JSON.stringify(patch, null, 2)}\n`);
  } catch {
    // The Worker filesystem is read-only. The response is the patch.
  }
  return item;
}
