"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useLocale } from "@/components/locale-provider";
import { BankQuestionCard } from "@/components/bank-question";
import { goldRefinement, goldSchool } from "@/lib/solution/examples";
import { materializeQuestion } from "@/lib/solution/materialize";
import type { BankQuestion } from "@/lib/bank/types";

export function PasteSolver() {
  const admin = useSearchParams().get("admin") === "1";
  const { locale } = useLocale();
  const zh = locale === "zh-HK";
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
      <h1 className="font-heading text-4xl font-medium">{zh ? "AI 解題器" : "AI Solver"}</h1>
      <section className="mt-4 max-w-3xl border border-[#e5e7eb] bg-white p-4">
        <h2 className="font-heading text-2xl font-medium">如何使用 AI 解題器（How to use AI Solver）</h2>
        <a
          href="/aisolve"
          target="_blank"
          rel="noopener"
          className="mt-3 inline-block border border-[#111827] px-3 py-1.5 text-sm font-semibold"
        >
          aisolve.html（AI 解題規範）
        </a>
        <ol className="mt-4 space-y-4 leading-7">
          <li>
            <p className="font-semibold">第一步・開啟 AI 規範頁</p>
            <p>新分頁打開 aisolve.html（AI 解題規範）。在 Chrome 把本站與該分頁分享給 Gemini，或複製題目頁「🤖 AI 圖形頂點與題目資訊」。</p>
            <p className="text-muted-foreground">Step 1. Open the AI spec. Open aisolve.html in a new tab. In Chrome, share this site and that tab with Gemini, or copy the “AI figure vertices and question data” panel from the question.</p>
          </li>
          <li>
            <p className="font-semibold">第二步・向 AI 發問</p>
            <p>貼上題號如 dse-2026-p2-q38 或校內題，請 AI 按 aisolve.html 的 Solution Schema v2 生成 JSON。</p>
            <p className="text-muted-foreground">Step 2. Ask the AI. Paste an id such as dse-2026-p2-q38, or a school question, and ask for Solution Schema v2 JSON as specified in aisolve.html.</p>
          </li>
          <li>
            <p className="font-semibold">第三步・貼回本站</p>
            <p>貼入下方輸入框，即時渲染題眼、步進詳解與朱紅線，並送入暫存題庫供審核。</p>
            <p className="text-muted-foreground">Step 3. Paste it back. The box below draws the locate cues, the stepped solution, and the red lines at once, then sends the JSON to the staging bank for review.</p>
          </li>
        </ol>
      </section>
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
