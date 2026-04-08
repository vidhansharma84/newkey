import { prisma } from "@/app/lib/prisma";
import CategoryPage from "@/app/components/CategoryPage";

export default async function SocialMediaPage() {
  const [products, category] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true, category: { slug: "social-media" } },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.category.findUnique({ where: { slug: "social-media" } }),
  ]);

  return <CategoryPage products={products} category={category} />;
}
