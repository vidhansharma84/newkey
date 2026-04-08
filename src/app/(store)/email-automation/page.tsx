import { prisma } from "@/app/lib/prisma";
import CategoryPage from "@/app/components/CategoryPage";

export default async function EmailAutomationPage() {
  const [products, category] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, category: { slug: "email-automation" } },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.category.findUnique({ where: { slug: "email-automation" } }),
  ]);

  return <CategoryPage products={products} category={category} />;
}
