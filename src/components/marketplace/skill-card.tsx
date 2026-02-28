"use client";

import Link from "next/link";
import { Download, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { RatingStars } from "./rating-stars";
import type { MarketplaceSkill } from "@/lib/marketplace-data";

interface SkillCardProps {
  skill: MarketplaceSkill;
  variant?: "default" | "compact";
}

export function SkillCard({ skill, variant = "default" }: SkillCardProps) {
  const isCompact = variant === "compact";

  return (
    <Link href={`/marketplace/${skill.id}`}>
      <div
        className={cn(
          "group relative bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 hover:border-purple-500/50 hover:bg-zinc-900/80 transition-all duration-200 cursor-pointer h-full",
          isCompact && "p-4"
        )}
      >
        {skill.featured && (
          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded-full text-white uppercase tracking-wide">
            Featured
          </div>
        )}

        <div className="flex items-start gap-3 mb-3">
          <div className="text-3xl flex-shrink-0 w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center">
            {skill.icon}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-white truncate group-hover:text-purple-300 transition-colors">
              {skill.name}
            </h3>
            <p className="text-xs text-zinc-500">{skill.author}</p>
          </div>
        </div>

        {!isCompact && (
          <p className="text-sm text-zinc-400 mb-4 line-clamp-2">{skill.description}</p>
        )}

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-3">
            <RatingStars rating={skill.rating} size="sm" />
            <span className="text-xs text-zinc-500 flex items-center gap-1">
              <Download className="h-3 w-3" />
              {skill.downloads.toLocaleString()}
            </span>
          </div>
          <span
            className={cn(
              "text-xs font-semibold px-2 py-0.5 rounded-full",
              skill.price === 0
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-purple-500/10 text-purple-400"
            )}
          >
            {skill.price === 0 ? "Free" : `$${skill.price}`}
          </span>
        </div>
      </div>
    </Link>
  );
}
