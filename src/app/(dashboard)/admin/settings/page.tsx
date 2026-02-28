"use client";

import { useState } from "react";
import { Settings, Shield, Flag, Mail, DollarSign, Megaphone, Save } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminSettingsPage() {
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [showAnnouncement, setShowAnnouncement] = useState(false);

  const [featureFlags, setFeatureFlags] = useState([
    { key: "marketplace_v2", label: "Marketplace V2", enabled: true },
    { key: "team_management", label: "Team Management", enabled: true },
    { key: "custom_domains", label: "Custom Domains", enabled: false },
    { key: "white_label", label: "White Label Mode", enabled: false },
    { key: "ai_logs_analysis", label: "AI Log Analysis", enabled: true },
  ]);

  const [plans, setPlans] = useState([
    { name: "Free", price: 0, agents: 1, channels: 1 },
    { name: "Starter", price: 9, agents: 3, channels: 99 },
    { name: "Pro", price: 29, agents: 10, channels: 99 },
    { name: "Team", price: 79, agents: 999, channels: 99 },
  ]);

  const emailTemplates = [
    { name: "Welcome Email", lastEdited: "Feb 15, 2026" },
    { name: "Payment Receipt", lastEdited: "Jan 30, 2026" },
    { name: "Password Reset", lastEdited: "Jan 10, 2026" },
    { name: "Agent Deploy Success", lastEdited: "Feb 20, 2026" },
    { name: "Plan Upgrade Confirmation", lastEdited: "Feb 1, 2026" },
  ];

  const toggleFlag = (key: string) => {
    setFeatureFlags(featureFlags.map((f) => f.key === key ? { ...f, enabled: !f.enabled } : f));
  };

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto">
      <div className="flex items-center gap-3">
        <Settings className="w-6 h-6 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-white">Platform Settings</h1>
          <p className="text-sm text-zinc-400">Configure global platform behavior</p>
        </div>
      </div>

      {/* Maintenance Mode */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-amber-500" />
            <div>
              <h3 className="text-sm font-medium text-white">Maintenance Mode</h3>
              <p className="text-xs text-zinc-500">When enabled, users see a maintenance page. Admins can still access the platform.</p>
            </div>
          </div>
          <button onClick={() => setMaintenanceMode(!maintenanceMode)}
            className={cn("relative w-11 h-6 rounded-full transition-colors",
              maintenanceMode ? "bg-amber-500" : "bg-zinc-700"
            )}>
            <div className={cn("absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform",
              maintenanceMode ? "translate-x-5.5" : "translate-x-0.5"
            )} />
          </button>
        </div>
      </div>

      {/* Feature Flags */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
        <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
          <Flag className="w-4 h-4 text-indigo-400" /> Feature Flags
        </h3>
        <div className="space-y-3">
          {featureFlags.map((flag) => (
            <div key={flag.key} className="flex items-center justify-between py-2 border-b border-zinc-800/50 last:border-0">
              <div>
                <span className="text-sm text-zinc-300">{flag.label}</span>
                <span className="text-xs text-zinc-600 ml-2 font-mono">{flag.key}</span>
              </div>
              <button onClick={() => toggleFlag(flag.key)}
                className={cn("relative w-11 h-6 rounded-full transition-colors",
                  flag.enabled ? "bg-purple-600" : "bg-zinc-700"
                )}>
                <div className={cn("absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform",
                  flag.enabled ? "translate-x-5.5" : "translate-x-0.5"
                )} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Email Templates */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
        <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
          <Mail className="w-4 h-4 text-cyan-400" /> Email Templates
        </h3>
        <div className="space-y-2">
          {emailTemplates.map((t) => (
            <div key={t.name} className="flex items-center justify-between py-2 px-3 bg-zinc-800/50 rounded-md">
              <div>
                <span className="text-sm text-zinc-300">{t.name}</span>
                <span className="text-xs text-zinc-500 ml-2">Last edited {t.lastEdited}</span>
              </div>
              <button className="px-3 py-1 text-xs bg-zinc-700 hover:bg-zinc-600 text-zinc-300 rounded-md transition-colors">Edit</button>
            </div>
          ))}
        </div>
      </div>

      {/* Plan Pricing */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
        <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-400" /> Plan Pricing
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400">
                <th className="px-4 py-2 text-left font-medium">Plan</th>
                <th className="px-4 py-2 text-left font-medium">Price/mo</th>
                <th className="px-4 py-2 text-left font-medium">Max Agents</th>
                <th className="px-4 py-2 text-left font-medium">Channels</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p, i) => (
                <tr key={p.name} className="border-b border-zinc-800/50">
                  <td className="px-4 py-3 text-white font-medium">{p.name}</td>
                  <td className="px-4 py-3">
                    <input type="number" value={p.price} onChange={(e) => {
                      const updated = [...plans]; updated[i].price = Number(e.target.value); setPlans(updated);
                    }} className="w-20 px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-zinc-300 text-sm" />
                  </td>
                  <td className="px-4 py-3">
                    <input type="number" value={p.agents} onChange={(e) => {
                      const updated = [...plans]; updated[i].agents = Number(e.target.value); setPlans(updated);
                    }} className="w-20 px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-zinc-300 text-sm" />
                  </td>
                  <td className="px-4 py-3 text-zinc-400">{p.channels === 99 ? "All" : p.channels}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <button className="mt-3 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm rounded-md flex items-center gap-1.5 transition-colors">
          <Save className="w-3.5 h-3.5" /> Save Pricing
        </button>
      </div>

      {/* Announcement Banner */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-5">
        <h3 className="text-sm font-medium text-zinc-300 mb-4 flex items-center gap-2">
          <Megaphone className="w-4 h-4 text-amber-400" /> Announcement Banner
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <label className="text-sm text-zinc-400">Show banner</label>
            <button onClick={() => setShowAnnouncement(!showAnnouncement)}
              className={cn("relative w-11 h-6 rounded-full transition-colors",
                showAnnouncement ? "bg-purple-600" : "bg-zinc-700"
              )}>
              <div className={cn("absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform",
                showAnnouncement ? "translate-x-5.5" : "translate-x-0.5"
              )} />
            </button>
          </div>
          <textarea value={announcement} onChange={(e) => setAnnouncement(e.target.value)} placeholder="Enter announcement text..."
            rows={3} className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-md text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-purple-500 resize-none" />
          <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-sm rounded-md flex items-center gap-1.5 transition-colors">
            <Save className="w-3.5 h-3.5" /> Save
          </button>
        </div>
      </div>
    </div>
  );
}
