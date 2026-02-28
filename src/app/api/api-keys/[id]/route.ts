import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, notFound, serverError } from "@/lib/auth-helper";

type Params = { params: { id: string } };

export async function DELETE(_req: NextRequest, { params }: Params) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const key = await prisma.apiKey.findFirst({ where: { id: params.id, userId: user.id } });
    if (!key) return notFound("API key");

    await prisma.apiKey.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("DELETE /api/api-keys/[id] error:", e);
    return serverError();
  }
}
