"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CreditCard, Check, Download } from "lucide-react";

const plans = [
  { id: "free", name: "Free", price: "$0", agents: 1, features: ["1 agent", "Community support", "Basic analytics"] },
  { id: "starter", name: "Starter", price: "$9", agents: 3, features: ["3 agents", "Email support", "Full analytics", "Custom domains"] },
  { id: "pro", name: "Pro", price: "$29", agents: 10, features: ["10 agents", "Priority support", "Custom domains", "Team access"], popular: true },
  { id: "team", name: "Team", price: "$79", agents: -1, features: ["Unlimited agents", "SLA guarantee", "Team management", "Dedicated support"] },
];

const invoices = [
  { id: "INV-001", date: "Feb 1, 2026", amount: "$29.00", status: "paid" },
  { id: "INV-002", date: "Jan 1, 2026", amount: "$29.00", status: "paid" },
  { id: "INV-003", date: "Dec 1, 2025", amount: "$29.00", status: "paid" },
  { id: "INV-004", date: "Nov 1, 2025", amount: "$9.00", status: "paid" },
];

export default function BillingPage() {
  const currentPlan = "pro";

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Billing</h1>
        <p className="text-sm text-zinc-400">Manage your subscription and payments</p>
      </div>

      {/* Current Plan */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-white">Pro Plan</h3>
                <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">Active</Badge>
              </div>
              <p className="text-sm text-zinc-400 mt-1">$29/month · Renews Mar 1, 2026</p>
            </div>
            <Button variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800">
              Cancel Subscription
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-zinc-400">Agents Used</span>
              <span className="text-sm text-white">4 / 10</span>
            </div>
            <Progress value={40} className="h-2 bg-zinc-800" />
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-zinc-400">API Calls This Month</span>
              <span className="text-sm text-white">142k / 500k</span>
            </div>
            <Progress value={28} className="h-2 bg-zinc-800" />
          </CardContent>
        </Card>
      </div>

      {/* Plans */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Plans</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`bg-zinc-900 border-zinc-800 ${plan.popular ? "border-emerald-500/50 ring-1 ring-emerald-500/20" : ""}`}
            >
              <CardContent className="p-4 space-y-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-white">{plan.name}</h3>
                    {plan.popular && <Badge className="bg-emerald-500/10 text-emerald-400 text-xs">Popular</Badge>}
                  </div>
                  <p className="text-2xl font-bold text-white mt-1">
                    {plan.price}<span className="text-sm text-zinc-500 font-normal">/mo</span>
                  </p>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                      <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.id === currentPlan ? "outline" : "default"}
                  className={
                    plan.id === currentPlan
                      ? "w-full border-zinc-700 text-zinc-400"
                      : "w-full bg-emerald-600 hover:bg-emerald-500 text-white"
                  }
                  disabled={plan.id === currentPlan}
                >
                  {plan.id === currentPlan ? "Current Plan" : "Upgrade"}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-white">Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-7 bg-zinc-800 rounded flex items-center justify-center">
                <CreditCard className="w-5 h-4 text-zinc-400" />
              </div>
              <div>
                <p className="text-sm text-white">•••• •••• •••• 4242</p>
                <p className="text-xs text-zinc-500">Expires 12/2027</p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800">
              Update
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Invoices */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="pb-3">
          <CardTitle className="text-base text-white">Invoice History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {invoices.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between text-sm py-2 border-b border-zinc-800 last:border-0">
                <div className="flex items-center gap-4">
                  <span className="text-zinc-300">{inv.id}</span>
                  <span className="text-zinc-500">{inv.date}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-white">{inv.amount}</span>
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-xs">
                    {inv.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-zinc-500 hover:text-white">
                    <Download className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
