"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/ui/copy-button";
import { Input } from "@/components/ui/input";
import {
  MousePointerClick,
  UserPlus,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  { title: "Total Clicks", value: "3,247", change: "+18%", icon: MousePointerClick },
  { title: "Signups", value: "186", change: "+12%", icon: UserPlus },
  { title: "Conversions", value: "42", change: "+8%", icon: TrendingUp },
  { title: "Total Earnings", value: "$1,260.00", change: "+22%", icon: DollarSign },
];

const payoutHistory = [
  { id: 1, date: "2026-02-01", amount: "$320.00", status: "paid", method: "PayPal" },
  { id: 2, date: "2026-01-01", amount: "$280.00", status: "paid", method: "PayPal" },
  { id: 3, date: "2025-12-01", amount: "$195.00", status: "paid", method: "Stripe" },
  { id: 4, date: "2025-11-01", amount: "$165.00", status: "paid", method: "PayPal" },
];

const earningsData = Array.from({ length: 12 }, (_, i) => ({
  month: new Date(2025, i + 2).toLocaleDateString("en-US", { month: "short" }),
  amount: Math.floor(Math.random() * 400) + 50,
}));

const referralCode = "CLOUD-SAM2026";
const referralLink = `https://cloudlaunch.dev/ref/${referralCode}`;

export default function AffiliatePage() {
  const maxEarning = Math.max(...earningsData.map((d) => d.amount));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Affiliate Program</h1>
          <p className="text-muted-foreground">
            Earn 30% recurring commission for every referral
          </p>
        </div>
        <Button>
          <DollarSign className="mr-2 h-4 w-4" />
          Request Payout
        </Button>
      </div>

      {/* Referral Link */}
      <Card>
        <CardHeader>
          <CardTitle>Your Referral Link</CardTitle>
          <CardDescription>
            Share this link to earn commission on every signup
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input value={referralLink} readOnly className="font-mono" />
            <CopyButton value={referralLink} />
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Referral code: <code className="font-mono font-bold">{referralCode}</code>
          </p>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-green-500 flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3" />
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Earnings Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Earnings Over Time</CardTitle>
          <CardDescription>Monthly affiliate earnings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-2 h-[200px]">
            {earningsData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
                <div className="absolute -top-8 hidden group-hover:block bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow z-10">
                  ${d.amount}
                </div>
                <div
                  className="w-full bg-green-500/80 hover:bg-green-500 rounded-t transition-colors"
                  style={{ height: `${(d.amount / maxEarning) * 100}%` }}
                />
                <span className="text-xs text-muted-foreground">{d.month}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payout History */}
      <Card>
        <CardHeader>
          <CardTitle>Payout History</CardTitle>
          <CardDescription>Your past payouts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {payoutHistory.map((payout) => (
              <div
                key={payout.id}
                className="flex items-center justify-between py-2 border-b last:border-0"
              >
                <div>
                  <div className="font-medium">{payout.amount}</div>
                  <div className="text-sm text-muted-foreground">{payout.date}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{payout.method}</span>
                  <Badge variant="default" className="bg-green-500/10 text-green-500">
                    {payout.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
