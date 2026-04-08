import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import PageForm from "../PageForm";

export default async function EditPagePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const page = await prisma.page.findUnique({ where: { id } });

  if (!page) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6 font-[family-name:var(--font-space-grotesk)]">Edit Page</h1>
      <PageForm
        initialData={{
          id: page.id,
          title: page.title,
          slug: page.slug,
          content: page.content,
          isActive: page.isActive,
        }}
      />
    </div>
  );
}
