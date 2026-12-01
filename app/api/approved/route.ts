import { NextResponse } from "next/server";
import { listApproved } from "@/lib/staging/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const questions = await listApproved();
  return NextResponse.json({ questions });
}
