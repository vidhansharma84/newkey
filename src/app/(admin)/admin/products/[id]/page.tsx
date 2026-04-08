import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import ProductForm from "../ProductForm";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const [product, categories] = await Promise.all([
    prisma.product.findUnique({ where: { id } }),
    prisma.category.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } }),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Edit Product</h1>
      <ProductForm
        categories={categories.map((c) => ({ id: c.id, name: c.name }))}
        initialData={{
          id: product.id,
          title: product.title,
          subtitle: product.subtitle || "",
          slug: product.slug,
          categoryId: product.categoryId,
          platform: product.platform || "",
          badge: product.badge || "",
          salePrice: Number(product.salePrice),
          regularPrice: Number(product.regularPrice),
          status: product.status,
          gradient: product.gradient,
          tags: product.tags as string[],
          rating: Number(product.rating),
          downloadCount: product.downloadCount,
          imageUrl: product.imageUrl || "",
          description: product.description || "",
          isFeatured: product.isFeatured,
          isActive: product.isActive,
          sortOrder: product.sortOrder,
        }}
      />
    </div>
  );
}
