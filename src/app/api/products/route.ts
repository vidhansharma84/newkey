import { prisma } from "@/app/lib/prisma";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const categorySlug = searchParams.get("category") || "";
  const featured = searchParams.get("featured") === "true";

  const where: Record<string, unknown> = { isActive: true };
  if (categorySlug) {
    where.category = { slug: categorySlug };
  }
  if (featured) {
    where.isFeatured = true;
  }

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: true },
      orderBy: { sortOrder: "asc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return Response.json({ products, total, page, limit });
}
