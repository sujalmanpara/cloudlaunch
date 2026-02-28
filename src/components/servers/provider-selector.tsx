"use client";

import { cn } from "@/lib/utils";
import { Cloud, Server } from "lucide-react";

interface Provider {
  id: string;
  name: string;
  logo: string;
  description: string;
  color: string;
}

const providers: Provider[] = [
  { id: "hetzner", name: "Hetzner", logo: "🟧", description: "EU-based, great pricing", color: "hover:border-orange-500/50" },
  { id: "digitalocean", name: "DigitalOcean", logo: "🔵", description: "Simple cloud infrastructure", color: "hover:border-blue-500/50" },
  { id: "vultr", name: "Vultr", logo: "🟦", description: "High-performance cloud", color: "hover:border-sky-500/50" },
  { id: "ovh", name: "OVH", logo: "⬜", description: "European cloud provider", color: "hover:border-zinc-300/50" },
  { id: "aws", name: "AWS", logo: "🟠", description: "Amazon Web Services", color: "hover:border-amber-500/50" },
  { id: "custom", name: "Custom VPS", logo: "🖥️", description: "Bring your own server", color: "hover:border-violet-500/50" },
];

interface ProviderSelectorProps {
  selected: string | null;
  onSelect: (id: string) => void;
}

export function ProviderSelector({ selected, onSelect }: ProviderSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {providers.map((p) => (
        <button
          key={p.id}
          onClick={() => onSelect(p.id)}
          className={cn(
            "flex items-center gap-4 rounded-xl border p-4 text-left transition-all",
            selected === p.id
              ? "border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/30"
              : "border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900",
            p.color
          )}
        >
          <span className="text-3xl">{p.logo}</span>
          <div>
            <h3 className="text-sm font-semibold text-white">{p.name}</h3>
            <p className="text-xs text-zinc-500">{p.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
