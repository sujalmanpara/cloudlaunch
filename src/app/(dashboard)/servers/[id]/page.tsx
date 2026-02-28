"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, Power, RotateCcw, Trash2, Shield, Bot,
  Cpu, HardDrive, MemoryStick, Network, Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResourceGauge } from "@/components/servers/resource-gauge";
import { Terminal } from "@/components/servers/terminal";
import { cn } from "@/lib/utils";

const serverData: Record<string, any> = {
  "srv-1": {
    name: "prod-eu-1", ip: "116.203.45.12", provider: "hetzner", region: "eu-central (Falkenstein)",
    os: "Ubuntu 22.04", status: "online", vcpu: 2, ram: 4, disk: 40,
    agents: [
      { name: "support-bot", status: "running", uptime: "14d 6h" },
      { name: "sales-assistant", status: "running", uptime: "7d 12h" },
    ],
    firewall: [
      { port: "22/tcp", source: "0.0.0.0/0", action: "allow", desc: "SSH" },
      { port: "80/tcp", source: "0.0.0.0/0", action: "allow", desc: "HTTP" },
      { port: "443/tcp", source: "0.0.0.0/0", action: "allow", desc: "HTTPS" },
    ],
  },
};

function MetricChart({ data, color, label }: { data: number[]; color: string; label: string }) {
  const max = Math.max(...data, 1);
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-zinc-400">{label}</span>
        <span className="text-sm font-mono text-white">{data[data.length - 1]}%</span>
      </div>
      <div className="flex items-end gap-0.5 h-16">
        {data.map((v, i) => (
          <div
            key={i}
            className={cn("flex-1 rounded-t transition-all", color)}
            style={{ height: `${(v / max) * 100}%`, opacity: 0.4 + (i / data.length) * 0.6 }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ServerDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const server = serverData[id] || serverData["srv-1"];

  const [cpuHistory, setCpuHistory] = useState<number[]>([25, 30, 28, 45, 38, 42, 35, 34, 40, 37, 32, 34]);
  const [ramHistory, setRamHistory] = useState<number[]>([60, 62, 58, 65, 70, 68, 72, 70, 65, 68, 71, 70]);
  const [diskHistory] = useState<number[]>([70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70, 70]);

  // Simulate live metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuHistory((prev) => [...prev.slice(1), Math.floor(Math.random() * 40 + 20)]);
      setRamHistory((prev) => [...prev.slice(1), Math.floor(Math.random() * 15 + 60)]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Back */}
      <Link href="/servers" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to Servers
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white">{server.name}</h1>
            <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Online
            </span>
          </div>
          <p className="text-sm text-zinc-400 font-mono mt-1">{server.ip} • {server.region} • {server.os}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-white">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reboot
          </Button>
          <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 hover:text-white">
            <Power className="mr-2 h-4 w-4" />
            Shutdown
          </Button>
          <Button variant="outline" size="sm" className="border-red-800/50 text-red-400 hover:bg-red-500/10 hover:text-red-300">
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      {/* Real-time metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <MetricChart data={cpuHistory} color="bg-violet-500" label="CPU Usage" />
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <MetricChart data={ramHistory} color="bg-blue-500" label="RAM Usage" />
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <MetricChart data={diskHistory} color="bg-amber-500" label="Disk Usage" />
        </div>
      </div>

      {/* Resource gauges */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 space-y-3">
        <h2 className="text-sm font-semibold text-white mb-3">Resource Allocation</h2>
        <ResourceGauge label="CPU" value={cpuHistory[cpuHistory.length - 1]} max={100} unit="%" />
        <ResourceGauge label="RAM" value={2.8} max={server.ram} unit=" GB" />
        <ResourceGauge label="Disk" value={28} max={server.disk} unit=" GB" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Running agents */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Bot className="h-4 w-4 text-violet-400" />
              Running Agents
            </h2>
            <Link href="/deploy">
              <Button size="sm" variant="outline" className="border-zinc-700 text-zinc-400 hover:text-white text-xs">
                Deploy New
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {server.agents.map((agent: any) => (
              <div key={agent.name} className="flex items-center justify-between rounded-lg bg-zinc-800/50 p-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10">
                    <Bot className="h-4 w-4 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{agent.name}</p>
                    <p className="text-xs text-zinc-500">Uptime: {agent.uptime}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {agent.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Network stats */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
            <Network className="h-4 w-4 text-blue-400" />
            Network
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Inbound", value: "12.4 GB", sub: "this month" },
              { label: "Outbound", value: "8.7 GB", sub: "this month" },
              { label: "Bandwidth", value: "1 Gbps", sub: "max" },
              { label: "IPv6", value: "Enabled", sub: "2a01:4f8::1" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-lg bg-zinc-800/50 p-3">
                <p className="text-xs text-zinc-500">{stat.label}</p>
                <p className="text-sm font-semibold text-white">{stat.value}</p>
                <p className="text-xs text-zinc-600">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Firewall */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
        <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
          <Shield className="h-4 w-4 text-amber-400" />
          Firewall Rules
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 text-xs">
                <th className="pb-2 text-left font-medium">Port</th>
                <th className="pb-2 text-left font-medium">Source</th>
                <th className="pb-2 text-left font-medium">Action</th>
                <th className="pb-2 text-left font-medium">Description</th>
              </tr>
            </thead>
            <tbody className="text-zinc-300">
              {server.firewall.map((rule: any, i: number) => (
                <tr key={i} className="border-b border-zinc-800/50">
                  <td className="py-2 font-mono text-xs">{rule.port}</td>
                  <td className="py-2 font-mono text-xs">{rule.source}</td>
                  <td className="py-2">
                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-400">{rule.action}</span>
                  </td>
                  <td className="py-2 text-zinc-500 text-xs">{rule.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SSH Terminal */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">SSH Terminal</h2>
        <Terminal serverId={id} />
      </div>
    </div>
  );
}
