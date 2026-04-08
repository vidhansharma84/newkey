import { prisma } from "@/app/lib/prisma";
import CategoryPage from "@/app/components/CategoryPage";

export default async function BlogAutomationPage() {
  const [products, category] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, category: { slug: "blog-automation" } },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.category.findUnique({ where: { slug: "blog-automation" } }),
  ]);

  return <CategoryPage products={products} category={category} />;
}
