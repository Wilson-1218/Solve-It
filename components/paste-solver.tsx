"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { BankQuestionCard } from "@/components/bank-question";
import { goldRefinement, goldSchool } from "@/lib/solution/examples";
import { materializeQuestion } from "@/lib/solution/materialize";
import type { BankQuestion } from "@/lib/bank/types";

export function PasteSolver() {
  const admin = useSearchParams().get("admin") === "1";
  const [text, setText] = useState(JSON.stringify(goldRefinement, null, 2));
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState<Array<{ id: string; kind: string; question: BankQuestion }>>([]);
  const [preview, setPreview] = useState<BankQuestion | null>(null);
  const parsed = useMemo(() => {
    try {
      return { question: materializeQuestion(JSON.parse(text) as Record<string, unknown>), error: "" };
    } catch (error) {
      return { question: null, error: error instanceof Error ? error.message : "JSON 讀不到。" };
    }
  }, [text]);

  async function stage() {
    setMessage("");
    const response = await fetch("/api/staging", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: text,
    });
    const body = await response.json();
    setMessage(response.ok ? `已放入待批。${(body.warnings || []).join(" ")}` : body.error || "沒有收進。");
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
      <h1 className="font-heading text-4xl font-medium">貼上解題 JSON</h1>
      <p className="mt-3 max-w-2xl leading-7">
        規格在 <a className="underline" href="/aisolve.html">aisolve.html</a>。貼上之後這一頁立刻畫出原題圖和逐步紅線。
      </p>
      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <button type="button" className="border px-2 py-1" onClick={() => setText(JSON.stringify(goldRefinement, null, 2))}>
          範例：精修 2026 P1 Q17
        </button>
        <button type="button" className="border px-2 py-1" onClick={() => setText(JSON.stringify(goldSchool, null, 2))}>
          範例：校內新題
        </button>
      </div>
      <textarea
        className="mt-4 h-64 w-full border bg-white p-3 font-mono text-sm"
        value={text}
        onChange={(event) => setText(event.target.value)}
        spellCheck={false}
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="border bg-[#111827] px-3 py-1 text-white" onClick={stage}>
          送進待批
        </button>
        {admin ? (
          <>
            <button type="button" className="border px-3 py-1" onClick={loadQueue}>
              開啟待批抽屜
            </button>
            <button type="button" className="border px-3 py-1" onClick={exportApproved}>
              📦 匯出全部已批准 Patch JSON
            </button>
          </>
        ) : null}
      </div>
      {message ? <p className="mt-3 text-sm">{message}</p> : null}
      {parsed.error ? <p className="mt-4 text-red-700">{parsed.error}</p> : null}
      {parsed.question ? (
        <div className="mt-6">
          <BankQuestionCard question={parsed.question} />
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
