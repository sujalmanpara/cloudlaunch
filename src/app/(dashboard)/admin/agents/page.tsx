"use client";

import { useState } from "react";
import { Bot, Search, RotateCcw, Square, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface AgentRow {
  id: string;
  name: string;
  owner: string;
  ownerEmail: string;
  status: "running" | "stopped" | "error" | "deploying";
  channel: string;
  uptime: string;
  cpu: string;
  memory: string;
}

const mockAgents: AgentRow[] = [
  { id: "a1", name: "SupportBot", owner: "Alice Chen", ownerEmail: "alice@startup.io", status: "running", channel: "Discord", uptime: "14d 6h", cpu: "12%", memory: "128MB" },
  { id: "a2", name: "SalesHelper", owner: "Alice Chen", ownerEmail: "alice@startup.io", status: "running", channel: "Telegram", uptime: "7d 2h", cpu: "8%", memory: "96MB" },
  { id: "a3", name: "DataSync", owner: "Bob Martinez", ownerEmail: "bob@dev.co", status: "error", channel: "Slack", uptime: "-", cpu: "-", memory: "-" },
  { id: "a4", name: "AnalyticsBot", owner: "Carol Kim", ownerEmail: "carol@enterprise.com", status: "running", channel: "WhatsApp", uptime: "30d 12h", cpu: "22%", memory: "256MB" },
  { id: "a5", name: "OnboardBot", owner: "Eva Singh", ownerEmail: "eva@team.co", status: "deploying", channel: "Discord", uptime: "-", cpu: "-", memory: "-" },
  { id: "a6", name: "NotifyAgent", owner: "Grace Park", ownerEmail: "grace@agency.io", status: "stopped", channel: "Telegram", uptime: "-", cpu: "-", memory: "-" },
];

const statusColors: Record<string, string> = {
  running: "text-emerald-400",
  stopped: "text-zinc-500",
  error: "text-red-400",
  deploying: "text-amber-400",
};

export default function AdminAgentsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = mockAgents.filter((a) => {
    const q = search.toLowerCase();
    const matchSearch = !q || a.name.toLowerCase().includes(q) || a.owner.toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <Bot className="w-6 h-6 text-indigo-500" />
        <div>
          <h1 className="text-2xl font-bold text-white">All Agents</h1>
          <p className="text-sm text-zinc-400">{mockAgents.length} agents across the platform</p>
        </div>
      </div>

      <div className="flex gap-3 items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search agents or owners..."
            className="w-full pl-9 pr-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-purple-500" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-300 px-3 py-2 focus:outline-none">
          <option value="all">All Status</option>
          <option value="running">Running</option>
          <option value="stopped">Stopped</option>
          <option value="error">Error</option>
          <option value="deploying">Deploying</option>
        </select>
      </div>

      <div className="overflow-x-auto border border-zinc-800 rounded-lg">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400">
              <th className="px-4 py-3 text-left font-medium">Agent</th>
              <th className="px-4 py-3 text-left font-medium">Owner</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
              <th className="px-4 py-3 text-left font-medium">Channel</th>
              <th className="px-4 py-3 text-left font-medium">Uptime</th>
              <th className="px-4 py-3 text-left font-medium">CPU</th>
              <th className="px-4 py-3 text-left font-medium">Memory</th>
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                <td className="px-4 py-3 text-white font-medium">{a.name}</td>
                <td className="px-4 py-3">
                  <div className="text-zinc-300">{a.owner}</div>
                  <div className="text-xs text-zinc-500">{a.ownerEmail}</div>
                </td>
                <td className="px-4 py-3">
                  <span className={cn("text-xs font-medium", statusColors[a.status])}>● {a.status}</span>
                </td>
                <td className="px-4 py-3 text-zinc-400">{a.channel}</td>
                <td className="px-4 py-3 text-zinc-400">{a.uptime}</td>
                <td className="px-4 py-3 text-zinc-400">{a.cpu}</td>
                <td className="px-4 py-3 text-zinc-400">{a.memory}</td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button title="Restart" className="p-1.5 hover:bg-zinc-700 rounded transition-colors">
                      <RotateCcw className="w-3.5 h-3.5 text-zinc-400" />
                    </button>
                    <button title="Stop" className="p-1.5 hover:bg-zinc-700 rounded transition-colors">
                      <Square className="w-3.5 h-3.5 text-zinc-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
