"use client";

import Link from "next/link";
import { Server, Wifi, WifiOff, AlertTriangle } from "lucide-react";
import { ResourceGauge } from "./resource-gauge";
import { cn } from "@/lib/utils";

const providerLogos: Record<string, string> = {
  hetzner: "🟧",
  digitalocean: "🔵",
  vultr: "🟦",
  ovh: "⬜",
  aws: "🟠",
  custom: "🖥️",
};

interface ServerCardProps {
  id: string;
  name: string;
  ip: string;
  provider: string;
  region: string;
  os: string;
  status: "online" | "offline" | "warning" | "provisioning";
  cpu: number;
  ram: number;
  ramMax: number;
  disk: number;
  diskMax: number;
}

const statusConfig = {
  online: { icon: Wifi, color: "text-emerald-400", bg: "bg-emerald-400/10", label: "Online", dot: "bg-emerald-400" },
  offline: { icon: WifiOff, color: "text-zinc-500", bg: "bg-zinc-500/10", label: "Offline", dot: "bg-zinc-500" },
  warning: { icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-400/10", label: "Warning", dot: "bg-amber-400" },
  provisioning: { icon: Server, color: "text-violet-400", bg: "bg-violet-400/10", label: "Provisioning", dot: "bg-violet-400 animate-pulse" },
};

export function ServerCard({ id, name, ip, provider, region, os, status, cpu, ram, ramMax, disk, diskMax }: ServerCardProps) {
  const s = statusConfig[status];
  const Icon = s.icon;

  return (
    <Link href={`/servers/${id}`}>
      <div className="group rounded-xl border border-zinc-800 bg-zinc-900/50 p-5 hover:border-violet-500/50 hover:bg-zinc-900 transition-all cursor-pointer">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{providerLogos[provider] || "🖥️"}</span>
            <div>
              <h3 className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">{name}</h3>
              <p className="text-xs text-zinc-500 font-mono">{ip}</p>
            </div>
          </div>
          <div className={cn("flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs", s.bg, s.color)}>
            <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
            {s.label}
          </div>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-3 mb-4 text-xs text-zinc-500">
          <span>{region}</span>
          <span>•</span>
          <span>{os}</span>
        </div>

        {/* Resources */}
        <div className="space-y-2">
          <ResourceGauge label="CPU" value={cpu} max={100} unit="%" size="sm" />
          <ResourceGauge label="RAM" value={ram} max={ramMax} unit=" GB" size="sm" />
          <ResourceGauge label="Disk" value={disk} max={diskMax} unit=" GB" size="sm" />
        </div>
      </div>
    </Link>
  );
}
