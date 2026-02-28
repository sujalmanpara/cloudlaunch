import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
}

export function StatsCard({ title, value, change, changeType = "neutral", icon: Icon, iconColor = "text-emerald-500" }: StatsCardProps) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-zinc-400">{title}</span>
        <Icon className={cn("w-4 h-4", iconColor)} />
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      {change && (
        <p className={cn("text-xs mt-1", {
          "text-emerald-400": changeType === "positive",
          "text-red-400": changeType === "negative",
          "text-zinc-500": changeType === "neutral",
        })}>
          {change}
        </p>
      )}
    </div>
  );
}
