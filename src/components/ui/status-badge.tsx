import { cn } from "@/lib/utils";

type Status = "online" | "offline" | "deploying" | "error";

const statusConfig: Record<Status, { label: string; dot: string; bg: string }> = {
  online: { label: "Online", dot: "bg-green-500", bg: "bg-green-500/10 text-green-500 border-green-500/20" },
  offline: { label: "Offline", dot: "bg-gray-400", bg: "bg-gray-500/10 text-gray-400 border-gray-500/20" },
  deploying: { label: "Deploying", dot: "bg-yellow-500 animate-pulse", bg: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" },
  error: { label: "Error", dot: "bg-red-500", bg: "bg-red-500/10 text-red-500 border-red-500/20" },
};

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", config.bg, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {config.label}
    </span>
  );
}
