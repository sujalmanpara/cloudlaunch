"use client";

import { Plus, Server, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServerCard } from "@/components/servers/server-card";
import Link from "next/link";

const servers = [
  {
    id: "srv-1",
    name: "prod-eu-1",
    ip: "116.203.45.12",
    provider: "hetzner",
    region: "eu-central (Falkenstein)",
    os: "Ubuntu 22.04",
    status: "online" as const,
    cpu: 34,
    ram: 2.8,
    ramMax: 4,
    disk: 28,
    diskMax: 40,
  },
  {
    id: "srv-2",
    name: "us-east-bot",
    ip: "143.198.67.201",
    provider: "digitalocean",
    region: "us-east (NYC1)",
    os: "Debian 12",
    status: "online" as const,
    cpu: 67,
    ram: 6.1,
    ramMax: 8,
    disk: 45,
    diskMax: 80,
  },
  {
    id: "srv-3",
    name: "staging-vultr",
    ip: "45.76.112.89",
    provider: "vultr",
    region: "ap-south (Mumbai)",
    os: "Ubuntu 24.04",
    status: "warning" as const,
    cpu: 89,
    ram: 3.6,
    ramMax: 4,
    disk: 35,
    diskMax: 50,
  },
  {
    id: "srv-4",
    name: "dev-local",
    ip: "192.168.1.100",
    provider: "custom",
    region: "Local Network",
    os: "Arch Linux",
    status: "offline" as const,
    cpu: 0,
    ram: 0,
    ramMax: 16,
    disk: 120,
    diskMax: 500,
  },
  {
    id: "srv-5",
    name: "new-aws-node",
    ip: "—",
    provider: "aws",
    region: "eu-west (Ireland)",
    os: "Amazon Linux 2",
    status: "provisioning" as const,
    cpu: 0,
    ram: 0,
    ramMax: 2,
    disk: 0,
    diskMax: 20,
  },
];

export default function ServersPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Servers</h1>
          <p className="text-sm text-zinc-400">
            Manage your connected VPS infrastructure
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-white">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Link href="/servers/add">
            <Button size="sm" className="bg-violet-600 hover:bg-violet-700 text-white">
              <Plus className="mr-2 h-4 w-4" />
              Add Server
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Total Servers", value: servers.length },
          { label: "Online", value: servers.filter((s) => s.status === "online").length },
          { label: "Warnings", value: servers.filter((s) => s.status === "warning").length },
          { label: "Offline", value: servers.filter((s) => s.status === "offline").length },
        ].map((stat) => (
          <div key={stat.label} className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
            <p className="text-xs text-zinc-500">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Server grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {servers.map((server) => (
          <ServerCard key={server.id} {...server} />
        ))}

        {/* Add server placeholder */}
        <Link href="/servers/add">
          <div className="flex min-h-[220px] items-center justify-center rounded-xl border-2 border-dashed border-zinc-800 hover:border-violet-500/50 transition-colors cursor-pointer group">
            <div className="text-center">
              <Server className="mx-auto h-8 w-8 text-zinc-600 group-hover:text-violet-400 transition-colors" />
              <p className="mt-2 text-sm text-zinc-600 group-hover:text-violet-400 transition-colors">
                Add a server
              </p>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
