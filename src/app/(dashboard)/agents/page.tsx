"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, Bot, MoreVertical, ExternalLink, RotateCcw, RefreshCw, Trash2, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface Agent {
  id: string;
  name: string;
  status: "online" | "offline" | "deploying";
  region: string;
  version: string;
  channels: string[];
  lastActive: string;
  uptime: string;
}

const mockAgents: Agent[] = [
  { id: "1", name: "support-bot", status: "online", region: "eu-central-1", version: "v2.4.1", channels: ["Telegram", "Discord"], lastActive: "Just now", uptime: "14d 6h" },
  { id: "2", name: "sales-assistant", status: "online", region: "us-east-1", version: "v1.8.0", channels: ["WhatsApp"], lastActive: "2m ago", uptime: "7d 12h" },
  { id: "3", name: "content-writer", status: "deploying", region: "eu-west-1", version: "v1.0.0", channels: ["Telegram"], lastActive: "—", uptime: "—" },
  { id: "4", name: "data-analyzer", status: "offline", region: "ap-south-1", version: "v3.1.2", channels: ["Discord"], lastActive: "3h ago", uptime: "0d" },
  { id: "5", name: "onboarding-helper", status: "online", region: "us-west-2", version: "v2.1.0", channels: ["Telegram", "WhatsApp"], lastActive: "1m ago", uptime: "21d 3h" },
];

const statusConfig = {
  online: { dot: "bg-emerald-500", badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  offline: { dot: "bg-zinc-500", badge: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20" },
  deploying: { dot: "bg-amber-500 animate-pulse", badge: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
};

export default function AgentsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = mockAgents.filter((a) => {
    if (search && !a.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter !== "all" && a.status !== filter) return false;
    return true;
  });

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Agents</h1>
          <p className="text-sm text-zinc-400">Manage your deployed AI agents</p>
        </div>
        <Link href="/dashboard/deploy">
          <Button className="bg-emerald-600 hover:bg-emerald-500 text-white">
            <Rocket className="w-4 h-4 mr-2" />
            Deploy Agent
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input
            placeholder="Search agents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 bg-zinc-900 border-zinc-800 text-white placeholder:text-zinc-500"
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-36 bg-zinc-900 border-zinc-800 text-zinc-300">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-zinc-800">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="online">Online</SelectItem>
            <SelectItem value="offline">Offline</SelectItem>
            <SelectItem value="deploying">Deploying</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Agent List */}
      {filtered.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-12 text-center">
          <Bot className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">No agents found</h3>
          <p className="text-sm text-zinc-400 mb-6">
            {search || filter !== "all"
              ? "Try adjusting your search or filters."
              : "Deploy your first AI agent to get started."}
          </p>
          {!search && filter === "all" && (
            <Link href="/dashboard/deploy">
              <Button className="bg-emerald-600 hover:bg-emerald-500 text-white">
                <Rocket className="w-4 h-4 mr-2" />
                Deploy Your First Agent
              </Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg divide-y divide-zinc-800">
          {filtered.map((agent) => (
            <div key={agent.id} className="flex items-center justify-between p-4 hover:bg-zinc-800/50 transition-colors">
              <div className="flex items-center gap-4 min-w-0">
                <div className={cn("w-2.5 h-2.5 rounded-full shrink-0", statusConfig[agent.status].dot)} />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white text-sm">{agent.name}</span>
                    <Badge variant="outline" className={cn("text-xs", statusConfig[agent.status].badge)}>
                      {agent.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500">
                    <span>{agent.region}</span>
                    <span>·</span>
                    <span>{agent.version}</span>
                    <span>·</span>
                    <span>{agent.channels.join(", ")}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right hidden sm:block">
                  <p className="text-xs text-zinc-400">Last active: {agent.lastActive}</p>
                  <p className="text-xs text-zinc-500">Uptime: {agent.uptime}</p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500 hover:text-white">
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
                    <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-800">
                      <RefreshCw className="w-4 h-4 mr-2" /> Update
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-zinc-800" />
                    <DropdownMenuItem className="text-red-400 focus:bg-zinc-800">
                      <Trash2 className="w-4 h-4 mr-2" /> Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
