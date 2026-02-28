"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  maxStars?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

const sizeMap = { sm: "h-3 w-3", md: "h-4 w-4", lg: "h-5 w-5" };

export function RatingStars({ rating, maxStars = 5, size = "md", showValue, interactive, onChange }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxStars }, (_, i) => {
        const filled = i < Math.floor(rating);
        const half = !filled && i < rating;
        return (
          <Star
            key={i}
            className={cn(
              sizeMap[size],
              interactive && "cursor-pointer hover:scale-110 transition-transform",
              filled ? "fill-yellow-400 text-yellow-400" : half ? "fill-yellow-400/50 text-yellow-400" : "text-zinc-600"
            )}
            onClick={() => interactive && onChange?.(i + 1)}
          />
        );
      })}
      {showValue && <span className="text-sm text-zinc-400 ml-1">{rating.toFixed(1)}</span>}
    </div>
  );
}
