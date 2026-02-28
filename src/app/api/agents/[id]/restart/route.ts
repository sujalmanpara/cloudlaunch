import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, notFound, serverError } from "@/lib/auth-helper";
import { connectSSH, restartContainer, checkHealth } from "@/lib/deploy/ssh";

type Params = { params: { id: string } };

export async function POST(_req: NextRequest, { params }: Params) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const agent = await prisma.agent.findFirst({ where: { id: params.id, userId: user.id } });
    if (!agent) return notFound("Agent");

    const config = agent.config as Record<string, any>;
    const conn = await connectSSH({
      host: agent.vpsHost,
      port: config.vpsPort ?? 22,
      username: config.vpsUser ?? "root",
      privateKey: config.sshKey,
    });

    const containerName = `openclaw-${agent.id}`;
    await restartContainer(conn, containerName);
    const healthy = await checkHealth(conn, containerName);
    conn.end();

    await prisma.agent.update({
      where: { id: agent.id },
      data: { status: healthy ? "running" : "unhealthy" },
    });

    return NextResponse.json({ success: true, status: healthy ? "running" : "unhealthy" });
  } catch (e) {
    console.error("POST /api/agents/[id]/restart error:", e);
    return serverError();
  }
}
