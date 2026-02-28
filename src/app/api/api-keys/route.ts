import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthenticatedUser, unauthorized, badRequest, serverError } from "@/lib/auth-helper";
import { createApiKeySchema } from "@/lib/validations";
import { randomBytes, createHash } from "crypto";

export async function GET() {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const keys = await prisma.apiKey.findMany({
      where: { userId: user.id },
      select: { id: true, name: true, lastUsed: true, createdAt: true, prefix: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ keys });
  } catch (e) {
    console.error("GET /api/api-keys error:", e);
    return serverError();
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return unauthorized();

    const body = await req.json();
    const parsed = createApiKeySchema.safeParse(body);
    if (!parsed.success) return badRequest(parsed.error.issues[0].message);

    // Limit keys per user
    const count = await prisma.apiKey.count({ where: { userId: user.id } });
    if (count >= 10) return badRequest("Maximum 10 API keys allowed");

    const rawKey = `cl_${randomBytes(32).toString("hex")}`;
    const hashedKey = createHash("sha256").update(rawKey).digest("hex");
    const prefix = rawKey.slice(0, 10);

    const apiKey = await prisma.apiKey.create({
      data: {
        userId: user.id,
        name: parsed.data.name,
        key: hashedKey,
        prefix,
        expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
      },
    });

    // Return raw key only once
    return NextResponse.json({
      key: { id: apiKey.id, name: apiKey.name, token: rawKey, prefix },
      warning: "Save this key now. It won't be shown again.",
    }, { status: 201 });
  } catch (e) {
    console.error("POST /api/api-keys error:", e);
    return serverError();
  }
}
