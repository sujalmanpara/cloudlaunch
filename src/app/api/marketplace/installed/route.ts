import { NextResponse } from "next/server";
import { SAMPLE_INSTALLED } from "@/lib/marketplace-data";

export async function GET() {
  // In production: get user from session, query DB for their installed skills
  return NextResponse.json({ installed: SAMPLE_INSTALLED });
}
