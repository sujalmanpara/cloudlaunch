"use server";

import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser } from "@/lib/auth-helper";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2023-10-16" });

const PRICE_IDS: Record<string, string> = {
  starter: process.env.STRIPE_STARTER_PRICE_ID!,
  pro: process.env.STRIPE_PRO_PRICE_ID!,
  team: process.env.STRIPE_TEAM_PRICE_ID!,
};

export async function createCheckoutSession(planId: string, successUrl: string, cancelUrl: string) {
  const user = await getAuthenticatedUser();
  if (!user) throw new Error("Unauthorized");

  const priceId = PRICE_IDS[planId];
  if (!priceId) throw new Error("Invalid plan");

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  let customerId = (dbUser as any)?.stripeCustomerId;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: user.email!,
      metadata: { userId: user.id },
    });
    customerId = customer.id;
    await prisma.user.update({
      where: { id: user.id },
      data: { stripeCustomerId: customerId } as any,
    });
  }

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { userId: user.id, planId },
  });

  return { url: session.url };
}

export async function createPortalSession(returnUrl: string) {
  const user = await getAuthenticatedUser();
  if (!user) throw new Error("Unauthorized");

  const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
  const customerId = (dbUser as any)?.stripeCustomerId;

  if (!customerId) throw new Error("No billing account found");

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });

  return { url: session.url };
}
