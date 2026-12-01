import { Suspense } from "react";
import type { Metadata } from "next";
import { PasteSolver } from "@/components/paste-solver";

export const metadata: Metadata = { title: "貼上解題 JSON｜Solve It" };

export default function SolvePage() {
  return (
    <Suspense fallback={<p className="px-4 py-8">正在打開解題器。</p>}>
      <PasteSolver />
    </Suspense>
  );
}
