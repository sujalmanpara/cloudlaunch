import { NextRequest, NextResponse } from "next/server";
import { withAdminAuth } from "@/middleware/admin";

// GET /api/admin/users/:id — get user detail
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  return withAdminAuth(req, async (req, session) => {
    const { id } = params;

    // TODO: Replace with Prisma query
    // const user = await prisma.user.findUnique({
    //   where: { id },
    //   include: { agents: true, subscriptions: true, activityLogs: { take: 50, orderBy: { createdAt: "desc" } } },
    // });
    // if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    return NextResponse.json({ user: null, message: "TODO: wire up database" });
  });
}

// PATCH /api/admin/users/:id — update user (change plan, add credits, suspend)
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  return withAdminAuth(req, async (req, session) => {
    const { id } = params;
    const body = await req.json();
    const { action } = body;

    switch (action) {
      case "changePlan": {
        const { plan } = body;
        if (!plan) return NextResponse.json({ error: "plan required" }, { status: 400 });
        // await prisma.user.update({ where: { id }, data: { plan } });
        // TODO: Update Stripe subscription
        return NextResponse.json({ success: true, action: "changePlan", plan });
      }

      case "addCredits": {
        const { amount } = body;
        if (!amount || amount <= 0) return NextResponse.json({ error: "valid amount required" }, { status: 400 });
        // await prisma.user.update({ where: { id }, data: { credits: { increment: amount } } });
        return NextResponse.json({ success: true, action: "addCredits", amount });
      }

      case "suspend":
        // await prisma.user.update({ where: { id }, data: { status: "suspended" } });
        return NextResponse.json({ success: true, action: "suspend" });

      case "activate":
        // await prisma.user.update({ where: { id }, data: { status: "active" } });
        return NextResponse.json({ success: true, action: "activate" });

      case "impersonate":
        // Generate impersonation token
        // const token = await generateImpersonationToken(id, session.user.id);
        return NextResponse.json({ success: true, action: "impersonate", redirectUrl: `/dashboard?impersonate=${id}` });

      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  });
}

// DELETE /api/admin/users/:id — delete user
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  return withAdminAuth(req, async (req, session) => {
    const { id } = params;
    // await prisma.agent.deleteMany({ where: { userId: id } });
    // await prisma.user.delete({ where: { id } });
    // TODO: Cancel Stripe subscription
    return NextResponse.json({ success: true, deleted: id });
  });
}
