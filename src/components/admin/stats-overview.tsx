"use client";

import { Users, Bot, DollarSign, TrendingDown, Server, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminStat {
  label: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  icon: React.ElementType;
  iconColor: string;
}

interface StatsOverviewProps {
  stats?: AdminStat[];
}

const defaultStats: AdminStat[] = [
  { label: "Total Users", value: "2,847", change: "+12.5% from last month", changeType: "positive", icon: Users, iconColor: "text-purple-500" },
  { label: "Total Agents", value: "6,392", change: "+8.2% from last month", changeType: "positive", icon: Bot, iconColor: "text-indigo-500" },
  { label: "MRR", value: "$48,290", change: "+15.3% from last month", changeType: "positive", icon: DollarSign, iconColor: "text-emerald-500" },
  { label: "Churn Rate", value: "2.4%", change: "-0.3% from last month", changeType: "positive", icon: TrendingDown, iconColor: "text-amber-500" },
  { label: "Active Deployments", value: "4,128", change: "+6.1% from last month", changeType: "positive", icon: Server, iconColor: "text-cyan-500" },
  { label: "System Health", value: "99.9%", change: "All systems operational", changeType: "neutral", icon: Activity, iconColor: "text-emerald-400" },
];

export function StatsOverview({ stats = defaultStats }: StatsOverviewProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div key={stat.label} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 hover:border-zinc-700 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-zinc-400">{stat.label}</span>
              <div className={cn("p-2 rounded-md bg-zinc-800", stat.iconColor)}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <p className={cn("text-xs mt-1.5", {
              "text-emerald-400": stat.changeType === "positive",
              "text-red-400": stat.changeType === "negative",
              "text-zinc-500": stat.changeType === "neutral",
            })}>
              {stat.change}
            </p>
          </div>
        );
      })}
    </div>
  );
}
