"use client";

import { useParams } from "next/navigation";
import { ArrowLeft, User, CreditCard, Bot, Activity, UserCog, DollarSign, Shield } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const mockUser = {
  id: "u1",
  name: "Alice Chen",
  email: "alice@startup.io",
  avatar: null,
  plan: "pro",
  status: "active" as const,
  joinedAt: "2025-08-15",
  lastActive: "2026-02-27",
  credits: 42,
  subscriptionHistory: [
    { date: "2025-08-15", action: "Signed up — Free plan" },
    { date: "2025-09-01", action: "Upgraded to Starter ($9/mo)" },
    { date: "2025-11-15", action: "Upgraded to Pro ($29/mo)" },
  ],
  agents: [
    { id: "a1", name: "SupportBot", status: "running", channel: "Discord" },
    { id: "a2", name: "SalesHelper", status: "running", channel: "Telegram" },
    { id: "a3", name: "DataSync", status: "stopped", channel: "Slack" },
  ],
  activityLog: [
    { time: "2h ago", event: "Deployed agent SupportBot v2.1" },
    { time: "1d ago", event: "Updated billing info" },
    { time: "3d ago", event: "Created new agent DataSync" },
    { time: "1w ago", event: "Changed password" },
  ],
};

const statusDot: Record<string, string> = {
  running: "text-emerald-400",
  stopped: "text-zinc-500",
  error: "text-red-400",
};

export default function AdminUserDetailPage() {
  const { id } = useParams();

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <Link href="/admin/users" className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Users
      </Link>

      {/* Profile Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-purple-900/30 rounded-full flex items-center justify-center">
            <User className="w-7 h-7 text-purple-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">{mockUser.name}</h1>
            <p className="text-sm text-zinc-400">{mockUser.email}</p>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-xs bg-purple-900/50 text-purple-400 px-2 py-0.5 rounded-full font-medium">{mockUser.plan}</span>
              <span className="text-xs text-emerald-400">● {mockUser.status}</span>
              <span className="text-xs text-zinc-500">Joined {mockUser.joinedAt}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          {[
            { label: "Impersonate", icon: UserCog, color: "bg-indigo-600 hover:bg-indigo-500" },
            { label: "Add Credits", icon: DollarSign, color: "bg-zinc-700 hover:bg-zinc-600" },
            { label: "Change Plan", icon: CreditCard, color: "bg-zinc-700 hover:bg-zinc-600" },
          ].map(({ label, icon: Ic, color }) => (
            <button key={label} className={cn("flex items-center gap-1.5 px-3 py-1.5 text-sm text-white rounded-md transition-colors", color)}>
              <Ic className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Subscription History */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
          <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-purple-400" /> Subscription History
          </h3>
          <div className="space-y-3">
            {mockUser.subscriptionHistory.map((s, i) => (
              <div key={i} className="flex items-start gap-3 py-1.5 border-b border-zinc-800/50 last:border-0">
                <span className="text-xs text-zinc-500 w-20 shrink-0">{s.date}</span>
                <span className="text-sm text-zinc-300">{s.action}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Agents */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
          <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
            <Bot className="w-4 h-4 text-indigo-400" /> Agents ({mockUser.agents.length})
          </h3>
          <div className="space-y-2">
            {mockUser.agents.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-2 px-3 bg-zinc-800/50 rounded-md">
                <div>
                  <span className="text-sm text-white font-medium">{a.name}</span>
                  <span className="text-xs text-zinc-500 ml-2">{a.channel}</span>
                </div>
                <span className={cn("text-xs font-medium", statusDot[a.status])}>● {a.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Log */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 lg:col-span-2">
          <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" /> Activity Log
          </h3>
          <div className="space-y-2">
            {mockUser.activityLog.map((a, i) => (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-zinc-800/50 last:border-0">
                <span className="text-xs text-zinc-500 w-16 shrink-0">{a.time}</span>
                <span className="text-sm text-zinc-300">{a.event}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
