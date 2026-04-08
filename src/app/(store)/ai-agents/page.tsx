import { prisma } from "@/app/lib/prisma";
import CategoryPage from "@/app/components/CategoryPage";

export default async function AiAgentsPage() {
  const [products, category] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, category: { slug: "ai-agents" } },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.category.findUnique({ where: { slug: "ai-agents" } }),
  ]);

  return <CategoryPage products={products} category={category} />;
}
