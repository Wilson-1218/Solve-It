import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Reserved for an in-place explanation. Until a provider key is configured
 * outside the repo, the client copies the prompt instead.
 */
export async function POST() {
  return NextResponse.json({ mode: "clipboard" });
}
