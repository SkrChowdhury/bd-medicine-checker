import { NextResponse } from "next/server";
import {
  getGenericAlternatives,
  getMedicineById,
  getPharmaciesByDistrict,
} from "@/lib/search";

export const runtime = "nodejs";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const med = getMedicineById(params.id);
  if (!med) {
    return NextResponse.json({ error: "Medicine not found" }, { status: 404 });
  }
  const { searchParams } = new URL(req.url);
  const district = searchParams.get("district") ?? undefined;
  return NextResponse.json({
    medicine: med,
    alternatives: getGenericAlternatives(med),
    pharmacies: getPharmaciesByDistrict(district),
  });
}
