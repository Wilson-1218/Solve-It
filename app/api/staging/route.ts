import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import { renderLiveFigures } from "@/tools/bank-figures.mjs";
import { materializeQuestion } from "@/lib/solution/materialize";
import { syllabusWarnings } from "@/lib/solution/schema";
import { listStaging, saveStaging, type StagingItem } from "@/lib/staging/store";

export async function GET() {
  const items = await listStaging();
  return NextResponse.json({
    pending: items.filter((item) => item.status === "pending"),
    approved: items.filter((item) => item.status === "approved"),
  });
}

export async function POST(request: Request) {
  const raw = (await request.json()) as Record<string, unknown>;
  if (!raw || typeof raw !== "object" || !raw.id) {
    return NextResponse.json({ error: "需要 id。" }, { status: 400 });
  }
  const question = materializeQuestion(raw);
  try {
    const figures = renderLiveFigures(question, { solutionShow: true, solutionMaxStep: 99 });
    for (const figure of figures) {
      if (!figure.svg.includes("<svg") || figure.svg.includes("NaN")) {
        return NextResponse.json({ error: "圖畫不出來。" }, { status: 400 });
      }
    }
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "圖畫不出來。" }, { status: 400 });
  }
  const item: StagingItem = {
    id: question.id,
    status: "pending",
    kind: question.id.startsWith("dse-") ? "refinement" : "new",
    question: question as unknown as Record<string, unknown>,
    createdAt: new Date().toISOString(),
  };
  await saveStaging(item);
  return NextResponse.json({ ok: true, item, warnings: syllabusWarnings(raw) });
}
