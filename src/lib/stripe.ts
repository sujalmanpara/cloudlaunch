import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
  typescript: true,
});

export const PLANS = {
  FREE: {
    name: "Free",
    price: 0,
    priceId: null,
    agentLimit: 1,
    features: ["1 agent", "Community support", "Basic analytics"],
  },
  STARTER: {
    name: "Starter",
    price: 9,
    priceId: process.env.STRIPE_PRICE_STARTER!,
    agentLimit: 3,
    features: [
      "3 agents",
      "Email support",
      "Advanced analytics",
      "Custom domains",
    ],
  },
  PRO: {
    name: "Pro",
    price: 29,
    priceId: process.env.STRIPE_PRICE_PRO!,
    agentLimit: 10,
    features: [
      "10 agents",
      "Priority support",
      "Custom domains",
      "Team management",
      "API access",
    ],
  },
  TEAM: {
    name: "Team",
    price: 79,
    priceId: process.env.STRIPE_PRICE_TEAM!,
    agentLimit: Infinity,
    features: [
      "Unlimited agents",
      "Dedicated support",
      "SLA guarantee",
      "Team management",
      "API access",
      "Custom integrations",
    ],
  },
} as const;

export type PlanKey = keyof typeof PLANS;

export function getPlanByPriceId(priceId: string): PlanKey | null {
  for (const [key, plan] of Object.entries(PLANS)) {
    if ("priceId" in plan && plan.priceId === priceId) {
      return key as PlanKey;
    }
  }
  return null;
}
