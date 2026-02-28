import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, badRequest, serverError } from "@/lib/auth-helper";
import { createPortalSessionSchema } from "@/lib/validations";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: "2023-10-16" });

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const body = await req.json();
    const parsed = createPortalSessionSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    const dbUser = await prisma.user.findUnique({ where: { id: user.id } });
    const customerId = (dbUser as any)?.stripeCustomerId;

    if (!customerId) return badRequest("No billing account found. Subscribe to a plan first.");

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: parsed.data.returnUrl,
    });

    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("POST /api/billing/portal error:", e);
    return serverError();
  }
}
