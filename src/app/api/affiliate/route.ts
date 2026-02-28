import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, badRequest, serverError } from "@/lib/auth-helper";
import { registerAffiliateSchema } from "@/lib/validations";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const affiliate = await prisma.affiliate.findFirst({ where: { userId: user.id } });
    if (!affiliate) return NextResponse.json({ registered: false });

    return NextResponse.json({
      registered: true,
      code: affiliate.code,
      clicks: affiliate.clicks,
      conversions: affiliate.conversions,
      earnings: affiliate.earnings,
    });
  } catch (e) {
    console.error("GET /api/affiliate error:", e);
    return serverError();
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const body = await req.json();
    const parsed = registerAffiliateSchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    const existing = await prisma.affiliate.findFirst({
      where: { OR: [{ userId: user.id }, { code: parsed.data.code }] },
    });
    if (existing?.userId === user.id) return badRequest("Already registered as affiliate");
    if (existing) return badRequest("Affiliate code already taken");

    const affiliate = await prisma.affiliate.create({
      data: {
        userId: user.id,
        code: parsed.data.code,
        paypalEmail: parsed.data.paypalEmail,
        clicks: 0,
        conversions: 0,
        earnings: 0,
      },
    });

    return NextResponse.json({ affiliate }, { status: 201 });
  } catch (e) {
    console.error("POST /api/affiliate error:", e);
    return serverError();
  }
}
