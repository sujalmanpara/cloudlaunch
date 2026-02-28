import { NextRequest, NextResponse } from "next/server";
import { withAdminAuth } from "@/middleware/admin";

// GET /api/admin/support — list tickets
export async function GET(req: NextRequest) {
  return withAdminAuth(req, async (req) => {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const priority = searchParams.get("priority");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    // TODO: Prisma query
    // const where: any = {};
    // if (status && status !== "all") where.status = status;
    // if (priority) where.priority = priority;
    // const tickets = await prisma.supportTicket.findMany({
    //   where, skip: (page - 1) * limit, take: limit,
    //   orderBy: { updatedAt: "desc" },
    //   include: { user: { select: { name: true, email: true } }, messages: true },
    // });

    return NextResponse.json({ tickets: [], pagination: { page, limit, total: 0 } });
  });
}

// POST /api/admin/support — reply to ticket or update status/priority
export async function POST(req: NextRequest) {
  return withAdminAuth(req, async (req, session) => {
    const body = await req.json();
    const { action, ticketId } = body;

    if (!ticketId) {
      return NextResponse.json({ error: "ticketId required" }, { status: 400 });
    }

    switch (action) {
      case "reply": {
        const { message } = body;
        if (!message) return NextResponse.json({ error: "message required" }, { status: 400 });
        // await prisma.ticketMessage.create({ data: { ticketId, authorId: session.user.id, content: message } });
        // await prisma.supportTicket.update({ where: { id: ticketId }, data: { status: "in-progress", updatedAt: new Date() } });
        return NextResponse.json({ success: true, action: "reply" });
      }

      case "updateStatus": {
        const { status } = body;
        // await prisma.supportTicket.update({ where: { id: ticketId }, data: { status } });
        return NextResponse.json({ success: true, action: "updateStatus", status });
      }

      case "updatePriority": {
        const { priority } = body;
        // await prisma.supportTicket.update({ where: { id: ticketId }, data: { priority } });
        return NextResponse.json({ success: true, action: "updatePriority", priority });
      }

      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  });
}
