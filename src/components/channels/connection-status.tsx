"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Loader2, CheckCircle2, XCircle, AlertCircle } from "lucide-react";

type Status = "connected" | "disconnected" | "connecting" | "error";

interface ConnectionStatusProps {
  status: Status;
  label?: string;
  pollUrl?: string;
  pollInterval?: number;
  onStatusChange?: (status: Status) => void;
}

export function ConnectionStatus({
  status: initialStatus,
  label,
  pollUrl,
  pollInterval = 5000,
  onStatusChange,
}: ConnectionStatusProps) {
  const [status, setStatus] = useState<Status>(initialStatus);

  useEffect(() => {
    setStatus(initialStatus);
  }, [initialStatus]);

  useEffect(() => {
    if (!pollUrl) return;
    const interval = setInterval(async () => {
      try {
        const res = await fetch(pollUrl);
        const data = await res.json();
        const newStatus: Status = data.connected ? "connected" : "disconnected";
        setStatus(newStatus);
        onStatusChange?.(newStatus);
      } catch {
        setStatus("error");
        onStatusChange?.("error");
      }
    }, pollInterval);
    return () => clearInterval(interval);
  }, [pollUrl, pollInterval, onStatusChange]);

  const config = {
    connected: { icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-400/10", dot: "bg-emerald-400", text: "Connected" },
    disconnected: { icon: XCircle, color: "text-zinc-500", bg: "bg-zinc-500/10", dot: "bg-zinc-500", text: "Not connected" },
    connecting: { icon: Loader2, color: "text-amber-400", bg: "bg-amber-400/10", dot: "bg-amber-400", text: "Connecting..." },
    error: { icon: AlertCircle, color: "text-red-400", bg: "bg-red-400/10", dot: "bg-red-400", text: "Error" },
  }[status];

  const Icon = config.icon;

  return (
    <div className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium", config.bg, config.color)}>
      <div className={cn("w-1.5 h-1.5 rounded-full", config.dot, status === "connecting" && "animate-pulse")} />
      {status === "connecting" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Icon className="w-3 h-3" />}
      {label || config.text}
    </div>
  );
}
