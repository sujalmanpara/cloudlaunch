import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, badRequest, serverError } from "@/lib/auth-helper";
import { createAgentSchema } from "@/lib/validations";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const agents = await prisma.agent.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ agents });
  } catch (e) {
    console.error("GET /api/agents error:", e);
    return serverError();
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const body = await req.json();
    const parsed = createAgentSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    // Check agent limit based on plan
    const subscription = await prisma.subscription.findFirst({
      where: { userId: user.id, status: "active" },
    });

    const limits: Record<string, number> = { free: 1, starter: 3, pro: 10, team: 999 };
    const plan = subscription?.plan ?? "free";
    const agentCount = await prisma.agent.count({ where: { userId: user.id } });

    if (agentCount >= (limits[plan] ?? 1)) {
      return badRequest(`Agent limit reached for ${plan} plan. Upgrade to add more.`);
    }

    const agent = await prisma.agent.create({
      data: {
        userId: user.id,
        name: parsed.data.name,
        vpsHost: parsed.data.vpsHost,
        region: parsed.data.region,
        status: "created",
        config: {
          vpsProvider: parsed.data.vpsProvider,
          vpsUser: parsed.data.vpsUser,
          vpsPort: parsed.data.vpsPort,
          sshKeyId: parsed.data.sshKeyId,
          openclawVersion: parsed.data.openclawVersion,
          envVars: parsed.data.envVars ?? {},
          channels: parsed.data.channels ?? [],
        },
      },
    });

    return NextResponse.json({ agent }, { status: 201 });
  } catch (e) {
    console.error("POST /api/agents error:", e);
    return serverError();
  }
}
