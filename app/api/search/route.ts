import { NextResponse } from "next/server";
import { searchMedicines } from "@/lib/search";

export const runtime = "nodejs";
export const revalidate = 60;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") ?? "";
  const limit = Math.min(parseInt(searchParams.get("limit") ?? "20", 10) || 20, 50);
  const results = searchMedicines(q, limit);
  return NextResponse.json({ query: q, count: results.length, results });
}
