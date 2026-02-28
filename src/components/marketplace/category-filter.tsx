"use client";

import { cn } from "@/lib/utils";
import { CATEGORIES, type SkillCategory } from "@/lib/marketplace-data";

interface CategoryFilterProps {
  selected: SkillCategory;
  onChange: (category: SkillCategory) => void;
}

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.value}
          onClick={() => onChange(cat.value)}
          className={cn(
            "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
            selected === cat.value
              ? "bg-purple-600 text-white shadow-lg shadow-purple-600/25"
              : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 border border-zinc-700/50"
          )}
        >
          <span>{cat.icon}</span>
          {cat.label}
        </button>
      ))}
    </div>
  );
}
