import { NextResponse } from "next/server";
import { getAuthenticatedUser, unauthorized, serverError } from "@/lib/auth-helper";

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: 0,
    interval: "month" as const,
    stripePriceId: null,
    features: ["1 agent", "Community support", "Basic monitoring"],
    agentLimit: 1,
  },
  {
    id: "starter",
    name: "Starter",
    price: 900,
    interval: "month" as const,
    stripePriceId: process.env.STRIPE_STARTER_PRICE_ID!,
    features: ["3 agents", "Email support", "Full monitoring", "Log streaming"],
    agentLimit: 3,
  },
  {
    id: "pro",
    name: "Pro",
    price: 2900,
    interval: "month" as const,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID!,
    features: ["10 agents", "Priority support", "Custom domains", "Advanced analytics", "Backup & restore"],
    agentLimit: 10,
  },
  {
    id: "team",
    name: "Team",
    price: 7900,
    interval: "month" as const,
    stripePriceId: process.env.STRIPE_TEAM_PRICE_ID!,
    features: ["Unlimited agents", "Team management", "SLA guarantee", "Dedicated support", "API access"],
    agentLimit: 999,
  },
];

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    return NextResponse.json({ plans: PLANS });
  } catch (e) {
    console.error("GET /api/billing/plans error:", e);
    return serverError();
  }
}
