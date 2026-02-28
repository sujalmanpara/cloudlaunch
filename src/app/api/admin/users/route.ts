import { NextRequest, NextResponse } from "next/server";
import { withAdminAuth } from "@/middleware/admin";

// GET /api/admin/users — list all users with filtering
export async function GET(req: NextRequest) {
  return withAdminAuth(req, async (req, session) => {
    const { searchParams } = new URL(req.url);
    const plan = searchParams.get("plan");
    const status = searchParams.get("status");
    const search = searchParams.get("q");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    // TODO: Replace with Prisma query
    // const where: any = {};
    // if (plan && plan !== "all") where.plan = plan;
    // if (status && status !== "all") where.status = status;
    // if (search) where.OR = [
    //   { name: { contains: search, mode: "insensitive" } },
    //   { email: { contains: search, mode: "insensitive" } },
    // ];
    // const users = await prisma.user.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { createdAt: "desc" } });
    // const total = await prisma.user.count({ where });

    return NextResponse.json({
      users: [],
      pagination: { page, limit, total: 0 },
    });
  });
}

// POST /api/admin/users — bulk actions (suspend, delete, change plan)
export async function POST(req: NextRequest) {
  return withAdminAuth(req, async (req, session) => {
    const body = await req.json();
    const { action, userIds } = body;

    if (!action || !userIds?.length) {
      return NextResponse.json({ error: "action and userIds required" }, { status: 400 });
    }

    switch (action) {
      case "suspend":
        // await prisma.user.updateMany({ where: { id: { in: userIds } }, data: { status: "suspended" } });
        break;
      case "activate":
        // await prisma.user.updateMany({ where: { id: { in: userIds } }, data: { status: "active" } });
        break;
      case "delete":
        // await prisma.user.deleteMany({ where: { id: { in: userIds } } });
        break;
      default:
        return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }

    return NextResponse.json({ success: true, action, affected: userIds.length });
  });
}
