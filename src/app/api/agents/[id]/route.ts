import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, notFound, badRequest, serverError } from "@/lib/auth-helper";
import { updateAgentSchema } from "@/lib/validations";

type Params = { params: { id: string } };

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const agent = await prisma.agent.findFirst({
      where: { id: params.id, userId: user.id },
      include: { deployments: { take: 5, orderBy: { deployedAt: "desc" } } },
    });

    if (!agent) return notFound("Agent");
    return NextResponse.json({ agent });
  } catch (e) {
    console.error("GET /api/agents/[id] error:", e);
    return serverError();
  }
}

export async function PATCH(req: NextRequest, { params }: Params) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const body = await req.json();
    const parsed = updateAgentSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    const existing = await prisma.agent.findFirst({ where: { id: params.id, userId: user.id } });
    if (!existing) return notFound("Agent");

    const agent = await prisma.agent.update({
      where: { id: params.id },
      data: {
        ...(parsed.data.name && { name: parsed.data.name }),
        ...(parsed.data.customDomain && { customDomain: parsed.data.customDomain }),
        config: {
          ...(existing.config as Record<string, unknown>),
          ...(parsed.data.openclawVersion && { openclawVersion: parsed.data.openclawVersion }),
          ...(parsed.data.envVars && { envVars: parsed.data.envVars }),
          ...(parsed.data.channels && { channels: parsed.data.channels }),
        },
      },
    });

    return NextResponse.json({ agent });
  } catch (e) {
    console.error("PATCH /api/agents/[id] error:", e);
    return serverError();
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const agent = await prisma.agent.findFirst({ where: { id: params.id, userId: user.id } });
    if (!agent) return notFound("Agent");

    await prisma.agent.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("DELETE /api/agents/[id] error:", e);
    return serverError();
  }
}
