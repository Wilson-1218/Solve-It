"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { hitsForMethod, methodList } from "@/lib/method-index";

export function MethodsBrowser() {
  const params = useSearchParams();
  const tag = params.get("tag") || "";
  const list = methodList();
  const selected = list.some((method) => method.id === tag) ? tag : list[0]?.id;
  const hits = selected ? hitsForMethod(selected) : [];
  const current = list.find((method) => method.id === selected);

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-heading text-4xl font-medium">方法</h1>
      <p className="mt-3 leading-7 text-muted-foreground">按方法看例題和歷屆試題。Methods collects every worked example and past-paper item that uses the tag.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {list.map((method) => (
          <Link
            key={method.id}
            href={`/methods?tag=${method.id}`}
            className={`rounded-full border px-2 py-1 text-sm ${method.id === selected ? "bg-[#111827] text-white" : "hover:bg-muted"}`}
          >
            {method.label["zh-HK"]}
          </Link>
        ))}
      </div>
      {current ? (
        <section className="mt-8">
          <h2 className="font-heading text-2xl">{current.label["zh-HK"]}</h2>
          <p className="text-sm text-muted-foreground">{current.label.en}</p>
          {hits.length === 0 ? (
            <p className="mt-4 text-sm">這個方法暫時還沒有掛到題目。</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {hits.map((hit) => (
                <li key={hit.href}>
                  <Link href={hit.href} className="underline">
                    {hit.kind === "paper" ? "歷屆" : hit.kind === "lesson" ? "例題／課題" : "練習"} · {hit.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}
    </article>
  );
}
