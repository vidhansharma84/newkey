import { prisma } from "@/app/lib/prisma";
import CategoryPage from "@/app/components/CategoryPage";

export default async function SeoToolsPage() {
  const [products, category] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, category: { slug: "seo-tools" } },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.category.findUnique({ where: { slug: "seo-tools" } }),
  ]);

  return <CategoryPage products={products} category={category} />;
}
