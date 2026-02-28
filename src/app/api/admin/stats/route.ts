import { NextRequest, NextResponse } from "next/server";
import { withAdminAuth } from "@/middleware/admin";

export async function GET(req: NextRequest) {
  return withAdminAuth(req, async () => {
    // TODO: Replace with real queries
    // const totalUsers = await prisma.user.count();
    // const totalAgents = await prisma.agent.count();
    // const activeDeployments = await prisma.agent.count({ where: { status: "running" } });
    // const mrr = await calculateMRR();
    // const churnRate = await calculateChurnRate();

    // Revenue over last 30 days
    // const revenueData = await prisma.$queryRaw`
    //   SELECT DATE(created_at) as date, SUM(amount) as revenue
    //   FROM payments WHERE created_at > NOW() - INTERVAL '30 days'
    //   GROUP BY DATE(created_at) ORDER BY date
    // `;

    // Signups over last 30 days
    // const signupData = await prisma.$queryRaw`
    //   SELECT DATE(created_at) as date, COUNT(*) as signups
    //   FROM users WHERE created_at > NOW() - INTERVAL '30 days'
    //   GROUP BY DATE(created_at) ORDER BY date
    // `;

    const stats = {
      totalUsers: 2847,
      totalAgents: 6392,
      mrr: 48290,
      arr: 579480,
      churnRate: 2.4,
      activeDeployments: 4128,
      systemHealth: 99.9,
      planDistribution: {
        free: 1240,
        starter: 890,
        pro: 520,
        team: 165,
        enterprise: 32,
      },
      revenueChart: [], // Last 30 days
      signupChart: [], // Last 30 days
    };

    return NextResponse.json(stats);
  });
}
