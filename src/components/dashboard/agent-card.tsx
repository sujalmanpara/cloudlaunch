"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreVertical, Play, Square, RotateCcw, ExternalLink } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AgentCardProps {
  name: string;
  status: "online" | "offline" | "deploying";
  uptime: string;
  lastActive: string;
  region: string;
  channels: string[];
}

const statusConfig = {
  online: { color: "bg-emerald-500", label: "Online", badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  offline: { color: "bg-zinc-500", label: "Offline", badgeClass: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20" },
  deploying: { color: "bg-amber-500", label: "Deploying", badgeClass: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
};

export function AgentCard({ name, status, uptime, lastActive, region, channels }: AgentCardProps) {
  const sc = statusConfig[status];

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={cn("w-2 h-2 rounded-full", sc.color, status === "deploying" && "animate-pulse")} />
          <h3 className="font-medium text-white text-sm">{name}</h3>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-500 hover:text-white">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800">
            <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-800">
              <ExternalLink className="w-4 h-4 mr-2" /> View Logs
            </DropdownMenuItem>
            <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-800">
              <RotateCcw className="w-4 h-4 mr-2" /> Restart
            </DropdownMenuItem>
            {status === "online" ? (
              <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-800">
                <Square className="w-4 h-4 mr-2" /> Stop
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-800">
                <Play className="w-4 h-4 mr-2" /> Start
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Badge variant="outline" className={cn("text-xs mb-3", sc.badgeClass)}>
        {sc.label}
      </Badge>

      <div className="space-y-1.5 text-xs text-zinc-400">
        <div className="flex justify-between">
          <span>Uptime</span>
          <span className="text-zinc-300">{uptime}</span>
        </div>
        <div className="flex justify-between">
          <span>Last active</span>
          <span className="text-zinc-300">{lastActive}</span>
        </div>
        <div className="flex justify-between">
          <span>Region</span>
          <span className="text-zinc-300">{region}</span>
        </div>
        <div className="flex justify-between">
          <span>Channels</span>
          <span className="text-zinc-300">{channels.join(", ")}</span>
        </div>
      </div>
    </div>
  );
}
