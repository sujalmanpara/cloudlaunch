"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Sparkles, ArrowRight, Download } from "lucide-react";
import { SAMPLE_SKILLS, CATEGORIES, type SkillCategory } from "@/lib/marketplace-data";
import { RatingStars } from "@/components/marketplace/rating-stars";

export default function PublicMarketplacePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<SkillCategory>("all");

  const filtered = useMemo(() => {
    return SAMPLE_SKILLS.filter((s) => {
      const matchesSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "all" || s.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-600/10 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 mb-6">
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span className="text-sm text-purple-300">500+ Skills Available</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">
            Skill Marketplace
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-8">
            Supercharge your OpenClaw agents with community-built skills. From productivity to security — find the perfect extension.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Get Started Free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Browse */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-zinc-900 border border-zinc-800 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500/50"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2.5 rounded-xl text-sm whitespace-nowrap transition-all ${
                  category === cat.value
                    ? "bg-purple-600 text-white"
                    : "bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-700"
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((skill) => (
            <div
              key={skill.id}
              className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 hover:border-purple-500/30 transition-all group"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="text-3xl w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center">
                  {skill.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-white truncate">{skill.name}</h3>
                  <p className="text-xs text-zinc-500">{skill.author}</p>
                </div>
              </div>
              <p className="text-sm text-zinc-400 mb-4 line-clamp-2">{skill.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <RatingStars rating={skill.rating} size="sm" />
                  <span className="text-xs text-zinc-500 flex items-center gap-1">
                    <Download className="h-3 w-3" /> {skill.downloads.toLocaleString()}
                  </span>
                </div>
                <Link
                  href="/signup"
                  className="text-xs text-purple-400 hover:text-purple-300 font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Sign up to install →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-purple-600/10 to-indigo-600/10 border border-purple-500/20 rounded-2xl p-12">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to supercharge your agents?</h2>
          <p className="text-zinc-400 mb-6 max-w-lg mx-auto">
            Create a free account to install skills, manage your agents, and deploy in seconds.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Get Started Free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
