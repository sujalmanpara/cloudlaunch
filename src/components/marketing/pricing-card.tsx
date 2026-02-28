"use client";

import { Check } from "lucide-react";
import Link from "next/link";

export interface PricingPlan {
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  cta: string;
  popular?: boolean;
}

export function PricingCard({ plan, yearly }: { plan: PricingPlan; yearly: boolean }) {
  const price = yearly ? plan.yearlyPrice : plan.monthlyPrice;

  return (
    <div
      className={`relative rounded-2xl border p-8 flex flex-col ${
        plan.popular
          ? "border-violet-500/50 bg-violet-500/5 shadow-lg shadow-violet-600/10"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-violet-600 px-4 py-1 text-xs font-semibold text-white">
          Most Popular
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
        <p className="text-sm text-zinc-500 mt-1">{plan.description}</p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-white">
            {price === 0 ? "Free" : `$${price}`}
          </span>
          {price > 0 && <span className="text-zinc-500 text-sm">/month</span>}
        </div>
        {yearly && price > 0 && (
          <p className="text-xs text-violet-400 mt-1">
            Billed ${price * 12}/year · Save 20%
          </p>
        )}
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-zinc-400">
            <Check className="h-4 w-4 text-violet-400 mt-0.5 shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href="/auth/signup"
        className={`block text-center rounded-xl px-6 py-3 text-sm font-semibold transition-colors ${
          plan.popular
            ? "bg-violet-600 text-white hover:bg-violet-500"
            : "border border-white/10 text-zinc-300 hover:bg-white/5"
        }`}
      >
        {plan.cta}
      </Link>
    </div>
  );
}
