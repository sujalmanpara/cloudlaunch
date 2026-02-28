import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Users
  const admin = await prisma.user.upsert({
    where: { email: "admin@cloudlaunch.dev" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@cloudlaunch.dev",
      role: "admin",
      onboardingCompleted: true,
      image: "https://avatars.githubusercontent.com/u/1?v=4",
    },
  });

  const demo = await prisma.user.upsert({
    where: { email: "demo@cloudlaunch.dev" },
    update: {},
    create: {
      name: "Demo User",
      email: "demo@cloudlaunch.dev",
      role: "user",
      onboardingCompleted: true,
      image: "https://avatars.githubusercontent.com/u/2?v=4",
    },
  });

  // Servers
  const server1 = await prisma.server.create({
    data: {
      userId: demo.id,
      provider: "hetzner",
      ip: "49.12.100.42",
      region: "eu-central",
      specs: { cpu: 2, ram: 4096, disk: 40, type: "cx21" },
      status: "active",
      lastHealthCheck: new Date(),
    },
  });

  const server2 = await prisma.server.create({
    data: {
      userId: demo.id,
      provider: "digitalocean",
      ip: "134.209.50.18",
      region: "nyc1",
      specs: { cpu: 1, ram: 2048, disk: 50, type: "s-1vcpu-2gb" },
      status: "active",
      lastHealthCheck: new Date(),
    },
  });

  // Agents
  const agent1 = await prisma.agent.create({
    data: {
      userId: demo.id,
      name: "Support Bot",
      status: "running",
      serverId: server1.id,
      version: "2.1.0",
      config: { model: "gpt-4", temperature: 0.7, maxTokens: 2000 },
      channels: ["discord", "telegram"],
    },
  });

  const agent2 = await prisma.agent.create({
    data: {
      userId: demo.id,
      name: "Sales Assistant",
      status: "stopped",
      serverId: server2.id,
      version: "1.3.0",
      config: { model: "claude-3", temperature: 0.5 },
      channels: ["slack", "whatsapp"],
    },
  });

  // Deployments
  await prisma.deployment.createMany({
    data: [
      { agentId: agent1.id, version: "2.1.0", status: "success", logs: "Build completed in 34s\nDeployed successfully", startedAt: new Date("2026-02-25T10:00:00Z"), completedAt: new Date("2026-02-25T10:01:00Z") },
      { agentId: agent1.id, version: "2.0.0", status: "success", logs: "Build completed in 41s\nDeployed successfully", startedAt: new Date("2026-02-20T14:00:00Z"), completedAt: new Date("2026-02-20T14:01:00Z") },
      { agentId: agent2.id, version: "1.3.0", status: "failed", logs: "Build failed: missing env var OPENAI_API_KEY", startedAt: new Date("2026-02-27T09:00:00Z") },
    ],
  });

  // Subscription
  await prisma.subscription.create({
    data: {
      userId: demo.id,
      stripeId: "sub_demo_1234567890",
      plan: "pro",
      status: "active",
      currentPeriodEnd: new Date("2026-03-28T00:00:00Z"),
    },
  });

  // API Key
  const keyHash = await hash("cl_live_demo_key_1234567890abcdef", 10);
  await prisma.apiKey.create({
    data: {
      userId: demo.id,
      name: "Production Key",
      keyHash,
      prefix: "cl_live_",
      permissions: ["agents:read", "agents:write", "deployments:create"],
      lastUsed: new Date(),
    },
  });

  // Affiliate
  await prisma.affiliate.create({
    data: {
      userId: demo.id,
      code: "DEMO2026",
      earnings: 245.5,
      payoutTotal: 100.0,
    },
  });

  // Notifications
  await prisma.notification.createMany({
    data: [
      { userId: demo.id, type: "deployment", title: "Deployment successful", body: "Support Bot v2.1.0 deployed successfully", read: true },
      { userId: demo.id, type: "billing", title: "Invoice paid", body: "Your Pro plan invoice of $29.00 has been paid", read: true },
      { userId: demo.id, type: "alert", title: "High CPU usage", body: "Server eu-central is experiencing high CPU (92%)", read: false },
      { userId: demo.id, type: "deployment", title: "Deployment failed", body: "Sales Assistant v1.3.0 deployment failed", read: false },
    ],
  });

  // Support Ticket
  await prisma.supportTicket.create({
    data: {
      userId: demo.id,
      subject: "Cannot connect agent to Discord",
      status: "in_progress",
      priority: "high",
      messages: [
        { from: "user", text: "My Discord bot token seems correct but the agent won't connect.", ts: "2026-02-26T15:00:00Z" },
        { from: "support", text: "Can you check if the bot has the MESSAGE_CONTENT intent enabled?", ts: "2026-02-26T16:30:00Z" },
      ],
    },
  });

  // Usage Records
  const now = new Date();
  for (let i = 0; i < 24; i++) {
    const recordedAt = new Date(now.getTime() - i * 3600000);
    await prisma.usageRecord.createMany({
      data: [
        { userId: demo.id, agentId: agent1.id, metric: "cpu", value: 15 + Math.random() * 60, recordedAt },
        { userId: demo.id, agentId: agent1.id, metric: "memory", value: 200 + Math.random() * 300, recordedAt },
        { userId: demo.id, agentId: agent1.id, metric: "bandwidth", value: Math.random() * 50, recordedAt },
      ],
    });
  }

  // Blog Posts
  await prisma.blogPost.createMany({
    data: [
      {
        slug: "introducing-cloudlaunch",
        title: "Introducing CloudLaunch: Deploy AI Agents in Minutes",
        excerpt: "We're excited to launch CloudLaunch — the easiest way to deploy and manage AI agents in the cloud.",
        content: "# Introducing CloudLaunch\n\nToday we're launching CloudLaunch, a platform that makes deploying AI agents as simple as pushing a button...",
        published: true,
        publishedAt: new Date("2026-02-01"),
      },
      {
        slug: "scaling-ai-agents",
        title: "How to Scale Your AI Agents for Production",
        excerpt: "Learn best practices for scaling AI agents from prototype to production workloads.",
        content: "# Scaling AI Agents\n\nMoving from a prototype to a production-ready AI agent requires careful planning...",
        published: true,
        publishedAt: new Date("2026-02-15"),
      },
    ],
  });

  // Backups
  await prisma.backup.createMany({
    data: [
      { agentId: agent1.id, size: BigInt(52428800), status: "completed", downloadUrl: "https://backups.cloudlaunch.dev/demo/backup-001.tar.gz" },
      { agentId: agent1.id, size: BigInt(48234567), status: "completed", downloadUrl: "https://backups.cloudlaunch.dev/demo/backup-002.tar.gz" },
    ],
  });

  // Team
  const team = await prisma.team.create({
    data: {
      name: "Demo Team",
      ownerId: demo.id,
      plan: "pro",
    },
  });

  await prisma.teamMember.createMany({
    data: [
      { teamId: team.id, userId: demo.id, role: "owner" },
      { teamId: team.id, userId: admin.id, role: "admin" },
    ],
  });

  console.log("✅ Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
