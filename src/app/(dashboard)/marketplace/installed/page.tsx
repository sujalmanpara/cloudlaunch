"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpCircle, Trash2, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { SAMPLE_INSTALLED } from "@/lib/marketplace-data";
import { RatingStars } from "@/components/marketplace/rating-stars";

export default function InstalledSkillsPage() {
  const [installed, setInstalled] = useState(SAMPLE_INSTALLED);

  const toggleEnabled = (skillId: string) => {
    setInstalled((prev) =>
      prev.map((s) => (s.skillId === skillId ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const uninstall = (skillId: string) => {
    setInstalled((prev) => prev.filter((s) => s.skillId !== skillId));
  };

  const grouped = installed.reduce<Record<string, typeof installed>>((acc, item) => {
    (acc[item.agentName] ??= []).push(item);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Installed Skills</h1>
          <p className="text-zinc-400 mt-1">Manage skills across your agents</p>
        </div>
        <Link
          href="/marketplace"
          className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1"
        >
          Browse Marketplace <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      {Object.keys(grouped).length === 0 ? (
        <div className="text-center py-20 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-zinc-400 text-lg mb-2">No skills installed yet</p>
          <Link href="/marketplace" className="text-purple-400 hover:underline text-sm">
            Browse the marketplace →
          </Link>
        </div>
      ) : (
        Object.entries(grouped).map(([agentName, skills]) => (
          <div key={agentName}>
            <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              {agentName}
            </h2>
            <div className="space-y-3">
              {skills.map((item) => (
                <div
                  key={item.skillId}
                  className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4"
                >
                  <div className="text-3xl w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center flex-shrink-0">
                    {item.skill.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <Link href={`/marketplace/${item.skillId}`} className="font-medium text-white hover:text-purple-300 transition-colors">
                        {item.skill.name}
                      </Link>
                      {item.updateAvailable && (
                        <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                          <ArrowUpCircle className="h-3 w-3" /> Update v{item.updateAvailable}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      v{item.installedVersion} • Installed {item.installedAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {item.updateAvailable && (
                      <button className="text-xs bg-purple-600 hover:bg-purple-500 text-white px-3 py-1.5 rounded-lg transition-colors">
                        Update
                      </button>
                    )}

                    {/* Toggle */}
                    <button
                      onClick={() => toggleEnabled(item.skillId)}
                      className={cn(
                        "relative w-10 h-5 rounded-full transition-colors",
                        item.enabled ? "bg-purple-600" : "bg-zinc-700"
                      )}
                    >
                      <div
                        className={cn(
                          "absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform",
                          item.enabled ? "translate-x-5" : "translate-x-0.5"
                        )}
                      />
                    </button>

                    <button
                      onClick={() => uninstall(item.skillId)}
                      className="p-2 text-zinc-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
