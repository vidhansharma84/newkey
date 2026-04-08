import { prisma } from "@/app/lib/prisma";
import StoreHeader from "@/app/components/StoreHeader";
import ShopGrid from "./ShopGrid";

export default async function ShopPage() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: { isActive: true },
      include: { category: true },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.category.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: { _count: { select: { products: { where: { isActive: true } } } } },
    }),
  ]);

  // Serialize for client component
  const serializedProducts = products.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    salePrice: Number(p.salePrice),
    regularPrice: Number(p.regularPrice),
    status: p.status,
    gradient: p.gradient,
    platform: p.platform,
    imageUrl: p.imageUrl,
    category: { name: p.category.name, slug: p.category.slug },
  }));

  const serializedCategories = categories.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    _count: { products: c._count.products },
  }));

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 font-[family-name:var(--font-space-grotesk)]">All Automations</h1>
        <p className="text-gray-500 mb-6">Browse {products.length} premium AI automation templates</p>

        <ShopGrid products={serializedProducts} categories={serializedCategories} />
      </div>
    </div>
  );
}
