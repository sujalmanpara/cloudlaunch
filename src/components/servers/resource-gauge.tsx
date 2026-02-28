"use client";

import { cn } from "@/lib/utils";

interface ResourceGaugeProps {
  label: string;
  value: number;
  max: number;
  unit?: string;
  size?: "sm" | "md";
}

export function ResourceGauge({ label, value, max, unit = "%", size = "md" }: ResourceGaugeProps) {
  const pct = Math.min((value / max) * 100, 100);
  const color = pct > 90 ? "bg-red-500" : pct > 70 ? "bg-amber-500" : "bg-violet-500";

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <span className={cn("text-zinc-400", size === "sm" ? "text-xs" : "text-sm")}>{label}</span>
        <span className={cn("font-mono text-zinc-300", size === "sm" ? "text-xs" : "text-sm")}>
          {value}{unit} / {max}{unit}
        </span>
      </div>
      <div className={cn("w-full rounded-full bg-zinc-800", size === "sm" ? "h-1.5" : "h-2")}>
        <div
          className={cn("rounded-full transition-all duration-500", color, size === "sm" ? "h-1.5" : "h-2")}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
