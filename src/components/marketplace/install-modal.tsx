"use client";

import { useState } from "react";
import { X, Download, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MarketplaceSkill } from "@/lib/marketplace-data";

interface InstallModalProps {
  skill: MarketplaceSkill;
  open: boolean;
  onClose: () => void;
}

const MOCK_AGENTS = [
  { id: "agent-1", name: "Jarvis", status: "running" },
  { id: "agent-2", name: "CodeBot", status: "running" },
  { id: "agent-3", name: "SocialManager", status: "stopped" },
];

export function InstallModal({ skill, open, onClose }: InstallModalProps) {
  const [selectedAgent, setSelectedAgent] = useState<string>("");
  const [installing, setInstalling] = useState(false);
  const [installed, setInstalled] = useState(false);

  if (!open) return null;

  const handleInstall = async () => {
    if (!selectedAgent) return;
    setInstalling(true);
    await new Promise((r) => setTimeout(r, 1500));
    setInstalling(false);
    setInstalled(true);
    setTimeout(() => {
      onClose();
      setInstalled(false);
      setSelectedAgent("");
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white">
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="text-3xl w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center">
            {skill.icon}
          </div>
          <div>
            <h3 className="font-semibold text-white">{skill.name}</h3>
            <p className="text-sm text-zinc-500">v{skill.version} by {skill.author}</p>
          </div>
        </div>

        {installed ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-emerald-400" />
            </div>
            <p className="text-white font-medium">Successfully installed!</p>
          </div>
        ) : (
          <>
            <p className="text-sm text-zinc-400 mb-4">Select an agent to install this skill to:</p>
            <div className="space-y-2 mb-6">
              {MOCK_AGENTS.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent.id)}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-lg border transition-all text-left",
                    selectedAgent === agent.id
                      ? "border-purple-500 bg-purple-500/10"
                      : "border-zinc-700 hover:border-zinc-600 bg-zinc-800/50"
                  )}
                >
                  <div>
                    <p className="text-sm font-medium text-white">{agent.name}</p>
                    <p className="text-xs text-zinc-500">ID: {agent.id}</p>
                  </div>
                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      agent.status === "running" ? "bg-emerald-500/10 text-emerald-400" : "bg-zinc-700 text-zinc-400"
                    )}
                  >
                    {agent.status}
                  </span>
                </button>
              ))}
            </div>

            {skill.price > 0 && (
              <div className="flex items-center justify-between p-3 bg-zinc-800/50 rounded-lg mb-4 border border-zinc-700/50">
                <span className="text-sm text-zinc-400">Price</span>
                <span className="text-sm font-semibold text-white">${skill.price}/mo</span>
              </div>
            )}

            <button
              onClick={handleInstall}
              disabled={!selectedAgent || installing}
              className={cn(
                "w-full py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2",
                selectedAgent && !installing
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90"
                  : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
              )}
            >
              {installing ? (
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  {skill.price === 0 ? "Install" : `Install — $${skill.price}/mo`}
                </>
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
