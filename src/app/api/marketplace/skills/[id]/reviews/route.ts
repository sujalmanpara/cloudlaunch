import { NextRequest, NextResponse } from "next/server";
import { SAMPLE_REVIEWS } from "@/lib/marketplace-data";

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  const reviews = SAMPLE_REVIEWS[params.id] || [];
  return NextResponse.json({ reviews });
}

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const body = await request.json();
  const { rating, comment } = body;

  if (!rating || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 });
  }

  // In production: validate user, check if they installed the skill, save to DB
  const review = {
    id: `r-${Date.now()}`,
    userId: "current-user",
    userName: "You",
    rating,
    comment: comment || "",
    createdAt: new Date().toISOString().split("T")[0],
  };

  return NextResponse.json({ review }, { status: 201 });
}
