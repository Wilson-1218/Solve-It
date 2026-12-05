"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { hitsForMethod, methodList, methodStrands, strandOfMethod } from "@/lib/method-index";

export function MethodsBrowser() {
  const params = useSearchParams();
  const tag = params.get("tag") || "";
  const [query, setQuery] = useState("");
  const list = useMemo(() => methodList(), []);
  const selected = list.some((method) => method.id === tag) ? tag : "";
  const hits = selected ? hitsForMethod(selected) : [];
  const current = list.find((method) => method.id === selected);
  const needle = query.trim().toLowerCase();
  const groups = useMemo(
    () =>
      methodStrands
        .map((strand) => ({
          ...strand,
          methods: list.filter((method) => {
            if (strandOfMethod(method.id) !== strand.id) return false;
            if (!needle) return true;
            return method.label["zh-HK"].toLowerCase().includes(needle) || method.label.en.toLowerCase().includes(needle) || method.id.includes(needle);
          }),
        }))
        .filter((strand) => strand.methods.length > 0),
    [list, needle],
  );

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-heading text-4xl font-medium">方法</h1>
      <p className="mt-3 leading-7 text-muted-foreground">按範疇篩方法，再看它用在哪些例題和歷屆試題。</p>
      <label className="mt-5 block text-sm">
        <span className="font-medium">篩選方法</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="輸入方法名稱"
          className="mt-1 w-full rounded-md border border-[#cbd5e1] bg-white px-3 py-2"
        />
      </label>
      {groups.length === 0 ? <p className="mt-4 text-sm">沒有相符的方法。</p> : null}
      <div className="mt-6 space-y-6">
        {groups.map((strand) => (
          <section key={strand.id}>
            <h2 className="text-sm font-semibold tracking-wide text-muted-foreground">{strand.label["zh-HK"]}</h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {strand.methods.map((method) => (
                <Link
                  key={method.id}
                  href={`/methods?tag=${method.id}`}
                  className={`rounded-full border px-2 py-1 text-sm ${method.id === selected ? "bg-[#111827] text-white" : "bg-white hover:bg-muted"}`}
                >
                  {method.label["zh-HK"]}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      {current ? (
        <section className="mt-8 border-t border-[#e5e7eb] pt-6">
          <h2 className="font-heading text-2xl">{current.label["zh-HK"]}</h2>
          <p className="text-sm text-muted-foreground">{current.label.en}</p>
          {hits.length === 0 ? (
            <p className="mt-4 text-sm">這個方法暫時還沒有掛到題目。</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {hits.map((hit) => (
                <li key={hit.href} className="rounded-lg border border-[#e5e7eb] bg-white px-3 py-2">
                  <Link href={hit.href} className="underline">
                    {hit.kind === "paper" ? "歷屆" : hit.kind === "lesson" ? "例題／課題" : "練習"} · {hit.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <p className="mt-8 text-sm text-muted-foreground">選一個方法，下面只列出用到它的題目。</p>
      )}
    </article>
  );
}
