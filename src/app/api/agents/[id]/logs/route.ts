import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, notFound, badRequest, serverError } from "@/lib/auth-helper";
import { logsQuerySchema } from "@/lib/validations";
import { connectSSH, getContainerLogs } from "@/lib/deploy/ssh";

type Params = { params: { id: string } };

export async function GET(req: NextRequest, { params }: Params) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const searchParams = Object.fromEntries(req.nextUrl.searchParams);
    const parsed = logsQuerySchema.safeParse(searchParams);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    const agent = await prisma.agent.findFirst({ where: { id: params.id, userId: user.id } });
    if (!agent) return notFound("Agent");

    const config = agent.config as Record<string, any>;

    try {
      const conn = await connectSSH({
        host: agent.vpsHost,
        port: config.vpsPort ?? 22,
        username: config.vpsUser ?? "root",
        privateKey: config.sshKey,
      });

      const containerName = `openclaw-${agent.id}`;
      const raw = await getContainerLogs(conn, containerName, parsed.data.limit * parsed.data.page);
      conn.end();

      const lines = raw.split("\n").filter(Boolean);
      const start = (parsed.data.page - 1) * parsed.data.limit;
      const paginated = lines.slice(start, start + parsed.data.limit);

      return NextResponse.json({
        logs: paginated,
        page: parsed.data.page,
        total: lines.length,
      });
    } catch {
      // Fallback to stored deployment logs
      const deployments = await prisma.deployment.findMany({
        where: { agentId: agent.id },
        orderBy: { deployedAt: "desc" },
        take: 1,
      });

      return NextResponse.json({
        logs: deployments[0]?.logs ? (deployments[0].logs as string).split("\n") : [],
        page: 1,
        total: 0,
        source: "stored",
      });
    }
  } catch (e) {
    console.error("GET /api/agents/[id]/logs error:", e);
    return serverError();
  }
}
