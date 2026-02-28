"use client";

import { useState, useMemo } from "react";
import { Search, ChevronDown, ChevronUp, MoreHorizontal, Download, Eye, Edit, Ban, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface UserRow {
  id: string;
  name: string;
  email: string;
  plan: "free" | "starter" | "pro" | "team" | "enterprise";
  agentsCount: number;
  joinedAt: string;
  status: "active" | "suspended" | "churned";
}

type SortField = "name" | "email" | "plan" | "agentsCount" | "joinedAt" | "status";
type SortDir = "asc" | "desc";

const planColors: Record<string, string> = {
  free: "bg-zinc-700 text-zinc-300",
  starter: "bg-indigo-900/50 text-indigo-400",
  pro: "bg-purple-900/50 text-purple-400",
  team: "bg-amber-900/50 text-amber-400",
  enterprise: "bg-emerald-900/50 text-emerald-400",
};

const statusColors: Record<string, string> = {
  active: "text-emerald-400",
  suspended: "text-red-400",
  churned: "text-zinc-500",
};

interface UserTableProps {
  users: UserRow[];
  onAction?: (action: string, userId: string) => void;
}

export function UserTable({ users, onAction }: UserTableProps) {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("joinedAt");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = users.filter((u) => {
      const q = search.toLowerCase();
      const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchPlan = planFilter === "all" || u.plan === planFilter;
      const matchStatus = statusFilter === "all" || u.status === statusFilter;
      return matchSearch && matchPlan && matchStatus;
    });
    result.sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      const cmp = typeof av === "number" ? av - (bv as number) : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
    return result;
  }, [users, search, planFilter, statusFilter, sortField, sortDir]);

  const toggleSort = (field: SortField) => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("asc"); }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDir === "asc" ? <ChevronUp className="w-3 h-3 inline ml-1" /> : <ChevronDown className="w-3 h-3 inline ml-1" />;
  };

  const exportCSV = () => {
    const header = "Name,Email,Plan,Agents,Joined,Status\n";
    const rows = filtered.map(u => `${u.name},${u.email},${u.plan},${u.agentsCount},${u.joinedAt},${u.status}`).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "users.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full pl-9 pr-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
          />
        </div>
        <div className="flex gap-2 items-center">
          <select value={planFilter} onChange={(e) => setPlanFilter(e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-300 px-3 py-2 focus:outline-none">
            <option value="all">All Plans</option>
            <option value="free">Free</option>
            <option value="starter">Starter</option>
            <option value="pro">Pro</option>
            <option value="team">Team</option>
            <option value="enterprise">Enterprise</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="bg-zinc-900 border border-zinc-800 rounded-md text-sm text-zinc-300 px-3 py-2 focus:outline-none">
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
            <option value="churned">Churned</option>
          </select>
          <button onClick={exportCSV} className="flex items-center gap-1.5 px-3 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm rounded-md transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      <div className="overflow-x-auto border border-zinc-800 rounded-lg">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400">
              {(["name", "email", "plan", "agentsCount", "joinedAt", "status"] as SortField[]).map((f) => (
                <th key={f} onClick={() => toggleSort(f)} className="px-4 py-3 text-left font-medium cursor-pointer hover:text-white transition-colors">
                  {f === "agentsCount" ? "Agents" : f.charAt(0).toUpperCase() + f.slice(1)}
                  <SortIcon field={f} />
                </th>
              ))}
              <th className="px-4 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors">
                <td className="px-4 py-3 text-white font-medium">{u.name}</td>
                <td className="px-4 py-3 text-zinc-400">{u.email}</td>
                <td className="px-4 py-3">
                  <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", planColors[u.plan])}>{u.plan}</span>
                </td>
                <td className="px-4 py-3 text-zinc-300">{u.agentsCount}</td>
                <td className="px-4 py-3 text-zinc-400">{new Date(u.joinedAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <span className={cn("text-xs font-medium", statusColors[u.status])}>● {u.status}</span>
                </td>
                <td className="px-4 py-3 text-right relative">
                  <button onClick={() => setOpenMenu(openMenu === u.id ? null : u.id)} className="p-1 hover:bg-zinc-700 rounded transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-zinc-400" />
                  </button>
                  {openMenu === u.id && (
                    <div className="absolute right-4 top-10 z-50 bg-zinc-900 border border-zinc-700 rounded-md shadow-xl py-1 min-w-[160px]">
                      {[
                        { label: "View Profile", icon: Eye, action: "view" },
                        { label: "Change Plan", icon: Edit, action: "changePlan" },
                        { label: "Suspend", icon: Ban, action: "suspend" },
                        { label: "Delete", icon: Trash2, action: "delete" },
                      ].map(({ label, icon: Ic, action }) => (
                        <button key={action} onClick={() => { onAction?.(action, u.id); setOpenMenu(null); }}
                          className={cn("flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-zinc-800 transition-colors",
                            action === "delete" ? "text-red-400" : "text-zinc-300"
                          )}>
                          <Ic className="w-3.5 h-3.5" /> {label}
                        </button>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-zinc-500">No users found</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="text-xs text-zinc-500">{filtered.length} of {users.length} users</div>
    </div>
  );
}
