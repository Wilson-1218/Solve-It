"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { BankQuestionCard } from "@/components/bank-question";
import { materializeQuestion } from "@/lib/solution/materialize";
import type { BankQuestion } from "@/lib/bank/types";

const stepsZh = [
  {
    title: "第一步・開啟 AI 規範頁",
    body: "新分頁打開 aisolve.html（AI 解題規範）。在 Chrome 把本站與該分頁分享給 Gemini，或複製題目頁「🤖 AI 圖形頂點與題目資訊」。",
  },
  {
    title: "第二步・向 AI 發問",
    body: "貼上題號如 dse-2026-p2-q38 或校內題，請 AI 按 aisolve.html 的 Solution Schema v2 生成 JSON。Step 1 先把題幹給出、原圖未標的已知標到圖上。",
  },
  {
    title: "第三步・貼回本站",
    body: "點「貼上 JSON」。合法 JSON 會立刻渲染逐步詳解與朱紅線，並送入暫存題庫供審核。",
  },
];

const stepsEn = [
  {
    title: "Step 1. Open the AI spec",
    body: "Open aisolve.html in a new tab. In Chrome, share this site and that tab with Gemini, or copy the “AI figure vertices and question data” panel from the question.",
  },
  {
    title: "Step 2. Ask the AI",
    body: "Paste an id such as dse-2026-p2-q38, or a school question, and ask for Solution Schema v2 JSON. Step 1 marks the given lengths and angles that are not yet on the figure.",
  },
  {
    title: "Step 3. Paste it back",
    body: "Press Paste JSON. Valid JSON draws the stepped solution and the red lines at once, then goes to the staging bank for review.",
  },
];

