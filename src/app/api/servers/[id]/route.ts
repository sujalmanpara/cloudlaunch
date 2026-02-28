import { NextRequest, NextResponse } from "next/server";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  // TODO: prisma.server.findUnique({ where: { id } })
  const server = {
    id,
    name: "prod-eu-1",
    ip: "116.203.45.12",
    provider: "hetzner",
    region: "eu-central (Falkenstein)",
    os: "Ubuntu 22.04",
    status: "online",
    vcpu: 2,
    ram: 4,
    disk: 40,
    createdAt: "2025-12-01T10:00:00Z",
    agents: [
      { id: "agent-1", name: "support-bot", status: "running", uptime: "14d 6h" },
      { id: "agent-2", name: "sales-assistant", status: "running", uptime: "7d 12h" },
    ],
    firewall: [
      { port: "22/tcp", source: "0.0.0.0/0", action: "allow", desc: "SSH" },
      { port: "80/tcp", source: "0.0.0.0/0", action: "allow", desc: "HTTP" },
      { port: "443/tcp", source: "0.0.0.0/0", action: "allow", desc: "HTTPS" },
    ],
    network: {
      inbound: "12.4 GB",
      outbound: "8.7 GB",
      bandwidth: "1 Gbps",
      ipv6: "2a01:4f8::1",
    },
  };

  return NextResponse.json({ server });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  // TODO: prisma.server.delete({ where: { id } })
  // TODO: If managed provider, call provider API to destroy server
  // TODO: Stop all running agents on this server first

  return NextResponse.json({ success: true, message: `Server ${id} deleted` });
}
