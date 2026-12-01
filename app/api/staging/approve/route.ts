import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import { approveStaging } from "@/lib/staging/store";

export async function POST(request: Request) {
  if (new URL(request.url).searchParams.get("admin") !== "1") {
    return NextResponse.json({ error: "只有擁有者可以批准。" }, { status: 403 });
  }
  const body = (await request.json()) as { id?: string };
  if (!body.id) return NextResponse.json({ error: "需要 id。" }, { status: 400 });
  const item = await approveStaging(body.id);
  if (!item) return NextResponse.json({ error: "找不到這一題。" }, { status: 404 });
  return NextResponse.json({
    ok: true,
    patch: item.question,
    note: "把這份 JSON 交回倉庫提交，才會寫進下一版題庫。",
  });
}
