"use client";

import { useState } from "react";
import { PricingCard, type PricingPlan } from "@/components/marketing/pricing-card";
import { Check, Minus } from "lucide-react";

const plans: PricingPlan[] = [
  { name: "Free", description: "Perfect for experimenting", monthlyPrice: 0, yearlyPrice: 0, cta: "Get Started", features: ["1 agent", "1 channel per agent", "500 messages/day", "Community support", "Basic analytics", "Manual updates"] },
  { name: "Starter", description: "For indie hackers & side projects", monthlyPrice: 9, yearlyPrice: 7, cta: "Start Free Trial", features: ["3 agents", "Unlimited channels", "10K messages/day", "Email support", "Full analytics", "Custom domains", "Auto-updates"] },
  { name: "Pro", description: "For growing products", monthlyPrice: 29, yearlyPrice: 23, cta: "Start Free Trial", popular: true, features: ["10 agents", "Unlimited channels", "Unlimited messages", "Priority support", "Advanced analytics", "Custom domains", "Auto-updates", "API access", "Webhooks"] },
  { name: "Team", description: "For teams & organizations", monthlyPrice: 79, yearlyPrice: 63, cta: "Contact Sales", features: ["Unlimited agents", "Unlimited everything", "Dedicated support + SLA", "Advanced analytics", "SSO / SAML", "Team management", "Audit logs", "Custom integrations", "On-call support"] },
];

const comparison: { feature: string; free: string; starter: string; pro: string; team: string }[] = [
  { feature: "Agents", free: "1", starter: "3", pro: "10", team: "Unlimited" },
  { feature: "Channels per agent", free: "1", starter: "∞", pro: "∞", team: "∞" },
  { feature: "Messages/day", free: "500", starter: "10K", pro: "∞", team: "∞" },
  { feature: "Custom domains", free: "—", starter: "✓", pro: "✓", team: "✓" },
  { feature: "Auto-updates", free: "—", starter: "✓", pro: "✓", team: "✓" },
  { feature: "Analytics", free: "Basic", starter: "Full", pro: "Advanced", team: "Advanced" },
  { feature: "API access", free: "—", starter: "—", pro: "✓", team: "✓" },
  { feature: "Webhooks", free: "—", starter: "—", pro: "✓", team: "✓" },
  { feature: "Team management", free: "—", starter: "—", pro: "—", team: "✓" },
  { feature: "SSO / SAML", free: "—", starter: "—", pro: "—", team: "✓" },
  { feature: "Audit logs", free: "—", starter: "—", pro: "—", team: "✓" },
  { feature: "SLA", free: "—", starter: "—", pro: "—", team: "99.9%" },
  { feature: "Support", free: "Community", starter: "Email", pro: "Priority", team: "Dedicated" },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="bg-black pt-32 pb-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Simple, transparent pricing</h1>
          <p className="text-zinc-500 max-w-2xl mx-auto mb-8">
            Start free. Upgrade when you need more agents, channels, or team features. No hidden fees, ever.
          </p>
          <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-1">
            <button onClick={() => setYearly(false)} className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${!yearly ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`}>Monthly</button>
            <button onClick={() => setYearly(true)} className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${yearly ? "bg-violet-600 text-white" : "text-zinc-400 hover:text-white"}`}>
              Yearly <span className="text-violet-300 text-xs">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {plans.map((p) => (
            <PricingCard key={p.name} plan={p} yearly={yearly} />
          ))}
        </div>

        {/* Comparison Table */}
        <div>
          <h2 className="text-2xl font-bold text-white text-center mb-12">Compare plans</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-sm font-medium text-zinc-500 pb-4 pr-4">Feature</th>
                  {["Free", "Starter", "Pro", "Team"].map((n) => (
                    <th key={n} className="text-center text-sm font-semibold text-white pb-4 px-4">{n}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature} className="border-b border-white/5">
                    <td className="py-4 pr-4 text-sm text-zinc-400">{row.feature}</td>
                    {[row.free, row.starter, row.pro, row.team].map((val, i) => (
                      <td key={i} className="py-4 px-4 text-center text-sm">
                        {val === "✓" ? <Check className="h-4 w-4 text-violet-400 mx-auto" /> :
                         val === "—" ? <Minus className="h-4 w-4 text-zinc-700 mx-auto" /> :
                         <span className="text-zinc-300">{val}</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
