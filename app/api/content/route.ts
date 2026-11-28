import { NextResponse } from "next/server";
import { getSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export async function GET() {
  const { content } = await getSiteData();
  return NextResponse.json({ content }, { headers: { "Cache-Control": "no-store" } });
}
