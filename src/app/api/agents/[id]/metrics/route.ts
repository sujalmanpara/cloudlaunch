import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, notFound, badRequest, serverError } from "@/lib/auth-helper";
import { metricsQuerySchema } from "@/lib/validations";
import { connectSSH, getContainerStats } from "@/lib/deploy/ssh";

type Params = { params: { id: string } };

export async function GET(req: NextRequest, { params }: Params) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const searchParams = Object.fromEntries(req.nextUrl.searchParams);
    const parsed = metricsQuerySchema.safeParse(searchParams);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    const agent = await prisma.agent.findFirst({ where: { id: params.id, userId: user.id } });
    if (!agent) return notFound("Agent");

    // Get real-time stats from container
    const config = agent.config as Record<string, any>;
    let liveStats = null;

    try {
      const conn = await connectSSH({
        host: agent.vpsHost,
        port: config.vpsPort ?? 22,
        username: config.vpsUser ?? "root",
        privateKey: config.sshKey,
      });
      liveStats = await getContainerStats(conn, `openclaw-${agent.id}`);
      conn.end();
    } catch {
      // Live stats unavailable
    }

    // Get historical metrics from DB
    const periodMap: Record<string, number> = {
      "1h": 3600000, "6h": 21600000, "24h": 86400000,
      "7d": 604800000, "30d": 2592000000,
    };
    const since = new Date(Date.now() - (periodMap[parsed.data.period] ?? 86400000));

    const metrics = await prisma.agentMetric.findMany({
      where: { agentId: agent.id, timestamp: { gte: since } },
      orderBy: { timestamp: "asc" },
    });

    return NextResponse.json({
      live: liveStats,
      history: metrics,
      period: parsed.data.period,
    });
  } catch (e) {
    console.error("GET /api/agents/[id]/metrics error:", e);
    return serverError();
  }
}
