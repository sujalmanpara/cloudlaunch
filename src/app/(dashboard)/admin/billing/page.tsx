"use client";

import { DollarSign, TrendingUp, TrendingDown, PieChart as PieChartIcon, AlertTriangle, RotateCcw } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

const metrics = [
  { label: "MRR", value: "$48,290", change: "+15.3%", type: "positive" as const, icon: DollarSign },
  { label: "ARR", value: "$579,480", change: "+15.3%", type: "positive" as const, icon: TrendingUp },
  { label: "Churn Rate", value: "2.4%", change: "-0.3%", type: "positive" as const, icon: TrendingDown },
  { label: "ARPU", value: "$16.96", change: "+2.1%", type: "positive" as const, icon: DollarSign },
];

const planDistribution = [
  { name: "Free", value: 1240, color: "#52525b" },
  { name: "Starter", value: 890, color: "#4f46e5" },
  { name: "Pro", value: 520, color: "#7c3aed" },
  { name: "Team", value: 165, color: "#f59e0b" },
  { name: "Enterprise", value: 32, color: "#10b981" },
];

const failedPayments = [
  { id: "fp1", user: "dan@freelance.dev", amount: "$9.00", plan: "Starter", date: "Feb 26, 2026", retries: 2 },
  { id: "fp2", user: "mark@company.co", amount: "$29.00", plan: "Pro", date: "Feb 25, 2026", retries: 1 },
  { id: "fp3", user: "lisa@agency.io", amount: "$79.00", plan: "Team", date: "Feb 24, 2026", retries: 3 },
];

const refunds = [
  { id: "r1", user: "tom@test.com", amount: "$29.00", reason: "Accidental charge", date: "Feb 22, 2026", status: "pending" },
  { id: "r2", user: "jane@co.uk", amount: "$9.00", reason: "Service issue", date: "Feb 20, 2026", status: "processed" },
];

export default function AdminBillingPage() {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <DollarSign className="w-6 h-6 text-emerald-500" />
        <div>
          <h1 className="text-2xl font-bold text-white">Revenue Dashboard</h1>
          <p className="text-sm text-zinc-400">Financial metrics and billing management</p>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-zinc-400">{m.label}</span>
                <Icon className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="text-2xl font-bold text-white">{m.value}</div>
              <p className="text-xs mt-1 text-emerald-400">{m.change} from last month</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Plan Distribution */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
          <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
            <PieChartIcon className="w-4 h-4 text-purple-400" /> Plan Distribution
          </h3>
          <div className="flex items-center gap-6">
            <div className="h-[200px] w-[200px]">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={planDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" strokeWidth={2} stroke="#0a0a0a">
                    {planDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#27272a", border: "1px solid #3f3f46", borderRadius: "6px", color: "#fff", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {planDistribution.map((p) => (
                <div key={p.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: p.color }} />
                  <span className="text-sm text-zinc-300">{p.name}</span>
                  <span className="text-xs text-zinc-500">({p.value})</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Failed Payments */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
          <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> Failed Payments
          </h3>
          <div className="space-y-2">
            {failedPayments.map((fp) => (
              <div key={fp.id} className="flex items-center justify-between py-2 px-3 bg-zinc-800/50 rounded-md">
                <div>
                  <p className="text-sm text-zinc-300">{fp.user}</p>
                  <p className="text-xs text-zinc-500">{fp.plan} — {fp.date} — {fp.retries} retries</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-white">{fp.amount}</span>
                  <button className="p-1.5 hover:bg-zinc-700 rounded transition-colors" title="Retry">
                    <RotateCcw className="w-3.5 h-3.5 text-zinc-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Refunds */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
        <h3 className="text-sm font-medium text-zinc-300 mb-4">Refund Management</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400">
                <th className="px-4 py-2 text-left font-medium">User</th>
                <th className="px-4 py-2 text-left font-medium">Amount</th>
                <th className="px-4 py-2 text-left font-medium">Reason</th>
                <th className="px-4 py-2 text-left font-medium">Date</th>
                <th className="px-4 py-2 text-left font-medium">Status</th>
                <th className="px-4 py-2 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {refunds.map((r) => (
                <tr key={r.id} className="border-b border-zinc-800/50">
                  <td className="px-4 py-3 text-zinc-300">{r.user}</td>
                  <td className="px-4 py-3 text-white font-medium">{r.amount}</td>
                  <td className="px-4 py-3 text-zinc-400">{r.reason}</td>
                  <td className="px-4 py-3 text-zinc-400">{r.date}</td>
                  <td className="px-4 py-3">
                    <span className={cn("text-xs font-medium", r.status === "pending" ? "text-amber-400" : "text-emerald-400")}>
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {r.status === "pending" && (
                      <button className="px-3 py-1 text-xs bg-emerald-600 hover:bg-emerald-500 text-white rounded-md transition-colors">
                        Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
