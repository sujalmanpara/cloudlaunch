"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const PRESETS = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"];

interface ColorPickerProps {
  value?: string;
  onChange: (color: string) => void;
  label?: string;
  className?: string;
}

export function ColorPicker({ value = "#3b82f6", onChange, label, className }: ColorPickerProps) {
  return (
    <div className={cn("space-y-2", className)}>
      {label && <Label>{label}</Label>}
      <div className="flex items-center gap-2">
        <div className="relative h-10 w-10 overflow-hidden rounded-md border">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <div className="h-full w-full" style={{ backgroundColor: value }} />
        </div>
        <Input value={value} onChange={(e) => onChange(e.target.value)} className="w-28 font-mono text-sm" />
      </div>
      <div className="flex gap-1">
        {PRESETS.map((color) => (
          <button
            key={color}
            className={cn("h-6 w-6 rounded-full border-2 transition-transform hover:scale-110", value === color ? "border-foreground" : "border-transparent")}
            style={{ backgroundColor: color }}
            onClick={() => onChange(color)}
          />
        ))}
      </div>
    </div>
  );
}