export function PasteSolver() {
  const admin = useSearchParams().get("admin") === "1";
  const { locale } = useLocale();
  const zh = locale === "zh-HK";
  const [manual, setManual] = useState(false);
  const [manualText, setManualText] = useState("");
  const [raw, setRaw] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [question, setQuestion] = useState<BankQuestion | null>(null);
  const [pending, setPending] = useState<Array<{ id: string; kind: string; question: BankQuestion }>>([]);
  const [preview, setPreview] = useState<BankQuestion | null>(null);
  const guide = zh ? stepsZh : stepsEn;

  async function ingest(text: string) {
    const trimmed = text.trim();
    if (!trimmed) {
      setError(zh ? "沒有讀到 JSON。" : "No JSON was read.");
      return;
    }
    let data: unknown;
    try {
      data = JSON.parse(trimmed);
    } catch {
      setQuestion(null);
      setError(zh ? "這段不是合法 JSON。" : "That is not valid JSON.");
      return;
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      setQuestion(null);
      setError(zh ? "這段不是合法 JSON。" : "That is not valid JSON.");
      return;
    }
    try {
      setQuestion(materializeQuestion(data as Record<string, unknown>));
      setRaw(trimmed);
      setError("");
    } catch (caught) {
      setQuestion(null);
      setError(caught instanceof Error ? caught.message : zh ? "JSON 讀不到。" : "The JSON could not be read.");
      return;
    }
    const response = await fetch("/api/staging", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: trimmed,
    });
    const body = await response.json().catch(() => ({}));
    setMessage(response.ok ? `已放入待批。${(body.warnings || []).join(" ")}` : body.error || (zh ? "沒有收進暫存。" : "Staging did not accept it."));
  }

  async function pasteClipboard() {
    setMessage("");
    try {
      await ingest(await navigator.clipboard.readText());
    } catch {
      setManual(true);
      setError(zh ? "讀不到剪貼簿。請用手動貼上。" : "The clipboard could not be read. Paste it by hand.");
    }
  }

  async function loadQueue() {
    const response = await fetch("/api/staging");
    const body = await response.json();
    setPending(body.pending || []);
  }

  async function approve(id: string) {
    const response = await fetch("/api/staging/approve?admin=1", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const body = await response.json();
    if (!response.ok) {
      setMessage(body.error || "沒有批准。");
      return;
    }
    setMessage(`已寫入線上題庫：${body.id}`);
    await loadQueue();
  }

  async function exportApproved() {
    const response = await fetch("/api/approved");
    const body = await response.json();
    const blob = new Blob([JSON.stringify(body.questions || [], null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "approved-patch.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  const refinements = pending.filter((item) => item.kind === "refinement");
  const fresh = pending.filter((item) => item.kind === "new");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="flex items-start justify-between gap-3">
        <h1 className="font-heading text-4xl font-medium">{zh ? "AI 解題器" : "AI Solver"}</h1>
        <a href="/aisolve" target="_blank" rel="noopener" className="shrink-0 pt-2 text-sm underline">
          aisolve.html (AI 解題規範) ↗
        </a>
      </div>
      <details className="mt-4 max-w-3xl border border-[#e5e7eb] bg-white p-3">
        <summary className="cursor-pointer font-medium">{zh ? "如何使用 AI 解題器" : "How to use AI Solver"}</summary>
        <ol className="mt-3 space-y-3 leading-7">
          {guide.map((step) => (
            <li key={step.title}>
              <p className="font-semibold">{step.title}</p>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </details>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button type="button" className="border bg-[#111827] px-3 py-2 text-sm font-semibold text-white" onClick={() => void pasteClipboard()}>
          📋 貼上 JSON (Paste JSON)
        </button>
        <button type="button" className="text-xs text-neutral-500 underline" onClick={() => setManual((open) => !open)}>
          {zh ? "或點此手動貼上" : "or paste by hand"}
        </button>
      </div>
      {manual ? (
        <textarea
          className="mt-2 h-16 w-full max-w-3xl border bg-white p-2 font-mono text-xs"
          value={manualText}
          onChange={(event) => setManualText(event.target.value)}
          onBlur={(event) => {
            const value = event.currentTarget.value;
            if (value.trim()) void ingest(value);
          }}
          spellCheck={false}
          aria-label={zh ? "手動貼上 JSON" : "Paste JSON by hand"}
        />
      ) : null}
      {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
      {message ? <p className="mt-3 text-sm">{message}</p> : null}
      {admin ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="border px-3 py-1 text-sm" onClick={() => void ingest(raw)}>
            送進待批
          </button>
          <button type="button" className="border px-3 py-1 text-sm" onClick={() => void loadQueue()}>
            開啟待批抽屜
          </button>
          <button type="button" className="border px-3 py-1 text-sm" onClick={() => void exportApproved()}>
            📦 匯出全部已批准 Patch JSON
          </button>
        </div>
      ) : null}
      {question ? (
        <div className="mt-6">
          <BankQuestionCard question={question} />
        </div>
      ) : null}
      {admin && pending.length ? (
        <aside className="mt-8 border border-[#111827] p-4">
          <h2 className="font-heading text-2xl">待批</h2>
          <Queue title="精修現有 961 題" items={refinements} onPreview={setPreview} onApprove={approve} />
          <Queue title="全新題目" items={fresh} onPreview={setPreview} onApprove={approve} />
          {preview ? (
            <div className="mt-4">
              <BankQuestionCard question={preview} />
            </div>
          ) : null}
        </aside>
      ) : null}
    </div>
  );
}

function Queue({
  title,
  items,
  onPreview,
  onApprove,
}: {
  title: string;
  items: Array<{ id: string; question: BankQuestion }>;
  onPreview: (question: BankQuestion) => void;
  onApprove: (id: string) => void;
}) {
  return (
    <section className="mt-4">
      <h3 className="font-medium">{title}</h3>
      {items.length === 0 ? <p className="text-sm text-muted-foreground">沒有。</p> : null}
      <ul className="mt-2 space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-mono">{item.id}</span>
            <button type="button" className="underline" onClick={() => onPreview(item.question)}>
              預覽
            </button>
            <button type="button" className="border px-2 py-0.5" onClick={() => onApprove(item.id)}>
              ✅ 批准入庫
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
