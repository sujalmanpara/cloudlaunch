import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2023-10-16" });
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const sig = req.headers.get("stripe-signature")!;

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
    } catch {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        const customerId = sub.customer as string;
        const user = await prisma.user.findFirst({
          where: { stripeCustomerId: customerId } as any,
        });
        if (!user) break;

        const planItem = sub.items.data[0];
        const planMap: Record<string, string> = {
          [process.env.STRIPE_STARTER_PRICE_ID!]: "starter",
          [process.env.STRIPE_PRO_PRICE_ID!]: "pro",
          [process.env.STRIPE_TEAM_PRICE_ID!]: "team",
        };
        const plan = planMap[planItem.price.id] ?? "free";

        await prisma.subscription.upsert({
          where: { stripeId: sub.id },
          create: {
            userId: user.id,
            stripeId: sub.id,
            plan,
            status: sub.status === "active" ? "active" : "inactive",
            currentPeriodEnd: new Date(sub.current_period_end * 1000),
          },
          update: {
            plan,
            status: sub.status === "active" ? "active" : "inactive",
            currentPeriodEnd: new Date(sub.current_period_end * 1000),
          },
        });
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        await prisma.subscription.updateMany({
          where: { stripeId: sub.id },
          data: { status: "cancelled" },
        });
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        // Track successful payment
        if (invoice.subscription) {
          await prisma.subscription.updateMany({
            where: { stripeId: invoice.subscription as string },
            data: { status: "active" },
          });
        }
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        if (invoice.subscription) {
          await prisma.subscription.updateMany({
            where: { stripeId: invoice.subscription as string },
            data: { status: "past_due" },
          });
        }
        break;
      }
    }

    return NextResponse.json({ received: true });
  } catch (e) {
    console.error("Stripe webhook error:", e);
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 });
  }
}
