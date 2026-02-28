"use client";

import { useState } from "react";
import { Headphones, Search, MessageSquare, Clock, AlertCircle, CheckCircle2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface Ticket {
  id: string;
  subject: string;
  user: string;
  email: string;
  status: "open" | "in-progress" | "resolved";
  priority: "low" | "medium" | "high" | "urgent";
  created: string;
  lastReply: string;
  messages: { from: string; text: string; time: string }[];
}

const mockTickets: Ticket[] = [
  {
    id: "T-482", subject: "Billing issue — double charged", user: "Dan Wilson", email: "dan@freelance.dev",
    status: "open", priority: "high", created: "Feb 27, 2026", lastReply: "2h ago",
    messages: [
      { from: "Dan Wilson", text: "I was charged twice for my Starter plan this month. Can you refund the extra?", time: "2h ago" },
    ],
  },
  {
    id: "T-481", subject: "Agent won't deploy — timeout error", user: "Grace Park", email: "grace@agency.io",
    status: "in-progress", priority: "medium", created: "Feb 26, 2026", lastReply: "5h ago",
    messages: [
      { from: "Grace Park", text: "My agent keeps timing out during deployment. I've tried 3 times.", time: "8h ago" },
      { from: "Admin", text: "Looking into this — checking your server logs now.", time: "5h ago" },
    ],
  },
  {
    id: "T-479", subject: "How to connect custom domain?", user: "Bob Martinez", email: "bob@dev.co",
    status: "resolved", priority: "low", created: "Feb 24, 2026", lastReply: "1d ago",
    messages: [
      { from: "Bob Martinez", text: "Where do I configure my custom domain for the agent?", time: "2d ago" },
      { from: "Admin", text: "Go to Agent Settings → Custom Domain. Add a CNAME record pointing to your agent URL.", time: "1d ago" },
    ],
  },
];

const statusColors = { open: "text-amber-400", "in-progress": "text-blue-400", resolved: "text-emerald-400" };
const priorityColors = { low: "bg-zinc-700 text-zinc-300", medium: "bg-blue-900/50 text-blue-400", high: "bg-amber-900/50 text-amber-400", urgent: "bg-red-900/50 text-red-400" };

export default function AdminSupportPage() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [replyText, setReplyText] = useState("");

  const selected = mockTickets.find((t) => t.id === selectedId);
  const filtered = mockTickets.filter((t) => statusFilter === "all" || t.status === statusFilter);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <Headphones className="w-6 h-6 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-white">Support Tickets</h1>
          <p className="text-sm text-zinc-400">{mockTickets.filter(t => t.status !== "resolved").length} open tickets</p>
        </div>
      </div>

      <div className="flex gap-2">
        {["all", "open", "in-progress", "resolved"].map((s) => (
          <button key={s} onClick={() => setStatusFilter(s)}
            className={cn("px-3 py-1.5 text-sm rounded-md transition-colors",
              statusFilter === s ? "bg-purple-600 text-white" : "bg-zinc-800 text-zinc-400 hover:text-white"
            )}>
            {s === "all" ? "All" : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ticket List */}
        <div className="space-y-2">
          {filtered.map((t) => (
            <button key={t.id} onClick={() => setSelectedId(t.id)}
              className={cn("w-full text-left p-4 rounded-lg border transition-colors",
                selectedId === t.id ? "bg-zinc-800 border-purple-600" : "bg-zinc-900 border-zinc-800 hover:border-zinc-700"
              )}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-zinc-500">{t.id}</span>
                <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", priorityColors[t.priority])}>{t.priority}</span>
              </div>
              <p className="text-sm font-medium text-white truncate">{t.subject}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-zinc-500">{t.user}</span>
                <span className={cn("text-xs", statusColors[t.status])}>● {t.status}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Ticket Detail */}
        <div className="lg:col-span-2">
          {selected ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-medium text-white">{selected.subject}</h3>
                  <p className="text-xs text-zinc-500">{selected.id} · {selected.user} ({selected.email}) · {selected.created}</p>
                </div>
                <div className="flex gap-2">
                  <select defaultValue={selected.status} className="bg-zinc-800 border border-zinc-700 rounded-md text-xs text-zinc-300 px-2 py-1">
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <select defaultValue={selected.priority} className="bg-zinc-800 border border-zinc-700 rounded-md text-xs text-zinc-300 px-2 py-1">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {selected.messages.map((m, i) => (
                  <div key={i} className={cn("p-3 rounded-md", m.from === "Admin" ? "bg-purple-900/20 border border-purple-800/30" : "bg-zinc-800/50")}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium text-zinc-300">{m.from}</span>
                      <span className="text-xs text-zinc-500">{m.time}</span>
                    </div>
                    <p className="text-sm text-zinc-300">{m.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Type your reply..."
                  className="flex-1 px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-md text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-purple-500" />
                <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm rounded-md flex items-center gap-1.5 transition-colors">
                  <Send className="w-3.5 h-3.5" /> Reply
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-12 text-center">
              <MessageSquare className="w-8 h-8 text-zinc-600 mx-auto mb-3" />
              <p className="text-sm text-zinc-500">Select a ticket to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
