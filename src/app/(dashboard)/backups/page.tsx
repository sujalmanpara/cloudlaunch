"use client";

import { useState } from "react";
import {
  HardDrive,
  Plus,
  Download,
  RotateCcw,
  Trash2,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  Calendar,
  Settings,
} from "lucide-react";

interface Backup {
  id: string;
  name: string;
  agent: string;
  size: string;
  status: "completed" | "in-progress" | "failed";
  type: "manual" | "scheduled";
  createdAt: string;
  includes: string[];
}

const MOCK_BACKUPS: Backup[] = [
  {
    id: "b1",
    name: "Pre-update backup",
    agent: "main-agent",
    size: "2.3 GB",
    status: "completed",
    type: "manual",
    createdAt: "2026-02-28T04:30:00Z",
    includes: ["workspace", "memory", "skills", "config"],
  },
  {
    id: "b2",
    name: "Scheduled daily backup",
    agent: "main-agent",
    size: "2.1 GB",
    status: "completed",
    type: "scheduled",
    createdAt: "2026-02-27T02:00:00Z",
    includes: ["workspace", "memory", "skills", "config"],
  },
  {
    id: "b3",
    name: "support-bot backup",
    agent: "support-bot",
    size: "890 MB",
    status: "completed",
    type: "manual",
    createdAt: "2026-02-26T14:20:00Z",
    includes: ["workspace", "memory", "config"],
  },
  {
    id: "b4",
    name: "Scheduled daily backup",
    agent: "main-agent",
    size: "—",
    status: "failed",
    type: "scheduled",
    createdAt: "2026-02-26T02:00:00Z",
    includes: [],
  },
  {
    id: "b5",
    name: "Full system backup",
    agent: "all",
    size: "5.8 GB",
    status: "completed",
    type: "manual",
    createdAt: "2026-02-20T10:00:00Z",
    includes: ["workspace", "memory", "skills", "config", "database"],
  },
];

const STATUS_BADGES: Record<Backup["status"], { icon: React.ReactNode; class: string; label: string }> = {
  completed: {
    icon: <CheckCircle className="w-4 h-4" />,
    class: "text-green-400 bg-green-500/10",
    label: "Completed",
  },
  "in-progress": {
    icon: <Loader2 className="w-4 h-4 animate-spin" />,
    class: "text-blue-400 bg-blue-500/10",
    label: "In Progress",
  },
  failed: {
    icon: <AlertCircle className="w-4 h-4" />,
    class: "text-red-400 bg-red-500/10",
    label: "Failed",
  },
};

export default function BackupsPage() {
  const [backups, setBackups] = useState<Backup[]>(MOCK_BACKUPS);
  const [showCreate, setShowCreate] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [creating, setCreating] = useState(false);

  function handleCreate() {
    setCreating(true);
    const newBackup: Backup = {
      id: `b${Date.now()}`,
      name: "Manual backup",
      agent: "main-agent",
      size: "—",
      status: "in-progress",
      type: "manual",
      createdAt: new Date().toISOString(),
      includes: ["workspace", "memory", "skills", "config"],
    };
    setBackups((prev) => [newBackup, ...prev]);
    setShowCreate(false);
    setTimeout(() => {
      setBackups((prev) =>
        prev.map((b) =>
          b.id === newBackup.id
            ? { ...b, status: "completed" as const, size: "2.4 GB" }
            : b
        )
      );
      setCreating(false);
    }, 5000);
  }

  function deleteBackup(id: string) {
    setBackups((prev) => prev.filter((b) => b.id !== id));
  }

  const completedCount = backups.filter((b) => b.status === "completed").length;
  const totalSize = "11.1 GB";

  return (
    <div className="min-h-screen bg-background p-6 lg:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10">
              <HardDrive className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Backups</h1>
              <p className="text-sm text-muted-foreground">
                {completedCount} backups • {totalSize} total
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-secondary hover:bg-secondary/80 text-secondary-foreground transition-colors"
            >
              <Calendar className="w-4 h-4" />
              Schedule
            </button>
            <button
              onClick={() => setShowCreate(!showCreate)}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Create Backup
            </button>
          </div>
        </div>

        {/* Schedule Settings */}
        {showSchedule && (
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Settings className="w-5 h-5 text-muted-foreground" />
              <h3 className="font-semibold text-foreground">Backup Schedule</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Frequency</label>
                <select className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Daily at 2:00 AM UTC</option>
                  <option>Every 12 hours</option>
                  <option>Weekly (Sunday 2:00 AM UTC)</option>
                  <option>Monthly (1st, 2:00 AM UTC)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Retention</label>
                <select className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Keep last 7 backups</option>
                  <option>Keep last 14 backups</option>
                  <option>Keep last 30 backups</option>
                  <option>Keep all</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Include</label>
              <div className="flex flex-wrap gap-2">
                {["Workspace", "Memory", "Skills", "Config", "Database"].map((item) => (
                  <label
                    key={item}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 text-sm cursor-pointer"
                  >
                    <input type="checkbox" defaultChecked className="rounded border-border" />
                    <span className="text-foreground">{item}</span>
                  </label>
                ))}
              </div>
            </div>
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium">
              Save Schedule
            </button>
          </div>
        )}

        {/* Create Backup Dialog */}
        {showCreate && (
          <div className="glass-card p-6 space-y-4">
            <h3 className="font-semibold text-foreground">Create Manual Backup</h3>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Agent</label>
              <select className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
                <option>main-agent</option>
                <option>support-bot</option>
                <option>All agents</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Name (optional)</label>
              <input
                type="text"
                placeholder="Pre-update backup"
                className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleCreate}
                disabled={creating}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-colors text-sm font-medium"
              >
                {creating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <HardDrive className="w-4 h-4" />
                )}
                Start Backup
              </button>
              <button
                onClick={() => setShowCreate(false)}
                className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Backup List */}
        <div className="space-y-2">
          {backups.map((backup) => {
            const badge = STATUS_BADGES[backup.status];
            return (
              <div
                key={backup.id}
                className="glass-card p-4 flex items-center gap-4 group hover:border-white/20 transition-all"
              >
                <div className={`p-2 rounded-lg ${badge.class}`}>
                  {badge.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-sm text-foreground truncate">
                      {backup.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-xs bg-secondary text-muted-foreground">
                      {backup.agent}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${badge.class}`}>
                      {badge.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(backup.createdAt).toLocaleString()}
                    </span>
                    <span>{backup.size}</span>
                    {backup.includes.length > 0 && (
                      <span>{backup.includes.join(", ")}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {backup.status === "completed" && (
                    <>
                      <button
                        className="p-2 rounded-lg hover:bg-secondary transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4 text-muted-foreground" />
                      </button>
                      <button
                        className="p-2 rounded-lg hover:bg-secondary transition-colors"
                        title="Restore"
                      >
                        <RotateCcw className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => deleteBackup(backup.id)}
                    className="p-2 rounded-lg hover:bg-destructive/10 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
