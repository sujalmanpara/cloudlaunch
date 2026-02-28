"use client";

import { useState } from "react";
import { Store, Star, StarOff, Check, X, Download, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Skill {
  id: string;
  name: string;
  author: string;
  description: string;
  status: "pending" | "approved" | "rejected";
  featured: boolean;
  installs: number;
  rating: number;
  submitted: string;
}

const mockSkills: Skill[] = [
  { id: "s1", name: "Weather Pro", author: "alice@startup.io", description: "Advanced weather forecasting with alerts", status: "pending", featured: false, installs: 0, rating: 0, submitted: "Feb 27, 2026" },
  { id: "s2", name: "Email Automator", author: "bob@dev.co", description: "Automated email campaigns and sequences", status: "pending", featured: false, installs: 0, rating: 0, submitted: "Feb 26, 2026" },
  { id: "s3", name: "Social Scheduler", author: "grace@agency.io", description: "Schedule posts across social platforms", status: "approved", featured: true, installs: 342, rating: 4.7, submitted: "Feb 10, 2026" },
  { id: "s4", name: "Code Reviewer", author: "hiro@saas.jp", description: "AI-powered code review and suggestions", status: "approved", featured: false, installs: 189, rating: 4.2, submitted: "Feb 5, 2026" },
  { id: "s5", name: "Data Scraper", author: "dan@freelance.dev", description: "Web scraping tool", status: "rejected", featured: false, installs: 0, rating: 0, submitted: "Feb 20, 2026" },
];

export default function AdminMarketplacePage() {
  const [filter, setFilter] = useState("all");
  const skills = mockSkills.filter((s) => filter === "all" || s.status === filter);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <Store className="w-6 h-6 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-white">Marketplace Management</h1>
          <p className="text-sm text-zinc-400">{mockSkills.filter(s => s.status === "pending").length} pending submissions</p>
        </div>
      </div>

      <div className="flex gap-2">
        {["all", "pending", "approved", "rejected"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className={cn("px-3 py-1.5 text-sm rounded-md transition-colors",
              filter === s ? "bg-purple-600 text-white" : "bg-zinc-800 text-zinc-400 hover:text-white"
            )}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {skills.map((skill) => (
          <div key={skill.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-5 hover:border-zinc-700 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-medium text-white">{skill.name}</h3>
                  {skill.featured && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                </div>
                <p className="text-xs text-zinc-500">by {skill.author} · {skill.submitted}</p>
              </div>
              <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full", {
                "bg-amber-900/50 text-amber-400": skill.status === "pending",
                "bg-emerald-900/50 text-emerald-400": skill.status === "approved",
                "bg-red-900/50 text-red-400": skill.status === "rejected",
              })}>
                {skill.status}
              </span>
            </div>
            <p className="text-sm text-zinc-400 mb-4">{skill.description}</p>

            {skill.status === "approved" && (
              <div className="flex items-center gap-4 mb-4 text-xs text-zinc-500">
                <span className="flex items-center gap-1"><Download className="w-3 h-3" /> {skill.installs} installs</span>
                <span className="flex items-center gap-1"><Star className="w-3 h-3" /> {skill.rating}</span>
              </div>
            )}

            <div className="flex gap-2">
              {skill.status === "pending" && (
                <>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-emerald-600 hover:bg-emerald-500 text-white rounded-md transition-colors">
                    <Check className="w-3.5 h-3.5" /> Approve
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-red-600 hover:bg-red-500 text-white rounded-md transition-colors">
                    <X className="w-3.5 h-3.5" /> Reject
                  </button>
                </>
              )}
              {skill.status === "approved" && (
                <>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-zinc-700 hover:bg-zinc-600 text-zinc-300 rounded-md transition-colors">
                    {skill.featured ? <StarOff className="w-3.5 h-3.5" /> : <Star className="w-3.5 h-3.5" />}
                    {skill.featured ? "Unfeature" : "Feature"}
                  </button>
                  <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-zinc-700 hover:bg-zinc-600 text-zinc-300 rounded-md transition-colors">
                    <BarChart3 className="w-3.5 h-3.5" /> Analytics
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
