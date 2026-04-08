import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import StoreHeader from "@/app/components/StoreHeader";

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const page = await prisma.page.findUnique({ where: { slug } });
  if (!page || !page.isActive) notFound();

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <StoreHeader />

      <div className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 font-[family-name:var(--font-space-grotesk)]">{page.title}</h1>
        <div className="bg-white rounded-2xl border border-gray-100 p-8 prose prose-gray max-w-none" dangerouslySetInnerHTML={{ __html: page.content }} />
      </div>
    </div>
  );
}
