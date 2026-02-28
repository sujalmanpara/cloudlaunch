import { NextRequest, NextResponse } from "next/server";
import { SAMPLE_SKILLS, type SkillCategory } from "@/lib/marketplace-data";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search")?.toLowerCase() || "";
  const category = (searchParams.get("category") || "all") as SkillCategory;
  const sort = searchParams.get("sort") || "popular"; // popular, newest, rating, name
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "12");

  let skills = [...SAMPLE_SKILLS];

  // Filter
  if (search) {
    skills = skills.filter(
      (s) =>
        s.name.toLowerCase().includes(search) ||
        s.description.toLowerCase().includes(search) ||
        s.tags.some((t) => t.includes(search))
    );
  }
  if (category !== "all") {
    skills = skills.filter((s) => s.category === category);
  }

  // Sort
  switch (sort) {
    case "newest":
      skills.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      break;
    case "rating":
      skills.sort((a, b) => b.rating - a.rating);
      break;
    case "name":
      skills.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "popular":
    default:
      skills.sort((a, b) => b.downloads - a.downloads);
  }

  // Paginate
  const total = skills.length;
  const start = (page - 1) * limit;
  const paginated = skills.slice(start, start + limit);

  return NextResponse.json({
    skills: paginated,
    pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
}
