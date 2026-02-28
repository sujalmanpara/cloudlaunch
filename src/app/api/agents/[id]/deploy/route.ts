import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, notFound, badRequest, serverError } from "@/lib/auth-helper";
import { deployAgentSchema } from "@/lib/validations";
import { connectSSH, installDocker, deployAgent, checkHealth } from "@/lib/deploy/ssh";

type Params = { params: { id: string } };

export async function POST(req: NextRequest, { params }: Params) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const body = await req.json().catch(() => ({}));
    const parsed = deployAgentSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    const agent = await prisma.agent.findFirst({ where: { id: params.id, userId: user.id } });
    if (!agent) return notFound("Agent");

    const config = agent.config as Record<string, any>;
    if (agent.status === "deploying" && !parsed.data.force) {
      return badRequest("Agent is already deploying. Use force=true to override.");
    }

    // Update status
    await prisma.agent.update({ where: { id: agent.id }, data: { status: "deploying" } });

    const deployment = await prisma.deployment.create({
      data: {
        agentId: agent.id,
        version: parsed.data.version,
        status: "in_progress",
        logs: "Starting deployment...\n",
      },
    });

    // Deploy in background (don't block the response)
    (async () => {
      try {
        const conn = await connectSSH({
          host: agent.vpsHost,
          port: config.vpsPort ?? 22,
          username: config.vpsUser ?? "root",
          privateKey: config.sshKey,
        });

        await installDocker(conn);
        const containerName = `openclaw-${agent.id}`;
        await deployAgent(conn, {
          agentId: agent.id,
          version: parsed.data.version,
          envVars: config.envVars ?? {},
          containerName,
        });

        const healthy = await checkHealth(conn, containerName);
        conn.end();

        await prisma.deployment.update({
          where: { id: deployment.id },
          data: { status: healthy ? "success" : "unhealthy", logs: { append: "Deployment complete.\n" } },
        });
        await prisma.agent.update({
          where: { id: agent.id },
          data: { status: healthy ? "running" : "unhealthy" },
        });
      } catch (err) {
        await prisma.deployment.update({
          where: { id: deployment.id },
          data: { status: "failed", logs: { append: `Error: ${(err as Error).message}\n` } },
        });
        await prisma.agent.update({ where: { id: agent.id }, data: { status: "error" } });
      }
    })();

    return NextResponse.json({ deployment, message: "Deployment started" }, { status: 202 });
  } catch (e) {
    console.error("POST /api/agents/[id]/deploy error:", e);
    return serverError();
  }
}
