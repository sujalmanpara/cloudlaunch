import { NextRequest, NextResponse } from "next/server";
import { SAMPLE_SKILLS } from "@/lib/marketplace-data";

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  const skill = SAMPLE_SKILLS.find((s) => s.id === params.id);
  if (!skill) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }
  return NextResponse.json({ skill });
}
