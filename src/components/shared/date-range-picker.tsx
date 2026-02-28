"use client";

import * as React from "react";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DateRange {
  from: Date | undefined;
  to: Date | undefined;
}

interface DateRangePickerProps {
  value?: DateRange;
  onChange: (range: DateRange) => void;
  className?: string;
}

export function DateRangePicker({ value, onChange, className }: DateRangePickerProps) {
  const formatRange = () => {
    if (!value?.from) return "Pick a date range";
    if (!value.to) return format(value.from, "LLL dd, y");
    return `${format(value.from, "LLL dd, y")} - ${format(value.to, "LLL dd, y")}`;
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Button variant="outline" className={cn("w-[300px] justify-start text-left font-normal", !value?.from && "text-muted-foreground")}>
        <CalendarIcon className="mr-2 h-4 w-4" />
        {formatRange()}
      </Button>
      <div className="flex gap-2">
        <input
          type="date"
          className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={value?.from ? format(value.from, "yyyy-MM-dd") : ""}
          onChange={(e) => onChange({ from: e.target.value ? new Date(e.target.value) : undefined, to: value?.to })}
        />
        <input
          type="date"
          className="rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={value?.to ? format(value.to, "yyyy-MM-dd") : ""}
          onChange={(e) => onChange({ from: value?.from, to: e.target.value ? new Date(e.target.value) : undefined })}
        />
      </div>
    </div>
  );
}
