"use server";

import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth-helper";
import { updateAgentSchema } from "@/lib/validations";
import { connectSSH, deployAgent as sshDeploy, restartContainer, stopAndRemove, installDocker, checkHealth } from "@/lib/deploy/ssh";
import { revalidatePath } from "next/cache";

async function getAgentForUser(agentId: string) {
  const user = await getAuthenticatedUser();
  if (!user) throw new Error("Unauthorized");
  const agent = await prisma.agent.findFirst({ where: { id: agentId, userId: user.id } });
  if (!agent) throw new Error("Agent not found");
  return { user, agent };
}

function getSSHConfig(agent: any) {
  const config = agent.config as Record<string, any>;
  return {
    host: agent.vpsHost,
    port: config.vpsPort ?? 22,
    username: config.vpsUser ?? "root",
    privateKey: config.sshKey,
  };
}

export async function deployAgentAction(agentId: string, version = "latest") {
  const { agent } = await getAgentForUser(agentId);
  const config = agent.config as Record<string, any>;

  await prisma.agent.update({ where: { id: agentId }, data: { status: "deploying" } });

  try {
    const conn = await connectSSH(getSSHConfig(agent));
    await installDocker(conn);
    await sshDeploy(conn, {
      agentId,
      version,
      envVars: config.envVars ?? {},
      containerName: `openclaw-${agentId}`,
    });
    const healthy = await checkHealth(conn, `openclaw-${agentId}`);
    conn.end();

    await prisma.agent.update({
      where: { id: agentId },
      data: { status: healthy ? "running" : "unhealthy" },
    });

    revalidatePath("/dashboard/agents");
    return { success: true, status: healthy ? "running" : "unhealthy" };
  } catch (err) {
    await prisma.agent.update({ where: { id: agentId }, data: { status: "error" } });
    throw err;
  }
}

export async function restartAgentAction(agentId: string) {
  const { agent } = await getAgentForUser(agentId);

  const conn = await connectSSH(getSSHConfig(agent));
  await restartContainer(conn, `openclaw-${agentId}`);
  const healthy = await checkHealth(conn, `openclaw-${agentId}`);
  conn.end();

  await prisma.agent.update({
    where: { id: agentId },
    data: { status: healthy ? "running" : "unhealthy" },
  });

  revalidatePath("/dashboard/agents");
  return { success: true, status: healthy ? "running" : "unhealthy" };
}

export async function deleteAgentAction(agentId: string) {
  const { agent } = await getAgentForUser(agentId);

  try {
    const conn = await connectSSH(getSSHConfig(agent));
    await stopAndRemove(conn, `openclaw-${agentId}`);
    conn.end();
  } catch {
    // Container might not exist, continue with DB cleanup
  }

  await prisma.deployment.deleteMany({ where: { agentId } });
  await prisma.agentMetric.deleteMany({ where: { agentId } });
  await prisma.agent.delete({ where: { id: agentId } });

  revalidatePath("/dashboard/agents");
  return { success: true };
}

export async function updateAgentAction(agentId: string, data: unknown) {
  const { agent } = await getAgentForUser(agentId);

  const parsed = updateAgentSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.issues[0].message);

  const existing = agent.config as Record<string, unknown>;

  await prisma.agent.update({
    where: { id: agentId },
    data: {
      ...(parsed.data.name && { name: parsed.data.name }),
      ...(parsed.data.customDomain && { customDomain: parsed.data.customDomain }),
      config: {
        ...existing,
        ...(parsed.data.openclawVersion && { openclawVersion: parsed.data.openclawVersion }),
        ...(parsed.data.envVars && { envVars: parsed.data.envVars }),
        ...(parsed.data.channels && { channels: parsed.data.channels }),
      },
    },
  });

  revalidatePath("/dashboard/agents");
  return { success: true };
}
