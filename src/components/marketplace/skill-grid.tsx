"use client";

import { SkillCard } from "./skill-card";
import type { MarketplaceSkill } from "@/lib/marketplace-data";

interface SkillGridProps {
  skills: MarketplaceSkill[];
  variant?: "default" | "compact";
}

export function SkillGrid({ skills, variant = "default" }: SkillGridProps) {
  if (skills.length === 0) {
    return (
      <div className="text-center py-12 text-zinc-500">
        <p className="text-lg">No skills found</p>
        <p className="text-sm mt-1">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {skills.map((skill) => (
        <SkillCard key={skill.id} skill={skill} variant={variant} />
      ))}
    </div>
  );
}
