import { NextRequest, NextResponse } from "next/server";
import { SAMPLE_SKILLS } from "@/lib/marketplace-data";

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const skill = SAMPLE_SKILLS.find((s) => s.id === params.id);
  if (!skill) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }

  const body = await request.json();
  const { agentId } = body;

  if (!agentId) {
    return NextResponse.json({ error: "agentId is required" }, { status: 400 });
  }

  // In production, this would:
  // 1. Verify the user owns the agent
  // 2. Check if skill is already installed
  // 3. Process payment if paid skill
  // 4. Install skill to agent via OpenClaw API
  // 5. Record installation in database

  return NextResponse.json({
    success: true,
    installation: {
      skillId: skill.id,
      agentId,
      installedVersion: skill.version,
      installedAt: new Date().toISOString(),
      enabled: true,
    },
  });
}
