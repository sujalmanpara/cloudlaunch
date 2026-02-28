import { NextRequest, NextResponse } from "next/server";

// Mock data — in production, this comes from Prisma
const servers = [
  { id: "srv-1", name: "prod-eu-1", ip: "116.203.45.12", provider: "hetzner", region: "eu-central", os: "Ubuntu 22.04", status: "online", vcpu: 2, ram: 4, disk: 40, createdAt: "2025-12-01T10:00:00Z" },
  { id: "srv-2", name: "us-east-bot", ip: "143.198.67.201", provider: "digitalocean", region: "us-east", os: "Debian 12", status: "online", vcpu: 2, ram: 8, disk: 80, createdAt: "2026-01-15T08:30:00Z" },
  { id: "srv-3", name: "staging-vultr", ip: "45.76.112.89", provider: "vultr", region: "ap-south", os: "Ubuntu 24.04", status: "warning", vcpu: 2, ram: 4, disk: 50, createdAt: "2026-02-01T12:00:00Z" },
];

export async function GET() {
  return NextResponse.json({ servers });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { provider, name, ip, apiKey, plan, region, username, authType, sshKey, password } = body;

  if (!provider) {
    return NextResponse.json({ error: "Provider is required" }, { status: 400 });
  }

  // In production: provision via provider API or verify custom SSH
  const newServer = {
    id: `srv-${Date.now()}`,
    name: name || `${provider}-${Date.now()}`,
    ip: ip || "pending",
    provider,
    region: region || "unknown",
    os: "Ubuntu 22.04",
    status: "provisioning",
    vcpu: 2,
    ram: 4,
    disk: 40,
    createdAt: new Date().toISOString(),
  };

  // TODO: prisma.server.create({ data: newServer })
  // TODO: If provider !== 'custom', call provider API to provision
  // TODO: Queue SSH verification job via BullMQ

  return NextResponse.json({ server: newServer }, { status: 201 });
}
