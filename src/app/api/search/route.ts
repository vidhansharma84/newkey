import { prisma } from "@/app/lib/prisma";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q") || "";
  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "relevance";
  const minPrice = parseFloat(searchParams.get("minPrice") || "0");
  const maxPrice = parseFloat(searchParams.get("maxPrice") || "999999");

  const where: Record<string, unknown> = { isActive: true };

  if (query) {
    where.OR = [
      { title: { contains: query } },
      { subtitle: { contains: query } },
    ];
  }

  if (category !== "all") {
    where.category = { name: category };
  }

  where.salePrice = { gte: minPrice, lte: maxPrice };

  const orderBy: Record<string, string> = {};
  if (sort === "price-asc") orderBy.salePrice = "asc";
  else if (sort === "price-desc") orderBy.salePrice = "desc";
  else orderBy.sortOrder = "asc";

  const products = await prisma.product.findMany({
    where,
    include: { category: true },
    orderBy,
    take: 20,
  });

  const popularSearches = await prisma.popularSearch.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  return Response.json({ products, popularSearches });
}
