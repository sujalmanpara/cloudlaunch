"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface WizardStep {
  title: string;
  description?: string;
}

interface WizardStepsProps {
  steps: WizardStep[];
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export function WizardSteps({ steps, currentStep, onStepClick }: WizardStepsProps) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {steps.map((step, i) => {
        const isComplete = i < currentStep;
        const isCurrent = i === currentStep;

        return (
          <div key={i} className="flex items-center gap-2 flex-1">
            <button
              onClick={() => isComplete && onStepClick?.(i)}
              disabled={!isComplete}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all w-full",
                isComplete && "cursor-pointer hover:bg-zinc-800/50",
                isCurrent && "bg-violet-500/10 border border-violet-500/30",
                !isCurrent && !isComplete && "opacity-40"
              )}
            >
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all",
                  isComplete && "bg-emerald-500 text-white",
                  isCurrent && "bg-violet-600 text-white",
                  !isCurrent && !isComplete && "bg-zinc-800 text-zinc-500 border border-zinc-700"
                )}
              >
                {isComplete ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </div>
              <div className="text-left min-w-0">
                <p className={cn(
                  "font-medium truncate",
                  isCurrent ? "text-white" : "text-zinc-400"
                )}>
                  {step.title}
                </p>
                {step.description && (
                  <p className="text-xs text-zinc-500 truncate">{step.description}</p>
                )}
              </div>
            </button>
            {i < steps.length - 1 && (
              <div className={cn(
                "w-8 h-px shrink-0",
                isComplete ? "bg-emerald-500/50" : "bg-zinc-800"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
}
