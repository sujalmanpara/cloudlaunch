"use client";

import { useState, useMemo } from "react";
import { Search, ChevronLeft, ChevronRight, Sparkles, TrendingUp, Clock } from "lucide-react";
import { SAMPLE_SKILLS, type SkillCategory } from "@/lib/marketplace-data";
import { CategoryFilter } from "@/components/marketplace/category-filter";
import { SkillGrid } from "@/components/marketplace/skill-grid";

export default function MarketplacePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<SkillCategory>("all");
  const [heroIndex, setHeroIndex] = useState(0);

  const featured = SAMPLE_SKILLS.filter((s) => s.featured);
  const trending = SAMPLE_SKILLS.filter((s) => s.trending);
  const newArrivals = [...SAMPLE_SKILLS].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);

  const filtered = useMemo(() => {
    return SAMPLE_SKILLS.filter((s) => {
      const matchesSearch = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase()) || s.tags.some((t) => t.includes(search.toLowerCase()));
      const matchesCategory = category === "all" || s.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const currentFeatured = featured[heroIndex];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Marketplace</h1>
        <p className="text-zinc-400 mt-1">Browse and install skills for your agents</p>
      </div>

      {/* Featured Hero */}
      {currentFeatured && (
        <div className="relative bg-gradient-to-r from-purple-600/20 via-indigo-600/10 to-zinc-900 border border-purple-500/20 rounded-2xl p-8 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl" />
          <div className="relative flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <span className="text-xs font-semibold text-purple-400 uppercase tracking-wider">Featured</span>
              </div>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-5xl">{currentFeatured.icon}</span>
                <div>
                  <h2 className="text-2xl font-bold text-white">{currentFeatured.name}</h2>
                  <p className="text-sm text-zinc-400">by {currentFeatured.author}</p>
                </div>
              </div>
              <p className="text-zinc-300 max-w-lg mb-4">{currentFeatured.description}</p>
              <div className="flex items-center gap-3">
                <a
                  href={`/marketplace/${currentFeatured.id}`}
                  className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-colors"
                >
                  View Details
                </a>
                <span className="text-sm text-zinc-500">
                  {currentFeatured.downloads.toLocaleString()} installs
                </span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <button
                onClick={() => setHeroIndex((i) => (i - 1 + featured.length) % featured.length)}
                className="p-2 rounded-full bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setHeroIndex((i) => (i + 1) % featured.length)}
                className="p-2 rounded-full bg-zinc-800/50 hover:bg-zinc-700 text-zinc-400 transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="flex justify-center gap-1.5 mt-4">
            {featured.map((_, i) => (
              <button
                key={i}
                onClick={() => setHeroIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === heroIndex ? "bg-purple-400 w-6" : "bg-zinc-600"}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Search + Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-xl text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/25 transition-all"
          />
        </div>
        <CategoryFilter selected={category} onChange={setCategory} />
      </div>

      {/* Filtered Results or Sections */}
      {search || category !== "all" ? (
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </h2>
          <SkillGrid skills={filtered} />
        </div>
      ) : (
        <>
          {/* Trending */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-orange-400" />
              <h2 className="text-lg font-semibold text-white">Trending</h2>
            </div>
            <SkillGrid skills={trending} />
          </div>

          {/* New Arrivals */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="h-5 w-5 text-blue-400" />
              <h2 className="text-lg font-semibold text-white">New Arrivals</h2>
            </div>
            <SkillGrid skills={newArrivals} />
          </div>

          {/* All Skills */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-4">All Skills</h2>
            <SkillGrid skills={SAMPLE_SKILLS} />
          </div>
        </>
      )}
    </div>
  );
}
