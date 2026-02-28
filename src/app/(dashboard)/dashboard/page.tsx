"use client";

import { Bot, Activity, Zap, Clock, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatsCard } from "@/components/dashboard/stats-card";
import { AgentCard } from "@/components/dashboard/agent-card";
import Link from "next/link";

const stats = [
  { title: "Total Agents", value: "12", change: "+2 this month", changeType: "positive" as const, icon: Bot },
  { title: "Active Agents", value: "9", change: "75% of total", changeType: "neutral" as const, icon: Activity, iconColor: "text-blue-500" },
  { title: "API Calls Today", value: "14.2k", change: "+12% vs yesterday", changeType: "positive" as const, icon: Zap, iconColor: "text-amber-500" },
  { title: "Uptime", value: "99.8%", change: "Last 30 days", changeType: "neutral" as const, icon: Clock, iconColor: "text-violet-500" },
];

const agents = [
  { name: "support-bot", status: "online" as const, uptime: "14d 6h", lastActive: "Just now", region: "eu-central", channels: ["Telegram", "Discord"] },
  { name: "sales-assistant", status: "online" as const, uptime: "7d 12h", lastActive: "2m ago", region: "us-east", channels: ["WhatsApp"] },
  { name: "content-writer", status: "deploying" as const, uptime: "—", lastActive: "—", region: "eu-west", channels: ["Telegram"] },
  { name: "data-analyzer", status: "offline" as const, uptime: "0d", lastActive: "3h ago", region: "ap-south", channels: ["Discord"] },
];

const deployments = [
  { agent: "support-bot", version: "v2.4.1", status: "success", time: "2h ago" },
  { agent: "content-writer", version: "v1.0.0", status: "in-progress", time: "5m ago" },
  { agent: "sales-assistant", version: "v1.8.0", status: "success", time: "1d ago" },
  { agent: "data-analyzer", version: "v3.1.2", status: "failed", time: "2d ago" },
];

const usageData = [
  { day: "Mon", calls: 12400 },
  { day: "Tue", calls: 15200 },
  { day: "Wed", calls: 13800 },
  { day: "Thu", calls: 16100 },
  { day: "Fri", calls: 14200 },
  { day: "Sat", calls: 9800 },
  { day: "Sun", calls: 11300 },
];

const maxCalls = Math.max(...usageData.map((d) => d.calls));

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-zinc-400">Overview of your AI agent fleet</p>
        </div>
        <Link href="/dashboard/deploy">
          <Button className="bg-emerald-600 hover:bg-emerald-500 text-white">
            <Rocket className="w-4 h-4 mr-2" />
            Quick Deploy
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatsCard key={s.title} {...s} />
        ))}
      </div>

      {/* Agent Grid */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-3">Agent Status</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {agents.map((a) => (
            <AgentCard key={a.name} {...a} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Usage Chart */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <h3 className="text-sm font-medium text-white mb-4">API Calls — Last 7 Days</h3>
          <div className="flex items-end gap-2 h-32">
            {usageData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-emerald-600/20 rounded-sm relative group cursor-pointer"
                  style={{ height: `${(d.calls / maxCalls) * 100}%` }}
                >
                  <div
                    className="absolute bottom-0 w-full bg-emerald-500 rounded-sm transition-all"
                    style={{ height: "100%" }}
                  />
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-zinc-800 text-xs text-white px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                    {(d.calls / 1000).toFixed(1)}k
                  </div>
                </div>
                <span className="text-xs text-zinc-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Deployments */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <h3 className="text-sm font-medium text-white mb-4">Recent Deployments</h3>
          <div className="space-y-3">
            {deployments.map((d, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    d.status === "success" ? "bg-emerald-500" :
                    d.status === "in-progress" ? "bg-amber-500 animate-pulse" :
                    "bg-red-500"
                  }`} />
                  <span className="text-zinc-300">{d.agent}</span>
                  <span className="text-xs text-zinc-500">{d.version}</span>
                </div>
                <span className="text-xs text-zinc-500">{d.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
