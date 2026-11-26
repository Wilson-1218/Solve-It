import type { Metadata } from "next";
import { Suspense } from "react";
import { MethodsBrowser } from "@/components/methods-browser";

export const metadata: Metadata = { title: "方法｜Solve It" };

export default function MethodsPage() {
  return (
    <Suspense fallback={<article className="mx-auto max-w-3xl px-4 py-10">方法</article>}>
      <MethodsBrowser />
    </Suspense>
  );
}
