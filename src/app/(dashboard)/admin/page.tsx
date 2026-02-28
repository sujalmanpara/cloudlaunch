"use client";

import { Shield, AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { StatsOverview } from "@/components/admin/stats-overview";
import { RevenueChart } from "@/components/admin/revenue-chart";

const activityFeed = [
  { id: "1", type: "signup", message: "New user john@example.com signed up", time: "2 min ago" },
  { id: "2", type: "deploy", message: "Agent 'SupportBot' deployed by alice@co.com", time: "5 min ago" },
  { id: "3", type: "payment", message: "Payment of $29 received from bob@dev.io", time: "12 min ago" },
  { id: "4", type: "alert", message: "Agent 'DataSync' crashed — auto-restarting", time: "18 min ago" },
  { id: "5", type: "upgrade", message: "maria@startup.co upgraded to Pro plan", time: "25 min ago" },
  { id: "6", type: "ticket", message: "New support ticket #482 — billing issue", time: "32 min ago" },
];

const healthIndicators = [
  { name: "API", status: "operational" as const },
  { name: "Database", status: "operational" as const },
  { name: "Deploy Pipeline", status: "operational" as const },
  { name: "WebSocket", status: "degraded" as const },
  { name: "Email Service", status: "operational" as const },
];

const statusIcon = {
  operational: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />,
  degraded: <AlertCircle className="w-3.5 h-3.5 text-amber-400" />,
  down: <AlertCircle className="w-3.5 h-3.5 text-red-400" />,
};

export default function AdminPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <Shield className="w-6 h-6 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
          <p className="text-sm text-zinc-400">Platform overview and management</p>
        </div>
      </div>

      <StatsOverview />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart type="revenue" title="Revenue (Last 30 Days)" />
        <RevenueChart type="signups" title="New Signups (Last 30 Days)" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-lg p-5">
          <h3 className="text-sm font-medium text-zinc-300 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {activityFeed.map((item) => (
              <div key={item.id} className="flex items-start gap-3 py-2 border-b border-zinc-800/50 last:border-0">
                <Clock className="w-3.5 h-3.5 text-zinc-500 mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-300 truncate">{item.message}</p>
                  <p className="text-xs text-zinc-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
          <h3 className="text-sm font-medium text-zinc-300 mb-4">System Health</h3>
          <div className="space-y-3">
            {healthIndicators.map((h) => (
              <div key={h.name} className="flex items-center justify-between py-1.5">
                <span className="text-sm text-zinc-300">{h.name}</span>
                <div className="flex items-center gap-1.5">
                  {statusIcon[h.status]}
                  <span className="text-xs text-zinc-400 capitalize">{h.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
