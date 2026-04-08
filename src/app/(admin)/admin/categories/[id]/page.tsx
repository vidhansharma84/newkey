import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import CategoryForm from "../CategoryForm";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await prisma.category.findUnique({ where: { id } });
  if (!category) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Edit Category</h1>
      <CategoryForm initialData={{
        id: category.id,
        name: category.name,
        slug: category.slug,
        description: category.description || "",
        icon: category.icon || "",
        colorBg: category.colorBg || "",
        colorText: category.colorText || "",
        colorBorder: category.colorBorder || "",
        colorIconBg: category.colorIconBg || "",
        colorShadow: category.colorShadow || "",
        sortOrder: category.sortOrder,
        isActive: category.isActive,
      }} />
    </div>
  );
}
