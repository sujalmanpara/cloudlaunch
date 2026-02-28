import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { serverError } from "@/lib/auth-helper";
import { trackAffiliateSchema } from "@/lib/validations";

export async function GET(req: NextRequest) {
  try {
    const ref = req.nextUrl.searchParams.get("ref");
    const parsed = trackAffiliateSchema.safeParse({ ref });
    if (!parsed.success) {
      return NextResponse.json({ error: "Missing ref parameter" }, { status: 400 });
    }

    const affiliate = await prisma.affiliate.findFirst({ where: { code: parsed.data.ref } });
    if (!affiliate) {
      return NextResponse.json({ error: "Invalid referral code" }, { status: 404 });
    }

    // Increment click count
    await prisma.affiliate.update({
      where: { id: affiliate.id },
      data: { clicks: { increment: 1 } },
    });

    // Set cookie and redirect to signup
    const response = NextResponse.redirect(new URL("/auth/signup", req.url));
    response.cookies.set("ref", parsed.data.ref, {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });

    return response;
  } catch (e) {
    console.error("GET /api/affiliate/track error:", e);
    return serverError();
  }
}
