import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, badRequest, serverError } from "@/lib/auth-helper";
import { subscribePlanSchema } from "@/lib/validations";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2023-10-16" });

const PRICE_IDS: Record<string, string> = {
  starter: process.env.STRIPE_STARTER_PRICE_ID!,
  pro: process.env.STRIPE_PRO_PRICE_ID!,
  team: process.env.STRIPE_TEAM_PRICE_ID!,
};

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const body = await req.json();
    const parsed = subscribePlanSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    const priceId = PRICE_IDS[parsed.data.planId];
    if (!priceId) return badRequest("Invalid plan");

    // Get or create Stripe customer
    let dbUser = await prisma.user.findUnique({ where: { id: user.id } });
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
      success_url: parsed.data.successUrl,
      cancel_url: parsed.data.cancelUrl,
      metadata: { userId: user.id, planId: parsed.data.planId },
    });

    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("POST /api/billing/subscribe error:", e);
    return serverError();
  }
}
